import { inMemoryState, RemovalPolicy } from "alchemy";
import { apply } from "alchemy/Apply";
import * as Plan from "alchemy/Plan";
import * as Stack from "alchemy/Stack";
import { Effect } from "effect";
import { expect, test } from "vitest";

import { AppleClient } from "../src/client.js";
import * as Apple from "../src/index.js";
import { mockAppleFetch, requestData, testSigningKey } from "./helpers/apple-http.js";
import { engine } from "./helpers/engine.js";

const identity = { identifier: "dev.example.app", name: "Example" };
const registered = {
  type: "bundleIds",
  id: "BUNDLE123",
  attributes: { ...identity, platform: "UNIVERSAL" },
};

// Apple's create response can differ from the requested platform before any capabilities exist.
function bundleService() {
  const writes: unknown[] = [];
  let exists = false;
  const fetcher = mockAppleFetch(async (url, init) => {
    const request = new Request(url, init);
    const path = new URL(request.url).pathname;
    if (path === "/v1/bundleIds" && request.method === "GET")
      return Response.json({ data: exists ? [registered] : [] });
    if (path === "/v1/bundleIds" && request.method === "POST") {
      writes.push(await requestData(init?.body));
      exists = true;
      return Response.json({ data: registered }, { status: 201 });
    }
    if (path === `/v1/bundleIds/${registered.id}` && request.method === "DELETE" && exists) {
      writes.push("delete");
      exists = false;
      return new Response(null, { status: 204 });
    }
    throw new Error(`Unexpected ${request.method} ${path}`);
  });
  const client = new AppleClient(
    { type: "individual", keyId: "test", privateKey: testSigningKey().privateKey },
    fetcher,
  );
  return { client, writes };
}

test.each(["IOS", "MAC_OS", "UNIVERSAL"] as const)(
  "%s bundle: deploy, no-op, destroy",
  async (platform) => {
    const { client, writes } = bundleService();
    const stack = Stack.make({
      name: "Bundle",
      state: inMemoryState(),
      providers: Apple.providers(client),
    })(
      Effect.gen(function* () {
        const bundle = yield* Apple.BundleId("App", { ...identity, platform }).pipe(
          RemovalPolicy.destroy(),
        );
        return { id: bundle.id, platform: bundle.platform };
      }),
    );
    const run = Effect.gen(function* () {
      const instance = yield* stack;
      const initial = yield* Effect.provide(Plan.make(instance), instance.services);
      expect(writes).toEqual([]);
      const result = yield* Effect.provide(apply(initial), instance.services);
      expect(result).toEqual({ id: registered.id, platform: "UNIVERSAL" });
      const next = yield* Effect.provide(Plan.make(instance), instance.services);
      expect(next.resources.App?.action).toBe("noop");
      const destroy = yield* Effect.provide(Plan.destroy(instance), instance.services);
      yield* Effect.provide(apply(destroy), instance.services);
    });
    await Effect.runPromise(run.pipe(Effect.provide(engine), Effect.scoped));
    expect(writes).toEqual([
      { type: "bundleIds", attributes: { ...identity, platform } },
      "delete",
    ]);
  },
);
