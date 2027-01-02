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

export type BetaGroupProps = Schemas["BetaGroupCreateRequest"]["data"]["attributes"] & {
  appId: string;
};
type BetaGroupLookup = Pick<BetaGroupProps, "appId" | "name">;
type BetaGroupAttributes = NonNullable<Schemas["BetaGroup"]["attributes"]> & {
  id: string;
  appId: string;
};

export type BetaGroup = Resource<
  "AppStoreConnect.BetaGroup",
  BetaGroupProps,
  BetaGroupAttributes,
  never,
  Providers,
  BetaGroupLookup
>;
const betaGroupResource = Resource<BetaGroup>("AppStoreConnect.BetaGroup", {
  defaultRemovalPolicy: "retain",
});

export { betaGroupResource as BetaGroup };

const toAttributes = Effect.fn(function* (
  record: Schemas["BetaGroup"],
  appId: string,
  expectedId?: string,
) {
  yield* validateIdentity(record, "betaGroups", expectedId);
  return { ...record.attributes, id: record.id, appId };
});

const findGroup = Effect.fn(function* (client: AppleClient, { appId, name }: BetaGroupLookup) {
  if (!appId || !name) return yield* fail("BetaGroup requires appId and name");
  const groups = yield* records(
    client.pages("apps_betaGroups_getToManyRelated", { path: { id: appId } }),
  );
  const group = yield* unique(
    "BetaGroup",
    groups.filter((group) => group.attributes?.name === name),
  );
  return group ? yield* toAttributes(group, appId) : undefined;
});

const groupPatch = Effect.fn(function* (props: BetaGroupProps, output: BetaGroupAttributes) {
  const { appId, isInternalGroup, hasAccessToAllBuilds, ...mutable } = props;
  if (appId !== output.appId) return yield* fail("Cannot change the parent app of BetaGroup");
  if (!props.name) return yield* fail("BetaGroup requires name");
  if (isInternalGroup !== undefined && isInternalGroup !== output.isInternalGroup) {
    return yield* fail("Cannot change BetaGroup.isInternalGroup");
  }
  if (hasAccessToAllBuilds !== undefined && hasAccessToAllBuilds !== output.hasAccessToAllBuilds) {
    return yield* fail("Cannot change BetaGroup.hasAccessToAllBuilds");
  }
  return changes(mutable, output);
});

const createGroup = Effect.fn(function* (client: AppleClient, props: BetaGroupProps) {
  if (yield* findGroup(client, props))
    return yield* fail("BetaGroup already exists; review the plan and adopt it");
  const { appId, ...attributes } = props;
  const created = yield* client.call("betaGroups_createInstance", {
    body: {
      data: {
        type: "betaGroups",
        attributes,
        relationships: { app: { data: { type: "apps", id: appId } } },
      },
    },
  });
  return yield* toAttributes(created.data, appId);
});

export const BetaGroupProvider = () =>
  Provider.effect(
    betaGroupResource,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id", "appId"],
          lookup: (props) => findGroup(client, props),
          read: Effect.fn(function* ({ olds, output }) {
            if (output) {
              const response = yield* client
                .call("betaGroups_getInstance", { path: { id: output.id } })
                .pipe(Effect.catchTag("AppleHttpError", missing));
              if (response) return yield* toAttributes(response.data, output.appId, output.id);
            }
            const match = yield* findGroup(client, olds);
            if (!match) return match;
            if (output) return yield* fail("BetaGroup now has a different Apple ID");
            return Unowned(match);
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return yield* Effect.undefined;
            const patch = yield* groupPatch(news, output);
            return { action: Object.keys(patch).length > 0 ? "update" : "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (!output) return yield* createGroup(client, news);
            const patch = yield* groupPatch(news, output);
            if (Object.keys(patch).length === 0) return output;
            const { id } = output;
            const response = yield* client.call("betaGroups_updateInstance", {
              path: { id },
              body: { data: { type: "betaGroups", id, attributes: patch } },
            });
            return yield* toAttributes(response.data, news.appId, id);
          }),
          delete: ({ output }) =>
            client
              .call("betaGroups_deleteInstance", { path: { id: output.id } })
              .pipe(Effect.catchTag("AppleHttpError", missing)),
        }) satisfies Provider.ProviderServiceInput<BetaGroup>,
    ),
  );
