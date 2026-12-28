import assert from 'node:assert/strict';
import test from 'node:test';
import { Effect } from 'effect';
import { AppleApi } from '@luxass/alchemy-app-store-connect';
import { BetaGroup, BetaGroupProvider } from '../dist/Resources/BetaGroup.js';
import { normalizeProps } from '../dist/native-inputs.js';

test('the individual provider layer resolves its client and manages flat fields without a redundant PATCH', async () => {
  const calls = [];
  let attributes;
  const client = { async call(operation, input) {
    calls.push(operation);
    if (operation === 'betaGroups_createInstance') {
      assert.deepEqual(input.body.data.relationships, { app: { data: { type: 'apps', id: '123' } } });
      attributes = input.body.data.attributes;
    } else if (operation === 'betaGroups_updateInstance') {
      assert.equal(input.path.id, '456');
      assert.deepEqual(input.body.data.attributes, { name: 'New' });
      attributes = { ...attributes, ...input.body.data.attributes };
    }
    return { data: { type: 'betaGroups', id: '456', attributes } };
  } };
  const service = await Effect.runPromise(Effect.gen(function* () {
    return yield* BetaGroup.Provider;
  }).pipe(Effect.provide(BetaGroupProvider()), Effect.provideService(AppleApi, client)));
  const olds = { appId: '123', name: 'Initial', isInternalGroup: false };
  const output = await Effect.runPromise(service.reconcile({ news: olds }));
  assert.deepEqual(calls, ['betaGroups_createInstance']);
  const news = { ...olds, name: 'New' };
  assert.deepEqual(await Effect.runPromise(service.diff({ news, olds, output })), { action: 'update' });
  const updated = await Effect.runPromise(service.reconcile({ news, olds, output }));
  assert.equal(updated.observed.name, 'New');
  assert.deepEqual(await Effect.runPromise(service.diff({ news, olds: news, output: updated })), { action: 'noop' });
  await assert.rejects(Effect.runPromise(service.diff({ output, olds, news: { ...olds, appId: '999' } })), /immutable/);
  await assert.rejects(Effect.runPromise(service.diff({ output, olds, news: { ...olds, isInternalGroup: true } })), /immutable/);
  assert.equal(calls.filter(op => op === 'betaGroups_updateInstance').length, 1);
});

test('legacy documents and id-only lookups pass through unchanged', () => {
  const update = { attributes: { name: 'Updated' } };
  const create = { data: { type: 'bundleIds', attributes: { name: 'Initial', identifier: 'com.example.app', platform: 'IOS' } } };
  for (const props of [{ id: '123' }, { id: '123', select: ['name'] }, { id: '123', update }, { create }, { create, update }]) {
    assert.equal(normalizeProps('BundleId', props), props);
  }
});

test('a flat create manages only supplied attributes from the PATCH schema', () => {
  const relationships = { appInfo: { data: { type: 'appInfos', id: '123' } } };
  const props = Object.freeze({ locale: 'en-US', name: 'Example', subtitle: null, privacyPolicyUrl: undefined, relationships, select: ['name'] });
  assert.deepEqual(normalizeProps('AppInfoLocalization', props), {
    create: { data: {
      type: 'appInfoLocalizations', attributes: { locale: 'en-US', name: 'Example', subtitle: null }, relationships,
    } },
    update: { attributes: { name: 'Example', subtitle: null } },
    select: ['name'],
  });
});

test('an attribute named type does not replace the JSON:API resource type', () => {
  const relationships = { ruleSet: { data: { type: 'gameCenterMatchmakingRuleSets', id: '123' } } };
  const attributes = { referenceName: 'Rule', description: 'Match', type: 'MATCH', expression: 'true', weight: 0 };
  assert.deepEqual(normalizeProps('GameCenterMatchmakingRule', { ...attributes, relationships }), {
    create: { data: { type: 'gameCenterMatchmakingRules', attributes, relationships } },
    update: { attributes: { description: 'Match', expression: 'true', weight: 0 } },
  });
});

test('a relationship-only create keeps included outside data and omits empty changes', () => {
  const relationships = {
    app: { data: { type: 'apps', id: '123' } },
    baseTerritory: { data: { type: 'territories', id: 'USA' } },
    manualPrices: { data: [{ type: 'appPrices', id: 'price' }] },
  };
  const included = [{ type: 'appPrices', id: 'price' }];
  assert.deepEqual(normalizeProps('AppPriceSchedule', { relationships, included }), {
    create: { data: { type: 'appPriceSchedules', relationships }, included },
  });
});

test('flat id updates preserve false, null, selection and nested JSON:API changes', () => {
  assert.deepEqual(normalizeProps('Webhook', { id: '123', enabled: false, name: null, select: ['url'] }), {
    id: '123', update: { attributes: { enabled: false, name: null } }, select: ['url'],
  });
  const relationships = { prices: { data: [{ type: 'subscriptionPromotionalOfferPrices', id: 'price' }] } };
  const included = [{ type: 'subscriptionPromotionalOfferPrices', id: 'price' }];
  assert.deepEqual(normalizeProps('SubscriptionPromotionalOffer', { id: '123', relationships, included }), {
    id: '123', update: { relationships, included },
  });
});

test('a create with no supplied writable fields does not schedule an empty PATCH', () => {
  const relationships = { appStoreVersion: { data: { type: 'appStoreVersions', id: '123' } } };
  assert.deepEqual(normalizeProps('AppStoreVersionLocalization', { locale: 'en-US', relationships }), {
    create: { data: { type: 'appStoreVersionLocalizations', attributes: { locale: 'en-US' }, relationships } },
  });
});

test('invalid inputs cannot silently discard fields or patch create-only attributes', () => {
  assert.throws(() => normalizeProps('BundleId', { id: '123', name: 'New', update: {} }), /Cannot mix/);
  assert.throws(() => normalizeProps('BundleId', { id: '123', identifier: 'com.example.app' }), /identifier/);
  assert.throws(() => normalizeProps('Actor', {}), /Cannot create Actor/);
});
