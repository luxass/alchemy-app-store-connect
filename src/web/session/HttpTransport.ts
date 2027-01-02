import type { AppleHttp } from "../auth/AppleHttp.js";
import {
  connectRequest,
  portalRequest,
  type AppleRequestSender,
  type AppleTransport,
  type PortalState,
} from "../browser/Browser.js";
import { WebFailure } from "../WebAccount.js";

const connect = "https://appstoreconnect.apple.com";
const developer = "https://developer.apple.com";

function isConnectPath(path: string) {
  const route = path.split("?")[0]!;
  if (new URL(connect + path).pathname !== route) return false;
  return (
    path === "/olympus/v1/session" ||
    /^\/iris\/v2\/appAvailabilities\/[\w-]+\/territoryAvailabilities$/u.test(route) ||
    path === "/olympus/v1/contractMessages" ||
    /^\/iris\/v[12]\/(?:apps|users|apiKeys)(?:\/|$)/u.test(route) ||
    /^\/WebObjects\/iTunesConnect\.woa\/ra\/v1\/contentProviders\/[A-Za-z0-9_-]+\//u.test(route)
  );
}

async function agreementDocument(url: string, send: AppleRequestSender) {
  const target = url.startsWith("/") ? new URL(url, developer) : new URL(url);
  if (
    target.origin !== developer ||
    target.protocol !== "https:" ||
    target.username ||
    target.password
  )
    return { status: 400 };

  const response = await send(target.pathname + target.search, {
    method: "GET",
    headers: { Accept: "application/pdf, application/octet-stream" },
    referrer: developer + "/account",
  });
  if (response.status !== 200 || !response.body) return { status: response.status };
  if (/^text\/html\b/iu.test(response.headers.get("content-type") ?? "")) return { status: 415 };

  const body: ReadableStream<Uint8Array> = response.body;
  const reader = body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 64 * 1024 * 1024) {
      await reader.cancel();
      return { status: 413 };
    }
    chunks.push(value);
  }
  return { status: 200, result: Buffer.concat(chunks, size).toString("base64") };
}

function requestHeaders(origin: string, path: string, init: RequestInit) {
  const headers = new Headers(init.headers);
  // Node fetch does not supply the tab's Referer or Origin headers.
  if (init.referrer !== undefined && init.referrer !== "") headers.set("Referer", init.referrer);
  if (init.method !== "GET") headers.set("Origin", origin);
  if (origin === developer) {
    headers.set("User-Agent", "Alchemy-App-Store-Connect");
    const bundle = /^\/services-account\/v1\/bundleIds\/([A-Za-z0-9_-]+)(?:\?|$)/u.exec(path)?.[1];
    if (bundle !== undefined)
      headers.set("Referer", developer + "/account/resources/identifiers/bundleId/edit/" + bundle);
  }
  return headers;
}

/**
 * Use one transport per signed-in session. developerTeams establishes the portal
 * context with listTeams.action before the first Developer resource request.
 */
export function httpTransport(http: AppleHttp): AppleTransport {
  const portalState: PortalState = {};

  async function run<T>(origin: string, operation: (send: AppleRequestSender) => Promise<T>) {
    let response: Response | undefined;
    try {
      return await operation(async (path, init) => {
        response = await http.request(origin + path, {
          method: init.method,
          headers: requestHeaders(origin, path, init),
          body: init.body,
          redirect: "error",
          cache: "no-store",
        });
        return response;
      });
    } catch {
      // Fetch and JSON errors can contain URLs, credentials or excerpts of private keys.
      throw new WebFailure("Apple request failed. Check sign-in before retrying.");
    } finally {
      // Status-only replies still own a connection until their body is released.
      if (response?.body && !response.bodyUsed) await response.body.cancel().catch(() => {});
    }
  }

  return {
    call(path, method = "GET", body) {
      return run(connect, (send) => {
        if (!isConnectPath(path)) throw new WebFailure("Unsupported App Store Connect request.");
        return connectRequest(path, method, body, send);
      });
    },
    portal(input) {
      return run(developer, (send) => {
        if (
          !input.path.startsWith("/services-account/") ||
          new URL(developer + input.path).pathname !== input.path.split("?")[0]
        )
          return Promise.resolve({ status: -1 });
        return portalRequest(input, false, send, portalState);
      });
    },
    agreementDocument(url) {
      return run(developer, (send) => agreementDocument(url, send));
    },
  };
}
