import * as Web from "@luxass/alchemy-app-store-connect/web";
import { inMemoryState, Stack } from "alchemy";
import * as Alchemist from "alchemy/Alchemist";
import { Effect } from "effect";

const identifier = process.argv[2]?.trim();
if (identifier === undefined || identifier === "" || process.argv.length !== 3) {
  console.error("Usage: node examples/web-plan.ts <existing-services-identifier>");
  process.exit(1);
}

const stack = Stack(
  "AppleWebPreview",
  { providers: Web.providers(), state: inMemoryState() },
  Effect.gen(function* () {
    // Use the registered name rather than proposing a rename during adoption.
    const existing = Web.ServiceId.lookup({ identifier });
    const service = yield* Web.ServiceId("SignIn", { identifier, name: existing.name });
    return { id: service.id };
  }),
);

const action = await Effect.runPromise(
  Alchemist.plan({ stack, stage: "preview", operation: "deploy", adopt: true }).pipe(
    Effect.map((plan) => plan.native.resources.SignIn?.action),
    Effect.provide(Alchemist.layer()),
    Effect.scoped,
  ),
);
console.log(`SignIn (Web.ServiceId): ${action}`);
if (action !== "adopted") {
  console.error("Expected an existing Services ID. Check the identifier and selected team.");
  process.exitCode = 1;
}
console.log("Preview only. No changes applied or state saved.");
