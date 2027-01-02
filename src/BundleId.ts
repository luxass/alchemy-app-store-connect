import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import { AppleApi } from "./AppleApi.js";
import type { AppleClient, Schemas } from "./client.js";
import { records, unique } from "./Pagination.js";
import type { Providers } from "./Providers.js";
import { fail, missing, validateIdentity } from "./ResourceState.js";

export type BundleIdProps = Schemas["BundleIdCreateRequest"]["data"]["attributes"];
type BundleIdLookup = Pick<BundleIdProps, "identifier">;
type BundleIdAttributes = NonNullable<Schemas["BundleId"]["attributes"]> & { id: string };

export type BundleId = Resource<
  "AppStoreConnect.BundleId",
  BundleIdProps,
  BundleIdAttributes,
  never,
  Providers,
  BundleIdLookup
>;
export const BundleId = Resource<BundleId>("AppStoreConnect.BundleId", {
  defaultRemovalPolicy: "retain",
});

const toAttributes = Effect.fn(function* (record: Schemas["BundleId"], expectedId?: string) {
  yield* validateIdentity(record, "bundleIds", expectedId);
  return { ...record.attributes, id: record.id };
});

const findBundle = Effect.fn(function* (client: AppleClient, { identifier }: BundleIdLookup) {
  if (!identifier) return yield* fail("BundleId requires identifier");
  const bundles = yield* records(
    client.pages("bundleIds_getCollection", { query: { "filter[identifier]": [identifier] } }),
  );
  const bundle = yield* unique(
    "BundleId",
    bundles.filter((bundle) => bundle.attributes?.identifier === identifier),
  );
  return bundle ? yield* toAttributes(bundle) : undefined;
});

const checkBundle = Effect.fn(function* (
  props: BundleIdProps,
  output?: BundleIdAttributes,
  olds?: BundleIdProps,
) {
  if (!props.identifier || !props.name || !props.platform)
    return yield* fail("BundleId requires identifier, name and platform");
  if (!output) return undefined;
  // Apple returns UNIVERSAL even when the create request specifies IOS or MAC_OS.
  // Check input edits separately because both requests can produce the same output.
  const platformChanged = olds !== undefined && olds.platform !== props.platform;
  const normalized =
    output.platform === "UNIVERSAL" && (props.platform === "IOS" || props.platform === "MAC_OS");
  if (platformChanged || (!normalized && props.platform !== output.platform))
    return yield* fail("Cannot change BundleId.platform");
  for (const key of ["identifier", "seedId"] as const) {
    if (props[key] !== undefined && props[key] !== output[key]) {
      return yield* fail("Cannot change BundleId." + key);
    }
  }
  return undefined;
});

export const BundleIdProvider = () =>
  Provider.effect(
    BundleId,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id"],
          lookup: (props) => findBundle(client, props),
          read: Effect.fn(function* ({ olds, output }) {
            if (output) {
              const response = yield* client
                .call("bundleIds_getInstance", { path: { id: output.id } })
                .pipe(Effect.catchTag("AppleHttpError", missing));
              if (response) return yield* toAttributes(response.data, output.id);
            }
            const match = yield* findBundle(client, olds);
            if (!match) return undefined;
            if (output) return yield* fail("BundleId now has a different Apple ID");
            return Unowned(match);
          }),
          diff: Effect.fn(function* ({ news, output, olds }) {
            if (!isResolved(news)) return undefined;
            yield* checkBundle(news, output, olds);
            if (output) return { action: news.name === output.name ? "noop" : "update" } as const;
            return undefined;
          }),
          reconcile: Effect.fn(function* ({ news, output, olds }) {
            yield* checkBundle(news, output, olds);
            if (!output) {
              if (yield* findBundle(client, news))
                return yield* fail("BundleId already exists; review the plan and adopt it");
              const created = yield* client.call("bundleIds_createInstance", {
                body: { data: { type: "bundleIds", attributes: news } },
              });
              return yield* toAttributes(created.data);
            }
            if (output.name === news.name) return output;
            const { id } = output;
            const response = yield* client.call("bundleIds_updateInstance", {
              path: { id },
              body: { data: { type: "bundleIds", id, attributes: { name: news.name } } },
            });
            return yield* toAttributes(response.data, id);
          }),
          delete: ({ output }) =>
            client
              .call("bundleIds_deleteInstance", { path: { id: output.id } })
              .pipe(Effect.catchTag("AppleHttpError", missing)),
        }) satisfies Provider.ProviderServiceInput<BundleId>,
    ),
  );
