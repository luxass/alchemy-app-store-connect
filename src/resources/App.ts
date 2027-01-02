import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import { AppleApi } from "../AppleApi.js";
import type { AppleClient, Schemas } from "../client.js";
import { records, unique } from "../Pagination.js";
import type { Providers } from "../Providers.js";
import { changes, fail, missing, validateIdentity } from "../ResourceState.js";

type AppLookup = { bundleId: string };
export type AppProps = Omit<
  NonNullable<Schemas["AppUpdateRequest"]["data"]["attributes"]>,
  "bundleId"
> &
  AppLookup;
type AppAttributes = NonNullable<Schemas["App"]["attributes"]> & { id: string };

export type App = Resource<
  "AppStoreConnect.App",
  AppProps,
  AppAttributes,
  never,
  Providers,
  AppLookup
>;
const appResource = Resource<App>("AppStoreConnect.App", { defaultRemovalPolicy: "retain" });
export { appResource as App };

const toAttributes = Effect.fn(function* (record: Schemas["App"], expectedId?: string) {
  yield* validateIdentity(record, "apps", expectedId);
  return { ...record.attributes, id: record.id };
});

const findApp = Effect.fn(function* (client: AppleClient, { bundleId }: AppLookup) {
  if (!bundleId) return yield* fail("App requires bundleId");
  const apps = yield* records(
    client.pages("apps_getCollection", { query: { "filter[bundleId]": [bundleId] } }),
  );
  const app = yield* unique(
    "App",
    apps.filter((app) => app.attributes?.bundleId === bundleId),
  );
  return app ? yield* toAttributes(app) : undefined;
});

const appPatch = Effect.fn(function* (
  { bundleId, ...attributes }: AppProps,
  output: AppAttributes,
) {
  if (output.bundleId !== bundleId) return yield* fail("Cannot change App.bundleId");
  return changes(attributes, output);
});

export const AppProvider = () =>
  Provider.effect(
    appResource,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id"],
          nuke: { skip: true },
          lookup: (props) => findApp(client, props),
          read: Effect.fn(function* ({ olds, output }) {
            if (output) {
              const response = yield* client
                .call("apps_getInstance", { path: { id: output.id } })
                .pipe(Effect.catchTag("AppleHttpError", missing));
              if (response) return yield* toAttributes(response.data, output.id);
            }
            const match = yield* findApp(client, olds);
            if (!match) return match;
            if (output) return yield* fail("App now has a different Apple ID");
            return Unowned(match);
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return yield* Effect.undefined;
            const patch = yield* appPatch(news, output);
            return { action: Object.keys(patch).length > 0 ? "update" : "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (!output)
              return yield* fail(
                "Create the app in App Store Connect and adopt it before managing metadata",
              );
            const attributes = yield* appPatch(news, output);
            if (Object.keys(attributes).length === 0) return output;
            const { id } = output;
            const response = yield* client.call("apps_updateInstance", {
              path: { id },
              body: { data: { type: "apps", id, attributes } },
            });
            return yield* toAttributes(response.data, id);
          }),
          delete: () => fail("The public API does not support deleting apps"),
        }) satisfies Provider.ProviderServiceInput<App>,
    ),
  );
