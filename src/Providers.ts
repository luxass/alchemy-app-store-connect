import * as Provider from "alchemy/Provider";
import { Layer } from "effect";

import { AppleApi, configuredClient } from "./AppleApi.js";
import { AppleClient, type AppleCredentials } from "./client.js";
import * as Generated from "./generated/Providers.js";
import { App, AppProvider } from "./resources/App.js";
import { AppPreviewSet, AppPreviewSetProvider } from "./resources/AppPreviewSet.js";
import { AppScreenshotSet, AppScreenshotSetProvider } from "./resources/AppScreenshotSet.js";
import { BetaGroup, BetaGroupProvider } from "./resources/BetaGroup.js";
import { BundleId, BundleIdProvider } from "./resources/BundleId.js";
import { BundleIdCapability, BundleIdCapabilityProvider } from "./resources/BundleIdCapability.js";
import { integratedProviders } from "./web/index.js";
import type { NativeOptions } from "./web/session/NativeSession.js";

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
