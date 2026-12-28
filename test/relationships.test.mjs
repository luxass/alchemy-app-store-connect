import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { Effect } from 'effect';
import { AppleClient } from '../dist/client.js';
import { AppleApi, Relationships } from '@luxass/alchemy-app-store-connect';
import { routes } from '../dist/routes.js';

const run = Effect.runPromise;
const app = id => ({ type: 'apps', id });

async function provider(name, client) {
  const symbol = name.split('_').map(part => part[0].toUpperCase() + part.slice(1)).join('');
  const module = await import(`../dist/Relationships/${symbol}.js`);
  const resource = Relationships[name];
  assert.equal(module[symbol], resource);
  return run(Effect.gen(function* () {
    return yield* resource.Provider;
  }).pipe(Effect.provide(module[`${symbol}Provider`]()), Effect.provideService(AppleApi, client)));
}

test('all 56 individual providers read their own paths and issue all 78 supported writes', async () => {
  const reads = [];
  const writes = [];
  const client = {
    list: async path => {
      reads.push(path);
      return [app('existing')];
    },
    call: async (operation, input) => {
      if (routes[operation][0] === 'GET') {
        reads.push(routes[operation][1].replace('{id}', input.path.id));
        return { data: null };
      }
      writes.push([operation, input]);
    },
  };
  const readable = new Set(Object.values(routes).filter(([method]) => method === 'GET').map(([, path]) => path));
  const paths = new Map();
  for (const [operation, [method, path]] of Object.entries(routes)) {
    if (!path.includes('/relationships/') || method === 'GET') continue;
    const name = operation.slice(0, operation.lastIndexOf('_'));
    if (paths.has(path)) assert.equal(paths.get(path), name);
    paths.set(path, name);
    const type = `AppStoreConnect.Relationship.${name}`;
    assert.equal(Relationships[name].Type, type);
    const service = await provider(name, client);
    const mode = { PATCH: 'replace', POST: 'add', DELETE: 'remove' }[method];
    const link = app(mode === 'remove' ? 'existing' : 'new');
    const data = operation.endsWith('ToManyRelationship') ? [link] : link;
    const news = { id: 'parent', mode, data };
    const expectedReads = readable.has(path) ? [path.replace('{id}', news.id)] : [];
    await run(service.read({ olds: news }));
    assert.deepEqual(reads.splice(0), expectedReads);
    const output = await run(service.reconcile({ news }));
    assert.deepEqual(reads.splice(0), expectedReads);
    assert.equal('observed' in output, readable.has(path));
    assert.deepEqual(writes.at(-1), [operation, { path: { id: 'parent' }, body: { data } }]);
    if ('writeOnly' in output) {
      assert.deepEqual(output.writeOnly, news);
      assert.deepEqual(await run(service.diff({ news, output })), { action: 'noop' });
      await run(service.reconcile({ news, output }));
    }
    await run(service.delete({ output, olds: news }));
  }
  assert.equal(writes.length, 78);
  assert.equal(paths.size, 56);
  assert.deepEqual(Object.keys(Relationships).sort(), [...paths.values()].sort());
});

test('membership reads all pages and never removes omitted or unrelated testers', async () => {
  const credentials = {
    issuerId: 'issuer', keyId: 'key',
    privateKey: generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey
      .export({ format: 'pem', type: 'pkcs8' }).toString(),
  };
  const tester = id => ({ type: 'betaTesters', id });
  const writes = [];
  const client = new AppleClient(credentials, async (url, init) => {
    const { pathname, search } = new URL(url);
    assert.equal(pathname, '/v1/betaGroups/a%2Fb/relationships/betaTesters');
    if (init.method === 'GET') return Response.json(search
      ? { data: [tester('second')] }
      : { data: [tester('unrelated')], links: { next: '?cursor=2' } });
    writes.push([init.method, JSON.parse(init.body)]);
    return new Response(null, { status: 204 });
  });
  const service = await provider('betaGroups_betaTesters', client);
  const news = { id: 'a/b', mode: 'add', data: [tester('second'), tester('new')] };
  const output = await run(service.reconcile({ news }));
  assert.deepEqual(output.observed, ['unrelated', 'second', 'new'].map(tester));
  // The fake server has lost the new member since the last deployment.
  assert.deepEqual(await run(service.diff({ news, output })), { action: 'update' });
  const subset = { ...news, data: [tester('second')] };
  assert.deepEqual(await run(service.diff({ news: subset, output })), { action: 'noop' });
  await run(service.reconcile({ news: subset, output }));
  await run(service.reconcile({ news: { ...news, mode: 'remove' }, output }));
  assert.deepEqual(writes, [
    ['POST', { data: [tester('new')] }],
    ['DELETE', { data: [tester('second')] }],
  ]);
});

test('explicit replacement respects order, supports clearing, and skips unchanged data', async () => {
  const writes = [];
  let live = [app('a'), app('b')];
  const service = await provider('users_visibleApps', {
    list: async () => live,
    call: async (operation, { body }) => {
      assert.equal(operation, 'users_visibleApps_replaceToManyRelationship');
      writes.push(body.data);
      live = body.data;
    },
  });
  const news = { id: 'user', mode: 'replace', data: [app('b'), app('a')] };
  const output = await run(service.reconcile({ news }));
  await run(service.reconcile({ news, output }));
  await run(service.reconcile({ news: { ...news, data: [] }, output }));
  assert.deepEqual(writes, [news.data, []]);
});

test('to-one reads null, sets the requested build, and detects drift', async () => {
  let live = null;
  let updates = 0;
  const service = await provider('appStoreVersions_build', {
    call: async (operation, input) => {
      assert.deepEqual(input.path, { id: 'version' });
      if (operation === 'appStoreVersions_build_getToOneRelationship') return { data: live };
      assert.equal(operation, 'appStoreVersions_build_updateToOneRelationship');
      live = input.body.data;
      updates++;
    },
  });
  const news = { id: 'version', mode: 'replace', data: { type: 'builds', id: '1' } };
  const output = await run(service.reconcile({ news }));
  assert.deepEqual(await run(service.read({ olds: news, output })), { id: 'version', observed: news.data });
  await run(service.reconcile({ news, output }));
  assert.equal(updates, 1);
  live = { type: 'builds', id: '2' };
  assert.deepEqual(await run(service.diff({ news, output })), { action: 'update' });
});

test('write-only state records intent, skips replays and sends only new IDs', async () => {
  const writes = [];
  const service = await provider('builds_betaGroups', {
    call: async (operation, { body }) => writes.push([operation, body.data]),
  });
  const a = { type: 'betaGroups', id: 'a' };
  const b = { type: 'betaGroups', id: 'b' };
  const news = { id: 'build', mode: 'add', data: [a] };
  assert.equal(await run(service.read({ olds: news })), undefined);
  const output = await run(service.reconcile({ news }));
  assert.deepEqual(output, { id: 'build', writeOnly: news });
  assert.deepEqual(await run(service.read({ olds: news, output })), output);
  assert.deepEqual(await run(service.diff({ news, output })), { action: 'noop' });
  await run(service.reconcile({ news, output }));
  const more = await run(service.reconcile({ news: { ...news, data: [a, b] }, output }));
  const reordered = { ...news, data: [b, a] };
  assert.deepEqual(await run(service.diff({ news: reordered, output: more })), { action: 'noop' });
  assert.deepEqual(await run(service.diff({ news, output: more })), { action: 'update' });
  await run(service.reconcile({ news, output: more }));
  await run(service.reconcile({ news: { ...news, mode: 'remove' }, output }));
  assert.deepEqual(writes, [
    ['builds_betaGroups_createToManyRelationship', [a]],
    ['builds_betaGroups_createToManyRelationship', [b]],
    ['builds_betaGroups_deleteToManyRelationship', [a]],
  ]);
});

test('invalid requests and failed reads never trigger writes', async () => {
  let writes = 0;
  const service = await provider('betaGroups_betaTesters', {
    list: async () => { throw new Error('page unavailable'); },
    call: async () => { writes++; },
  });
  const link = { type: 'betaTesters', id: 'one' };
  const news = { id: 'group', mode: 'add', data: [link] };
  for (const invalid of [{ mode: 'replace' }, { id: '..' }, { data: link }, { data: [link, link] }]) {
    await assert.rejects(run(service.reconcile({ news: { ...news, ...invalid } })), /Invalid|Expected|Duplicate/);
  }
  await assert.rejects(run(service.reconcile({ news, output: { id: 'other' } })), /parent/);
  await assert.rejects(run(service.reconcile({ news })), /page unavailable/);
  assert.equal(writes, 0);
});
