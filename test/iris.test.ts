import { expect, test, vi } from "vitest";

import { connectRequest, type AppleTransport } from "../src/web/browser/Browser.js";
import { iris } from "../src/web/Iris.js";

const account = { account: "admin@example.test", providerId: 7 };
const props = {
  bundleId: "dev.example.app",
  sku: "example",
  name: "Example",
  primaryLocale: "en-US",
  platform: "IOS",
  versionString: "1.0",
} as const;
const app = { id: "123", ...props };
const resource = { id: app.id, type: "apps", attributes: props };
const path = "/iris/v1/apps/123";
const unavailable = { errors: [{ code: "NOT_FOUND", status: "404" }] };

function fakeIris(request: (url: string, method: string, body?: object) => Response) {
  const transport: AppleTransport = {
    call(url, method = "GET", body) {
      if (url === "/olympus/v1/session") return Promise.resolve({ status: 200, result: account });
      return connectRequest(url, method, body, () => Promise.resolve(request(url, method, body)));
    },
    portal: () => {
      throw new Error("Unexpected Portal call");
    },
    agreementDocument: () => {
      throw new Error("Unexpected agreement call");
    },
  };
  return iris(transport, account);
}

test("Iris lookup selects the exact bundle rather than the first sibling", async () => {
  const sibling = {
    ...resource,
    id: "2",
    attributes: { ...props, bundleId: props.bundleId + ".dev" },
  };
  const api = fakeIris(() =>
    Response.json({ data: [sibling, resource], meta: { paging: { total: 2 } } }),
  );
  const match = await api.app({ operation: "find", bundleId: props.bundleId }, false);
  expect(match?.id).toBe(app.id);
});

test.each([
  { data: [resource, { ...resource, id: "2" }] },
  { data: [resource], links: { next: "next" } },
  { data: [resource], meta: { paging: { total: 2 } } },
])("Iris refuses ambiguous and incomplete results %#", async (response) => {
  const api = fakeIris(() => Response.json(response));
  await expect(api.app({ operation: "find", bundleId: props.bundleId }, false)).rejects.toThrow();
});

function appService(state = "DEVELOPER_REMOVED_FROM_SALE", availability: unknown = unavailable) {
  const writes: object[] = [];
  const versions = ["IOS", "MAC_OS"].map((id) => ({ type: "appStoreVersions", id }));
  const api = fakeIris((url, method, body) => {
    if (url === path && method === "PATCH" && body) {
      writes.push(body);
      return new Response(null, { status: 204 });
    }
    if (method !== "GET") throw new Error("Unexpected write");
    if (url === path + "/appAvailabilityV2") return Response.json(availability, { status: 404 });
    if (url !== path && url !== path + "?include=displayableVersions") throw new Error(url);
    return Response.json({
      data: {
        ...resource,
        attributes: { ...props, removed: writes.length > 0, marketplace: false },
        relationships: { displayableVersions: { data: versions } },
      },
      included: versions.map((ref) => ({
        type: ref.type,
        id: ref.id,
        attributes: { appVersionState: ref.id === "IOS" ? "PREPARE_FOR_SUBMISSION" : state },
      })),
    });
  });
  const confirm = vi.fn().mockResolvedValue("REMOVE 123");
  function remove(owner?: number) {
    return api.removeApp(app, props, owner, confirm, new AbortController().signal);
  }
  return { writes, confirm, remove };
}

test("a confirmed removal accepts missing availability and is idempotent", async () => {
  const { remove, writes, confirm } = appService();
  await remove(account.providerId);
  await remove(account.providerId);
  expect(confirm).toHaveBeenCalledOnce();
  expect(writes).toEqual([{ data: { type: "apps", id: app.id, attributes: { removed: true } } }]);
});

test.each(["READY_FOR_REVIEW", "WAITING_FOR_REVIEW", "IN_REVIEW", "REJECTED", "METADATA_REJECTED"])(
  "a version in %s stops removal before confirmation",
  async (state) => {
    const { remove, writes, confirm } = appService(state);
    await expect(remove(account.providerId)).rejects.toThrow(state);
    expect(confirm).not.toHaveBeenCalled();
    expect(writes).toHaveLength(0);
  },
);

test("a generic 404 does not authorize removal", async () => {
  const { remove, writes, confirm } = appService("PREPARE_FOR_SUBMISSION", {});
  await expect(remove(account.providerId)).rejects.toThrow("HTTP 404");
  expect(confirm).not.toHaveBeenCalled();
  expect(writes).toHaveLength(0);
});

test("only the creator provider and exact confirmation can remove an app", async () => {
  const { remove, writes, confirm } = appService();
  await expect(remove()).rejects.toThrow("adopted");
  await expect(remove(99)).rejects.toThrow("provider");
  expect(confirm).not.toHaveBeenCalled();
  confirm.mockResolvedValue("REMOVE 456");
  await expect(remove(account.providerId)).rejects.toThrow("not confirmed");
  expect(writes).toHaveLength(0);
});
