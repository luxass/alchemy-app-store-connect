import type { IrisCall } from "../Iris.js";
import { WebFailure, field, object, completeCollection, type WebAccount } from "../WebAccount.js";

export const teamRoles = [
  "ADMIN",
  "APP_MANAGER",
  "DEVELOPER",
  "FINANCE",
  "MARKETING",
  "SALES",
  "CUSTOMER_SUPPORT",
] as const;
export type TeamKeyRole = (typeof teamRoles)[number];

export function irisKeys(call: IrisCall, account: WebAccount) {
  const attempted = new Set<string>();
  return {
    getKeyPage(this: void, path: string) {
      if (!path.startsWith("apiKeys?")) throw new WebFailure("Expected a key collection.");
      return call(path);
    },

    // The authenticated session owns all one-shot operations. Never expose these through generic requests.
    async downloadTeamKey(id: string) {
      if (!/^[A-Z0-9]{1,32}$/u.test(id)) throw new WebFailure("Invalid team key ID.");
      const metadata = object(object(await call("apiKeys/" + id)).data);
      const attrs = object(metadata.attributes);
      if (
        metadata.type !== "apiKeys" ||
        metadata.id !== id ||
        attrs.isActive !== true ||
        attrs.keyType !== "PUBLIC_API" ||
        attrs.canDownload !== true
      )
        throw new WebFailure("Expected an active, downloadable public team key.");
      if (attempted.has(id)) throw new WebFailure("Key download already attempted.");
      attempted.add(id);
      const key = object(await call("apiKeys/" + id + "?fields%5BapiKeys%5D=privateKey"));
      if (key.id !== id || (key.type !== undefined && key.type !== "apiKeys"))
        throw new WebFailure("Team key identity changed.");
      return Buffer.from(field(key.encoded), "base64").toString("utf8");
    },

    individualKeys: (userId: string) => individualKeys(call, account, userId),
    async reserveIndividualKey() {
      await call("apiKeys", "POST", { data: { type: "apiKeys" } }, "v2");
    },
    async updateIndividualKey(id: string, attributes: { publicKey: string } | { isActive: false }) {
      if (!/^[A-Z0-9]{1,32}$/u.test(id)) throw new WebFailure("Invalid individual key ID.");
      await call("apiKeys/" + id, "PATCH", { data: { type: "apiKeys", id, attributes } }, "v2");
    },

    ...teamKeys(call),
  };
}

async function individualKeys(call: IrisCall, account: WebAccount, userId: string) {
  if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/iu.test(userId))
    throw new WebFailure("Expected an App Store Connect user UUID.");
  const user = object(object(await call("users/" + userId)).data);
  if (
    user.type !== "users" ||
    user.id !== userId ||
    field(object(user.attributes).username).trim().toLowerCase() !== account.account
  )
    throw new WebFailure("User UUID does not match the confirmed Apple account.");
  const query = new URLSearchParams({
    include: "createdByActor,revokedByActor",
    "filter[createdByActor]": "USER:" + userId,
  });
  const data = completeCollection(
    await call("apiKeys?" + query.toString(), "GET", undefined, "v2"),
    "Incomplete individual key list. Check the user in App Store Connect.",
  );
  return data.map((item: unknown) => {
    const { id, type, attributes } = object(item);
    const { isActive, publicKey } = object(attributes);
    if (
      type !== "apiKeys" ||
      !/^[A-Z0-9]{1,32}$/u.test(field(id)) ||
      typeof isActive !== "boolean" ||
      (publicKey != null && typeof publicKey !== "string")
    )
      throw new WebFailure("Invalid individual key metadata.");
    return { id: field(id), isActive, publicKey: publicKey?.trim() };
  });
}

function teamKeys(call: IrisCall) {
  return {
    async createTeamKey(nickname: string, role: TeamKeyRole) {
      if (!teamRoles.includes(role)) throw new WebFailure("Unsupported team API key role.");
      const created = object(
        object(
          await call("apiKeys", "POST", {
            data: {
              type: "apiKeys",
              attributes: {
                nickname: field(nickname),
                roles: [role],
                allAppsVisible: true,
                keyType: "PUBLIC_API",
              },
            },
          }),
        ).data,
      );
      if (created.type !== "apiKeys" || !/^[A-Z0-9]+$/u.test(field(created.id)))
        throw new WebFailure("Unconfirmed API key ID.");
      return field(created.id);
    },
    async revokeTeamKey(id: string) {
      if (!/^[A-Z0-9]+$/u.test(field(id))) throw new WebFailure("Invalid team key ID.");
      const data = object(object(await call(`apiKeys/${id}`)).data);
      const attributes = object(data.attributes);
      if (
        data.type !== "apiKeys" ||
        data.id !== id ||
        attributes.isActive !== true ||
        attributes.keyType !== "PUBLIC_API"
      ) {
        throw new WebFailure("Expected an active public team key.");
      }
      await call(`apiKeys/${id}`, "PATCH", {
        data: { type: "apiKeys", id, attributes: { isActive: false } },
      });
    },
  };
}
