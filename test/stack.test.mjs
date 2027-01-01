import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";

import { afterEach, test, vi } from "vitest";

afterEach(() => {
  vi.restoreAllMocks();
});
import { inMemoryState } from "alchemy";
import { AdoptPolicy } from "alchemy/AdoptPolicy";
import { apply } from "alchemy/Apply";
import * as Plan from "alchemy/Plan";
import * as Stack from "alchemy/Stack";
import { Stage } from "alchemy/Stage";
import { Effect, Redacted } from "effect";

import * as Apple from "../src/index.js";

const credentials = {
  type: "team",
  issuerId: "test-team",
  keyId: "test-key",
  privateKey: Redacted.make(
    generateKeyPairSync("ec", { namedCurve: "prime256v1" })
      .privateKey.export({ format: "pem", type: "pkcs8" })
      .toString(),
  ),
};

function testStack() {
  return Stack.make({
    name: "TestFlight",
    state: inMemoryState(),
    providers: Apple.providers(credentials),
  })(
    Effect.gen(function* () {
      const app = Apple.App.lookup({ bundleId: "dev.example.app" });
      const group = yield* Apple.BetaGroup("Beta", { appId: app.id, name: "External" });
      return { groupId: group.id };
    }),
  );
}

test("Alchemy plans and applies a TestFlight group without owning the app", async () => {
  const writes = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    const { pathname, searchParams } = new URL(url);
    if (pathname === "/v1/apps" && searchParams.get("filter[bundleId]") === "dev.example.app") {
      return Response.json({
        data: [{ id: "123", type: "apps", attributes: { bundleId: "dev.example.app" } }],
      });
    }
    if (pathname === "/v1/apps/123/betaGroups") return Response.json({ data: [] });
    if (pathname === "/v1/betaGroups" && init.method === "POST") {
      const { data } = JSON.parse(await new Response(init.body).text());
      writes.push(data);
      return Response.json({ data: { ...data, id: "group-1" } }, { status: 201 });
    }
    throw new Error("Unexpected request");
  });

  const deploy = Effect.gen(function* () {
    const stack = yield* testStack();
    assert.deepEqual(Object.keys(stack.resources), ["Beta"]);
    assert.equal(stack.resources.Beta.RemovalPolicy, "retain");
    const plan = yield* Effect.provide(Plan.make(stack), stack.services);
    assert.equal(writes.length, 0);
    const output = yield* Effect.provide(apply(plan), stack.services);
    const next = yield* Effect.provide(Plan.make(stack), stack.services);
    assert.equal(next.resources.Beta.action, "noop");
    const destroy = yield* Effect.provide(Plan.destroy(stack), stack.services);
    yield* Effect.provide(apply(destroy), stack.services);
    return output;
  });
  const result = await Effect.runPromise(
    deploy.pipe(Effect.provideService(Stage, "test"), Effect.scoped),
  );
  assert.deepEqual(result, { groupId: "group-1" });
  assert.deepEqual(writes, [
    {
      type: "betaGroups",
      attributes: { name: "External" },
      relationships: { app: { data: { type: "apps", id: "123" } } },
    },
  ]);
});

test("Alchemy requires explicit adoption before patching an existing group", async () => {
  const writes = [];
  const group = {
    id: "42",
    type: "betaGroups",
    attributes: { name: "External", feedbackEnabled: true },
  };
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    if (init.method === "GET") return Response.json({ data: [group] });
    writes.push([init.method, new URL(url).pathname, JSON.parse(init.body).data]);
    return Response.json({
      data: { ...group, attributes: { name: "External", feedbackEnabled: false } },
    });
  });
  const program = Effect.gen(function* () {
    const stack = yield* Stack.make({
      name: "TestFlight",
      state: inMemoryState(),
      providers: Apple.providers(credentials),
    })(
      Effect.gen(function* () {
        const group = yield* Apple.BetaGroup("Beta", {
          appId: "123",
          name: "External",
          feedbackEnabled: false,
        });
        return { id: group.id };
      }),
    );
    const plan = yield* Effect.provide(Plan.make(stack), stack.services);
    return yield* Effect.provide(apply(plan), stack.services);
  });
  const deploy = (adopt) =>
    Effect.runPromise(
      program.pipe(
        Effect.provideService(Stage, "test"),
        Effect.provideService(AdoptPolicy, adopt),
        Effect.scoped,
      ),
    );
  await assert.rejects(deploy(false), /Cannot adopt/);
  assert.deepEqual(writes, []);
  assert.deepEqual(await deploy(true), { id: "42" });
  assert.deepEqual(writes, [
    [
      "PATCH",
      "/v1/betaGroups/42",
      {
        type: "betaGroups",
        id: "42",
        attributes: { feedbackEnabled: false },
      },
    ],
  ]);
});
