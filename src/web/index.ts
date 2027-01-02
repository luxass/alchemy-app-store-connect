import { Interaction } from "alchemy/Interaction";
import * as Output from "alchemy/Output";
import * as Provider from "alchemy/Provider";
import { Config, Effect, Layer, Option } from "effect";

import { App, AppProvider } from "./apps/App.js";
import { appleProfile, applePrompts, registerAppleAuth } from "./auth/AppleAuth.js";
import { AppGroup, AppGroupProvider } from "./identifiers/AppGroup.js";
import {
  BundleIdAssignment,
  BundleIdAssignmentProvider,
} from "./identifiers/BundleIdAssignment.js";
import { ICloudContainer, ICloudContainerProvider } from "./identifiers/ICloudContainer.js";
import { ServiceId, ServiceIdProvider } from "./identifiers/ServiceId.js";
import { ServiceIdDomains, ServiceIdDomainsProvider } from "./identifiers/ServiceIdDomains.js";
import { WebsitePushId, WebsitePushIdProvider } from "./identifiers/WebsitePushId.js";
import { Key, KeyProvider } from "./keys/Key.js";
import type { KeyKind } from "./keys/Keys.js";
import { nativeOperations, type NativeOptions } from "./session/NativeSession.js";
import { AppleWebApi, AppleWebError, webClient, type WebOptions } from "./session/Session.js";

export { WebsitePushId };
export type { WebsitePushProps, WebsitePushRecord } from "./identifiers/WebsitePushApi.js";
export { AppleWebApi, AppleWebError, webClient, type WebOptions };
export type { AppTransferStatus } from "./apps/AppTransfer.js";
export type {
  AgreementsStatus,
  AgreementContractMessage,
  DeveloperAgreement,
} from "./agreements/Agreements.js";
export type { BusinessAgreement } from "./agreements/BusinessAgreements.js";
export type { AppProps, AppRecord, WebAccount } from "./Iris.js";
export type {
  BundleRecord,
  IdentifierKind,
  IdentifierProps,
  IdentifierRecord,
} from "./identifiers/Identifiers.js";
export { Key, type KeyAttributes } from "./keys/Key.js";
export type { KeyProps } from "./keys/KeyManagement.js";
export type { KeyKind, KeyRecord } from "./keys/Keys.js";
export type {
  AssignmentLookup,
  AssignmentProps,
  AssignmentSummary,
} from "./identifiers/Assignments.js";
export type { DomainProps, DomainRecord } from "./identifiers/DomainGraph.js";
export { AppGroup, BundleIdAssignment, ICloudContainer, ServiceId, ServiceIdDomains };

function lookupKey(kind: KeyKind) {
  return ({ id }: { id: string | Output.Output<string> }) =>
    Output.asOutput(id).pipe(
      Output.mapEffect((id: string) =>
        AppleWebApi.use((client) => client.findKey(kind, id)).pipe(
          Effect.flatMap((key) => (key ? Effect.succeed(key) : fail("No matching Apple key."))),
          Effect.orDie,
        ),
      ),
    );
}

export const AppTransfer = {
  lookup: ({ appId }: { appId: string | Output.Output<string> }) =>
    Output.asOutput(appId).pipe(
      Output.mapEffect((id: string) =>
        AppleWebApi.use((client) => client.getAppTransferStatus(id)).pipe(Effect.orDie),
      ),
    ),
};

export const BundleId = {
  lookup: ({
    identifier,
    platform,
  }: {
    identifier: string | Output.Output<string>;
    platform?: string;
  }) =>
    Output.asOutput(identifier).pipe(
      Output.mapEffect((value: string) =>
        AppleWebApi.use((client) => client.findBundleId(value, platform)).pipe(
          Effect.flatMap((bundle) =>
            bundle ? Effect.succeed(bundle) : fail("No matching Developer portal bundle ID."),
          ),
          Effect.orDie,
        ),
      ),
    ),
};

// Legal acceptance is not a resource lifecycle operation.
export const Agreements = {
  lookup: () =>
    Output.fromEffect(AppleWebApi.use((client) => client.getAgreementsStatus()).pipe(Effect.orDie)),
};
export const BusinessAgreements = {
  lookup: () =>
    Output.fromEffect(
      AppleWebApi.use((client) => client.listBusinessAgreements()).pipe(Effect.orDie),
    ),
};

export const ApnsKey = { lookup: lookupKey("apnsKey") };
export const SignInKey = { lookup: lookupKey("signInKey") };
export const ApiKey = { lookup: lookupKey("apiKey") };

export class Providers extends Provider.ProviderCollection<Providers>()("AppStoreConnect.Web") {}

export { App };
const fail = (message: string) => Effect.fail(new AppleWebError({ message }));
// The login wrapper supplies these values to its child process. An explicit configuration
// remains independent of ambient account and team settings.
const configuredWebClient = Effect.gen(function* () {
  const account = yield* Config.NonEmptyString("APPLE_ACCOUNT");
  const providerId = yield* Config.Int("APPLE_PROVIDER_ID");
  const teamId = yield* Config.String("APPLE_TEAM_ID").pipe(Config.withDefault(""));
  const socket = yield* Config.NonEmptyString("APPLE_WEB_SOCKET");
  if (
    !Number.isSafeInteger(providerId) ||
    providerId <= 0 ||
    (teamId && !/^[A-Z0-9]{10}$/u.test(teamId))
  ) {
    return yield* fail(
      "Check APPLE_PROVIDER_ID and APPLE_TEAM_ID against the confirmed web login.",
    );
  }
  return webClient({ account, providerId, teamId: teamId || undefined, socket });
});

export function providers(options?: WebOptions) {
  const session =
    options === undefined
      ? Layer.effect(AppleWebApi, configuredWebClient).pipe(Layer.orDie)
      : Layer.succeed(AppleWebApi, webClient(options));
  return resourceProviders(session);
}

export function integratedProviders(options?: NativeOptions) {
  const session = Effect.gen(function* () {
    const interaction = Option.getOrUndefined(yield* Effect.serviceOption(Interaction));
    const socket = yield* Config.String("APPLE_WEB_SOCKET").pipe(Config.withDefault(""));
    if (!options && socket) {
      yield* registerAppleAuth;
      return yield* configuredWebClient;
    }
    const email = yield* Config.String("APPLE_ACCOUNT").pipe(Config.withDefault(""));
    let selected: NativeOptions | undefined = options;
    if (!selected && !email) {
      selected = yield* appleProfile;
    } else {
      yield* registerAppleAuth;
      if (!selected) {
        const providerId = yield* Config.Int("APPLE_PROVIDER_ID");
        const teamId = yield* Config.String("APPLE_TEAM_ID").pipe(Config.withDefault(""));
        selected = { account: email, providerId, teamId: teamId || undefined };
      }
    }
    if (!selected) return webClient({ account: "", providerId: 0 });
    return webClient(selected, nativeOperations(selected, applePrompts(interaction)));
  });
  return resourceProviders(Layer.effect(AppleWebApi, session).pipe(Layer.orDie));
}

function resourceProviders(session: Layer.Layer<AppleWebApi>) {
  return Layer.effect(
    Providers,
    Provider.collection([
      App,
      AppGroup,
      Key,
      ServiceId,
      ServiceIdDomains,
      WebsitePushId,
      ICloudContainer,
      BundleIdAssignment,
    ]),
  ).pipe(
    Layer.provide([
      AppProvider(),
      AppGroupProvider(),
      KeyProvider(),
      ServiceIdProvider(),
      ServiceIdDomainsProvider(),
      WebsitePushIdProvider(),
      ICloudContainerProvider(),
      BundleIdAssignmentProvider(),
    ]),
    Layer.provideMerge(session),
  );
}
