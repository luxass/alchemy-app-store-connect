import * as Apple from "@luxass/alchemy-app-store-connect";
import type { ApnsKeyProps } from "@luxass/alchemy-app-store-connect";
import type * as Web from "@luxass/alchemy-app-store-connect/web";
import type { Output } from "alchemy/Output";
import { expectTypeOf, test } from "vitest";

test("topic-specific APNs keys require both bundle IDs and an environment", () => {
  expectTypeOf<{
    name: string;
    bundleIds: string[];
    environment: "sandbox";
  }>().toExtend<ApnsKeyProps>();
  expectTypeOf<{ name: string; bundleIds: string[] }>().not.toExtend<ApnsKeyProps>();
  expectTypeOf<{ name: string; environment: "sandbox" }>().not.toExtend<ApnsKeyProps>();
});

test("resources accept Alchemy outputs and preserve their exported types", () => {
  const app = Apple.App.lookup({ bundleId: "dev.example.app" });
  expectTypeOf(app.id).toExtend<Output<string>>();
  Apple.BetaGroup("Beta", { appId: app.id, name: "External" });
  expectTypeOf<Apple.AppRegistration>().toEqualTypeOf<Web.App>();
  expectTypeOf<Apple.BundleId["id"]>().toExtend<Output<string>>();
  // @ts-expect-error Bundle registration requires a supported platform.
  Apple.BundleId("Bundle", { identifier: "dev.example.app", name: "Example", platform: "ANDROID" });
});
