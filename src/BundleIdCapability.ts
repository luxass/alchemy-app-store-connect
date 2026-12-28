import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BundleIdCapabilityProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, run, segment, project, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type BundleIdCapabilityLookup = Pick<BundleIdCapabilityProps, 'bundleId' | 'capabilityType'>;

export type BundleIdCapability = Resource<
  'AppStoreConnect.BundleIdCapability', BundleIdCapabilityProps, AppleAttributes<'BundleIdCapability'>, never, Providers, BundleIdCapabilityLookup
>;

/** Enable a capability that requires no additional settings. Pass the bundle's Apple ID. */
export const BundleIdCapability = Resource<BundleIdCapability>('AppStoreConnect.BundleIdCapability', {
  defaultRemovalPolicy: 'retain',
});

// Apple exposes capabilities through the bundle, with no individual GET endpoint.
const findCapability = Effect.fn(function* (client: AppleClient, props: BundleIdCapabilityLookup, id?: string) {
  if (!props.capabilityType) return yield* fail('BundleIdCapability requires capabilityType');
  const capabilities = yield* run(() => client.list(`/v1/bundleIds/${segment(props.bundleId)}/bundleIdCapabilities`));
  const matches = capabilities.filter(capability => id ? capability.id === id
    : capability.attributes.capabilityType === props.capabilityType);
  return yield* uniqueMatch('BundleIdCapability', 'capabilityType', matches, props, id);
});

export const BundleIdCapabilityProvider = () => Provider.effect(
  BundleIdCapability, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findCapability(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const capability = yield* findCapability(client, olds, output.id);
        if (capability) return capability;
      }
      return yield* ownership('BundleIdCapability', yield* findCapability(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      yield* changes('BundleIdCapability', news, output);
      return { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('BundleIdCapability', news, output);
      if (output) return output;
      if (yield* findCapability(client, news)) {
        return yield* fail('BundleIdCapability already exists; review the plan and adopt it');
      }
      const capability = yield* run(() => client.create('/v1/bundleIdCapabilities', {
        type: 'bundleIdCapabilities', attributes,
        relationships: { bundleId: { data: { type: 'bundleIds', id: news.bundleId } } },
      }));
      return yield* project('BundleIdCapability', capability, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'bundleIdCapabilities') return yield* fail('Expected bundleIdCapabilities state');
      yield* run(() => client.delete(`/v1/bundleIdCapabilities/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<BundleIdCapability>)),
);
