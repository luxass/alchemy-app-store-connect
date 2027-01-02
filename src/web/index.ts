import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import { Interaction } from "alchemy/Interaction";
import * as Output from "alchemy/Output";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Config, Effect, Layer, Option } from "effect";

import { AppGroup, AppGroupProvider } from "./AppGroup.js";
import { appleProfile, applePrompts, registerAppleAuth } from "./AppleAuth.js";
import { BundleIdAssignment, BundleIdAssignmentProvider } from "./BundleIdAssignment.js";
import { ICloudContainer, ICloudContainerProvider } from "./ICloudContainer.js";
import type { AppProps, AppRecord } from "./Iris.js";
import { Key, KeyProvider } from "./Key.js";
import type { KeyKind } from "./Keys.js";
import { nativeOperations, type NativeOptions } from "./NativeSession.js";
import { ServiceId, ServiceIdProvider } from "./ServiceId.js";
import { ServiceIdDomains, ServiceIdDomainsProvider } from "./ServiceIdDomains.js";
import { AppleWebApi, AppleWebError, webClient, type WebOptions } from "./Session.js";
import { WebsitePushId, WebsitePushIdProvider } from "./WebsitePushId.js";

export { WebsitePushId };
export type { WebsitePushProps, WebsitePushRecord } from "./WebsitePushApi.js";
export { AppleWebApi, AppleWebError, webClient, type WebOptions };
export type { AppTransferStatus } from "./AppTransfer.js";
export type {
  AgreementsStatus,
  AgreementContractMessage,
  DeveloperAgreement,
} from "./Agreements.js";
export type { BusinessAgreement } from "./BusinessAgreements.js";
export type { AppProps, AppRecord, WebAccount } from "./Iris.js";
export type {
  BundleRecord,
  IdentifierKind,
  IdentifierProps,
  IdentifierRecord,
} from "./Identifiers.js";
export { Key, type KeyAttributes } from "./Key.js";
export type { KeyProps } from "./KeyManagement.js";
export type { KeyKind, KeyRecord } from "./Keys.js";
export type { AssignmentLookup, AssignmentProps, AssignmentSummary } from "./Assignments.js";
export type { DomainProps, DomainRecord } from "./DomainGraph.js";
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

// Only creation records ownership. A lookup or adoption must never grant removal rights.
export type App = Resource<
  "AppStoreConnect.Web.App",
  AppProps,
  AppRecord & { createdByProviderId?: number },
  never,
  Providers,
  Pick<AppProps, "bundleId">
>;
export const App = Resource<App>("AppStoreConnect.Web.App", { defaultRemovalPolicy: "retain" });

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));
function validateApp(news: AppProps, output: AppRecord, olds?: AppProps) {
  if (news.bundleId !== output.bundleId || news.sku !== output.sku)
    return fail("Cannot change app bundle ID or SKU.");
  if (
    olds &&
    (["name", "primaryLocale", "platform", "versionString", "companyName"] as const).some(
      (key) => news[key] !== olds[key],
    )
  ) {
    return fail(
      "Web.App accepts creation settings only. Use public resources for subsequent changes.",
    );
  }
  return Effect.void;
}

const AppProvider = () =>
  Provider.effect(
    App,
    Effect.map(
      AppleWebApi,
      (client) =>
        ({
          stables: ["id", "bundleId", "sku"],
          nuke: { skip: true },
          lookup: ({ bundleId }) => client.findApp(bundleId),
          read: Effect.fn(function* ({ olds, output }) {
            if (output) {
              const app = yield* client.getApp(output.id);
              if (app.bundleId !== output.bundleId || app.sku !== output.sku)
                return yield* fail("Apple app identity changed.");
              return { ...app, createdByProviderId: output.createdByProviderId };
            }
            const match = yield* client.findApp(olds.bundleId);
            return match ? Unowned(match) : undefined;
          }),
          diff: Effect.fn(function* ({ news, olds, output }) {
            if (!output || !isResolved(news)) return undefined;
            yield* validateApp(news, output, olds);
            return { action: "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, olds, output }) {
            if (!output) {
              const app = yield* client.createApp(news);
              return { ...app, createdByProviderId: client.providerId };
            }
            yield* validateApp(news, output, olds);
            return output;
          }),
          delete: ({ olds, output, force }) =>
            force
              ? fail("Account-wide removal of App Store Connect apps is disabled.")
              : client.removeApp(output, olds, output.createdByProviderId),
        }) satisfies Provider.ProviderServiceInput<App>,
    ),
  );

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
    (teamId && !/^[A-Z0-9]{10}$/.test(teamId))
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
