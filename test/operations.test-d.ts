import type {
  AppleClient,
  AppleClientError,
  ResponseFor,
} from "@luxass/alchemy-app-store-connect/client";
import type { Effect } from "effect";
import { expectTypeOf, test } from "vitest";

declare const client: AppleClient;

test("operation names select their request and response types", () => {
  const app = client.call("apps_getInstance", { path: { id: "1" } });
  expectTypeOf(app).toEqualTypeOf<
    Effect.Effect<ResponseFor<"apps_getInstance">, AppleClientError>
  >();
  client.call("betaGroups_createInstance", {
    body: {
      data: {
        type: "betaGroups",
        attributes: { name: "External" },
        relationships: { app: { data: { type: "apps", id: "123" } } },
      },
    },
  });
});

test("invalid operations and incomplete requests are rejected", () => {
  // @ts-expect-error App ID is required.
  client.call("apps_getInstance", {});
  // @ts-expect-error A finance report requires filters.
  client.call("financeReports_getCollection", {});
  // @ts-expect-error Apple doesn't expose POST /apps.
  client.call("apps_createInstance", {});
  // @ts-expect-error Deleting a beta group relationship requires a request body.
  client.call("betaGroups_betaTesters_deleteToManyRelationship", { path: { id: "1" } });
});
