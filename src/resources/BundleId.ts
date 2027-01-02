import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import { AppleApi } from "../AppleApi.js";
import type { AppleClient, AppleHttpError, Schemas } from "../client.js";
import { records, unique } from "../Pagination.js";
import type { Providers } from "../Providers.js";
import { type AppleResourceError, fail, missing, validateIdentity } from "../ResourceState.js";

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
const bundleIdResource = Resource<BundleId>("AppStoreConnect.BundleId", {
  defaultRemovalPolicy: "retain",
});

export { bundleIdResource as BundleId };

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

function checkBundle(props: BundleIdProps, output?: BundleIdAttributes, olds?: BundleIdProps) {
  if (!props.identifier || !props.name || !props.platform)
    return fail("BundleId requires identifier, name and platform");
  if (!output) return Effect.void;
  // Apple returns UNIVERSAL even when the create request specifies IOS or MAC_OS.
  // Check input edits separately because both requests can produce the same output.
  const platformChanged = olds !== undefined && olds.platform !== props.platform;
  const normalized =
    output.platform === "UNIVERSAL" && (props.platform === "IOS" || props.platform === "MAC_OS");
  if (platformChanged || (!normalized && props.platform !== output.platform))
    return fail("Cannot change BundleId.platform");
  for (const key of ["identifier", "seedId"] as const) {
    if (props[key] !== undefined && props[key] !== output[key]) {
      return fail("Cannot change BundleId." + key);
    }
  }
  return Effect.void;
}

const createBundle = Effect.fn(function* (client: AppleClient, props: BundleIdProps) {
  if (yield* findBundle(client, props))
    return yield* fail("BundleId already exists; review the plan and adopt it");
  const created = yield* client.call("bundleIds_createInstance", {
    body: { data: { type: "bundleIds", attributes: props } },
  });
  return yield* toAttributes(created.data);
});

// Bundle deletion sends only an ID. Limit diagnostics to short, single-line Apple
// explanations of this conflict; never print the response body or request headers.
function bundleDeletionError(
  error: AppleHttpError,
): Effect.Effect<void, AppleHttpError | AppleResourceError> {
  if (error.status !== 409) return missing(error);
  const detail = error.errors[0]?.detail;
  if (
    typeof detail !== "string" ||
    !/^[\p{L}\p{N} .,'“”’"()_:;-]{1,400}$/u.test(detail) ||
    !/\b(?:app|apps|bundle|identifier|capability|profile|deleted|removed)\b/iu.test(detail) ||
    /\b(?:authorization|bearer|cookie|secret|password|token|key|session|credential)\b|[\w-]{40}/iu.test(
      detail,
    )
  )
    return Effect.fail(error);
  return fail(`${error.message}: ${detail.trim()}`);
}

export const BundleIdProvider = () =>
  Provider.effect(
    bundleIdResource,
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
            if (!match) return match;
            if (output) return yield* fail("BundleId now has a different Apple ID");
            return Unowned(match);
          }),
          diff: Effect.fn(function* ({ news, output, olds }) {
            if (!isResolved(news)) return yield* Effect.undefined;
            yield* checkBundle(news, output, olds);
            return output
              ? ({ action: news.name === output.name ? "noop" : "update" } as const)
              : undefined;
          }),
          reconcile: Effect.fn(function* ({ news, output, olds }) {
            yield* checkBundle(news, output, olds);
            if (!output) return yield* createBundle(client, news);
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
              .pipe(Effect.catchTag("AppleHttpError", bundleDeletionError)),
        }) satisfies Provider.ProviderServiceInput<BundleId>,
    ),
  );
