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
export function uploadBindings(spec: Specification) {
  const schemas = spec.components.schemas;
  const resolve = (schema: Schema) => {
    const result = schema.$ref ? schemas[ref(schema)] : schema;
    assert(result, schema.$ref);
    return result;
  };
  const document = (message?: Message) => {
    const schema = message?.content?.["application/json"]?.schema;
    return schema && resolve(schema).properties?.data;
  };
  const definitions = [];
  const inputs = [];
  for (const [path, { post }] of Object.entries(spec.paths)) {
    if (!post || post.deprecated) continue;
    const body = document(post.requestBody);
    const request = body?.properties;
    const attrs = request?.attributes;
    if (!attrs?.properties?.fileSize || !attrs.properties.fileName) continue;
    const item = spec.paths[path + "/{id}"];
    assert(item?.get && item.patch && body && request, path);
    const { get, patch } = item;
    const update = document(patch.requestBody);
    assert(update, path);
    const fields = field(update, "attributes").properties;
    assert(fields, path);
    if (fields.sourceFileChecksums) continue;
    const family = post.operationId.replace(/_createInstance$/, "");
    const type = discriminator(body);
    const response = document(post.responses["201"]);
    assert(response, family);
    const record = resolve(response);
    assert(fields.uploaded && get && !get.deprecated && !patch.deprecated, family);
    assert.deepEqual(field(update, "type").enum, [type]);
    assert.deepEqual(field(record, "type").enum, [type]);
    assert.equal(document(patch.responses["200"])?.$ref, response.$ref);
    assert.equal(document(get.responses["200"])?.$ref, response.$ref);
    const attributes = field(record, "attributes");
    const variants = attributes.oneOf ?? [attributes];
    assert(
      variants.some((variant) => {
        const shape = resolve(variant);
        return (shape.allOf ?? [shape]).some((part) => resolve(part).properties?.uploadOperations);
      }),
      "Unknown upload protocol: " + family,
    );

    const parents: { name: string; target: string; key: string }[] = [];
    let placements = false;
    for (const [name, relation] of Object.entries(request.relationships?.properties ?? {})) {
      const data = field(relation, "data");
      if (name === "placements") {
        assert(data.items);
        assert.equal(discriminator(data.items), "appAssetLibraryPlacements");
        placements = true;
      } else {
        const target = discriminator(data);
        parents.push({ name, target, key: name + "Id" });
      }
    }
    if (parents.length === 1) assert.deepEqual(request.relationships?.required, [parents[0]!.name]);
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
    const extra = Object.keys(attrs.properties).filter(
      (k) => !["fileName", "fileSize"].includes(k),
    );
    const required = extra.filter((k) => attrs.required?.includes(k));
    const checks = Object.fromEntries(extra.map((k) => [k, resolve(field(attrs, k)).enum ?? null]));
    const props = ["AssetFile"];
    if (owner) props.push(`(${owner})`);
    if (placements) props.push("{ placementIds?: readonly string[] }");
    if (extra.length)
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
  assert(inputs.length > 0);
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
