import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  createWriteStream,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";

import {
  operationsOf,
  field,
  ref,
  type Schema,
  type Specification,
  type Operation,
  type Parameter,
  type PathItem,
  type Route,
} from "./openapi.ts";
import { generateResources } from "./resources.ts";
import { uploadBindings } from "./uploads.ts";

const archive =
  "https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip";

async function downloadSpec() {
  const directory = mkdtempSync(".apple-spec-");
  try {
    const zip = join(directory, "spec.zip");
    const response = await fetch(archive, {
      redirect: "error",
      signal: AbortSignal.timeout(60_000),
    });
    if (!response.ok || !response.body)
      throw new Error("Apple OpenAPI download failed: HTTP " + response.status);
    await pipeline(
      response.body,
      async function* (chunks: AsyncIterable<Uint8Array>) {
        let size = 0;
        for await (const chunk of chunks) {
          size += chunk.length;
          if (size > 16 * 1024 * 1024) throw new Error("Apple OpenAPI archive exceeds 16 MiB");
          yield chunk;
        }
      },
      createWriteStream(zip, { flags: "wx" }),
    );
    // Extract only the JSON to stdout, never paths from the archive.
    return execFileSync("unzip", ["-p", zip, "openapi.oas.json"], { maxBuffer: 32 * 1024 * 1024 });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

const [source = "", ...extra] = process.argv.slice(2);
assert.ok(
  extra.length === 0 && (!source.startsWith("-") || source === "--update"),
  "Usage: node scripts/codegen/generate.ts [file | --update]",
);
const update = source === "--update";
const raw = source && !update ? readFileSync(source) : await downloadSpec();
const checksum = "ba2ab338aa3ecb68948aefa5514d56d22df933422b9d8b5b25f17569e0d3e259";
const digest = createHash("sha256").update(raw).digest("hex");
if (!update)
  assert.equal(
    digest,
    checksum,
    "Run pnpm generate:update and review the new Apple specification before updating the checksum",
  );
const spec = JSON.parse(raw.toString("utf8")) as Specification;
assert.equal(spec.openapi, "3.0.1");
if (update) {
  // Stage a candidate for review without changing the pin or the generated client.
  writeFileSync("openapi.oas.json", raw);
  console.log("Downloaded App Store Connect", spec.info.version, "to openapi.oas.json");
  console.log(
    "SHA-256:",
    digest,
    digest === checksum ? "(matches pin)" : "(review before updating the pin)",
  );
  process.exit(0);
}
const { schemas } = spec.components;

// Apple returns these values on reads. Keep the shared input and filter types intact.
const { BundleId, BundleIdCapability, BundleIdPlatform } = schemas;
assert.ok(BundleId && BundleIdCapability && BundleIdPlatform?.enum);
const attributes = field(BundleId, "attributes");
const platform = field(attributes, "platform");
const settings = field(field(BundleIdCapability, "attributes"), "settings");
assert.equal(platform.$ref, "#/components/schemas/BundleIdPlatform");
assert.ok(!BundleIdPlatform.enum.includes("SERVICES") && settings.nullable !== true);
assert.ok(attributes.properties);
attributes.properties.platform = { oneOf: [platform, { enum: ["SERVICES"] }] };
settings.nullable = true;

const quote = JSON.stringify;

function union(types: string[]) {
  return [...new Set(types)].join(" | ") || "never";
}

function objectType({ properties = {}, required = [], additionalProperties }: Schema): string {
  // Apple's anyOf branches can require fields typed only in the enclosing schema.
  const names = new Set([...Object.keys(properties), ...required]);
  const fields = [];
  for (const name of names) {
    const type = Object.hasOwn(properties, name) ? schemaType(properties[name]!) : "unknown";
    fields.push(`${quote(name)}${required.includes(name) ? "" : "?"}: ${type};`);
  }
  if (additionalProperties !== undefined && additionalProperties !== false) {
    const value = additionalProperties === true ? "unknown" : schemaType(additionalProperties);
    fields.push(`[key: string]: ${value};`);
  }
  if (fields.length === 0)
    return additionalProperties === false ? "Record<string, never>" : "object";
  return `{ ${fields.join(" ")} }`;
}

function schemaType(schema: Schema): string {
  const parts = [];
  if (schema.$ref !== undefined) {
    const name = ref(schema).replaceAll("~1", "/").replaceAll("~0", "~");
    assert.ok(Object.hasOwn(schemas, name), `Unknown schema: ${name}`);
    parts.push(`Schemas[${quote(name)}]`);
  }
  // Some fields[...] query parameters declare an empty enum. Use their base type.
  if (schema.enum && schema.enum.length > 0) {
    parts.push(`(${union(schema.enum.map((value) => quote(value)))})`);
  } else if (
    schema.type === "object" ||
    schema.properties ||
    schema.required ||
    schema.additionalProperties !== undefined
  ) {
    parts.push(objectType(schema));
  } else if (schema.type === "array") {
    parts.push(`Array<${schemaType(schema.items ?? {})}>`);
  } else if (schema.type === "integer" || schema.type === "number") {
    parts.push("number");
  } else if (schema.type === "string") {
    parts.push(schema.format === "binary" ? "Uint8Array" : "string");
  } else if (schema.type === "boolean") {
    parts.push("boolean");
  }
  for (const item of schema.allOf ?? []) parts.push(`(${schemaType(item)})`);
  for (const alternatives of [schema.oneOf, schema.anyOf]) {
    if (alternatives) parts.push(`(${union(alternatives.map((item) => schemaType(item)))})`);
  }
  if (parts.length === 0) {
    assert.deepEqual(schema, {}, "Unsupported schema");
    return "unknown";
  }
  const type = parts.join(" & ");
  return schema.nullable === true ? `${type} | null` : type;
}

function inputType(parameters: Parameter[], operation: Operation) {
  const fields = [];
  for (const location of ["path", "query"]) {
    const properties = Object.create(null) as Record<string, Schema>;
    const required = [];
    for (const parameter of parameters) {
      if (parameter.in !== location) continue;
      const { name, schema, required: mandatory } = parameter;
      properties[name] = schema;
      if (location === "path" || mandatory === true) required.push(name);
    }
    if (Object.keys(properties).length === 0) continue;
    fields.push(
      `${location}${required.length > 0 ? "" : "?"}: ${objectType({ properties, required })};`,
    );
  }
  if (operation.requestBody) {
    const bodies = Object.values(operation.requestBody.content).map((media) =>
      schemaType(media.schema),
    );
    fields.push(`body: ${union(bodies)};`);
  }
  return `{ ${fields.join(" ")} }`;
}

function parametersFor(path: string, item: PathItem, operation: Operation) {
  // Operation parameters override path parameters of the same name and location.
  const parameters = new Map<string, Parameter>();
  for (const param of [...(item.parameters ?? []), ...(operation.parameters ?? [])]) {
    if (param.in === "path") {
      assert.ok(param.name === "id" && param.required === true && path.includes("{id}"));
    } else {
      assert.ok(param.in === "query" && param.style === "form");
      if (param.schema.type === "array") assert.equal(param.explode, false);
    }
    parameters.set(param.in + ":" + param.name, param);
  }
  return [...parameters.values()];
}

function responseTypes({ responses, operationId }: Operation) {
  const formats = new Set<string>();
  const outputs = [];
  for (const [status, { content }] of Object.entries(responses)) {
    if (!status.startsWith("2")) continue;
    if (!content) {
      outputs.push("void");
      continue;
    }
    for (const [mime, media] of Object.entries(content)) {
      assert.ok(mime.endsWith("json") || mime === "text/csv" || mime === "application/a-gzip");
      formats.add(mime);
      // Prefer JSON when CSV is also available.
      if (mime === "text/csv" && content["application/json"]) continue;
      outputs.push(schemaType(media.schema));
    }
  }
  assert.ok(outputs.length > 0, "Missing response: " + operationId);
  return { accept: [...formats].toSorted((a, b) => a.localeCompare(b)), output: union(outputs) };
}

const operations = [];
const routes = new Map<string, Route>();
for (const [path, item] of Object.entries(spec.paths)) {
  for (const [method, operation] of operationsOf(item)) {
    const id = operation.operationId;
    assert.ok(id && !routes.has(id), "Missing or duplicate operation: " + method + " " + path);
    const params = parametersFor(path, item, operation);
    const required = params
      .filter((p) => p.in === "query" && p.required === true)
      .map((p) => p.name);
    if (operation.requestBody) {
      assert.equal(operation.requestBody.required, true);
      assert.deepEqual(Object.keys(operation.requestBody.content), ["application/json"]);
    }

    const { accept, output } = responseTypes(operation);
    routes.set(id, [method.toUpperCase(), path, required, !!operation.requestBody, accept]);
    operations.push(
      "  " + quote(id) + ": {",
      "    input: " + inputType(params, operation) + ";",
      "    output: " + output + ";",
      "  };",
    );
  }
}

const directory = new URL("../../src/generated/", import.meta.url);
mkdirSync(directory, { recursive: true });
function write(file: string, lines: string[]) {
  const header =
    "// Generated from App Store Connect " +
    spec.info.version +
    " by scripts/codegen/generate.ts. Do not edit.";
  writeFileSync(new URL(file, directory), [header, ...lines, ""].join("\n"));
}

write("Schemas.ts", [
  "export interface Schemas {",
  ...Object.entries(schemas).map(
    ([name, schema]) => "  " + quote(name) + ": " + schemaType(schema) + ";",
  ),
  "}",
]);
write("Operations.ts", [
  "import type { Schemas } from './Schemas.js';",
  "",
  "export interface Operations {",
  ...operations,
  "}",
]);
write("Routes.ts", [
  "import type { Operations } from './Operations.js';",
  "",
  "export type Route = readonly [method: string, path: string, requiredQuery: readonly string[], body: boolean, formats: readonly string[]];",
  "export const routes = {",
  ...Array.from(routes, ([id, route]) => "  " + quote(id) + ": " + quote(route) + ","),
  "} as const satisfies Record<keyof Operations, Route>;",
]);
write("Assets.ts", uploadBindings(spec));
generateResources(spec, routes);

// Apply the same formatting rules as pnpm fmt, including the client table exclusions.
execFileSync("pnpm", ["exec", "oxfmt", "--write", "src/generated"], {
  cwd: new URL("../../", import.meta.url),
  stdio: "inherit",
});
console.log(spec.info.version, routes.size, "operations,", Object.keys(schemas).length, "schemas");
