import assert from "node:assert/strict";

import {
  discriminator,
  field,
  ref,
  type Schema,
  type Specification,
  type Message,
} from "./openapi.ts";

// Only the reservation + uploadOperations + uploaded protocol. Builds and background
// assets have their own delivery workflows and compound checksum requirements.
function* uploadProtocols(spec: Specification) {
  const schemas = spec.components.schemas;
  const resolve = (schema: Schema) => {
    const result = schema.$ref === undefined ? schema : schemas[ref(schema)];
    assert.ok(result, schema.$ref);
    return result;
  };
  const document = (message?: Message) => {
    const schema = message?.content?.["application/json"]?.schema;
    return schema && resolve(schema).properties?.data;
  };
  for (const [path, { post }] of Object.entries(spec.paths)) {
    if (!post || post.deprecated === true) continue;
    const body = document(post.requestBody);
    const request = body?.properties;
    const attrs = request?.attributes;
    if (!attrs?.properties?.fileSize || !attrs.properties.fileName) continue;
    const item = spec.paths[path + "/{id}"];
    assert.ok(item?.get && item.patch && body && request, path);
    const { get, patch } = item;
    const update = document(patch.requestBody);
    assert.ok(update, path);
    const fields = field(update, "attributes").properties;
    assert.ok(fields, path);
    if (fields.sourceFileChecksums) continue;
    const family = post.operationId.replace(/_createInstance$/u, "");
    const type = discriminator(body);
    const response = document(post.responses["201"]);
    assert.ok(response, family);
    const record = resolve(response);
    assert.ok(fields.uploaded && get.deprecated !== true && patch.deprecated !== true, family);
    assert.deepEqual(field(update, "type").enum, [type]);
    assert.deepEqual(field(record, "type").enum, [type]);
    assert.equal(document(patch.responses["200"])?.$ref, response.$ref);
    assert.equal(document(get.responses["200"])?.$ref, response.$ref);
    const attributes = field(record, "attributes");
    const variants = attributes.oneOf ?? [attributes];
    assert.ok(
      variants.some((variant) => {
        const shape = resolve(variant);
        return (shape.allOf ?? [shape]).some((part) => resolve(part).properties?.uploadOperations);
      }),
      "Unknown upload protocol: " + family,
    );

    yield { family, type, post, patch, get, fields, request, attrs, resolve };
  }
}

function uploadParents(relationships?: Schema) {
  const parents: { name: string; target: string; key: string }[] = [];
  let placements = false;
  for (const [name, relation] of Object.entries(relationships?.properties ?? {})) {
    const data = field(relation, "data");
    if (name === "placements") {
      assert.ok(data.items);
      assert.equal(discriminator(data.items), "appAssetLibraryPlacements");
      placements = true;
    } else {
      const target = discriminator(data);
      parents.push({ name, target, key: name + "Id" });
    }
  }
  if (parents.length === 1) assert.deepEqual(relationships?.required, [parents[0]!.name]);
  if (parents.length > 1)
    assert.deepEqual(
      parents.map((parent) => parent.name),
      ["localization", "version"],
    );
  const owner = parents
    .map(
      (parent) =>
        `{ ${parents.map((other) => (other === parent ? `${other.key}: string` : `${other.key}?: never`)).join("; ")} }`,
    )
    .join(" | ");
  return { parents, placements, owner };
}

export function uploadBindings(spec: Specification) {
  const definitions = [];
  const inputs = [];
  for (const { family, type, post, patch, get, fields, request, attrs, resolve } of uploadProtocols(
    spec,
  )) {
    const { parents, placements, owner } = uploadParents(request.relationships);
    const extra = Object.keys(attrs.properties ?? {}).filter(
      (k) => !["fileName", "fileSize"].includes(k),
    );
    const required = extra.filter((k) => attrs.required?.includes(k) === true);
    const checks = Object.fromEntries(extra.map((k) => [k, resolve(field(attrs, k)).enum ?? null]));
    const props = ["AssetFile"];
    if (owner) props.push(`(${owner})`);
    if (placements) props.push("{ placementIds?: readonly string[] }");
    if (extra.length > 0)
      props.push(
        `Omit<RequestFor<'${post.operationId}'>['body']['data']['attributes'], 'fileName' | 'fileSize'>`,
      );
    inputs.push(`  ${family}: ${props.join(" & ")};`);
    definitions.push(
      `  ${family}: {`,
      `    type: '${type}', reserve: '${post.operationId}', commit: '${patch.operationId}', read: '${get.operationId}',`,
      `    checksum: ${!!fields.sourceFileChecksum}, parents: ${JSON.stringify(parents)}, placements: ${placements},`,
      `    extra: ${JSON.stringify(checks)}, required: ${JSON.stringify(required)},`,
      "  },",
    );
  }
  assert.ok(inputs.length > 0);
  return [
    "import type { RequestFor } from '../client.js';",
    "",
    "export interface AssetFile { file: string; fileName?: string }",
    "export interface AssetInputs {",
    ...inputs,
    "}",
    "",
    "export const assets = {",
    ...definitions,
    "} as const;",
  ];
}
