import * as Provider from 'alchemy/Provider';
import { Layer } from 'effect';
import { App, AppProvider } from './App.js';
import { AppleApi, configuredClient } from './AppleApi.js';
import { BetaGroup, BetaGroupProvider } from './BetaGroup.js';
import { BundleId, BundleIdProvider } from './BundleId.js';
import { BundleIdCapability, BundleIdCapabilityProvider } from './BundleIdCapability.js';
import { AppleClient, type AppleCredentials } from './client.js';
import * as Generated from './generated/Providers.js';

export class Providers extends Provider.ProviderCollection<Providers>()('AppStoreConnect') {}

export function providers(credentials?: AppleCredentials | AppleClient) {
  const client = credentials === undefined
    ? Layer.effect(AppleApi, configuredClient).pipe(Layer.orDie)
    : Layer.succeed(AppleApi, credentials instanceof AppleClient ? credentials : new AppleClient(credentials));

  return Layer.effect(Providers, Provider.collection([
    App, BundleId, BundleIdCapability, BetaGroup, ...Generated.resources,
  ])).pipe(
    Layer.provide([
      AppProvider(), BundleIdProvider(), BundleIdCapabilityProvider(), BetaGroupProvider(),
      ...Generated.providers(),
    ]),
    Layer.provideMerge(client),
  );
}
