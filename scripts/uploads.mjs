import assert from "node:assert/strict";

// Only the reservation + uploadOperations + uploaded protocol. Builds and background
// assets have their own delivery workflows and compound checksum requirements.
export function uploadBindings(spec) {
  const schemas = spec.components.schemas;
  const resolve = (schema) => (schema?.$ref ? schemas[schema.$ref.split("/").at(-1)] : schema);
  const document = (message) =>
    resolve(message?.content?.["application/json"]?.schema)?.properties?.data;
  const definitions = [];
  const inputs = [];
  for (const [path, { post }] of Object.entries(spec.paths)) {
    if (!post || post.deprecated) continue;
    const request = document(post.requestBody)?.properties;
    const attrs = request?.attributes;
    if (!attrs?.properties?.fileSize || !attrs.properties.fileName) continue;
    const { get, patch } = spec.paths[path + "/{id}"];
    const update = document(patch.requestBody).properties;
    const fields = update.attributes.properties;
    if (fields.sourceFileChecksums) continue;
    const family = post.operationId.replace(/_createInstance$/, "");
    const [type] = request.type.enum;
    const response = document(post.responses["201"]);
    const record = resolve(response).properties;
    assert(fields.uploaded && get && !get.deprecated && !patch.deprecated, family);
    assert.deepEqual(update.type.enum, [type]);
    assert.deepEqual(record.type.enum, [type]);
    assert.equal(document(patch.responses["200"]).$ref, response.$ref);
    assert.equal(document(get.responses["200"]).$ref, response.$ref);
    const attributes = record.attributes;
    const variants = attributes.oneOf ?? [attributes];
    assert(
      variants.some((variant) => {
        const shape = resolve(variant);
        return (shape.allOf ?? [shape]).some((part) => resolve(part).properties?.uploadOperations);
      }),
      "Unknown upload protocol: " + family,
    );

    const parents = [];
    let placements = false;
    for (const [name, relation] of Object.entries(request.relationships?.properties ?? {})) {
      const data = relation.properties.data;
      if (name === "placements") {
        assert.equal(data.items.properties.type.enum[0], "appAssetLibraryPlacements");
        placements = true;
      } else {
        const [target] = data.properties.type.enum;
        parents.push({ name, target, key: name + "Id" });
      }
    }
    if (parents.length === 1) assert.deepEqual(request.relationships.required, [parents[0].name]);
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
    const required = extra.filter((k) => attrs.required.includes(k));
    const checks = Object.fromEntries(
      extra.map((k) => [k, resolve(attrs.properties[k]).enum ?? null]),
    );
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
