import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Unowned } from 'alchemy/AdoptPolicy';
import { Effect } from 'effect';
import { AppleApi } from '../dist/Credentials.js';
import { AppleProviderError } from '../dist/lifecycle.js';

const run = Effect.runPromise;

async function loadProvider(name, client) {
  const resource = await import(`../dist/${name}.js`);
  return run(Effect.gen(function* () {
    return yield* resource[name].Provider;
  }).pipe(Effect.provide(resource[`${name}Provider`]()), Effect.provideService(AppleApi, client)));
}

const cases = [
  ['BundleId', 'bundleIds', { identifier: 'dev.example.app', name: 'Example', platform: 'IOS' }],
  ['BundleIdCapability', 'bundleIdCapabilities', { capabilityType: 'PUSH_NOTIFICATIONS' }, 'bundleId', 'bundleIds'],
  ['BetaGroup', 'betaGroups', { name: 'External', publicLinkEnabled: false }, 'app', 'apps'],
  ['AppInfoLocalization', 'appInfoLocalizations', { name: 'Example', locale: 'en-US' }, 'appInfo', 'appInfos'],
  ['AppStoreVersion', 'appStoreVersions', { platform: 'IOS', versionString: '1.0' }, 'app', 'apps'],
  ['AppStoreVersionLocalization', 'appStoreVersionLocalizations', { locale: 'en-US' }, 'appStoreVersion', 'appStoreVersions'],
  ['SubscriptionGroup', 'subscriptionGroups', { referenceName: 'Premium' }, 'app', 'apps'],
  ['Subscription', 'subscriptions', { productId: 'premium.monthly', name: 'Monthly' }, 'group', 'subscriptionGroups'],
];

for (const [name, type, attributes, relationship, parent] of cases) {
  test(`${name}: create, refresh by pinned ID, no-op, explicit deletion`, async () => {
    const parentKey = relationship === 'bundleId' ? 'bundleId' : `${relationship}Id`;
    const news = relationship ? { ...attributes, [parentKey]: '123' } : attributes;
    let live;
    const provider = await loadProvider(name, {
      async list(path) {
        assert.equal(path, parent ? `/v1/${parent}/123/${type}` : '/v1/bundleIds?filter[identifier]=dev.example.app');
        return live ? [live] : [];
      },
      async create(path, body) {
        assert.equal(path, `/v1/${type}`);
        assert.deepEqual(body, {
          type, attributes, relationships: relationship ? { [relationship]: { data: { type: parent, id: '123' } } } : undefined,
        });
        return live = { type, attributes, id: '456' };
      },
      async get(path) {
        assert.notEqual(name, 'BundleIdCapability');
        assert.equal(path, `/v1/${type}/456`);
        return live;
      },
      async update() { throw new Error('Unexpected update'); },
      async delete(path) {
        assert.equal(path, `/v1/${type}/456`);
        live = undefined;
      },
    });
    const output = await run(provider.reconcile({ news }));
    assert.deepEqual(provider.stables, ['id']);
    assert.deepEqual(await run(provider.lookup(news)), output);
    assert(Unowned.is(await run(provider.read({ olds: news }))));
    assert.deepEqual(await run(provider.read({ olds: news, output })), output);
    assert.deepEqual(await run(provider.diff({ news, output })), { action: 'noop' });
    assert.equal(await run(provider.reconcile({ news, output })), output);
    await run(provider.delete({ output }));
    assert.equal(live, undefined);
  });
}

const app = { id: '1', type: 'apps', attributes: { bundleId: 'dev.example.app', primaryLocale: 'fr-FR' } };
const group = { id: '2', type: 'betaGroups', attributes: { name: 'Beta', feedbackEnabled: true } };
async function fixture(name, matches) {
  const unexpected = async () => { throw new Error('Unexpected write'); };
  const client = {
    list: async () => matches, get: async () => undefined, create: unexpected, delete: unexpected, update: unexpected,
  };
  return { client, provider: await loadProvider(name, client) };
}

test('Services IDs are discoverable without adopting them as universal apps', async () => {
  const attributes = { identifier: 'dev.example.auth', platform: 'SERVICES', name: 'Auth' };
  const { provider } = await fixture('BundleId', [{ id: '42', type: 'bundleIds', attributes }]);
  const output = await run(provider.lookup({ identifier: attributes.identifier }));
  assert.deepEqual(output.attributes, attributes);
  const news = { ...attributes, platform: 'UNIVERSAL' };
  await assert.rejects(run(provider.reconcile({ news, output })), /Cannot change BundleId.platform/);
});

test('App supports read-only lookup and explicit adoption but never creates or deletes apps', async () => {
  const news = { bundleId: 'dev.example.app' };
  const { provider } = await fixture('App', [app]);
  assert.equal((await run(provider.lookup(news)))?.id, '1');
  assert(Unowned.is(await run(provider.read({ olds: news }))));
  await assert.rejects(run(provider.reconcile({ news })), /Create the app/);
  await assert.rejects(run(provider.delete({ output: app })), /does not support deleting/);
  await assert.rejects(run(provider.diff({ news: { bundleId: 'another' }, output: app })), /Cannot change/);
});

test('patch only the declared drift, preserving omitted fields and false values', async () => {
  const { provider, client } = await fixture('BetaGroup', [group]);
  const output = { ...group, parentId: '123' };
  const news = { appId: '123', name: 'Beta', feedbackEnabled: false };
  client.update = async (path, body) => {
    assert.equal(path, '/v1/betaGroups/2');
    assert.deepEqual(body, { type: 'betaGroups', id: '2', attributes: { feedbackEnabled: false } });
    return { ...group, attributes: { name: 'Beta', feedbackEnabled: false } };
  };
  assert.deepEqual(await run(provider.diff({ news, output })), { action: 'update' });
  const updated = await run(provider.reconcile({ news, output }));
  assert.deepEqual(await run(provider.diff({ news: { appId: '123', name: 'Beta' }, output: updated })), { action: 'noop' });
  await assert.rejects(run(provider.reconcile({ news: { ...news, appId: '999' }, output })), /parent/);
});

test('ambiguous matches, a lost pinned ID and a concurrent create do not trigger writes', async () => {
  const olds = { appId: '123', name: 'Beta' };
  const { provider } = await fixture('BetaGroup', [group]);
  await assert.rejects(run(provider.read({ olds, output: { ...group, id: 'gone', parentId: '123' } })), /different Apple ID/);
  await assert.rejects(run(provider.reconcile({ news: olds })), /already exists/);
  const ambiguous = await fixture('BetaGroup', [group, { ...group, id: '3' }]);
  await assert.rejects(run(ambiguous.provider.read({ olds })), /Ambiguous/);
});

test('version discovery matches both platform and version string', async () => {
  const attributes = { platform: 'IOS', versionString: '1.0' };
  const version = { id: '123', type: 'appStoreVersions', attributes };
  const { provider } = await fixture('AppStoreVersion', [
    { ...version, id: '456', attributes: { ...attributes, platform: 'MAC_OS' } },
    { ...version, id: '789', attributes: { ...attributes, versionString: '2.0' } },
    version,
  ]);
  assert.equal((await run(provider.lookup({ ...attributes, appId: '1' }))).id, '123');
});

test('validation and Apple client errors use the typed failure channel', async () => {
  const { provider, client } = await fixture('BetaGroup', []);
  const olds = { appId: '123', name: 'Beta' };
  client.list = async () => { throw new Error('Request failed'); };
  for (const effect of [provider.read({ olds }), provider.read({ olds: { ...olds, appId: '..' } })]) {
    const error = await run(Effect.flip(effect));
    assert(error instanceof AppleProviderError);
  }
});
