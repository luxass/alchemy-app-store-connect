import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect, Layer } from 'effect';
import { AppleClient, type AppleCredentials } from './client.js';
import type { bindings, ResourceProps } from './generated.js';
import { lifecycle, type AppleState } from './lifecycle.js';
import { AppleApi, queryProviders } from './operation-bindings.js';
import { instanceProviders } from './resources.js';
import { relationshipProviders } from './relationships.js';

export { Actions, Queries } from './operation-bindings.js';
export { Resources, type InstanceProps } from './resources.js';
export { Relationships, type RelationshipProps } from './relationships.js';
export type { OperationId, RequestFor, ResponseFor, Schemas } from './client.js';
export type * from './generated.js';
export type { AppleCredentials, AppleState };

export class Providers extends Provider.ProviderCollection<Providers>()('AppStoreConnect') {}

type AttributeKey<K extends keyof ResourceProps> = (typeof bindings)[K]['fields'][number]
  | (K extends 'App' ? 'bundleId' : never);

/** Apple may omit unset attributes in a response. Parent IDs are relationships. */
export type AppleAttributes<K extends keyof ResourceProps> = Omit<AppleState, 'attributes'> & {
  attributes: Partial<Pick<ResourceProps[K], AttributeKey<K> & keyof ResourceProps[K]>>;
};

type AppleResource<K extends keyof ResourceProps, Lookup = never> = Resource<
  `AppStoreConnect.${K}`, ResourceProps[K], AppleAttributes<K>, never, Providers, Lookup
>;

function resource<K extends keyof ResourceProps, Lookup = never>(name: K) {
  return Resource<AppleResource<K, Lookup>>(`AppStoreConnect.${name}`, {
    defaultRemovalPolicy: 'retain',
  });
}

/** Look up an existing app by bundle identifier, or adopt it to manage metadata. */
export const App = resource<'App', { bundleId: string }>('App');
/** Register a bundle identifier. Only its display name can change in place. */
export const BundleId = resource('BundleId');
/** Enable a capability that requires no additional settings. Pass the bundle's Apple ID. */
export const BundleIdCapability = resource('BundleIdCapability');
/** Manage one TestFlight group, not its builds or membership. */
export const BetaGroup = resource('BetaGroup');
/** Manage a locale on an app information record, not the app ID itself. */
export const AppInfoLocalization = resource('AppInfoLocalization');
/** Create a version without submitting it for review. */
export const AppStoreVersion = resource('AppStoreVersion');
/** Manage version-specific copy for one locale. */
export const AppStoreVersionLocalization = resource('AppStoreVersionLocalization');
/** Group auto-renewable subscriptions under an app. */
export const SubscriptionGroup = resource('SubscriptionGroup');
/** Manage a subscription product, not its prices or availability. */
export const Subscription = resource('Subscription');

function environmentCredentials(): AppleCredentials {
  function required(key: string) {
    const value = process.env[`APP_STORE_CONNECT_${key}`];
    if (!value) throw new Error(`Missing APP_STORE_CONNECT_${key}`);
    return value;
  }
  return { issuerId: required('ISSUER_ID'), keyId: required('KEY_ID'), privateKey: required('PRIVATE_KEY') };
}

/** Register all resources with one team key and one shared JWT cache. */
export function providers(credentials?: AppleCredentials) {
  return Layer.suspend(() => {
    const client = new AppleClient(credentials ?? environmentCredentials());
    const collection = Provider.collection([
      App, BundleId, BundleIdCapability, BetaGroup, AppInfoLocalization,
      AppStoreVersion, AppStoreVersionLocalization, SubscriptionGroup, Subscription,
    ]).pipe(Effect.map(service => {
      // Provider.collection's get() closes over this same map. Register the
      // generated families without building a thousand individual layers.
      Object.assign(service.providers, instanceProviders(client), relationshipProviders(client), queryProviders(client));
      return service;
    }));
    const resources = Layer.effect(Providers, collection).pipe(Layer.provide([
      Provider.succeed(App, lifecycle('App', client)),
      Provider.succeed(BundleId, lifecycle('BundleId', client)),
      Provider.succeed(BundleIdCapability, lifecycle('BundleIdCapability', client)),
      Provider.succeed(BetaGroup, lifecycle('BetaGroup', client)),
      Provider.succeed(AppInfoLocalization, lifecycle('AppInfoLocalization', client)),
      Provider.succeed(AppStoreVersion, lifecycle('AppStoreVersion', client)),
      Provider.succeed(AppStoreVersionLocalization, lifecycle('AppStoreVersionLocalization', client)),
      Provider.succeed(SubscriptionGroup, lifecycle('SubscriptionGroup', client)),
      Provider.succeed(Subscription, lifecycle('Subscription', client)),
    ]));
    return Layer.merge(resources, Layer.succeed(AppleApi, client));
  });
}
