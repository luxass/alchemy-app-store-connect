import { Unowned } from "alchemy/AdoptPolicy";
import { findProviderByType } from "alchemy/Provider";
import { Effect } from "effect";
import { expect, test } from "vitest";

import { AppleClient } from "../src/client.js";
import * as Apple from "../src/index.js";
import {
  mockAppleFetch,
  requestData,
  testSigningKey,
  type AppleResponder,
} from "./helpers/apple-http.js";

const run = Effect.runPromise;
const credentials = {
  type: "individual" as const,
  keyId: "test",
  privateKey: testSigningKey().privateKey,
};
const context = {
  id: "test",
  fqn: "test",
  instanceId: "test",
  bindings: [],
  oldBindings: [],
  newBindings: [],
  session: undefined!,
  output: undefined,
  olds: undefined,
};
function fixture(name: string, fetcher: AppleResponder) {
  return run(
    findProviderByType("AppStoreConnect." + name).pipe(
      Effect.provide(Apple.providers(new AppleClient(credentials, mockAppleFetch(fetcher)))),
    ),
  );
}

const cases = [
  ["BundleId", "bundleIds", { identifier: "dev.example.app", name: "Example", platform: "IOS" }],
  [
    "BundleIdCapability",
    "bundleIdCapabilities",
    { capabilityType: "PUSH_NOTIFICATIONS" },
    "bundleId",
    "bundleIds",
  ],
  ["BetaGroup", "betaGroups", { name: "External", publicLinkEnabled: false }, "app", "apps"],
  [
    "AppInfoLocalization",
    "appInfoLocalizations",
    { name: "Example", locale: "en-US" },
    "appInfo",
    "appInfos",
  ],
  ["AppStoreVersion", "appStoreVersions", { platform: "IOS", versionString: "1.0" }, "app", "apps"],
  [
    "AppStoreVersionLocalization",
    "appStoreVersionLocalizations",
    { locale: "en-US" },
    "appStoreVersion",
    "appStoreVersions",
  ],
  ["SubscriptionGroup", "subscriptionGroups", { referenceName: "Premium" }, "app", "apps"],
  [
    "Subscription",
    "subscriptions",
    { productId: "premium.monthly", name: "Monthly" },
    "group",
    "subscriptionGroups",
  ],
] as const;

interface LiveResource {
  id: string;
  type: string;
  attributes: object;
}

function bundleWithCapabilities(live: LiveResource | undefined) {
  const refs = live ? [{ type: live.type, id: live.id }] : [];
  return Response.json({
    data: [
      {
        type: "bundleIds",
        id: "123",
        relationships: { bundleIdCapabilities: { data: refs } },
      },
    ],
    included: live ? [live] : [],
  });
}

for (const [name, type, attributes, relationship, parent] of cases) {
  test(`${name}: create, refresh by pinned ID, no-op, explicit deletion`, async () => {
    const parentKey = relationship === "bundleId" ? "bundleId" : `${relationship}Id`;
    const news = relationship ? { ...attributes, [parentKey]: "123" } : attributes;
    let live: LiveResource | undefined;
    const provider = await fixture(name, async (url, init) => {
      const { pathname, searchParams } = new URL(new Request(url).url);
      if (init?.method === "POST") {
        expect(pathname).toBe(`/v1/${type}`);
        expect(await requestData(init?.body)).toStrictEqual({
          type,
          attributes,
          ...(relationship && {
            relationships: { [relationship]: { data: { type: parent, id: "123" } } },
          }),
        });
        live = { type, attributes, id: "456" };
        return Response.json({ data: live });
      }
      if (init?.method === "DELETE") {
        expect(pathname).toBe(`/v1/${type}/456`);
        live = undefined;
        return new Response(null, { status: 204 });
      }
      expect(init?.method).toBe("GET");
      if (name === "BundleIdCapability") {
        expect(pathname).toBe("/v1/bundleIds");
        expect(searchParams.get("filter[id]")).toBe("123");
        expect(searchParams.get("include")).toBe(type);
        return bundleWithCapabilities(live);
      }
      if (live) {
        expect(pathname).toBe(`/v1/${type}/456`);
        return Response.json({ data: live });
      }
      expect(pathname).toBe(parent ? `/v1/${parent}/123/${type}` : "/v1/bundleIds");
      if (!parent) expect(searchParams.get("filter[identifier]")).toBe("dev.example.app");
      return Response.json({ data: [] });
    });
    const input = { ...context, news, olds: news };
    const output = await run(provider.reconcile(input));
    expect(await run(provider.read!({ ...input, output }))).toStrictEqual(output);
    expect(await run(provider.diff!({ ...input, output }))).toStrictEqual({ action: "noop" });
    expect(await run(provider.reconcile({ ...input, output }))).toBe(output);
    await run(provider.delete({ ...input, output }));
    expect(live).toBeUndefined();
  });
}

test("BundleId deletion reports Apple's conflict reason without exposing private data", async () => {
  const reason = "The App ID cannot be deleted because it is in use by an app.";
  const output = { id: "123", identifier: "dev.example.app" };
  for (const [detail, expected] of [
    [reason, `: ${reason}`],
    ["Authorization: Bearer secret", ""],
    [`${reason} user@example.test`, ""],
    [`${reason}\nsecret`, ""],
    [null, ""],
  ] as const) {
    const provider = await fixture("BundleId", () =>
      Response.json(
        {
          errors: [{ code: "ENTITY_ERROR", title: "secret", detail }],
        },
        { status: 409 },
      ),
    );
    await expect(run(provider.delete({ ...context, output }))).rejects.toMatchObject({
      message: `App Store Connect returned HTTP 409 (ENTITY_ERROR)${expected}`,
    });
  }
});

const app = {
  id: "1",
  type: "apps",
  attributes: { bundleId: "dev.example.app", primaryLocale: "fr-FR" },
};
const group = { id: "2", type: "betaGroups", attributes: { name: "Beta", feedbackEnabled: true } };

test("App supports read-only lookup and explicit adoption but never creates or deletes apps", async () => {
  const news = { bundleId: "dev.example.app" };
  const provider = await fixture("App", (_, init) => {
    expect(init?.method).toBe("GET");
    return Response.json({ data: [app] });
  });
  const input = { ...context, news, olds: news };
  const output = { ...app.attributes, id: app.id };
  expect(await run(provider.lookup!(news))).toStrictEqual(output);
  expect(Unowned.is(await run(provider.read!(input)))).toBe(true);
  await expect(run(provider.reconcile(input))).rejects.toThrow(/Create the app/u);
  await expect(run(provider.delete({ ...input, output }))).rejects.toThrow(
    /does not support deleting/u,
  );
  await expect(
    run(provider.diff!({ ...input, news: { bundleId: "another" }, output })),
  ).rejects.toThrow(/Cannot change/u);
});

test("patch only the declared drift, preserving omitted fields and false values", async () => {
  const output = { ...group.attributes, id: group.id, appId: "123" };
  const news = { appId: "123", name: "Beta", feedbackEnabled: false };
  const provider = await fixture("BetaGroup", async (url, init) => {
    expect(init?.method).toBe("PATCH");
    expect(new URL(new Request(url).url).pathname).toBe("/v1/betaGroups/2");
    expect(await requestData(init?.body)).toStrictEqual({
      type: "betaGroups",
      id: "2",
      attributes: { feedbackEnabled: false },
    });
    return Response.json({
      data: { ...group, attributes: { name: "Beta", feedbackEnabled: false } },
    });
  });
  const input = { ...context, news, olds: news, output };
  expect(await run(provider.diff!(input))).toStrictEqual({ action: "update" });
  const updated = await run(provider.reconcile(input));
  expect(
    await run(provider.diff!({ ...input, news: { appId: "123", name: "Beta" }, output: updated })),
  ).toStrictEqual({ action: "noop" });
  await expect(
    run(provider.reconcile({ ...input, news: { ...news, appId: "999" } })),
  ).rejects.toThrow(/parent/u);
});

test("ambiguous matches, a lost pinned ID and a concurrent create do not trigger writes", async () => {
  const olds = { appId: "123", name: "Beta" };
  const provider = await fixture("BetaGroup", (url, init) => {
    expect(init?.method).toBe("GET");
    return new Request(url).url.endsWith("/gone")
      ? new Response(null, { status: 404 })
      : Response.json({ data: [group] });
  });
  await expect(
    run(
      provider.read!({
        ...context,
        olds,
        output: { ...group.attributes, id: "gone", appId: "123" },
      }),
    ),
  ).rejects.toThrow(/different Apple ID/u);
  await expect(run(provider.reconcile({ ...context, news: olds }))).rejects.toThrow(
    /already exists/u,
  );
  const ambiguous = await fixture("BetaGroup", () =>
    Response.json({ data: [group, { ...group, id: "3" }] }),
  );
  await expect(run(ambiguous.read!({ ...context, olds }))).rejects.toThrow(/Ambiguous/u);
});
