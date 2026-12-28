import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BundleIdProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type BundleIdLookup = Pick<BundleIdProps, 'identifier'>;

export type BundleId = Resource<
  'AppStoreConnect.BundleId', BundleIdProps, AppleAttributes<'BundleId'>, never, Providers, BundleIdLookup
>;

/** Register a bundle identifier. Only its display name can change in place. */
export const BundleId = Resource<BundleId>('AppStoreConnect.BundleId', {
  defaultRemovalPolicy: 'retain',
});

const findBundleId = Effect.fn(function* (client: AppleClient, props: BundleIdLookup) {
  if (!props.identifier) return yield* fail('BundleId requires identifier');
  const bundles = yield* run(() => client.list(`/v1/bundleIds?filter[identifier]=${encodeURIComponent(props.identifier)}`));
  const matches = bundles.filter(bundle => bundle.attributes.identifier === props.identifier);
  return yield* uniqueMatch('BundleId', 'identifier', matches, props);
});

export const BundleIdProvider = () => Provider.effect(
  BundleId, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findBundleId(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const bundle = yield* run(() => client.get(`/v1/bundleIds/${segment(output.id)}`));
        if (bundle) return yield* project('BundleId', bundle, olds, output.id);
      }
      return yield* ownership('BundleId', yield* findBundleId(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('BundleId', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('BundleId', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const bundle = yield* run(() => client.update(`/v1/bundleIds/${segment(output.id)}`, {
          type: 'bundleIds', id: output.id, attributes,
        }));
        return yield* project('BundleId', bundle, news, output.id);
      }
      if (yield* findBundleId(client, news)) return yield* fail('BundleId already exists; review the plan and adopt it');
      const bundle = yield* run(() => client.create('/v1/bundleIds', {
        type: 'bundleIds', attributes, relationships: undefined,
      }));
      return yield* project('BundleId', bundle, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'bundleIds') return yield* fail('Expected bundleIds state');
      yield* run(() => client.delete(`/v1/bundleIds/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<BundleId>)),
);
