import * as Provider from "alchemy/Provider";
import { Layer } from "effect";

import { App, AppProvider } from "./App.js";
import { AppleApi, configuredClient } from "./AppleApi.js";
import { AppPreviewSet, AppPreviewSetProvider } from "./AppPreviewSet.js";
import { AppScreenshotSet, AppScreenshotSetProvider } from "./AppScreenshotSet.js";
import { BetaGroup, BetaGroupProvider } from "./BetaGroup.js";
import { BundleId, BundleIdProvider } from "./BundleId.js";
import { BundleIdCapability, BundleIdCapabilityProvider } from "./BundleIdCapability.js";
import { AppleClient, type AppleCredentials } from "./client.js";
import * as Generated from "./generated/Providers.js";
import { integratedProviders } from "./web/index.js";
import type { NativeOptions } from "./web/NativeSession.js";

export interface AppleProviderOptions {
  credentials?: AppleCredentials | AppleClient;
  login?: NativeOptions;
}

export class Providers extends Provider.ProviderCollection<Providers>()("AppStoreConnect") {}

export function providers(input?: AppleCredentials | AppleClient | AppleProviderOptions) {
  const options =
    input instanceof AppleClient || (input && "type" in input) ? { credentials: input } : input;
  const credentials = options?.credentials;
  const client =
    credentials === undefined
      ? Layer.effect(AppleApi, configuredClient).pipe(Layer.orDie)
      : Layer.succeed(
          AppleApi,
          credentials instanceof AppleClient ? credentials : new AppleClient(credentials),
        );

  return Layer.effect(
    Providers,
    Provider.collection([
      App,
      BundleId,
      BundleIdCapability,
      BetaGroup,
      AppPreviewSet,
      AppScreenshotSet,
      ...Generated.resources,
    ]),
  ).pipe(
    Layer.provide([
      AppProvider(),
      BundleIdProvider(),
      BundleIdCapabilityProvider(),
      BetaGroupProvider(),
      AppPreviewSetProvider(),
      AppScreenshotSetProvider(),
      ...Generated.providers(),
    ]),
    Layer.provideMerge(client),
    Layer.merge(integratedProviders(options?.login)),
  );
}
