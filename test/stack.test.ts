import { inMemoryState } from "alchemy";
import { AdoptPolicy } from "alchemy/AdoptPolicy";
import { apply } from "alchemy/Apply";
import * as Plan from "alchemy/Plan";
import * as Stack from "alchemy/Stack";
import { Effect } from "effect";
import { afterEach, expect, test, vi } from "vitest";

import * as Apple from "../src/index.js";
import { requestData, testSigningKey } from "./helpers/apple-http.js";
import { engine } from "./helpers/engine.js";

afterEach(() => {
  vi.restoreAllMocks();
});

const credentials = {
  type: "team" as const,
  issuerId: "test-team",
  keyId: "test-key",
  privateKey: testSigningKey().privateKey,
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
  const writes: object[] = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    const { pathname, searchParams } = new URL(new Request(url).url);
    if (pathname === "/v1/apps" && searchParams.get("filter[bundleId]") === "dev.example.app") {
      return Response.json({
        data: [{ id: "123", type: "apps", attributes: { bundleId: "dev.example.app" } }],
      });
    }
    if (pathname === "/v1/apps/123/betaGroups") return Response.json({ data: [] });
    if (pathname === "/v1/betaGroups" && init?.method === "POST") {
      const data = await requestData(init?.body);
      writes.push(data);
      return Response.json({ data: { ...data, id: "group-1" } }, { status: 201 });
    }
    throw new Error("Unexpected request");
  });

  const deploy = Effect.gen(function* () {
    const stack = yield* testStack();
    expect(Object.keys(stack.resources)).toStrictEqual(["Beta"]);
    expect(stack.resources.Beta?.RemovalPolicy).toBe("retain");
    const plan = yield* Effect.provide(Plan.make(stack), stack.services);
    expect(writes).toHaveLength(0);
    const output = yield* Effect.provide(apply(plan), stack.services);
    const next = yield* Effect.provide(Plan.make(stack), stack.services);
    expect(next.resources.Beta?.action).toBe("noop");
    const destroy = yield* Effect.provide(Plan.destroy(stack), stack.services);
    yield* Effect.provide(apply(destroy), stack.services);
    return output;
  });
  const result = await Effect.runPromise(deploy.pipe(Effect.provide(engine), Effect.scoped));
  expect(result).toStrictEqual({ groupId: "group-1" });
  expect(writes).toStrictEqual([
    {
      type: "betaGroups",
      attributes: { name: "External" },
      relationships: { app: { data: { type: "apps", id: "123" } } },
    },
  ]);
});

function deployExistingGroup(adopt: boolean) {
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
  return Effect.runPromise(
    program.pipe(Effect.provide(engine), Effect.provideService(AdoptPolicy, adopt), Effect.scoped),
  );
}

test("Alchemy requires explicit adoption before patching an existing group", async () => {
  const writes: [string, string, object][] = [];
  const group = {
    id: "42",
    type: "betaGroups",
    attributes: { name: "External", feedbackEnabled: true },
  };
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    if (init?.method === "GET") return Response.json({ data: [group] });
    const request = new Request(url, init);
    writes.push([request.method, new URL(request.url).pathname, await requestData(request.body)]);
    return Response.json({
      data: { ...group, attributes: { name: "External", feedbackEnabled: false } },
    });
  });
  await expect(deployExistingGroup(false)).rejects.toThrow(/Cannot adopt/u);
  expect(writes).toStrictEqual([]);
  expect(await deployExistingGroup(true)).toStrictEqual({ id: "42" });
  expect(writes).toStrictEqual([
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
