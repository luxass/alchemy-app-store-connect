import { checkAppAvailability, checkRemovalState } from "./AppRemoval.js";
import { appTransferStatus } from "./AppTransfer.js";
import type { AppleTransport } from "./Browser.js";

export interface WebAccount {
  /** Apple Account email shown by App Store Connect. */
  account: string;
  /** Numeric App Store Connect provider, not the Developer Program team ID. */
  providerId: number;
}

export interface AppProps {
  bundleId: string;
  sku: string;
  name: string;
  primaryLocale: string;
  platform: "IOS" | "MAC_OS" | "TV_OS" | "UNIVERSAL";
  versionString: string;
  companyName?: string;
}

export interface AppRecord {
  id: string;
  bundleId: string;
  sku: string;
  name: string;
  primaryLocale: string;
  removed?: boolean;
}

export class WebFailure extends Error {}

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

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Expected an Apple web record.");
  return value as Record<string, unknown>;
}

function field(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Missing required Apple web field.");
  return value;
}

export function webAccount(value: unknown): WebAccount {
  const { account, providerId } = object(value);
  if (typeof providerId !== "number" || !Number.isSafeInteger(providerId) || providerId <= 0) {
    throw new WebFailure("Select an App Store Connect provider and check its numeric ID.");
  }
  return { account: field(account).trim().toLowerCase(), providerId };
}

export function checkAccount(expected: WebAccount, actual: WebAccount) {
  if (expected.account !== actual.account || expected.providerId !== actual.providerId) {
    throw new WebFailure(
      "Apple account or provider changed. Sign in again with the selected provider.",
    );
  }
}

export async function currentAccount(browser: AppleTransport) {
  const { status, result } = await browser.call("/olympus/v1/session");
  if (status !== 200 || !result) throw new WebFailure("Sign in to App Store Connect again.");
  return webAccount(result);
}

function appRecord(value: unknown): AppRecord {
  const { type, id, attributes } = object(value);
  if (type !== "apps" || !/^\d+$/.test(field(id)))
    throw new WebFailure("Invalid Apple app identity.");
  const { bundleId, sku, name, primaryLocale, removed } = object(attributes);
  return {
    id: field(id),
    bundleId: field(bundleId),
    sku: field(sku),
    name: field(name),
    primaryLocale: field(primaryLocale),
    ...(typeof removed === "boolean" && { removed }),
  };
}

function createDocument(props: AppProps) {
  const {
    platform,
    versionString,
    bundleId,
    name,
    primaryLocale: locale,
    companyName,
    sku,
  } = props;
  if (!["IOS", "TV_OS", "MAC_OS", "UNIVERSAL"].includes(platform))
    throw new WebFailure("Unsupported initial platform.");
  const version = { type: "appStoreVersions", id: "${new-appStoreVersion}" };
  const versionLocale = {
    type: "appStoreVersionLocalizations",
    id: "${new-appStoreVersionLocalization}",
  };
  const info = { type: "appInfos", id: "${new-appInfo}" };
  const infoLocale = { type: "appInfoLocalizations", id: "${new-appInfoLocalization}" };
  return {
    data: {
      type: "apps",
      attributes: {
        bundleId: field(bundleId),
        sku: field(sku),
        primaryLocale: field(locale),
        companyName: companyName === undefined ? undefined : field(companyName),
      },
      relationships: { appStoreVersions: { data: [version] }, appInfos: { data: [info] } },
    },
    included: [
      {
        ...version,
        attributes: { platform, versionString: field(versionString) },
        relationships: { appStoreVersionLocalizations: { data: [versionLocale] } },
      },
      { ...versionLocale, attributes: { locale } },
      { ...info, relationships: { appInfoLocalizations: { data: [infoLocale] } } },
      { ...infoLocale, attributes: { locale, name: field(name) } },
    ],
  };
}

export type AppRequest =
  | { operation: "find"; bundleId: string }
  | { operation: "get"; id: string }
  | { operation: "create"; props: AppProps };

// Internal Apple Account operations. Only named metadata and confirmed creation requests reach the socket.
export function iris(browser: AppleTransport, account: WebAccount) {
  const attempted = new Set<string>();
  async function call(path: string, method = "GET", body?: object, version: "v1" | "v2" = "v1") {
    checkAccount(account, await currentAccount(browser));
    const { status, result } = await browser.call(`/iris/${version}/${path}`, method, body);
    if (status === 401 || status === 403)
      throw new WebFailure("Apple denied access. Check the session and role.");
    if (status < 200 || status >= 300) {
      const resource = /^apps\/\d+\/(\w+)(?:\?|$)/u.exec(path)?.[1];
      throw new WebFailure(
        `Apple web request failed${resource ? " for " + resource : ""} (HTTP ${status}).`,
      );
    }
    return result;
  }
  async function find(bundleId: string) {
    const query = new URLSearchParams({ "filter[bundleId]": field(bundleId) });
    const { data, links, meta } = object(await call(`apps?${query.toString()}`));
    const paging = meta && object(meta).paging;
    if (
      !Array.isArray(data) ||
      (links && object(links).next) ||
      (paging &&
        (object(paging).nextCursor ||
          (object(paging).offset !== undefined && object(paging).offset !== 0) ||
          (object(paging).total !== undefined && object(paging).total !== data.length)))
    ) {
      throw new WebFailure("Incomplete Apple app lookup.");
    }
    // Iris can return sibling identifiers for the same filter. Never choose by position.
    const matches = data.map(appRecord).filter((app) => app.bundleId === bundleId);
    if (matches.length > 1) throw new WebFailure("Multiple Apple apps match this exact bundle ID.");
    return matches[0];
  }
  async function get(id: string) {
    if (!/^\d+$/.test(field(id))) throw new WebFailure("Invalid app ID.");
    const app = appRecord(object(await call(`apps/${id}`)).data);
    if (app.id !== id) throw new WebFailure("Apple returned a different app ID.");
    return app;
  }
  return {
    async removeApp(
      app: AppRecord,
      props: AppProps,
      createdByProviderId: number | undefined,
      confirm: (message: string) => Promise<string>,
      signal: AbortSignal,
    ) {
      if (
        !/^\d+$/.test(field(app.id)) ||
        app.bundleId !== props.bundleId ||
        app.sku !== props.sku ||
        (createdByProviderId !== undefined && createdByProviderId !== account.providerId)
      )
        throw new WebFailure("The app provider, bundle ID or SKU changed.");
      const path = "apps/" + app.id;
      const { data, included } = object(await call(path + "?include=displayableVersions"));
      const live = appRecord(data);
      if (
        live.id !== app.id ||
        live.bundleId !== app.bundleId ||
        live.sku !== app.sku ||
        live.removed === undefined
      )
        throw new WebFailure("Cannot verify app identity or removal status.");
      if (live.removed) return;
      if (createdByProviderId !== account.providerId)
        throw new WebFailure(
          "Remove adopted or previously untracked apps manually in App Store Connect.",
        );
      checkRemovalState(data, included);
      await checkAppAvailability(await call(path + "/appAvailabilityV2"), (route) =>
        call(route, "GET", undefined, "v2"),
      );
      signal.throwIfAborted();
      const token = "REMOVE " + app.id;
      const answer = await confirm(
        `Remove ${JSON.stringify(live.name)} (${JSON.stringify(live.bundleId)}, provider ${account.providerId})? This releases the name, prevents SKU reuse and may prevent bundle ID reuse. Type ${token} to confirm:`,
      );
      signal.throwIfAborted();
      if (answer !== token) throw new WebFailure("App removal not confirmed.");
      if (attempted.has(token))
        throw new WebFailure("Removal already attempted. Check App Store Connect.");
      attempted.add(token);
      try {
        await call("apps/" + app.id, "PATCH", {
          data: { type: "apps", id: app.id, attributes: { removed: true } },
        });
        const verified = await get(app.id);
        if (
          verified.bundleId !== app.bundleId ||
          verified.sku !== app.sku ||
          verified.removed !== true
        )
          throw new WebFailure("Apple did not confirm removal of the expected app.");
      } catch {
        throw new WebFailure(
          "Could not confirm app removal. Check App Store Connect before retrying.",
        );
      }
    },
    async getKeyPage(this: void, path: string) {
      if (!path.startsWith("apiKeys?")) throw new WebFailure("Expected a key collection.");
      return call(path);
    },
    transferStatus(appId: string) {
      return appTransferStatus(appId, call);
    },
    async app(request: AppRequest, allowCreation: boolean) {
      switch (request.operation) {
        case "find":
          return find(request.bundleId);
        case "get":
          return get(request.id);
        case "create": {
          if (!allowCreation)
            throw new WebFailure(
              "Read-only session. Sign in with --allow-app-creation to create apps.",
            );
          const { props } = request;
          const body = createDocument(props);
          if (await find(props.bundleId))
            throw new WebFailure("App already exists. Review it before adoption.");
          if (attempted.has(props.bundleId))
            throw new WebFailure(
              "Creation already attempted. Check Apple before signing in again.",
            );
          attempted.add(props.bundleId);
          try {
            const created = object(object(await call("apps", "POST", body)).data);
            if (created.type !== "apps") throw new WebFailure("Unexpected resource type.");
            const live = await get(field(created.id));
            if (live.bundleId !== props.bundleId || live.sku !== props.sku)
              throw new WebFailure("App identity mismatch.");
            return live;
          } catch {
            throw new WebFailure(
              "App creation could not be confirmed. Check App Store Connect before retrying.",
            );
          }
        }
        default:
          throw new WebFailure("Unsupported app operation.");
      }
    },
    // The authenticated session owns all one-shot operations. Never expose these through generic requests.
    async downloadTeamKey(id: string) {
      if (!/^[A-Z0-9]{1,32}$/.test(id)) throw new WebFailure("Invalid team key ID.");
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
    async individualKeys(userId: string) {
      if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(userId))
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
      const { data, links, meta } = object(
        await call("apiKeys?" + query.toString(), "GET", undefined, "v2"),
      );
      const paging = meta && object(meta).paging;
      if (
        !Array.isArray(data) ||
        (links && object(links).next) ||
        (paging &&
          (object(paging).nextCursor ||
            (object(paging).total !== undefined && object(paging).total !== data.length)))
      )
        throw new WebFailure(
          "Incomplete individual key list. Check the user in App Store Connect.",
        );
      return data.map((item: unknown) => {
        const { id, type, attributes } = object(item);
        const { isActive, publicKey } = object(attributes);
        if (
          type !== "apiKeys" ||
          !/^[A-Z0-9]{1,32}$/.test(field(id)) ||
          typeof isActive !== "boolean" ||
          (publicKey != null && typeof publicKey !== "string")
        )
          throw new WebFailure("Invalid individual key metadata.");
        return { id: field(id), isActive, publicKey: publicKey?.trim() };
      });
    },
    async reserveIndividualKey() {
      await call("apiKeys", "POST", { data: { type: "apiKeys" } }, "v2");
    },
    async updateIndividualKey(id: string, attributes: { publicKey: string } | { isActive: false }) {
      if (!/^[A-Z0-9]{1,32}$/.test(id)) throw new WebFailure("Invalid individual key ID.");
      await call("apiKeys/" + id, "PATCH", { data: { type: "apiKeys", id, attributes } }, "v2");
    },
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
      if (created.type !== "apiKeys" || !/^[A-Z0-9]+$/.test(field(created.id)))
        throw new WebFailure("Unconfirmed API key ID.");
      return field(created.id);
    },
    async revokeTeamKey(id: string) {
      if (!/^[A-Z0-9]+$/.test(field(id))) throw new WebFailure("Invalid team key ID.");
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
