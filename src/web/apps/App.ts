import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "../index.js";
import { AppleWebApi, AppleWebError } from "../session/Session.js";
import type { AppProps, AppRecord } from "./IrisApps.js";

// Only creation records ownership. A lookup or adoption must never grant removal rights.
export type App = Resource<
  "AppStoreConnect.Web.App",
  AppProps,
  AppRecord & { createdByProviderId?: number },
  never,
  Providers,
  Pick<AppProps, "bundleId">
>;
const AppResource = Resource<App>("AppStoreConnect.Web.App", { defaultRemovalPolicy: "retain" });
export { AppResource as App };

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

export const AppProvider = () =>
  Provider.effect(
    AppResource,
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
            if (output && isResolved(news)) {
              yield* validateApp(news, output, olds);
              return { action: "noop" } as const;
            }
            return yield* Effect.void;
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
            force === true
              ? fail("Account-wide removal of App Store Connect apps is disabled.")
              : client.removeApp(output, olds, output.createdByProviderId),
        }) satisfies Provider.ProviderServiceInput<App>,
    ),
  );
