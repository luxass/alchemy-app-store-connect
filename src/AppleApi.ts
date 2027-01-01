import { Config, Context, Effect } from "effect";

import { AppleClient } from "./client.js";

export class AppleApi extends Context.Service<AppleApi, AppleClient>()(
  "AppStoreConnect.AppleApi",
) {}

export const configuredClient = Effect.gen(function* () {
  const type = yield* Config.Literals(["team", "individual"], "APP_STORE_CONNECT_KEY_TYPE").pipe(
    Config.withDefault("team" as const),
  );
  const keyId = yield* Config.NonEmptyString("APP_STORE_CONNECT_KEY_ID");
  const privateKey = yield* Config.Redacted("APP_STORE_CONNECT_PRIVATE_KEY");
  if (type === "individual") return new AppleClient({ type, keyId, privateKey });
  const issuerId = yield* Config.NonEmptyString("APP_STORE_CONNECT_ISSUER_ID");
  return new AppleClient({ type, keyId, privateKey, issuerId });
});
