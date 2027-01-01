import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";

import { Effect, Redacted } from "effect";
import { test } from "vitest";

import { AppleClient } from "../src/client.js";
import { routes } from "../src/generated/Routes.js";

const credentials = {
  type: "team",
  issuerId: "issuer",
  keyId: "key",
  privateKey: Redacted.make(
    generateKeyPairSync("ec", { namedCurve: "prime256v1" })
      .privateKey.export({ format: "pem", type: "pkcs8" })
      .toString(),
  ),
};

// With the upstream archive available, check the runtime table independently
// of the generator. The transport tests below also run without the archive.
if (process.env.APPLE_OPENAPI_FILE) {
  test("the published Apple schema and transport cover exactly the same operations", () => {
    const spec = JSON.parse(readFileSync(process.env.APPLE_OPENAPI_FILE, "utf8"));
    const missing = new Set(Object.keys(routes));
    for (const [path, item] of Object.entries(spec.paths)) {
      for (const [verb, op] of Object.entries(item)) {
        if (verb === "parameters") continue;
        assert(missing.delete(op.operationId), op.operationId);
        const [method, pattern, required, body, formats] = routes[op.operationId];
        assert.equal(method.toLowerCase(), verb);
        assert.equal(pattern, path);
        assert.equal(body, !!op.requestBody);
        const query = [...(item.parameters ?? []), ...(op.parameters ?? [])];
        assert.deepEqual(
          required,
          query.filter((p) => p.required && p.in === "query").map((p) => p.name),
        );
        const success = Object.entries(op.responses).filter(
          ([code]) => Number(code) < 300 && Number(code) >= 200,
        );
        assert.deepEqual(formats, [
          ...new Set(success.flatMap(([, res]) => Object.keys(res.content ?? {}))),
        ]);
      }
    }
    assert.equal(missing.size, 0);
  });
}

test("every operation serializes its method, path, required queries, body and response formats", async () => {
  let request;
  const client = new AppleClient(credentials, async (url, init) => {
    request = new Request(url, init);
    const mime = request.headers.get("accept");
    if (!mime) return new Response(null, { status: 204 });
    return mime.endsWith("json")
      ? Response.json({ data: [], links: { next: "next" } })
      : new Response(Uint8Array.of(0, 255));
  });
  assert.ok(Object.keys(routes).length > 0);
  for (const [id, [verb, path, required, hasBody, formats]] of Object.entries(routes)) {
    const input = {};
    if (path.includes("{id}")) input.path = { id: "a/b ?" };
    if (required.length)
      input.query = Object.fromEntries(required.map((key) => [key, ["one", "two"]]));
    if (hasBody) input.body = { data: { type: "example" }, included: [] };
    for (const format of formats.length ? formats : [undefined]) {
      const output = await Effect.runPromise(
        client.call(id, input, format === "text/csv" ? format : undefined),
      );
      const url = new URL(request.url);
      assert.equal(url.pathname, path.replace("{id}", "a%2Fb%20%3F"), id);
      assert.equal(request.method, verb, id);
      for (const key of required) assert.equal(url.searchParams.get(key), "one,two", id);
      assert.equal(await request.text(), hasBody ? JSON.stringify(input.body) : "", id);
      assert.equal(request.headers.get("accept"), format ?? null, id);
      if (!format) assert.equal(output, undefined, id);
      else if (format.endsWith("json"))
        assert.deepEqual(output, { data: [], links: { next: "next" } }, id);
      else if (format === "text/csv")
        assert.equal(output, new TextDecoder().decode(Uint8Array.of(0, 255)), id);
      else assert.deepEqual(output, Uint8Array.of(0, 255), id);
    }
  }
});

test("invalid inputs fail before transport", async () => {
  const client = new AppleClient(credentials, async () => assert.fail("unexpected request"));
  await assert.rejects(
    Effect.runPromise(client.call("apps_getInstance", { path: { id: ".." } })),
    /path.id/,
  );
  await assert.rejects(
    Effect.runPromise(client.call("financeReports_getCollection", {})),
    /filter/,
  );
  await assert.rejects(Effect.runPromise(client.call("betaGroups_createInstance", {})), /body/);
  await assert.rejects(
    Effect.runPromise(client.call("apps_getCollection", {}, "text/csv")),
    /format/,
  );
});
