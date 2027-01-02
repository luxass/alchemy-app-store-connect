import assert from "node:assert/strict";

import { instanceSource } from "./instance-source.ts";
import {
  discriminator,
  field,
  operationsOf,
  ref,
  type Schema,
  type Specification,
  type Parameter,
} from "./openapi.ts";
import {
  editable,
  identities,
  indirect,
  omitOnCreate,
  projectAttributes,
} from "./resource-policy.ts";

interface Endpoint {
  id: string;
  name?: string;
  parameters: Parameter[];
  request?: Schema;
}
export interface Instance {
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

const fieldsOf = (data?: Schema) => data?.properties?.attributes?.properties ?? {};

// Library assets use one response variant per processing state. Every variant
// must expose the same managed fields, not just the completed asset.
function observableFields(schemas: Record<string, Schema>, name: string) {
  const attributes = schemas[name]?.properties?.attributes;
  if (!attributes?.oneOf) return fieldsOf(schemas[name]);
  const common = name + "CommonAttributes";
  for (const variant of attributes.oneOf) {
    assert.ok(
      ref(variant) === common ||
        schemas[ref(variant)]?.allOf?.some(
          (part) => part.$ref !== undefined && ref(part) === common,
        ) === true,
      "Missing common attributes for " + name,
    );
  }
  return schemas[common]?.properties ?? {};
}

function indexEndpoints(spec: Specification) {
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
        parameters: operation.parameters ?? [],
        request: body && schemas[ref(body)]?.properties?.data,
        name: data?.$ref === undefined ? undefined : ref(data),
      };
      ops.set(id, op);
      if (data?.items?.$ref !== undefined && /_(getCollection|getToManyRelated)$/u.test(id)) {
        lists.push({
          ...op,
          name: ref(data.items),
          parent: path.includes("{id}") ? path.split("/")[2] : undefined,
        });
      }
    }
  }

  return { schemas, ops, lists };
}

type EndpointIndex = ReturnType<typeof indexEndpoints>;

export function instances(spec: Specification) {
  const index = indexEndpoints(spec);
  const { ops, schemas } = index;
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
    const [via] = indirect[family] ?? [];
    const name = (get ?? update ?? create)?.name;
    assert.ok(name !== undefined && name !== "", family);
    if (["App", "BundleId", "BetaGroup"].includes(name)) continue;
    const record = schemas[name];
    assert.ok(record, name);
    const type = discriminator(record);
    const keys =
      identities[name] ??
      (/Localization(V2)?$/u.test(name) && create && "locale" in fieldsOf(create.request)
        ? ["locale"]
        : undefined);
    if (!keys && !editable[name] && via === undefined) {
      assert.ok(get, name);
      lookups.push({ name, operation: get.id });
      continue;
    }
    resources.push(instanceResource(index, { name, type, family, get, keys }, create, update));
  }
  for (const name of [...Object.keys(identities), ...Object.keys(editable)]) {
    assert.ok(
      resources.some((r) => r.name === name),
      "Missing resource " + name,
    );
  }
  return { resources, lookups };
}

type ResourceIdentity = Pick<Instance, "name" | "type" | "family" | "get" | "keys">;

function discovery(
  { ops, lists, schemas }: EndpointIndex,
  { name, type, family, keys }: ResourceIdentity,
  create?: Endpoint,
) {
  const [via, scope] = indirect[family] ?? [];
  const included = name === "BetaAppClipInvocationLocalization";
  let list: Endpoint | undefined, parent: string | undefined, parentType: string | undefined;
  if (keys) {
    assert.ok(create?.request && create.name === name, name);
    const relationships = create.request.properties?.relationships;
    const required = relationships?.required ?? [];
    assert.ok(required.length <= 1, "Multiple parents for " + name);
    [parent] = required;
    if (parent !== undefined) {
      assert.ok(relationships);
      parentType = discriminator(field(field(relationships, parent), "data"));
    }
    if (included) {
      list = ops.get(parentType + "_getInstance");
      assert.ok(list?.name !== undefined, name);
      const owner = schemas[list.name];
      assert.ok(owner, name);
      const linkage = field(field(field(owner, "relationships"), type), "data");
      assert.ok(linkage.items);
      assert.equal(discriminator(linkage.items), type);
      assert.ok(
        list.parameters.some(
          (p) => p.name === "include" && p.schema.items?.enum?.includes(type) === true,
        ),
      );
    } else {
      const matches: Endpoint[] = lists.filter(
        (candidate) => candidate.name === name && candidate.parent === parentType,
      );
      assert.equal(matches.length, 1, "Check discovery for " + name);
      [list] = matches;
    }
    assert.ok(
      list && !list.parameters.some((p) => p.required === true),
      "Required discovery filter for " + name,
    );
  }
  if (via !== undefined) {
    list = ops.get(via);
    assert.ok(list, via);
    assert.equal(scope === undefined ? lists.find((l) => l.id === via)?.name : list.name, name);
  }
  return { list, parent, parentType, scope, included };
}

function instanceResource(
  index: EndpointIndex,
  identity: ResourceIdentity,
  create?: Endpoint,
  update?: Endpoint,
) {
  const { name, family, keys, get } = identity;
  const lookup = discovery(index, identity, create);
  const fields = keys
    ? Object.keys(fieldsOf(create?.request)).filter((k) => omitOnCreate[name]?.includes(k) !== true)
    : (editable[name] ?? Object.keys(fieldsOf(update?.request)).filter((k) => k !== "secret"));
  const projection = projectAttributes[name] && [...fields, ...projectAttributes[name]];
  const observable = observableFields(index.schemas, name);
  for (const field of [...(projection ?? fields), ...(keys ?? [])])
    assert.ok(field in observable, name + " cannot observe " + field);
  const writable = fields.filter(
    (field) => update !== undefined && field in fieldsOf(update.request),
  );
  if (!keys) assert.equal(writable.length, fields.length, "Check update for " + name);
  if (writable.length > 0) assert.equal(update?.name, name);
  const deletion = keys && !lookup.included ? index.ops.get(family + "_deleteInstance") : undefined;
  const operations = [
    get,
    lookup.list,
    keys && create,
    writable.length > 0 ? update : undefined,
    deletion,
  ]
    .filter((op) => op !== undefined)
    .map((op) => op.id);
  const source = instanceSource({
    ...identity,
    ...lookup,
    fields,
    writable,
    projection,
    remove: deletion,
  });
  return { name, source, operations, mode: keys ? "create" : "adopt" };
}
