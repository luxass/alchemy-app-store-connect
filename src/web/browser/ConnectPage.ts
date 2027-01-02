import type { AppleRequestSender } from "./Browser.js";

declare const location: Pick<URL, "origin">;

type KeyMetadata = { type: string; id: string; attributes?: Record<string, unknown> };
export interface ConnectResult {
  user?: { emailAddress?: string };
  provider?: { providerId?: string | number; publicProviderId?: string };
  data: KeyMetadata | KeyMetadata[];
  links?: unknown;
  meta?: unknown;
}

/**
 * Serialized as a unit into the isolated tab. Use only this and browser globals at runtime.
 */
export class ConnectPage {
  async request(path: string, method: string, body?: object, send?: AppleRequestSender) {
    if (!send && location.origin !== "https://appstoreconnect.apple.com") return { status: 401 };
    const business =
      /^\/WebObjects\/iTunesConnect\.woa\/ra\/v1\/contentProviders\/([A-Za-z0-9_-]+)\//u.exec(
        path,
      )?.[1];
    const individual = path.startsWith("/iris/v2/apiKeys");
    const keys = individual || path.startsWith("/iris/v1/apiKeys");
    const response = await (send ?? fetch)(path, {
      method,
      mode: "same-origin",
      credentials: "same-origin",
      redirect: "error",
      cache: "no-store",
      ...this.requestContext(keys, individual, business),
      signal: send ? undefined : AbortSignal.timeout(25_000),
      body: JSON.stringify(body),
    });
    const status = response.status;
    if (
      send &&
      method === "GET" &&
      status === 404 &&
      (await this.missingAvailability(path, response))
    )
      return { status: 200, result: { data: null } };
    if (!response.ok || status === 204) return { status };
    if (method === "PATCH" || ((individual || business !== undefined) && method === "POST"))
      return { status };
    const result = (await response.json()) as ConnectResult;
    if (path === "/olympus/v1/session") {
      return {
        status,
        result: {
          account: result.user?.emailAddress,
          providerId: result.provider?.providerId,
          publicProviderId: result.provider?.publicProviderId,
        },
      };
    }
    if (keys) return { status, result: this.keyResult(path, method, individual, result) };
    return { status, result };
  }

  requestContext(keys: boolean, individual: boolean, business?: string) {
    return {
      referrer:
        (business ?? "")
          ? "https://appstoreconnect.apple.com/business"
          : individual
            ? "https://appstoreconnect.apple.com/access/integrations/api/individual-keys"
            : keys
              ? "https://appstoreconnect.apple.com/access/integrations/api"
              : undefined,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        ...(keys && { "X-CSRF-ITC": "[asc-ui]" }),
        ...(business !== undefined && {
          "X-CSRF-ITC": "agreements-ui",
          "X-Connect-Team-Type": "PURPLESOFTWARE",
          "X-Connect-Team-ID": business,
        }),
      },
    };
  }

  // A bare 404 or a missing related collection must still block removal.
  async missingAvailability(path: string, response: Response) {
    if (!/^\/iris\/v1\/apps\/\d+\/appAvailabilityV2$/u.test(path)) return false;
    const error = (await response.json().catch(() => null)) as {
      errors?: { status?: string; code?: string }[];
    } | null;
    return (
      error !== null &&
      !Object.hasOwn(error, "data") &&
      Array.isArray(error.errors) &&
      error.errors.length > 0 &&
      error.errors.every((e) => e?.code === "NOT_FOUND" && e.status === "404")
    );
  }

  keyResult(path: string, method: string, individual: boolean, result: ConnectResult) {
    // Only the dedicated one-shot request can retrieve a private key. Lists stay metadata-only.
    if (
      method === "GET" &&
      /^\/iris\/v1\/apiKeys\/[A-Z0-9]+\?fields%5BapiKeys%5D=privateKey$/u.test(path) &&
      !Array.isArray(result.data)
    ) {
      const { id, type, attributes } = result.data;
      return { id, type, encoded: attributes?.privateKey };
    }
    const metadata = ({ type, id, attributes = {} }: KeyMetadata) => {
      if (individual)
        return {
          type,
          id,
          attributes: { isActive: attributes.isActive, publicKey: attributes.publicKey },
        };
      const { nickname, isActive, keyType, roles, canDownload, allAppsVisible, lastUsed } =
        attributes;
      return {
        type,
        id,
        attributes: { nickname, isActive, keyType, roles, canDownload, allAppsVisible, lastUsed },
      };
    };
    const data = Array.isArray(result.data) ? result.data.map(metadata) : metadata(result.data);
    return { data, links: result.links, meta: result.meta };
  }
}
