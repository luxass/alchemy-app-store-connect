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

import { generateResources } from "./resources.mjs";
import { uploadBindings } from "./uploads.mjs";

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
      async function* (chunks) {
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

const [source, ...extra] = process.argv.slice(2);
assert(
  !extra.length && (!source?.startsWith("-") || source === "--update"),
  "Usage: node scripts/generate.mjs [file | --update]",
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
const spec = JSON.parse(raw);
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
const bundle = schemas.BundleId.properties.attributes.properties;
const settings = schemas.BundleIdCapability.properties.attributes.properties.settings;
assert.equal(bundle.platform.$ref, "#/components/schemas/BundleIdPlatform");
assert(!schemas.BundleIdPlatform.enum.includes("SERVICES") && !settings.nullable);
bundle.platform = { oneOf: [bundle.platform, { enum: ["SERVICES"] }] };
settings.nullable = true;

const quote = JSON.stringify;

function union(types) {
  return [...new Set(types)].join(" | ") || "never";
}

function objectType({ properties = {}, required = [], additionalProperties }) {
  // Apple's anyOf branches can require fields typed only in the enclosing schema.
  const names = new Set([...Object.keys(properties), ...required]);
  const fields = [];
  for (const name of names) {
    const type = Object.hasOwn(properties, name) ? schemaType(properties[name]) : "unknown";
    fields.push(`${quote(name)}${required.includes(name) ? "" : "?"}: ${type};`);
  }
  if (additionalProperties) {
    const value = additionalProperties === true ? "unknown" : schemaType(additionalProperties);
    fields.push(`[key: string]: ${value};`);
  }
  if (!fields.length) return additionalProperties === false ? "Record<string, never>" : "object";
  return `{ ${fields.join(" ")} }`;
}

function schemaType(schema) {
  const parts = [];
  if (schema.$ref) {
    const name = schema.$ref.split("/").pop().replaceAll("~1", "/").replaceAll("~0", "~");
    assert(Object.hasOwn(schemas, name), `Unknown schema: ${name}`);
    parts.push(`Schemas[${quote(name)}]`);
  }
  // Some fields[...] query parameters declare an empty enum. Use their base type.
  if (schema.enum?.length) {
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
    if (alternatives) parts.push(`(${union(alternatives.map(schemaType))})`);
  }
  if (!parts.length) {
    assert.deepEqual(schema, {}, "Unsupported schema");
    return "unknown";
  }
  const type = parts.join(" & ");
  return schema.nullable ? `${type} | null` : type;
}

function inputType(parameters, operation) {
  const fields = [];
  for (const location of ["path", "query"]) {
    const properties = Object.create(null);
    const required = [];
    for (const parameter of parameters) {
      if (parameter.in !== location) continue;
      const { name, schema, required: mandatory } = parameter;
      properties[name] = schema;
      if (location === "path" || mandatory) required.push(name);
    }
    if (!Object.keys(properties).length) continue;
    fields.push(
      `${location}${required.length ? "" : "?"}: ${objectType({ properties, required })};`,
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

function parametersFor(path, item, operation) {
  // Operation parameters override path parameters of the same name and location.
  const parameters = new Map();
  for (const param of [...(item.parameters ?? []), ...(operation.parameters ?? [])]) {
    if (param.in === "path") {
      assert(param.name === "id" && param.required && path.includes("{id}"));
    } else {
      assert(param.in === "query" && param.style === "form");
      if (param.schema.type === "array") assert.equal(param.explode, false);
    }
    parameters.set(param.in + ":" + param.name, param);
  }
  return [...parameters.values()];
}

const operations = [];
const routes = new Map();
for (const [path, item] of Object.entries(spec.paths)) {
  for (const [method, operation] of Object.entries(item)) {
    if (method === "parameters") continue;
    const id = operation.operationId;
    assert(id && !routes.has(id), "Missing or duplicate operation: " + method + " " + path);
    assert(["get", "post", "patch", "delete"].includes(method));
    const params = parametersFor(path, item, operation);
    const required = params.filter((p) => p.in === "query" && p.required).map((p) => p.name);
    if (operation.requestBody) {
      assert(operation.requestBody.required);
      assert.deepEqual(Object.keys(operation.requestBody.content), ["application/json"]);
    }

    const formats = new Set();
    const outputs = [];
    for (const [status, response] of Object.entries(operation.responses)) {
      if (!status.startsWith("2")) continue;
      if (!response.content) outputs.push("void");
      for (const [mime, media] of Object.entries(response.content ?? {})) {
        assert(mime.endsWith("json") || mime === "text/csv" || mime === "application/a-gzip");
        formats.add(mime);
        if (mime !== "text/csv" || !response.content["application/json"]) {
          outputs.push(schemaType(media.schema));
        }
      }
    }
    assert(outputs.length, "Missing response: " + id);
    const accept = [...formats].toSorted((a, b) => a.localeCompare(b)); // Prefer JSON when CSV is also available.
    routes.set(id, [method.toUpperCase(), path, required, !!operation.requestBody, accept]);
    operations.push(
      "  " + quote(id) + ": {",
      "    input: " + inputType(params, operation) + ";",
      "    output: " + union(outputs) + ";",
      "  };",
    );
  }
}

const directory = new URL("../src/generated/", import.meta.url);
mkdirSync(directory, { recursive: true });
function write(file, lines) {
  const header =
    "// Generated from App Store Connect " +
    spec.info.version +
    " by scripts/generate.mjs. Do not edit.";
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
  cwd: new URL("../", import.meta.url),
  stdio: "inherit",
});
console.log(spec.info.version, routes.size, "operations,", Object.keys(schemas).length, "schemas");
