import { readFileSync } from "node:fs";

import { Effect } from "effect";
import { expect, test, vi } from "vitest";

import type { Specification } from "../scripts/codegen/openapi.js";
import { AppleClient, type OperationId } from "../src/client.js";
import { routes, type Route } from "../src/generated/Routes.js";
import { mockAppleFetch, testSigningKey, type AppleResponder } from "./helpers/apple-http.js";

const credentials = {
  type: "team" as const,
  issuerId: "issuer",
  keyId: "key",
  privateKey: testSigningKey().privateKey,
};

// Exercise the runtime boundary with synthetic bodies and deliberately invalid inputs
// that the public overloads reject at compile time.
interface TransportInput {
  path?: { id: string };
  query?: Record<string, string[]>;
  body?: object;
}

function transport(respond: AppleResponder) {
  const client = new AppleClient(credentials, mockAppleFetch(respond));
  const call = client.call.bind(client) as (
    id: OperationId,
    input: TransportInput,
    format?: "text/csv",
  ) => Effect.Effect<unknown, unknown>;
  return (id: OperationId, input: TransportInput, format?: "text/csv") =>
    Effect.runPromise(call(id, input, format));
}

// Check the local archive independently of the generator when available.
const schemaFile = process.env.APPLE_OPENAPI_FILE;
if (schemaFile !== undefined && schemaFile !== "") {
  test("the published Apple schema and transport cover exactly the same operations", () => {
    const spec = JSON.parse(readFileSync(schemaFile, "utf8")) as Specification;
    const missing = new Map<string, Route>(Object.entries(routes));
    for (const [path, { parameters = [], ...operations }] of Object.entries(spec.paths)) {
      for (const [verb, op] of Object.entries(operations)) {
        const route = missing.get(op.operationId);
        if (!route) expect.fail(`Missing route for ${op.operationId}`);
        missing.delete(op.operationId);
        const [method, pattern, required, body, formats] = route;
        expect(method.toLowerCase()).toBe(verb);
        expect(pattern).toBe(path);
        expect(body).toBe(Boolean(op.requestBody));
        const query = [...parameters, ...(op.parameters ?? [])];
        expect(required).toStrictEqual(
          query.filter((p) => p.required === true && p.in === "query").map((p) => p.name),
        );
        const success = Object.entries(op.responses).filter(
          ([code]) => Number(code) < 300 && Number(code) >= 200,
        );
        expect(formats).toStrictEqual([
          ...new Set(success.flatMap(([, res]) => Object.keys(res.content ?? {}))),
        ]);
      }
    }
    expect(missing.size).toBe(0);
  });
}

test("every operation serializes its method, path, required queries, body and response formats", async () => {
  const requests: Request[] = [];
  const call = transport((url, init) => {
    const request = new Request(url, init);
    requests.push(request);
    const mime = request.headers.get("accept");
    if (mime === null || mime === "") return new Response(null, { status: 204 });
    return mime.endsWith("json")
      ? Response.json({ data: [], links: { next: "next" } })
      : new Response(Uint8Array.of(0, 255));
  });
  const ids = Object.keys(routes) as OperationId[];
  expect(ids.length).toBeGreaterThan(0);
  for (const id of ids) {
    const [verb, path, required, hasBody, formats]: Route = routes[id];
    const input: TransportInput = {};
    if (path.includes("{id}")) input.path = { id: "a/b ?" };
    if (required.length > 0)
      input.query = Object.fromEntries(required.map((key) => [key, ["one", "two"]]));
    if (hasBody) input.body = { data: { type: "example" }, included: [] };
    for (const format of formats.length > 0 ? formats : [undefined]) {
      const output = await call(id, input, format === "text/csv" ? format : undefined);
      const request = requests.pop();
      if (!request) expect.fail(`Missing request for ${id}`);
      const url = new URL(request.url);
      expect(url.pathname, id).toBe(path.replace("{id}", "a%2Fb%20%3F"));
      expect(request.method, id).toBe(verb);
      for (const key of required) expect(url.searchParams.get(key), id).toBe("one,two");
      expect(await request.text(), id).toBe(hasBody ? JSON.stringify(input.body) : "");
      expect(request.headers.get("accept"), id).toBe(format ?? null);
      if (format === undefined) expect(output, id).toBeUndefined();
      else if (format.endsWith("json"))
        expect(output, id).toStrictEqual({ data: [], links: { next: "next" } });
      else if (format === "text/csv")
        expect(output, id).toBe(new TextDecoder().decode(Uint8Array.of(0, 255)));
      else expect(output, id).toStrictEqual(Uint8Array.of(0, 255));
    }
  }
});

test("invalid inputs fail before transport", async () => {
  const respond = vi.fn(() => expect.fail("unexpected request"));
  const call = transport(respond);
  await expect(call("apps_getInstance", { path: { id: ".." } })).rejects.toThrow(/path.id/u);
  await expect(call("financeReports_getCollection", {})).rejects.toThrow(/filter/u);
  await expect(call("betaGroups_createInstance", {})).rejects.toThrow(/body/u);
  await expect(call("apps_getCollection", {}, "text/csv")).rejects.toThrow(/format/u);
  expect(respond).not.toHaveBeenCalled();
});
