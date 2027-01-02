import { Config, Context, Effect } from "effect";

import { AppleClient } from "./client.js";

export class AppleApi extends Context.Service<AppleApi, AppleClient>()(
  "AppStoreConnect.AppleApi",
) {}

const configuredCredentials = Effect.gen(function* () {
  const type = yield* Config.Literals(["team", "individual"], "APP_STORE_CONNECT_KEY_TYPE").pipe(
    Config.withDefault("team" as const),
  );
  const keyId = yield* Config.NonEmptyString("APP_STORE_CONNECT_KEY_ID");
  const privateKey = yield* Config.Redacted("APP_STORE_CONNECT_PRIVATE_KEY");
  if (type === "individual") return { type, keyId, privateKey } as const;
  const issuerId = yield* Config.NonEmptyString("APP_STORE_CONNECT_ISSUER_ID");
  return { type, keyId, privateKey, issuerId } as const;
});

// A web-only stack must be able to bootstrap its first public API key.
export const configuredClient = Effect.gen(function* () {
  const context = yield* Effect.context();
  const credentials = yield* Effect.cached(
    configuredCredentials.pipe(Effect.provide(context), Effect.orDie),
  );
  return new AppleClient(credentials);
});
