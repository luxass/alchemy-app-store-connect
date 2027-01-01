import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect, Stream } from "effect";

import { AppleApi } from "./AppleApi.js";
import type { AppleClient, Schemas } from "./client.js";
import { linkageIds, unique } from "./Pagination.js";
import type { Providers } from "./Providers.js";
import { fail, missing, validateIdentity } from "./ResourceState.js";

const localizations = {
  appStoreVersionLocalizations: "appStoreVersionLocalization",
  appCustomProductPageLocalizations: "appCustomProductPageLocalization",
  appStoreVersionExperimentTreatmentLocalizations: "appStoreVersionExperimentTreatmentLocalization",
} as const;

type Parent = { parentType: keyof typeof localizations; parentId: string };
type Display = Schemas["AppScreenshotSetCreateRequest"]["data"]["attributes"];
export type AppScreenshotSetProps = Parent & Display;
type Lookup = { id: string } | AppScreenshotSetProps;
type Attributes = { id: string } & Display & Partial<Parent>;

export type AppScreenshotSet = Resource<
  "AppStoreConnect.AppScreenshotSet",
  AppScreenshotSetProps,
  Attributes,
  never,
  Providers,
  Lookup
>;
export const AppScreenshotSet = Resource<AppScreenshotSet>("AppStoreConnect.AppScreenshotSet", {
  defaultRemovalPolicy: "retain",
});

const toAttributes = Effect.fn(function* (
  record: Schemas["AppScreenshotSet"],
  parent?: Parent,
  expectedId?: string,
) {
  yield* validateIdentity(record, "appScreenshotSets", expectedId);
  const screenshotDisplayType = record.attributes?.screenshotDisplayType;
  if (!screenshotDisplayType) return yield* fail("Missing AppScreenshotSet screenshotDisplayType");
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
      return yield* fail("Unexpected AppScreenshotSet localization");
    }
    localization = { parentType: ref.type, parentId: ref.id };
  }
  return {
    id: record.id,
    screenshotDisplayType,
    parentType: localization?.parentType,
    parentId: localization?.parentId,
  };
});

const findScreenshotSet = Effect.fn(function* (client: AppleClient, props: AppScreenshotSetProps) {
  const { parentType, parentId, screenshotDisplayType } = props;
  if (
    !Object.hasOwn(localizations, parentType) ||
    typeof parentId !== "string" ||
    !parentId ||
    !screenshotDisplayType
  ) {
    return yield* fail("AppScreenshotSet requires a localization parent and screenshotDisplayType");
  }
  const pages = yield* Stream.runCollect(
    client.pages(`${parentType}_appScreenshotSets_getToManyRelated`, {
      path: { id: parentId },
      query: { "filter[screenshotDisplayType]": [screenshotDisplayType] },
    }),
  );
  // Even an empty response needs a verified total before it can authorize creation.
  if (!Number.isSafeInteger(pages[0]?.meta?.paging?.total))
    return yield* fail("Missing AppScreenshotSet paging total");
  yield* linkageIds(Stream.fromIterable(pages), "appScreenshotSets", "AppScreenshotSet");
  const matches: Attributes[] = [];
  for (const page of pages) {
    for (const record of page.data) {
      const set = yield* toAttributes(record, props);
      if (set.screenshotDisplayType === screenshotDisplayType) matches.push(set);
    }
  }
  return yield* unique("AppScreenshotSet", matches);
});

function checkScreenshotSet(props: AppScreenshotSetProps, output: Attributes) {
  if (
    props.parentType !== output.parentType ||
    props.parentId !== output.parentId ||
    props.screenshotDisplayType !== output.screenshotDisplayType
  ) {
    return fail("Cannot change AppScreenshotSet localization or screenshotDisplayType");
  }
  return Effect.void;
}

export const AppScreenshotSetProvider = () =>
  Provider.effect(
    AppScreenshotSet,
    Effect.map(
      AppleApi,
      (client) =>
        ({
          stables: ["id", "parentType", "parentId", "screenshotDisplayType"],
          nuke: { skip: true },
          lookup: Effect.fn(function* (props) {
            if (!("id" in props)) return yield* findScreenshotSet(client, props);
            const response = yield* client
              .call("appScreenshotSets_getInstance", {
                path: { id: props.id },
                query: { include: Object.values(localizations) },
              })
              .pipe(Effect.catchTag("AppleHttpError", missing));
            return response ? yield* toAttributes(response.data, undefined, props.id) : undefined;
          }),
          read: Effect.fn(function* ({ olds, output }) {
            const live = yield* findScreenshotSet(client, olds);
            if (!output) return live && Unowned(live);
            yield* checkScreenshotSet(olds, output);
            if (live?.id !== output.id)
              return yield* fail("AppScreenshotSet is missing or has a different Apple ID");
            return live;
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return undefined;
            yield* checkScreenshotSet(news, output);
            return { action: "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (output) {
              yield* checkScreenshotSet(news, output);
              return output;
            }
            if (yield* findScreenshotSet(client, news))
              return yield* fail("AppScreenshotSet already exists; review the plan and adopt it");
            const { parentType, parentId, screenshotDisplayType } = news;
            const created = yield* client.call("appScreenshotSets_createInstance", {
              body: {
                data: {
                  type: "appScreenshotSets",
                  attributes: { screenshotDisplayType },
                  relationships: {
                    [localizations[parentType]]: { data: { type: parentType, id: parentId } },
                  },
                },
              },
            });
            const set = yield* toAttributes(created.data, news);
            yield* checkScreenshotSet(news, set);
            return set;
          }),
          delete: () => fail("Retain AppScreenshotSet to protect its screenshots"),
        }) satisfies Provider.ProviderServiceInput<AppScreenshotSet>,
    ),
  );
