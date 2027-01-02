import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect, Stream } from "effect";

import { AppleApi } from "../AppleApi.js";
import type { AppleClient, Schemas } from "../client.js";
import { unique } from "../Pagination.js";
import type { Providers } from "../Providers.js";
import { changes, fail, missing, validateIdentity } from "../ResourceState.js";

export type BundleIdCapabilityProps =
  Schemas["BundleIdCapabilityCreateRequest"]["data"]["attributes"] & { bundleId: string };
type CapabilityLookup = Pick<BundleIdCapabilityProps, "bundleId" | "capabilityType">;
type CapabilityAttributes = NonNullable<Schemas["BundleIdCapability"]["attributes"]> & {
  id: string;
  bundleId: string;
};

export type BundleIdCapability = Resource<
  "AppStoreConnect.BundleIdCapability",
  BundleIdCapabilityProps,
  CapabilityAttributes,
  never,
  Providers,
  CapabilityLookup
>;
const capabilityResource = Resource<BundleIdCapability>("AppStoreConnect.BundleIdCapability", {
  defaultRemovalPolicy: "retain",
});

export { capabilityResource as BundleIdCapability };

const toAttributes = Effect.fn(function* (
  record: Schemas["BundleIdCapability"],
  bundleId: string,
  expectedId?: string,
) {
  yield* validateIdentity(record, "bundleIdCapabilities", expectedId);
  return { ...record.attributes, id: record.id, bundleId };
});

// There is no capability GET by ID. Apple can reject the related endpoint even when include works.
const findCapability = Effect.fn(function* (
  client: AppleClient,
  { bundleId, capabilityType }: CapabilityLookup,
) {
  if (!bundleId || !capabilityType)
    return yield* fail("BundleIdCapability requires bundleId and capabilityType");
  const pages = yield* Stream.runCollect(
    client.pages("bundleIds_getCollection", {
      query: {
        "filter[id]": [bundleId],
        include: ["bundleIdCapabilities"],
        "limit[bundleIdCapabilities]": 50,
      },
    }),
  );
  const matches: Schemas["BundleIdCapability"][] = [];
  for (const page of pages) {
    const bundle = page.data.find((item) => item.id === bundleId);
    if (!bundle) continue;
    const relation = bundle.relationships?.bundleIdCapabilities;
    const refs = relation?.data;
    const paging = relation?.meta?.paging;
    if (
      !refs ||
      (paging?.nextCursor ?? "") !== "" ||
      (paging?.total !== undefined && paging.total > refs.length)
    ) {
      return yield* fail("Incomplete capability list for bundle " + bundleId);
    }
    for (const ref of refs) {
      const item = page.included?.find(
        (item) => item.type === "bundleIdCapabilities" && item.id === ref.id,
      );
      if (item?.type !== "bundleIdCapabilities" || !item.attributes?.capabilityType) {
        return yield* fail("Missing included capability " + ref.id);
      }
      if (item.attributes.capabilityType === capabilityType) matches.push(item);
    }
  }
  const match = yield* unique("BundleIdCapability", matches);
  return match ? yield* toAttributes(match, bundleId) : undefined;
});

const settingsPatch = Effect.fn(function* (
  props: BundleIdCapabilityProps,
  output: CapabilityAttributes,
) {
  if (props.bundleId !== output.bundleId || props.capabilityType !== output.capabilityType) {
    return yield* fail("Cannot change the bundle or capability type of BundleIdCapability");
  }
  return changes({ settings: props.settings }, output);
});

const createCapability = Effect.fn(function* (client: AppleClient, props: BundleIdCapabilityProps) {
  if (yield* findCapability(client, props))
    return yield* fail("BundleIdCapability already exists; review the plan and adopt it");
  const { bundleId, ...attributes } = props;
  const created = yield* client.call("bundleIdCapabilities_createInstance", {
    body: {
      data: {
        type: "bundleIdCapabilities",
        attributes,
        relationships: { bundleId: { data: { type: "bundleIds", id: bundleId } } },
      },
    },
  });
  return yield* toAttributes(created.data, bundleId);
});

export const BundleIdCapabilityProvider = () =>
  Provider.effect(
    capabilityResource,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id", "bundleId"],
          lookup: (props) => findCapability(client, props),
          read: Effect.fn(function* ({ olds, output }) {
            const live = yield* findCapability(client, olds);
            if (!live) return live;
            if (!output) return Unowned(live);
            if (live.id !== output.id)
              return yield* fail("BundleIdCapability now has a different Apple ID");
            return live;
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return yield* Effect.undefined;
            const patch = yield* settingsPatch(news, output);
            return { action: Object.keys(patch).length > 0 ? "update" : "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (!output) return yield* createCapability(client, news);
            const patch = yield* settingsPatch(news, output);
            if (Object.keys(patch).length === 0) return output;
            const { id } = output;
            const response = yield* client.call("bundleIdCapabilities_updateInstance", {
              path: { id },
              body: { data: { type: "bundleIdCapabilities", id, attributes: patch } },
            });
            return yield* toAttributes(response.data, news.bundleId, id);
          }),
          delete: ({ output }) =>
            client
              .call("bundleIdCapabilities_deleteInstance", { path: { id: output.id } })
              .pipe(Effect.catchTag("AppleHttpError", missing)),
        }) satisfies Provider.ProviderServiceInput<BundleIdCapability>,
    ),
  );
