import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { inMemoryState } from 'alchemy';
import { AdoptPolicy, Unowned } from 'alchemy/AdoptPolicy';
import { apply } from 'alchemy/Apply';
import * as Plan from 'alchemy/Plan';
import * as Stack from 'alchemy/Stack';
import { Stage } from 'alchemy/Stage';
import { Effect } from 'effect';
import * as Apple from '@luxass/alchemy-app-store-connect';
import { AppleHttpError } from '@luxass/alchemy-app-store-connect/client';
import { catalog } from '../dist/catalog.js';
import { routes } from '../dist/routes.js';

// Exercise the emitted provider layer, not a second copy of the dispatch logic.
async function instanceService(name, client) {
  const module = await import(`../dist/Resources/${name}.js`);
  return Effect.runPromise(Effect.gen(function* () {
    return yield* Apple.Resources[name].Provider;
  }).pipe(Effect.provide(module[name + 'Provider']()), Effect.provideService(Apple.AppleApi, client)));
}

const credentials = {
  issuerId: 'issuer', keyId: 'key',
  privateKey: generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey
    .export({ format: 'pem', type: 'pkcs8' }).toString(),
};
const run = Effect.runPromise;

test('every operation has an Alchemy binding and every resource class resolves to a provider', async () => {
  const collection = await run(Effect.provide(Effect.service(Apple.Providers), Apple.providers(credentials)));
  assert.equal(Object.keys(Apple.Queries).length, 851);
  assert.equal(Object.keys(Apple.Actions).length, 491);
  for (const [id, [verb, path]] of Object.entries(routes)) {
    if (verb === 'GET') {
      const query = Apple.Queries[id];
      assert.equal(typeof query.lookup, 'function', id);
      assert.equal(typeof collection.get(query.Type).lookup, 'function', id);
    } else {
      assert.equal(Apple.Actions[id].Type, `AppStoreConnect.Action.${id}`);
      if (path.includes('/relationships/')) {
        const name = id.slice(0, id.lastIndexOf('_'));
        assert(collection.get(Apple.Relationships[name].Type), id);
      }
    }
  }
  for (const [name, resource] of Object.entries(Apple.Resources)) {
    assert(collection.get(resource.Type));
    assert.equal(resource.Type, 'AppStoreConnect.Resource.' + name);
    if (Apple[name].Type !== 'AppStoreConnect.' + name) assert.equal(Apple[name], resource);
  }
  assert.equal(Object.keys(collection.providers).length, 9 + 199 + 56 + 851);
});

test('all generated Alchemy runners dispatch the bound Apple operation', async t => {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    requests.push([init.method, new URL(url).pathname]);
    const format = new Headers(init.headers).get('accept');
    if (!format) return new Response(null, { status: 204 });
    return format.endsWith('json') ? Response.json({ data: [] }) : new Response('report');
  });
  const check = Effect.gen(function* () {
    const stack = yield* Stack.make({
      name: 'Dispatch', state: inMemoryState(), providers: Apple.providers(credentials),
    })(Effect.gen(function* () {
      for (const [id, action] of Object.entries(Apple.Actions)) yield* action(id, {});
    }));
    const collection = yield* Effect.provide(Effect.service(Apple.Providers), stack.services);
    for (const [id, [method, path, required, body]] of Object.entries(routes)) {
      const input = {
        path: { id: '123' }, query: Object.fromEntries(required.map(key => [key, 'value'])),
        body: body ? { data: {} } : undefined,
      };
      if (method === 'GET') yield* collection.get(Apple.Queries[id].Type).lookup(input);
      else yield* Effect.provide(stack.actions[id].Run(input), stack.services);
      assert.deepEqual(requests.at(-1), [method, path.replace('{id}', '123')], id);
    }
  });
  await run(check.pipe(Effect.provideService(Stage, 'test'), Effect.scoped));
  assert.equal(requests.length, 1342);
});

test('every instance binding dispatches its supported lifecycle operations and preserves identity', async () => {
  for (const [name, binding] of Object.entries(catalog)) {
    const { type, create, get, update, delete: remove } = binding;
    const calls = [];
    const client = { async call(operation, input) {
      calls.push(operation);
      if (operation !== create) assert.equal(input.path.id, '123', name);
      if (operation === update) assert.equal(input.body.data.id, '123', name);
      if (operation === remove) return;
      return { data: { id: '123', type, attributes: { demoAccountPassword: 'never persist' } } };
    } };
    const provider = await instanceService(name, client);
    const props = create ? { create: { data: { type } } } : { id: '123' };
    let output;
    if (create) {
      output = await run(provider.reconcile({ news: props }));
      assert.deepEqual(calls, [create], name);
    } else {
      output = await run(provider.read({ olds: props }));
      assert.equal(Unowned.is(output), Boolean(update || remove), name);
    }
    assert.equal(output.id, '123');
    assert.deepEqual(output.observed, {});
    calls.length = 0;
    const read = await run(provider.read({ olds: props, output }));
    assert.deepEqual(calls, get ? [get] : [], name);
    assert.deepEqual(await run(provider.diff({ olds: props, news: props, output: read })), { action: 'noop' });
    await assert.rejects(run(provider.reconcile({ news: { id: '456' }, output })), /pinned/);
    if (update) {
      await run(provider.reconcile({ news: { ...props, update: {} }, olds: props, output }));
      assert.equal(calls.at(-1), update, name);
    }
    if (remove) {
      await run(provider.delete({ output }));
      assert.equal(calls.at(-1), remove, name);
    } else {
      await assert.rejects(run(provider.delete({ output })), /Cannot delete/);
    }
  }
});

test('instance drift compares managed fields only and a missing ID is not a create signal', async () => {
  const props = { id: '123', update: { attributes: { feedbackEnabled: false } } };
  const client = { async call() {
    return { data: { type: 'betaGroups', id: '123', attributes: { feedbackEnabled: true, name: 'External' } } };
  } };
  const provider = await instanceService('BetaGroup', client);
  const lookedUp = await run(provider.lookup({ id: '123', select: ['name'] }));
  assert.deepEqual(lookedUp.observed, { name: 'External' });
  const output = await run(provider.read({ olds: props }));
  assert.deepEqual(output.observed, { feedbackEnabled: true });
  assert.deepEqual(await run(provider.diff({ olds: props, news: props, output })), { action: 'update' });
  client.call = async () => { throw new AppleHttpError('GET', 404); };
  await assert.rejects(run(provider.read({ olds: props, output })), /No existing/);
  await run(provider.delete({ output }));
});

test('adoption pins the instance, detects later remote drift and leaves undeclared fields intact', async t => {
  const writes = [];
  let enabled = false;
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(new URL(url).pathname, '/v1/webhooks/123');
    if (init.method === 'PATCH') {
      const { data } = JSON.parse(init.body);
      writes.push(data);
      enabled = data.attributes.enabled;
    }
    return Response.json({ data: { id: '123', type: 'webhooks', attributes: { enabled, name: 'Existing' } } });
  });
  const program = Effect.gen(function* () {
    const stack = yield* Stack.make({
      name: 'Catalog', state: inMemoryState(), providers: Apple.providers(credentials),
    })(Effect.gen(function* () {
      const hook = yield* Apple.Webhook('Hook', {
        id: '123', enabled: true, select: ['name'],
      });
      return { name: hook.observed.name };
    }));
    const deploy = Effect.gen(function* () {
      const plan = yield* Effect.provide(Plan.make(stack), stack.services);
      return yield* Effect.provide(apply(plan), stack.services);
    });
    assert.deepEqual(yield* deploy, { name: 'Existing' });
    yield* deploy;
    assert.equal(writes.length, 1);
    enabled = false;
    yield* deploy;
    assert.deepEqual(writes, Array(2).fill({ type: 'webhooks', id: '123', attributes: { enabled: true } }));
  });
  const deploy = adopt => run(program.pipe(
    Effect.provideService(Stage, 'test'), Effect.provideService(AdoptPolicy, adopt), Effect.scoped,
  ));
  await assert.rejects(deploy(false), /Cannot adopt/);
  assert.equal(writes.length, 0);
  await deploy(true);
});

test('a real plan resolves a generated lookup; apply creates a record and runs an explicit action once', async t => {
  const writes = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const path = new URL(url).pathname;
    if (path === '/v1/apps/123') return Response.json({ data: { type: 'apps', id: '123' } });
    const { data } = JSON.parse(init.body);
    writes.push([path, data]);
    if (path === '/v1/betaGroups') return Response.json({ data: { ...data, id: 'group-1' } });
    if (path === '/v1/webhookPings') return Response.json({ data: { ...data, id: 'ping-1' } });
    throw new Error('Unexpected request');
  });
  const program = Effect.gen(function* () {
    const stack = yield* Stack.make({
      name: 'Catalog', state: inMemoryState(), providers: Apple.providers(credentials),
    })(Effect.gen(function* () {
      const app = Apple.Queries.apps_getInstance.lookup({ path: { id: '123' } });
      const group = yield* Apple.Resources.BetaGroup('Beta', { create: { data: {
        type: 'betaGroups', attributes: { name: 'External' },
        relationships: { app: { data: { type: 'apps', id: app.result.data.id } } },
      } } });
      const ping = yield* Apple.Actions.webhookPings_createInstance('Ping', { body: { data: {
        type: 'webhookPings', relationships: { webhook: { data: { type: 'webhooks', id: 'abc' } } },
      } } });
      return { group: group.id, ping: ping.data.id };
    }));
    assert.equal(stack.resources.Beta.RemovalPolicy, 'retain');
    const plan = yield* Effect.provide(Plan.make(stack), stack.services);
    assert.equal(writes.length, 0);
    const result = yield* Effect.provide(apply(plan), stack.services);
    const second = yield* Effect.provide(Plan.make(stack), stack.services);
    yield* Effect.provide(apply(second), stack.services);
    return result;
  });
  const result = await run(program.pipe(Effect.provideService(Stage, 'test'), Effect.scoped));
  assert.deepEqual(result, { group: 'group-1', ping: 'ping-1' });
  assert.equal(writes.length, 2);
  assert.equal(writes.find(([path]) => path === '/v1/betaGroups')[1].relationships.app.data.id, '123');
});
