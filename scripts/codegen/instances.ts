import assert from "node:assert/strict";

import {
  discriminator,
  field,
  operationsOf,
  ref,
  type Schema,
  type Specification,
  type Parameter,
} from "./openapi.ts";
interface Endpoint {
  id: string;
  name?: string;
  parameters: Parameter[];
  request?: Schema;
}
interface Instance {
  name: string;
  type: string;
  family: string;
  get?: Endpoint;
  list?: Endpoint;
  remove?: Endpoint;
  keys?: string[];
  parent?: string;
  parentType?: string;
  scope?: string;
  fields: string[];
  writable: string[];
  projection?: string[];
  included: boolean;
}

// Creation requires a reviewed identity and a way to find it before writing.
// A related collection scopes the identity to the create request's parent.
const identities: Record<string, string[]> = {
  AccessibilityDeclaration: ["deviceFamily"],
  AndroidToIosAppMappingDetail: ["packageName"],
  AppCustomProductPage: ["name"],
  AppEvent: ["referenceName"],
  AppStoreVersion: ["platform", "versionString"],
  AppStoreVersionExperiment: ["name"],
  AppStoreVersionExperimentV2: ["platform", "name"],
  BackgroundAsset: ["assetPackIdentifier"],
  BetaTester: ["email"],
  GameCenterGroup: ["referenceName"],
  GameCenterMatchmakingRuleSet: ["referenceName"],
  GameCenterMatchmakingRule: ["referenceName"],
  GameCenterMatchmakingTeam: ["referenceName"],
  InAppPurchaseV2: ["productId"],
  MerchantId: ["identifier"],
  PassTypeId: ["identifier"],
  RetentionMessage: ["referenceName"],
  Subscription: ["productId"],
  SubscriptionGroup: ["referenceName"],
};

// Only adopt and edit these records. Provisioning, publishing, revocation,
// financial changes and write-only fields stay explicit operations.
const editable: Record<string, string[]> = {
  AppAssetLibraryImage: ["referenceName"],
  AppAssetLibraryVideo: ["referenceName", "previewFrameTimeCode"],
  AppClipAdvancedExperience: ["action", "defaultLanguage", "isPoweredBy", "businessCategory"],
  AppClipDefaultExperience: ["action"],
  AppClipAppStoreReviewDetail: ["invocationUrls"],
  AppCustomProductPageVersion: ["deepLink"],
  AppEventVideoClip: ["previewFrameTimeCode"],
  AppPreview: ["previewFrameTimeCode"],
  AppStoreReviewDetail: [
    "contactFirstName",
    "contactLastName",
    "contactPhone",
    "contactEmail",
    "notes",
  ],
  AppStoreVersionExperimentTreatment: ["name", "appIconName"],
  BetaAppClipInvocation: ["url"],
  BetaAppReviewDetail: [
    "contactFirstName",
    "contactLastName",
    "contactPhone",
    "contactEmail",
    "notes",
  ],
  BetaLicenseAgreement: ["agreementText"],
  BuildBetaDetail: ["autoNotifyEnabled"],
  CiWorkflow: ["name", "description", "clean", "containerFilePath"],
  Device: ["name"],
  GameCenterAchievement: ["referenceName", "points", "showBeforeEarned"],
  GameCenterAchievementV2: ["referenceName", "points", "showBeforeEarned"],
  GameCenterActivity: [
    "referenceName",
    "minimumPlayersCount",
    "maximumPlayersCount",
    "supportsPartyCode",
  ],
  GameCenterActivityVersion: ["fallbackUrl"],
  GameCenterChallenge: ["referenceName"],
  GameCenterDetail: ["challengeEnabled"],
  GameCenterLeaderboard: ["referenceName", "defaultFormatter", "scoreRangeStart", "scoreRangeEnd"],
  GameCenterLeaderboardV2: [
    "referenceName",
    "defaultFormatter",
    "scoreRangeStart",
    "scoreRangeEnd",
  ],
  GameCenterLeaderboardSet: ["referenceName"],
  GameCenterLeaderboardSetV2: ["referenceName"],
  GameCenterMatchmakingQueue: ["classicMatchmakingBundleIds"],
  Nomination: ["name", "description", "notes"],
  Webhook: ["enabled", "eventTypes", "name", "url"],
};

// Apple exposes these records only through their parent or collection.
const indirect: Record<string, string[]> = {
  ageRatingDeclarations: ["appInfos_ageRatingDeclaration_getToOneRelated", "appInfoId"],
  betaRecruitmentCriteria: ["betaGroups_betaRecruitmentCriteria_getToOneRelated", "betaGroupId"],
  marketplaceSearchDetails: ["apps_marketplaceSearchDetail_getToOneRelated", "appId"],
  marketplaceWebhooks: ["marketplaceWebhooks_getCollection"],
  sandboxTestersV2: ["sandboxTestersV2_getCollection"],
};

// Never copy signed upload operations, delivery URLs or demo credentials into state.
// These resources expose their managed metadata plus a few safe display fields.
const projectAttributes: Record<string, string[]> = {
  AppAssetLibraryImage: ["fileName", "fileSize", "category", "state"],
  AppAssetLibraryVideo: ["fileName", "fileSize", "category", "state"],
  AppEventVideoClip: ["fileName", "fileSize", "appEventAssetType"],
  AppPreview: ["fileName", "fileSize", "mimeType"],
  AppStoreReviewDetail: [],
  BetaAppReviewDetail: [],
};

const omitOnCreate: Record<string, string[]> = {
  Subscription: ["familySharable"],
  InAppPurchaseV2: ["familySharable"],
};

const quoted = (fields: string[]) => fields.map((field) => `'${field}'`).join(", ");
const fieldsOf = (data?: Schema) => data?.properties?.attributes?.properties ?? {};

// Library assets use one response variant per processing state. Every variant
// must expose the same managed fields, not just the completed asset.
function observableFields(schemas: Record<string, Schema>, name: string) {
  const attributes = schemas[name]?.properties?.attributes;
  if (!attributes?.oneOf) return fieldsOf(schemas[name]);
  const common = name + "CommonAttributes";
  for (const variant of attributes.oneOf) {
    assert(
      ref(variant) === common ||
        schemas[ref(variant)]?.allOf?.some((part) => part.$ref && ref(part) === common),
      "Missing common attributes for " + name,
    );
  }
  return schemas[common]?.properties ?? {};
}

export function instances(spec: Specification) {
  const schemas = spec.components.schemas;
  const ops = new Map<string, Endpoint>();
  const lists = [];
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [, operation] of operationsOf(item)) {
      const id = operation.operationId;
      const body = operation.requestBody?.content["application/json"]?.schema;
      const response = (operation.responses[200] ?? operation.responses[201])?.content?.[
        "application/json"
      ]?.schema;
      const data = response && schemas[ref(response)]?.properties?.data;
      const op = {
        id,
        path,
        parameters: operation.parameters ?? [],
        request: body && schemas[ref(body)]?.properties?.data,
        name: data?.$ref && ref(data),
      };
      ops.set(id, op);
      if (data?.items?.$ref && /_(getCollection|getToManyRelated)$/.test(id)) {
        lists.push({
          ...op,
          name: ref(data.items),
          parent: path.includes("{id}") ? path.split("/")[2] : undefined,
        });
      }
    }
  }

  const resources = [];
  const lookups = [];
  const families = new Set(
    [...ops.keys()].filter((id) => id.endsWith("_getInstance")).map((id) => id.split("_")[0]!),
  );
  for (const family of Object.keys(indirect)) families.add(family);
  families.add("betaAppClipInvocationLocalizations");
  families.add("gameCenterMatchmakingRules");
  families.add("gameCenterMatchmakingTeams");
  for (const family of families) {
    const get = ops.get(family + "_getInstance");
    const create = ops.get(family + "_createInstance");
    const update = ops.get(family + "_updateInstance");
    const remove = ops.get(family + "_deleteInstance");
    const [via, scope] = indirect[family] ?? [];
    const name = (get ?? update ?? create)?.name;
    assert(name, family);
    if (["App", "BundleId", "BetaGroup"].includes(name)) continue;
    const record = schemas[name];
    assert(record, name);
    const type = discriminator(record);
    const keys =
      identities[name] ??
      (/Localization(V2)?$/.test(name) && create && "locale" in fieldsOf(create.request)
        ? ["locale"]
        : undefined);
    if (!keys && !editable[name] && !via) {
      assert(get, name);
      lookups.push({ name, operation: get.id });
      continue;
    }
    const included = name === "BetaAppClipInvocationLocalization";
    let list: Endpoint | undefined, parent: string | undefined, parentType: string | undefined;
    if (keys) {
      assert(create?.request && create.name === name, name);
      const relationships = create.request.properties?.relationships;
      const required = relationships?.required ?? [];
      assert(required.length <= 1, "Multiple parents for " + name);
      [parent] = required;
      if (parent) {
        assert(relationships);
        parentType = discriminator(field(field(relationships, parent), "data"));
      }
      if (included) {
        list = ops.get(parentType + "_getInstance");
        const owner = list?.name && schemas[list.name];
        assert(list && owner, name);
        const linkage = field(field(field(owner, "relationships"), type), "data");
        assert(linkage.items);
        assert.equal(discriminator(linkage.items), type);
        assert(
          list.parameters.some((p) => p.name === "include" && p.schema.items?.enum?.includes(type)),
        );
      } else {
        const matches: Endpoint[] = lists.filter(
          (candidate) => candidate.name === name && candidate.parent === parentType,
        );
        assert.equal(matches.length, 1, "Check discovery for " + name);
        [list] = matches;
      }
      assert(
        list && !list.parameters.some((p) => p.required),
        "Required discovery filter for " + name,
      );
    }
    if (via) {
      list = ops.get(via);
      assert(list, via);
      assert.equal(scope ? list.name : lists.find((l) => l.id === via)?.name, name);
    }
    const fields = keys
      ? Object.keys(fieldsOf(create?.request)).filter((k) => !omitOnCreate[name]?.includes(k))
      : (editable[name] ?? Object.keys(fieldsOf(update?.request)).filter((k) => k !== "secret"));
    const projection = projectAttributes[name] && [...fields, ...projectAttributes[name]];
    const observable = observableFields(schemas, name);
    for (const field of [...(projection ?? fields), ...(keys ?? [])])
      assert(field in observable, name + " cannot observe " + field);
    const writable = fields.filter((field) => update && field in fieldsOf(update.request));
    if (!keys) assert.equal(writable.length, fields.length, "Check update for " + name);
    if (writable.length) assert.equal(update?.name, name);
    const deletion = keys && !included ? remove : undefined;
    const operations = [get, list, keys && create, writable.length ? update : undefined, deletion]
      .filter((op) => op !== undefined)
      .map((op) => op.id);
    const source = instanceSource({
      name,
      type,
      family,
      get,
      list,
      keys,
      parent,
      parentType,
      scope,
      fields,
      writable,
      projection,
      included,
      remove: deletion,
    });
    resources.push({ name, source, operations, mode: keys ? "create" : "adopt" });
  }
  for (const name of [...Object.keys(identities), ...Object.keys(editable)]) {
    assert(
      resources.some((r) => r.name === name),
      "Missing resource " + name,
    );
  }
  return { resources, lookups };
}

function instanceSource({
  name,
  type,
  family,
  get,
  list,
  keys,
  parent,
  parentType,
  scope,
  fields,
  writable,
  projection,
  included,
  remove,
}: Instance) {
  assert(list || (get && !keys && !scope), name);
  const listId = list?.id;
  const parentKey = scope ?? (parent && (parent.endsWith("Id") ? parent : parent + "Id"));
  const identity = keys ? [...(parentKey ? [parentKey] : []), ...keys] : [scope ?? "id"];
  const parentField = parentKey ? ` & { ${parentKey}: string }` : "";
  const selectors = identity.map((k) => "props." + k).join(" && ");
  const immutable = [
    ...(parentKey ? [parentKey] : []),
    ...fields.filter((k) => !writable.includes(k)),
  ];
  const filter = keys?.find((k) =>
    list?.parameters.some(
      (p) =>
        p.name === "filter[" + k + "]" && p.schema.items?.type === "string" && !p.schema.items.enum,
    ),
  );
  const query = [
    parentKey && `path: { id: props.${parentKey} }`,
    filter && `query: { 'filter[${filter}]': [props.${filter}] }`,
  ]
    .filter(Boolean)
    .join(", ");
  const state = (record: string, from: string, expected = "") => {
    const result = `yield* toAttributes(${record}${expected ? ", " + expected : ""})`;
    return parentKey ? `{ ...${result}, ${parentKey}: ${from}.${parentKey} }` : result;
  };
  const byId = get
    ? `const byId = Effect.fn(function* (client: AppleClient, id: string) {
  const response = yield* client.call('${get.id}', { path: { id } }).pipe(Effect.catchTag('AppleHttpError', missing));
  if (response) return yield* toAttributes(response.data, id);
});\n\n`
    : "";
  const includeLimit = included
    ? list?.parameters.find((p) => p.name === `limit[${type}]`)?.schema.maximum
    : undefined;
  if (included)
    assert(
      includeLimit !== undefined && Number.isSafeInteger(includeLimit) && includeLimit > 0,
      "Check include limit for " + name,
    );
  const lookup = included
    ? `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
  if (!(${selectors})) return yield* fail('${name} requires ${identity.join(", ")}');
  const response = yield* client.call('${listId}', {
    path: { id: props.${parentKey} }, query: { include: ['${type}'], 'limit[${type}]': ${includeLimit} },
  });
  yield* validateIdentity(response.data, '${parentType}', props.${parentKey});
  const relation = response.data.relationships?.${type};
  const refs = relation?.data;
  const paging = relation?.meta?.paging;
  const items = response.included ?? [];
  if (!refs || paging?.nextCursor || (paging?.total !== undefined
    ? paging.total !== refs.length : refs.length >= Math.min(paging?.limit ?? ${includeLimit}, ${includeLimit})) ||
    new Set(refs.map(ref => ref.id)).size !== refs.length || refs.length !== items.length ||
    refs.some(ref => ref.type !== '${type}' || !ref.id || !items.some(item => item.type === ref.type && item.id === ref.id && item.attributes?.locale))) {
    return yield* fail('Incomplete ${name} list');
  }
  const match = yield* unique('${name}', items.filter(item => item.attributes?.locale === props.locale));
  if (match) return ${state("match", "props")};
});`
    : scope
      ? `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
  const response = yield* client.call('${listId}', { path: { id: props.${scope} } }).pipe(Effect.catchTag('AppleHttpError', missing));
  if (response?.data) return ${state("response.data", "props")};
});`
      : !get && !keys
        ? `const find = Effect.fn(function* (client: AppleClient, { id }: Lookup) {
  const items = yield* records(client.pages('${listId}', {}));
  const match = yield* unique('${name}', items.filter(item => item.id === id));
  if (match) return yield* toAttributes(match, id);
});`
        : keys
          ? `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
  if (!(${selectors})) return yield* fail('${name} requires ${identity.join(", ")}');
  const items = yield* records(client.pages('${listId}', ${query ? `{ ${query} }` : "{}"}));
  const match = yield* unique('${name}', items.filter(item => ${keys.map((k) => `item.attributes?.${k} === props.${k}`).join(" && ")}));
  if (match) return ${state("match", "props")};
});`
          : `const find = (client: AppleClient, props: Lookup) => byId(client, props.id);`;
  const read =
    get && !keys
      ? `if (output) return yield* byId(client, output.id);
    const match = yield* find(client, olds);
    return match && Unowned(match);`
      : get
        ? `if (output) {
      const live = yield* byId(client, output.id);
      if (live) return ${parentKey ? `{ ...live, ${parentKey}: output.${parentKey} }` : "live"};
    }
    const match = yield* find(client, olds);
    if (!match) return undefined;
    if (output) return yield* fail('${name} now has a different Apple ID');
    return Unowned(match);`
        : `const live = yield* find(client, olds);
    ${
      included
        ? `if (output && !live) return yield* fail('Missing pinned ${name}; review the invocation');
    `
        : ""
    }if (!live) return undefined;
    if (!output) return Unowned(live);
    if (live.id !== output.id) return yield* fail('${name} now has a different Apple ID');
    return live;`;
  const immutableChecks = keys
    ? immutable
        .map(
          (k) =>
            `  if (props.${k} !== undefined && props.${k} !== output.${k}) return yield* fail('Cannot change ${name}.${k}');`,
        )
        .join("\n")
    : `  if (props.${identity[0]} !== output.${identity[0]}) return yield* fail('Cannot change ${name}.${identity[0]}');`;
  const create = keys
    ? `if (!output) {
      if (yield* find(client, news)) return yield* fail('${name} already exists; review the plan and adopt it');
      const created = yield* client.call('${family}_createInstance', {
        body: { data: {
          type: '${type}', attributes: select(news, [${quoted(fields)}]),${
            parent
              ? `
          relationships: { ${parent}: { data: { type: '${parentType}', id: news.${parentKey} } } },`
              : ""
          }
        } },
      });
      return ${state("created.data", "news")};
    }`
    : `if (!output) return yield* fail('Adopt an existing ${name} before managing it');`;
  const refresh =
    name === "Nomination"
      ? `const live = yield* byId(client, output.id);
    if (!live) return yield* fail('Cannot confirm draft nomination');
    `
      : "";
  const update = writable.length
    ? `${refresh}const attributes = yield* patch(news, ${refresh ? "live" : "output"});
    if (!Object.keys(attributes).length) return ${refresh ? "live" : "output"};
    const { id } = output;
    const updated = yield* client.call('${family}_updateInstance', {
      path: { id }, body: { data: { type: '${type}', id, attributes } },
    });
    return ${state("updated.data", "output", "id")};`
    : `yield* patch(news, output);
    return output;`;
  const deletion = remove
    ? `({ output }) => client.call('${remove.id}', { path: { id: output.id } }).pipe(
    Effect.catchTag('AppleHttpError', missing),
  )`
    : `() => fail('${name} must be retained; deletion is not managed')`;
  const request = `RequestFor<'${family}_${keys ? "create" : "update"}Instance'>['body']['data']`;
  const props =
    `Pick<NonNullable<${request}['attributes']>, ${quoted(fields).replaceAll(", ", " | ")}>` +
    (keys || scope ? parentField : " & { id: string }") +
    (name === "GameCenterGroup" ? " & { referenceName: string }" : "");
  const comparison = `changes(select(props, [${quoted(writable)}]), output)`;
  const patch =
    name === "Nomination"
      ? `const attributes = ${comparison};
  if (Object.keys(attributes).length && output.state !== 'DRAFT') return yield* fail('Only draft nominations can be edited');
  return attributes;`
      : `return ${comparison};`;
  const responseAttributes = `NonNullable<Schemas['${name}']['attributes']>`;
  const output = projection
    ? `Pick<${responseAttributes}, ${quoted(projection).replaceAll(", ", " | ")}>`
    : responseAttributes;
  return `import { Unowned } from 'alchemy/AdoptPolicy';
import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from '../../AppleApi.js';
import type { AppleClient, RequestFor, Schemas } from '../../client.js';
${included ? "import { unique } from '../../Pagination.js';\n" : keys || (!get && !scope) ? "import { records, unique } from '../../Pagination.js';\n" : ""}import { changes, fail, ${get || scope || remove ? "missing, " : ""}select, validateIdentity } from '../../ResourceState.js';
import type { Providers } from '../../Providers.js';

export type ${name}Props = ${props};
type Lookup = Pick<${name}Props, ${quoted(identity).replaceAll(", ", " | ")}>;
type Attributes = ${output} & { id: string }${parentField};
export type ${name} = Resource<'AppStoreConnect.${name}', ${name}Props, Attributes, never, Providers, Lookup>;
export const ${name} = Resource<${name}>('AppStoreConnect.${name}', { defaultRemovalPolicy: 'retain' });

const toAttributes = Effect.fn(function* (record: Schemas['${name}'], expectedId?: string) {
  yield* validateIdentity(record, '${type}', expectedId);${
    projection
      ? `
  if (!record.attributes) return yield* fail('Missing ${name} attributes');
  return { ...select(record.attributes, [${quoted(projection)}]), id: record.id };`
      : `
  return { ...record.attributes, id: record.id };`
  }
});

${byId}${lookup}

const patch = Effect.fn(function* (props: ${name}Props, output: Attributes) {
${immutableChecks}
  ${patch}
});

export const ${name}Provider = () => Provider.effect(${name}, Effect.map(AppleApi, client => ({
  stables: ['id'${parentKey ? `, '${parentKey}'` : ""}],
  nuke: { skip: true },
  lookup: props => find(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    ${read}
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!output || !isResolved(news)) return;
    const attributes = yield* patch(news, output);
    return { action: Object.keys(attributes).length ? 'update' : 'noop' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    ${create}
    ${update}
  }),
  delete: ${deletion},
} satisfies Provider.ProviderServiceInput<${name}>)));
`;
}
