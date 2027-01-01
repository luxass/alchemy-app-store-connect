import * as Apple from "@luxass/alchemy-app-store-connect";
import * as Alchemy from "alchemy";
import { Effect } from "effect";

export default Alchemy.Stack(
  "TestFlight",
  { providers: Apple.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const app = Apple.App.lookup({ bundleId: "dev.example.app" });
    const group = yield* Apple.BetaGroup("External", {
      appId: app.id,
      name: "External testers",
      feedbackEnabled: true,
    });
    return { groupId: group.id };
  }),
);
