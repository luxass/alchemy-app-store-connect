import assert from "node:assert/strict";

import type { Instance } from "./instances.ts";

const quoted = (fields: string[]) => fields.map((field) => `'${field}'`).join(", ");

function instanceContext(instance: Instance) {
  const { name, list, get, keys, scope, parent = "" } = instance;
  assert.ok(list !== undefined || (get && !keys && scope === undefined), name);
  const parentKey = scope ?? (parent && !parent.endsWith("Id") ? parent + "Id" : parent);
  const identity = keys ? [...(parentKey ? [parentKey] : []), ...keys] : [scope ?? "id"];
  const parentField = parentKey ? ` & { ${parentKey}: string }` : "";
  const selectors = identity.map((k) => "props." + k).join(" && ");
  const state = (record: string, from: string, expected = "") => {
    const result = `yield* toAttributes(${record}${expected ? ", " + expected : ""})`;
    return parentKey ? `{ ...${result}, ${parentKey}: ${from}.${parentKey} }` : result;
  };
  return { ...instance, parentKey, parentField, identity, selectors, state, listId: list?.id };
}

type InstanceContext = ReturnType<typeof instanceContext>;

function listQuery({ keys, list, parentKey }: InstanceContext) {
  const filter = keys?.find(
    (k) =>
      list?.parameters.some(
        (p) =>
          p.name === "filter[" + k + "]" &&
          p.schema.items?.type === "string" &&
          !p.schema.items.enum,
      ) === true,
  );
  const parts = [];
  if (parentKey) parts.push(`path: { id: props.${parentKey} }`);
  if (filter !== undefined) parts.push(`query: { 'filter[${filter}]': [props.${filter}] }`);
  return parts.length === 0 ? "{}" : `{ ${parts.join(", ")} }`;
}

function byIdSource({ get }: InstanceContext) {
  return get
    ? `const byId = Effect.fn(function* (client: AppleClient, id: string) {
  const response = yield* client.call('${get.id}', { path: { id } }).pipe(Effect.catchTag('AppleHttpError', missing));
  if (response) return yield* toAttributes(response.data, id);
});\n\n`
    : "";
}

function includedLookup({
  name,
  type,
  list,
  listId,
  parentKey,
  parentType,
  selectors,
  identity,
  state,
}: InstanceContext) {
  const includeLimit = list?.parameters.find((p) => p.name === `limit[${type}]`)?.schema.maximum;
  assert.ok(
    includeLimit !== undefined && Number.isSafeInteger(includeLimit) && includeLimit > 0,
    "Check include limit for " + name,
  );
  return `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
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
});`;
}

function lookupSource(context: InstanceContext) {
  const { included, scope, get, keys, listId, state, name, selectors, identity } = context;
  if (included) return includedLookup(context);
  if (scope !== undefined)
    return `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
  const response = yield* client.call('${listId}', { path: { id: props.${scope} } }).pipe(Effect.catchTag('AppleHttpError', missing));
  if (response?.data) return ${state("response.data", "props")};
});`;
  if (!get && !keys)
    return `const find = Effect.fn(function* (client: AppleClient, { id }: Lookup) {
  const items = yield* records(client.pages('${listId}', {}));
  const match = yield* unique('${name}', items.filter(item => item.id === id));
  if (match) return yield* toAttributes(match, id);
});`;
  if (keys)
    return `const find = Effect.fn(function* (client: AppleClient, props: Lookup) {
  if (!(${selectors})) return yield* fail('${name} requires ${identity.join(", ")}');
  const items = yield* records(client.pages('${listId}', ${listQuery(context)}));
  const match = yield* unique('${name}', items.filter(item => ${keys.map((k) => `item.attributes?.${k} === props.${k}`).join(" && ")}));
  if (match) return ${state("match", "props")};
});`;
  return `const find = (client: AppleClient, props: Lookup) => byId(client, props.id);`;
}

function readSource({ name, get, keys, parentKey, included }: InstanceContext) {
  if (get && !keys)
    return `if (output) return yield* byId(client, output.id);
    const match = yield* find(client, olds);
    return match && Unowned(match);`;
  if (get)
    return `if (output) {
      const live = yield* byId(client, output.id);
      if (live) return ${parentKey ? `{ ...live, ${parentKey}: output.${parentKey} }` : "live"};
    }
    const match = yield* find(client, olds);
    if (!match) return undefined;
    if (output) return yield* fail('${name} now has a different Apple ID');
    return Unowned(match);`;
  return `const live = yield* find(client, olds);
    ${
      included
        ? `if (output && !live) return yield* fail('Missing pinned ${name}; review the invocation');
    `
        : ""
    }if (!live) return undefined;
    if (!output) return Unowned(live);
    if (live.id !== output.id) return yield* fail('${name} now has a different Apple ID');
    return live;`;
}

function patchSource({ name, keys, fields, writable, parentKey, identity }: InstanceContext) {
  const immutable = [
    ...(parentKey ? [parentKey] : []),
    ...fields.filter((k) => !writable.includes(k)),
  ];
  const immutableChecks = keys
    ? immutable
        .map(
          (k) =>
            `  if (props.${k} !== undefined && props.${k} !== output.${k}) return yield* fail('Cannot change ${name}.${k}');`,
        )
        .join("\n")
    : `  if (props.${identity[0]} !== output.${identity[0]}) return yield* fail('Cannot change ${name}.${identity[0]}');`;
  const comparison = `changes(select(props, [${quoted(writable)}]), output)`;
  const patch =
    name === "Nomination"
      ? `const attributes = ${comparison};
  if (Object.keys(attributes).length && output.state !== 'DRAFT') return yield* fail('Only draft nominations can be edited');
  return attributes;`
      : `return ${comparison};`;
  return `const patch = Effect.fn(function* (props: ${name}Props, output: Attributes) {
${immutableChecks}
  ${patch}
});`;
}

function createSource({
  name,
  keys,
  family,
  type,
  fields,
  parent = "",
  parentType,
  parentKey,
  state,
}: InstanceContext) {
  return keys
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
}

function updateSource({ name, writable, family, type, state }: InstanceContext) {
  const refresh =
    name === "Nomination"
      ? `const live = yield* byId(client, output.id);
    if (!live) return yield* fail('Cannot confirm draft nomination');
    `
      : "";
  return writable.length > 0
    ? `${refresh}const attributes = yield* patch(news, ${refresh ? "live" : "output"});
    if (!Object.keys(attributes).length) return ${refresh ? "live" : "output"};
    const { id } = output;
    const updated = yield* client.call('${family}_updateInstance', {
      path: { id }, body: { data: { type: '${type}', id, attributes } },
    });
    return ${state("updated.data", "output", "id")};`
    : `yield* patch(news, output);
    return output;`;
}

function resourceSource(context: InstanceContext) {
  const { name, type, family, fields, keys, scope, get, remove, included } = context;
  const { parentField, identity, projection } = context;
  const request = `RequestFor<'${family}_${keys ? "create" : "update"}Instance'>['body']['data']`;
  const props =
    `Pick<NonNullable<${request}['attributes']>, ${quoted(fields).replaceAll(", ", " | ")}>` +
    (keys || scope !== undefined ? parentField : " & { id: string }") +
    (name === "GameCenterGroup" ? " & { referenceName: string }" : "");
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
${included ? "import { unique } from '../../Pagination.js';\n" : keys || (!get && scope === undefined) ? "import { records, unique } from '../../Pagination.js';\n" : ""}import { changes, fail, ${get || scope !== undefined || remove ? "missing, " : ""}select, validateIdentity } from '../../ResourceState.js';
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

`;
}

export function instanceSource(instance: Instance) {
  const context = instanceContext(instance);
  const { name, parentKey, remove } = context;
  const deletion = remove
    ? `({ output }) => client.call('${remove.id}', { path: { id: output.id } }).pipe(
    Effect.catchTag('AppleHttpError', missing),
  )`
    : `() => fail('${name} must be retained; deletion is not managed')`;
  return `${resourceSource(context)}${byIdSource(context)}${lookupSource(context)}

${patchSource(context)}

export const ${name}Provider = () => Provider.effect(${name}, Effect.map(AppleApi, client => ({
  stables: ['id'${parentKey ? `, '${parentKey}'` : ""}],
  nuke: { skip: true },
  lookup: props => find(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    ${readSource(context)}
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!output || !isResolved(news)) return;
    const attributes = yield* patch(news, output);
    return { action: Object.keys(attributes).length ? 'update' : 'noop' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    ${createSource(context)}
    ${updateSource(context)}
  }),
  delete: ${deletion},
} satisfies Provider.ProviderServiceInput<${name}>)));
`;
}
