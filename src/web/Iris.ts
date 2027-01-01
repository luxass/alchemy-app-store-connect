import { appTransferStatus } from "./AppTransfer.js";
import type { Browser } from "./Browser.js";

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
}

export class WebFailure extends Error {}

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

export async function currentAccount(browser: Browser) {
  const { status, result } = await browser.call("/olympus/v1/session");
  if (status !== 200 || !result) throw new WebFailure("Sign in to App Store Connect again.");
  return webAccount(result);
}

function appRecord(value: unknown): AppRecord {
  const { type, id, attributes } = object(value);
  if (type !== "apps" || !/^\d+$/.test(field(id)))
    throw new WebFailure("Invalid Apple app identity.");
  const { bundleId, sku, name, primaryLocale } = object(attributes);
  return {
    id: field(id),
    bundleId: field(bundleId),
    sku: field(sku),
    name: field(name),
    primaryLocale: field(primaryLocale),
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

// Only these operations can cross the local socket. Paths and request bodies are built here.
export function iris(browser: Browser, account: WebAccount) {
  const attempted = new Set<string>();
  async function call(path: string, method = "GET", body?: object) {
    checkAccount(account, await currentAccount(browser));
    const { status, result } = await browser.call("/iris/v1/" + path, method, body);
    if (status === 401 || status === 403)
      throw new WebFailure("Apple denied access. Check the session and role.");
    if (status < 200 || status >= 300)
      throw new WebFailure(`Apple web request failed (HTTP ${status}).`);
    return result;
  }
  async function find(bundleId: string) {
    const query = new URLSearchParams({ "filter[bundleId]": field(bundleId) });
    const { data, links, meta } = object(await call(`apps?${query.toString()}`));
    const paging = meta && object(meta).paging;
    if (
      !Array.isArray(data) ||
      data.length > 1 ||
      (links && object(links).next) ||
      (paging &&
        (object(paging).nextCursor ||
          (object(paging).total !== undefined && object(paging).total !== data.length)))
    ) {
      throw new WebFailure("Incomplete or ambiguous Apple app lookup.");
    }
    if (!data.length) return undefined;
    const app = appRecord(data[0]);
    if (app.bundleId !== bundleId) throw new WebFailure("Apple returned a different bundle ID.");
    return app;
  }
  async function get(id: string) {
    if (!/^\d+$/.test(field(id))) throw new WebFailure("Invalid app ID.");
    const app = appRecord(object(await call(`apps/${id}`)).data);
    if (app.id !== id) throw new WebFailure("Apple returned a different app ID.");
    return app;
  }
  return {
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
    // Key actions are interactive only. Never return private key material to the caller.
    async createTeamKey(nickname: string, role: string) {
      if (
        ![
          "ADMIN",
          "APP_MANAGER",
          "DEVELOPER",
          "FINANCE",
          "MARKETING",
          "SALES",
          "CUSTOMER_SUPPORT",
        ].includes(role)
      ) {
        throw new WebFailure("Unsupported team API key role.");
      }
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
