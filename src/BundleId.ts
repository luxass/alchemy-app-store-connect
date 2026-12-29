import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './AppleApi.js';
import type { AppleClient, Schemas } from './client.js';
import { fail, missing, observed, ownership, records, unique } from './observed.js';
import type { Providers } from './Providers.js';

export type BundleIdProps = Schemas['BundleIdCreateRequest']['data']['attributes'];
type BundleIdLookup = Pick<BundleIdProps, 'identifier'>;
type BundleIdAttributes = Pick<Schemas['BundleId'], 'id' | 'type' | 'attributes'>;

export type BundleId = Resource<'AppStoreConnect.BundleId', BundleIdProps, BundleIdAttributes, never, Providers, BundleIdLookup>;
export const BundleId = Resource<BundleId>('AppStoreConnect.BundleId', { defaultRemovalPolicy: 'retain' });

const findBundle = Effect.fn(function* (client: AppleClient, { identifier }: BundleIdLookup) {
  if (!identifier) return yield* fail('BundleId requires identifier');
  const bundles = yield* records(client.pages('bundleIds_getCollection', { query: { 'filter[identifier]': [identifier] } }));
  const bundle = yield* unique('BundleId', bundles.filter(bundle => bundle.attributes?.identifier === identifier));
  if (bundle) return yield* observed(bundle, 'bundleIds');
});

const checkBundle = Effect.fn(function* (props: BundleIdProps, output?: BundleIdAttributes) {
  if (!props.identifier || !props.name || !props.platform) return yield* fail('BundleId requires identifier, name and platform');
  if (!output) return;
  for (const key of ['identifier', 'platform', 'seedId'] as const) {
    if (props[key] !== undefined && props[key] !== output.attributes?.[key]) {
      return yield* fail('Cannot change BundleId.' + key);
    }
  }
});

export const BundleIdProvider = () => Provider.effect(BundleId, Effect.map(AppleApi, client => ({
  stables: ['id'],
  lookup: props => findBundle(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    if (output) {
      const response = yield* client.call('bundleIds_getInstance', { path: { id: output.id } }).pipe(
        Effect.catchTag('AppleHttpError', missing),
      );
      if (response) return yield* observed(response.data, 'bundleIds', output.id);
    }
    return yield* ownership(yield* findBundle(client, olds), output);
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!isResolved(news)) return;
    yield* checkBundle(news, output);
    if (output) return { action: news.name === output.attributes?.name ? 'noop' : 'update' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    yield* checkBundle(news, output);
    if (!output) {
      if (yield* findBundle(client, news)) return yield* fail('BundleId already exists; review the plan and adopt it');
      const created = yield* client.call('bundleIds_createInstance', {
        body: { data: { type: 'bundleIds', attributes: news } },
      });
      return yield* observed(created.data, 'bundleIds');
    }
    if (output.attributes?.name === news.name) return output;
    const { id } = output;
    const response = yield* client.call('bundleIds_updateInstance', {
      path: { id }, body: { data: { type: 'bundleIds', id, attributes: { name: news.name } } },
    });
    return yield* observed(response.data, 'bundleIds', id);
  }),
  delete: ({ output }) => client.call('bundleIds_deleteInstance', { path: { id: output.id } }).pipe(
    Effect.catchTag('AppleHttpError', missing),
  ),
} satisfies Provider.ProviderServiceInput<BundleId>)));
