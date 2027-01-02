import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect, Stream } from "effect";

import { AppleApi } from "../AppleApi.js";
import type { AppleClient, Schemas } from "../client.js";
import { linkageIds, unique } from "../Pagination.js";
import type { Providers } from "../Providers.js";
import { fail, missing, validateIdentity } from "../ResourceState.js";

const localizations = {
  appStoreVersionLocalizations: "appStoreVersionLocalization",
  appCustomProductPageLocalizations: "appCustomProductPageLocalization",
  appStoreVersionExperimentTreatmentLocalizations: "appStoreVersionExperimentTreatmentLocalization",
} as const;

type Parent = { parentType: keyof typeof localizations; parentId: string };
type Display = Schemas["AppPreviewSetCreateRequest"]["data"]["attributes"];
export type AppPreviewSetProps = Parent & Display;
type Lookup = { id: string } | AppPreviewSetProps;
type Attributes = { id: string } & Display & Partial<Parent>;

export type AppPreviewSet = Resource<
  "AppStoreConnect.AppPreviewSet",
  AppPreviewSetProps,
  Attributes,
  never,
  Providers,
  Lookup
>;
const previewSetResource = Resource<AppPreviewSet>("AppStoreConnect.AppPreviewSet", {
  defaultRemovalPolicy: "retain",
});

export { previewSetResource as AppPreviewSet };

const toAttributes = Effect.fn(function* (
  record: Schemas["AppPreviewSet"],
  parent?: Parent,
  expectedId?: string,
) {
  yield* validateIdentity(record, "appPreviewSets", expectedId);
  const previewType = record.attributes?.previewType;
  if (!previewType) return yield* fail("Missing AppPreviewSet previewType");
  let localization = parent;
  for (const key of Object.values(localizations)) {
    const ref = record.relationships?.[key]?.data;
    if (!ref) continue;
    if (
      typeof ref.id !== "string" ||
      !ref.id ||
      localizations[ref.type] !== key ||
      (localization && (ref.type !== localization.parentType || ref.id !== localization.parentId))
    ) {
      return yield* fail("Unexpected AppPreviewSet localization");
    }
    localization = { parentType: ref.type, parentId: ref.id };
  }
  return {
    id: record.id,
    previewType,
    parentType: localization?.parentType,
    parentId: localization?.parentId,
  };
});

const findPreviewSet = Effect.fn(function* (client: AppleClient, props: AppPreviewSetProps) {
  const { parentType, parentId, previewType } = props;
  if (
    !Object.hasOwn(localizations, parentType) ||
    typeof parentId !== "string" ||
    !parentId ||
    !previewType
  ) {
    return yield* fail("AppPreviewSet requires a localization parent and previewType");
  }
  const pages = yield* Stream.runCollect(
    client.pages(`${parentType}_appPreviewSets_getToManyRelated`, {
      path: { id: parentId },
      query: { "filter[previewType]": [previewType] },
    }),
  );
  // Even an empty response needs a verified total before it can authorize creation.
  if (!Number.isSafeInteger(pages[0]?.meta?.paging?.total))
    return yield* fail("Missing AppPreviewSet paging total");
  yield* linkageIds(Stream.fromIterable(pages), "appPreviewSets", "AppPreviewSet");
  const matches: Attributes[] = [];
  for (const page of pages) {
    for (const record of page.data) {
      const set = yield* toAttributes(record, props);
      if (set.previewType === previewType) matches.push(set);
    }
  }
  return yield* unique("AppPreviewSet", matches);
});

function checkPreviewSet(props: AppPreviewSetProps, output: Attributes) {
  if (
    props.parentType !== output.parentType ||
    props.parentId !== output.parentId ||
    props.previewType !== output.previewType
  ) {
    return fail("Cannot change AppPreviewSet localization or previewType");
  }
  return Effect.void;
}

const createPreviewSet = Effect.fn(function* (client: AppleClient, props: AppPreviewSetProps) {
  if (yield* findPreviewSet(client, props))
    return yield* fail("AppPreviewSet already exists; review the plan and adopt it");
  const { parentType, parentId, previewType } = props;
  const created = yield* client.call("appPreviewSets_createInstance", {
    body: {
      data: {
        type: "appPreviewSets",
        attributes: { previewType },
        relationships: {
          [localizations[parentType]]: { data: { type: parentType, id: parentId } },
        },
      },
    },
  });
  const set = yield* toAttributes(created.data, props);
  yield* checkPreviewSet(props, set);
  return set;
});

export const AppPreviewSetProvider = () =>
  Provider.effect(
    previewSetResource,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id", "parentType", "parentId", "previewType"],
          nuke: { skip: true },
          lookup: Effect.fn(function* (props) {
            if (!("id" in props)) return yield* findPreviewSet(client, props);
            const response = yield* client
              .call("appPreviewSets_getInstance", {
                path: { id: props.id },
                query: { include: Object.values(localizations) },
              })
              .pipe(Effect.catchTag("AppleHttpError", missing));
            return response ? yield* toAttributes(response.data, undefined, props.id) : undefined;
          }),
          read: Effect.fn(function* ({ olds, output }) {
            const live = yield* findPreviewSet(client, olds);
            if (!output) return live && Unowned(live);
            yield* checkPreviewSet(olds, output);
            if (live?.id !== output.id)
              return yield* fail("AppPreviewSet is missing or has a different Apple ID");
            return live;
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return yield* Effect.undefined;
            yield* checkPreviewSet(news, output);
            return { action: "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (!output) return yield* createPreviewSet(client, news);
            yield* checkPreviewSet(news, output);
            return output;
          }),
          delete: () => fail("Retain AppPreviewSet to protect its previews"),
        }) satisfies Provider.ProviderServiceInput<AppPreviewSet>,
    ),
  );
