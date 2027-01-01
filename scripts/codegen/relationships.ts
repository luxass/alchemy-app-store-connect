import assert from "node:assert/strict";

import {
  discriminator,
  field,
  jsonSchema,
  ref,
  type Message,
  type Specification,
} from "./openapi.ts";

function document(spec: Specification, message?: Message) {
  const schema = spec.components.schemas[ref(jsonSchema(message))];
  assert(schema, "Missing relationship document");
  return schema;
}

// One owner per edge. Use individualTesters rather than a tester's potentially
// inherited builds. Never infer membership lifecycles from a collection PATCH.
const memberships: [string, string, string, string, string, string?][] = [
  ["BetaGroupBetaTester", "v1/betaGroups", "betaTesters", "betaGroupId", "betaTesterId"],
  ["BetaGroupBuild", "v1/betaGroups", "builds", "betaGroupId", "buildId", "hasAccessToAllBuilds"],
  ["BuildIndividualTester", "v1/builds", "individualTesters", "buildId", "betaTesterId"],
  [
    "AppCustomProductPageLocalizationSearchKeyword",
    "v1/appCustomProductPageLocalizations",
    "searchKeywords",
    "appCustomProductPageLocalizationId",
    "appKeywordId",
  ],
  [
    "AppStoreVersionLocalizationSearchKeyword",
    "v1/appStoreVersionLocalizations",
    "searchKeywords",
    "appStoreVersionLocalizationId",
    "appKeywordId",
  ],
  [
    "GameCenterAppVersionCompatibilityVersion",
    "v1/gameCenterAppVersions",
    "compatibilityVersions",
    "gameCenterAppVersionId",
    "compatibilityVersionId",
  ],
  [
    "GameCenterLeaderboardSetGameCenterLeaderboard",
    "v2/gameCenterLeaderboardSets",
    "gameCenterLeaderboards",
    "gameCenterLeaderboardSetId",
    "gameCenterLeaderboardId",
  ],
  [
    "SubscriptionRetentionMessageOffer",
    "v1/subscriptions",
    "retentionMessageOffers",
    "subscriptionId",
    "retentionOfferId",
  ],
  ["UserVisibleApp", "v1/users", "visibleApps", "userId", "appId", "allAppsVisible"],
];

export function relationships(spec: Specification) {
  const edges = memberships.map(([name, collection, relation, parent, member, automatic]) => {
    const path = `/${collection}/{id}`;
    const parentType = collection.split("/")[1];
    const route = spec.paths[`${path}/relationships/${relation}`];
    assert(route?.get && route.post && route.delete, name);
    const endpoints = [route.get, route.post, route.delete];
    if (automatic) {
      const parentRead = spec.paths[path]?.get;
      assert(parentRead, path);
      endpoints.push(parentRead);
    }
    const operations = endpoints.map((operation) => {
      assert(operation.operationId && !operation.deprecated, name);
      return operation.operationId;
    });
    const [list, add, remove, getParent] = operations;
    const response = document(spec, route.get.responses[200]);
    assert.equal(field(response, "links").$ref, "#/components/schemas/PagedDocumentLinks");
    const data = field(response, "data");
    assert.equal(data.type, "array");
    assert(data.items);
    const type = discriminator(data.items);
    assert.deepEqual(field(data.items, "type").enum, [type]);
    for (const operation of [route.post, route.delete]) {
      assert.deepEqual(field(document(spec, operation.requestBody), "data"), data, name);
    }

    const guard = automatic
      ? `  const { data } = yield* client.call('${getParent}', {
    path: { id: ${parent} }, query: { 'fields[${parentType}]': ['${automatic}'] },
  });
  if (data?.type !== '${parentType}' || data.id !== ${parent} || data.attributes?.${automatic} !== false) {
    return yield* fail('${name} requires an explicit membership list (${automatic} must be false)');
  }
`
      : "";
    const source = `import { Unowned } from 'alchemy/AdoptPolicy';
import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from '../../AppleApi.js';
import type { AppleClient } from '../../client.js';
import { linkageIds } from '../../Pagination.js';
import { fail, missing } from '../../ResourceState.js';
import type { Providers } from '../../Providers.js';

export type ${name}Props = { ${parent}: string; ${member}: string };
type Membership = ${name}Props & { id: string };

export type ${name} = Resource<
  'AppStoreConnect.${name}', ${name}Props, Membership, never, Providers, ${name}Props
>;
export const ${name} = Resource<${name}>('AppStoreConnect.${name}', {
  defaultRemovalPolicy: 'retain',
});

const identity = Effect.fn(function* ({ ${parent}, ${member} }: ${name}Props, output?: Membership) {
  if (typeof ${parent} !== 'string' || !${parent}.trim() || typeof ${member} !== 'string' || !${member}.trim()) {
    return yield* fail('${name} requires ${parent} and ${member}');
  }
  const id = JSON.stringify([${parent}, ${member}]);
  if (output && (id !== output.id || ${parent} !== output.${parent} || ${member} !== output.${member})) {
    return yield* fail('Cannot change the endpoints of ${name}');
  }
  return { id, ${parent}, ${member} };
});

const findMembership = Effect.fn(function* (client: AppleClient, membership: Membership) {
  const { ${parent}, ${member} } = membership;
${guard}  const pages = client.pages('${list}', { path: { id: ${parent} } });
  const ids = yield* linkageIds(pages, '${type}', '${name}');
  if (ids.has(${member})) return membership;
});

export const ${name}Provider = () => Provider.effect(${name}, Effect.map(AppleApi, client => ({
  stables: ['id', '${parent}', '${member}'],
  lookup: props => identity(props).pipe(Effect.flatMap(key => findMembership(client, key))),
  read: Effect.fn(function* ({ olds, output }) {
    const key = yield* identity(olds, output);
    const live = yield* findMembership(client, key);
    if (!output) return live && Unowned(live);
    if (!live) return yield* fail('${name} was removed; review before adding it again');
    return live;
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!isResolved(news)) return;
    yield* identity(news, output);
    if (output) return { action: 'noop' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output, olds }) {
    const key = yield* identity(news, output);
    if (olds) yield* identity(olds, key);
    if (output) return output;
    if (olds) return yield* fail('Cannot recreate ${name} without review');
    if (yield* findMembership(client, key)) return yield* fail('${name} already exists; review the plan and adopt it');
    yield* client.call('${add}', {
      path: { id: key.${parent} }, body: { data: [{ type: '${type}', id: key.${member} }] },
    });
    const live = yield* findMembership(client, key);
    if (!live) return yield* fail('Could not confirm ${name} after adding it');
    return live;
  }),
  delete: Effect.fn(function* ({ olds, output }) {
    const key = yield* identity(olds, output);
    const read = () => findMembership(client, key).pipe(Effect.catchTag('AppleHttpError', missing));
    if (!(yield* read())) return;
    yield* client.call('${remove}', {
      path: { id: key.${parent} }, body: { data: [{ type: '${type}', id: key.${member} }] },
    }).pipe(Effect.catchTag('AppleHttpError', missing));
    if (yield* read()) return yield* fail('Could not confirm removal of ${name}');
  }),
} satisfies Provider.ProviderServiceInput<${name}>)));
`;
    return { name, source, operations };
  });
  return [
    ...edges,
    assignment(
      spec,
      "AppStoreVersionBuild",
      "appStoreVersions",
      "build",
      "appStoreVersionId",
      "buildId",
    ),
    assignment(
      spec,
      "AppStoreVersionAppClipDefaultExperience",
      "appStoreVersions",
      "appClipDefaultExperience",
      "appStoreVersionId",
      "appClipDefaultExperienceId",
    ),
    assignment(
      spec,
      "SubscriptionRetentionMessage",
      "subscriptions",
      "retentionMessage",
      "subscriptionId",
      "retentionMessageId",
    ),
  ];
}

// A to-one relationship is a slot owned by its parent. Changing the target updates
// that slot, not the identity. These schemas do not promise a DELETE or null PATCH.
function assignment(
  spec: Specification,
  name: string,
  collection: string,
  relation: string,
  parent: string,
  target: string,
) {
  const route = spec.paths[`/v1/${collection}/{id}/relationships/${relation}`];
  assert(route?.patch && route.get, name);
  const data = (message?: Message) => field(document(spec, message), "data");
  const linkage = data(route.patch.requestBody);
  assert.deepEqual(linkage, data(route.get.responses[200]));
  assert.equal(linkage.type, "object");
  const type = discriminator(linkage);
  const operations = [route.get.operationId, route.patch.operationId];
  const source = `import { Unowned } from 'alchemy/AdoptPolicy';
import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from '../../AppleApi.js';
import type { AppleClient } from '../../client.js';
import { fail } from '../../ResourceState.js';
import type { Providers } from '../../Providers.js';

type Lookup = { ${parent}: string };
export type ${name}Props = Lookup & { ${target}: string };
type Assignment = ${name}Props & { id: string };
export type ${name} = Resource<'AppStoreConnect.${name}', ${name}Props, Assignment, never, Providers, Lookup>;
export const ${name} = Resource<${name}>('AppStoreConnect.${name}', { defaultRemovalPolicy: 'retain' });

const find = Effect.fn(function* (client: AppleClient, { ${parent} }: Lookup) {
  const { data } = yield* client.call('${operations[0]}', { path: { id: ${parent} } });
  if (data === null) return undefined;
  if (data?.type !== '${type}' || !data.id) return yield* fail('Invalid ${name} linkage');
  return { id: ${parent}, ${parent}, ${target}: data.id };
});

export const ${name}Provider = () => Provider.effect(${name}, Effect.map(AppleApi, client => ({
  stables: ['id', '${parent}'],
  lookup: props => find(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    const live = yield* find(client, output ?? olds);
    if (!output) return live && Unowned(live);
    if (!live) return yield* fail('${name} was cleared; review before assigning again');
    return live;
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!output || !isResolved(news)) return;
    if (news.${parent} !== output.id) return yield* fail('Cannot change ${name} parent');
    return { action: news.${target} === output.${target} ? 'noop' : 'update' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    if (!news.${target}) return yield* fail('Missing ${target}');
    if (output && news.${parent} !== output.id) return yield* fail('Cannot change ${name} parent');
    const live = yield* find(client, news);
    if (live?.${target} !== output?.${target}) return yield* fail('${name} changed since planning; review the new target');
    if (live?.${target} === news.${target}) return live;
    yield* client.call('${operations[1]}', {
      path: { id: news.${parent} }, body: { data: { type: '${type}', id: news.${target} } },
    });
    const updated = yield* find(client, news);
    if (updated?.${target} !== news.${target}) return yield* fail('Could not confirm ${name}');
    return updated;
  }),
  delete: () => fail('Retain ${name}; clearing this relationship is not documented'),
} satisfies Provider.ProviderServiceInput<${name}>)));
`;
  return { name, source, operations };
}
