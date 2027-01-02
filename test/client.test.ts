import assert from "node:assert/strict";
import { verify } from "node:crypto";

import { Effect, Stream } from "effect";
import { test, vi } from "vitest";

import { AppleClient } from "../src/client.js";
import { mockAppleFetch, testSigningKey, type AppleResponder } from "./helpers/apple-http.js";

const run = Effect.runPromise;
const decode = (part: string): unknown => JSON.parse(Buffer.from(part, "base64url").toString());
const remove = (api: AppleClient) =>
  run(api.call("bundleIds_deleteInstance", { path: { id: "1" } }));
const get = (client: AppleClient) => run(client.call("apps_getInstance", { path: { id: "1" } }));
const list = (client: AppleClient) =>
  run(Stream.runCollect(client.pages("apps_getCollection", {})));

const { privateKey, publicKey } = testSigningKey();
const credentials = {
  type: "team" as const,
  issuerId: "issuer",
  keyId: "key",
  privateKey,
};
function mockClient(respond: AppleResponder) {
  return new AppleClient(credentials, mockAppleFetch(respond));
}
const apps = "https://api.appstoreconnect.apple.com/v1/apps";
const app = { id: "1", type: "apps", attributes: { name: "Example" } };

test("signs ES256 team tokens, caches them and refreshes before expiry", async ({
  onTestFinished,
}) => {
  const iat = 1_800_000_000;
  vi.useFakeTimers({ toFake: ["Date"], now: iat * 1000 });
  onTestFinished(() => {
    vi.useRealTimers();
  });
  const headers: string[] = [];
  const client = mockClient((_, init) => {
    const authorization = new Headers(init?.headers).get("authorization");
    assert.ok(authorization !== null);
    headers.push(authorization);
    return Response.json({ data: app });
  });
  assert.deepEqual(await get(client), { data: app });
  await get(client);
  assert.equal(headers[0], headers[1]);
  assert.ok(headers[0] !== undefined);
  const token = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/u.exec(headers[0]);
  assert.ok(token);
  const [, header, payload, signature] = token;
  assert.ok(header !== undefined && payload !== undefined && signature !== undefined);
  assert.deepEqual(decode(header), { alg: "ES256", kid: "key", typ: "JWT" });
  assert.deepEqual(decode(payload), {
    iss: "issuer",
    aud: "appstoreconnect-v1",
    iat,
    exp: iat + 600,
  });
  assert.ok(
    verify(
      "sha256",
      Buffer.from(`${header}.${payload}`),
      { key: publicKey, dsaEncoding: "ieee-p1363" },
      Buffer.from(signature, "base64url"),
    ),
  );
  vi.advanceTimersByTime(580_000);
  await get(client);
  assert.notEqual(headers[2], headers[0]);
});

test("follows absolute and relative page links in order", async () => {
  const urls: string[] = [];
  const client = mockClient((url) => {
    urls.push(typeof url === "string" ? url : url instanceof URL ? url.href : url.url);
    const next = [`${apps}?page=2`, "?page=3", null][urls.length - 1];
    return Response.json({ data: [{ ...app, id: String(urls.length) }], links: { next } });
  });
  assert.deepEqual(
    (await list(client)).flatMap((page) => page.data.map((item) => item.id)),
    ["1", "2", "3"],
  );
  assert.deepEqual(urls, [apps, `${apps}?page=2`, `${apps}?page=3`]);
});

test("sends writes as JSON:API and accepts an empty delete response", async () => {
  const requests: Request[] = [];
  const client = mockClient((url, init) => {
    requests.push(new Request(url, init));
    return init?.method === "DELETE"
      ? new Response(null, { status: 204 })
      : Response.json({ data: app });
  });
  const create = {
    data: {
      type: "bundleIds",
      attributes: { name: "Example", identifier: "com.example", platform: "IOS" },
    },
  } as const;
  const update = { data: { type: "bundleIds", id: "1", attributes: { name: "Example" } } } as const;
  const path = { id: "1" };
  assert.deepEqual(await run(client.call("bundleIds_createInstance", { body: create })), {
    data: app,
  });
  assert.deepEqual(await run(client.call("bundleIds_updateInstance", { path, body: update })), {
    data: app,
  });
  await run(client.call("bundleIds_deleteInstance", { path }));
  const bundles = "https://api.appstoreconnect.apple.com/v1/bundleIds";
  assert.deepEqual(
    requests.map((r) => [r.method, r.url]),
    [
      ["POST", bundles],
      ["PATCH", bundles + "/1"],
      ["DELETE", bundles + "/1"],
    ],
  );
  for (const [index, request] of requests.slice(0, 2).entries()) {
    assert.equal(request.headers.get("content-type"), "application/json");
    assert.deepEqual(await request.json(), [create, update][index]);
  }
  assert.equal(requests[2]?.body, null);
});

test("delete conflicts report Apple's error code without echoing response details", async () => {
  const client = mockClient(() =>
    Response.json(
      {
        errors: [{ code: "ENTITY_ERROR.ATTRIBUTE.INVALID", detail: "secret", title: "secret" }],
      },
      { status: 409 },
    ),
  );
  await assert.rejects(remove(client), {
    message: "App Store Connect returned HTTP 409 (ENTITY_ERROR.ATTRIBUTE.INVALID)",
  });
  const malformed = mockClient(() =>
    Response.json({ errors: [null, { code: "secret\n" }] }, { status: 409 }),
  );
  await assert.rejects(remove(malformed), { message: "App Store Connect returned HTTP 409" });
});

test("get and delete report 404; failures omit sensitive details", async () => {
  const client = mockClient(() => new Response("secret", { status: 404 }));
  await assert.rejects(get(client), /HTTP 404/u);
  await assert.rejects(remove(client), /HTTP 404/u);
  await assert.rejects(list(client), /HTTP 404/u);
  const denied = mockClient(() => new Response(null, { status: 403 }));
  await assert.rejects(remove(denied), /HTTP 403/u);
  for (const response of [
    new Response("secret", { status: 403, statusText: "secret" }),
    new Response("secret"),
    Response.json({ data: null }),
    null,
  ]) {
    const failing = mockClient(() => {
      if (!response) throw new Error("secret");
      return response;
    });
    const pages = failing.pages("apps_getCollection", {
      query: { "filter[bundleId]": ["secret"] },
    });
    await assert.rejects(run(Stream.runCollect(pages)), (error: Error) => {
      assert.doesNotMatch(error.message, /secret/u);
      assert.equal(error.cause, undefined);
      return true;
    });
  }
});

test("rejects unsafe paths, page origins, loops and redirects before following", async () => {
  const redirects: unknown[] = [];
  let next: string | undefined;
  const client = mockClient((_, init) => {
    redirects.push(init?.redirect);
    return next === undefined
      ? Response.redirect("https://example.org", 302)
      : Response.json({ data: [], links: { next } });
  });
  for (const id of ["", ".", ".."]) {
    await assert.rejects(
      run(client.call("apps_getInstance", { path: { id } })),
      /requires path.id/u,
    );
  }
  await assert.rejects(get(client), /HTTP 302/u);
  for (next of ["https://example.org/v1/apps", "//example.org/v1/apps", "/v2/apps", apps]) {
    await assert.rejects(list(client), /URL|pagination loop/u);
  }
  assert.deepEqual(
    redirects,
    Array.from({ length: 5 }, () => "error"),
  );
});
