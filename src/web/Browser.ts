import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import type { Readable, Writable } from "node:stream";
import { StringDecoder } from "node:string_decoder";

import { agreementDocumentRequest } from "./Agreements.js";
import { WebFailure } from "./Iris.js";

const origin = "https://appstoreconnect.apple.com";

function executable() {
  const path =
    process.env.APPLE_WEB_BROWSER ??
    [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/usr/bin/google-chrome",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
    ].find((path) => path && path.startsWith("/") && existsSync(path));
  if (!path?.startsWith("/") || !existsSync(path)) {
    throw new WebFailure("Set APPLE_WEB_BROWSER to the absolute path of Chrome or Chromium.");
  }
  return path;
}

declare const location: Pick<URL, "origin" | "pathname">;

type KeyMetadata = { type: string; id: string; attributes?: Record<string, unknown> };

export type AppleRequestSender = (path: string, init: RequestInit) => Promise<Response>;

export interface PortalState {
  csrf?: string;
  csrfTime?: string;
}

// Both request functions are serialized into the isolated tab. Keep them self-contained
// so Node can inject a sender and use the same response allowlists without evaluating code.
export async function connectRequest(
  path: string,
  method: string,
  body?: object,
  send?: AppleRequestSender,
) {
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
    referrer: business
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
      ...(business && {
        "X-CSRF-ITC": "agreements-ui",
        "X-Connect-Team-Type": "PURPLESOFTWARE",
        "X-Connect-Team-ID": business,
      }),
    },
    signal: send ? undefined : AbortSignal.timeout(25_000),
    body: JSON.stringify(body),
  });
  const status = response.status;
  // Only the primary availability lookup can mean “not configured”. A bare
  // 404 or a missing related collection must still block removal.
  if (
    send &&
    method === "GET" &&
    status === 404 &&
    /^\/iris\/v1\/apps\/\d+\/appAvailabilityV2$/u.test(path)
  ) {
    const error = (await response.json().catch(() => null)) as {
      errors?: { status?: string; code?: string }[];
    } | null;
    if (
      error &&
      !Object.hasOwn(error, "data") &&
      Array.isArray(error.errors) &&
      error.errors.length > 0 &&
      error.errors.every((e) => e?.code === "NOT_FOUND" && e.status === "404")
    )
      return { status: 200, result: { data: null } };
  }
  if (!response.ok || status === 204) return { status };
  if (method === "PATCH" || ((individual || business) && method === "POST")) return { status };
  const result = (await response.json()) as {
    user?: { emailAddress?: string };
    provider?: { providerId?: string | number; publicProviderId?: string };
    data: KeyMetadata | KeyMetadata[];
    links?: unknown;
    meta?: unknown;
  };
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
  if (keys) {
    // Only the dedicated one-shot request can retrieve a private key. Lists stay metadata-only.
    if (
      method === "GET" &&
      /^\/iris\/v1\/apiKeys\/[A-Z0-9]+\?fields%5BapiKeys%5D=privateKey$/.test(path) &&
      !Array.isArray(result.data)
    ) {
      const { id, type, attributes } = result.data;
      return { status, result: { id, type, encoded: attributes?.privateKey } };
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
    return { status, result: { data, links: result.links, meta: result.meta } };
  }
  return { status, result };
}

export interface PortalRequest {
  path: string;
  method: "POST" | "PATCH" | "GET";
  format: "form" | "json" | "api" | "p8";
  body: string;
  read: boolean;
  deleteWebsitePush?: boolean;
}

// Keep verification headers local to the isolated world or the signed-in Node transport.
export async function portalRequest(
  { path, method, format, body, read, deleteWebsitePush }: PortalRequest,
  debug: boolean,
  send?: AppleRequestSender,
  state: PortalState = globalThis as typeof globalThis & PortalState,
) {
  if (
    (!send && location.origin !== "https://developer.apple.com") ||
    !path.startsWith("/services-account/")
  )
    return { status: -1 };
  const agreement = /\/account\/(?:getAgreementHistory|getNotifications|acceptAgreements)$/u.test(
    path,
  );
  const headers = new Headers({
    "X-Requested-With": "XMLHttpRequest",
    Accept:
      agreement || format === "form"
        ? "application/json, text/javascript, */*; q=0.01"
        : format === "api"
          ? "application/vnd.api+json, application/json"
          : "application/json",
    "Content-Type":
      format === "form"
        ? "application/x-www-form-urlencoded"
        : format === "api"
          ? "application/vnd.api+json"
          : "application/json",
  });
  if (format === "p8") {
    headers.delete("Content-Type");
    headers.set("Accept", "application/json, text/plain, */*");
  }
  if (format === "api" && read) headers.set("X-HTTP-Method-Override", "GET");
  if (deleteWebsitePush) headers.set("X-HTTP-Method-Override", "DELETE");
  const websitePushId = /^\/services-account\/v1\/websitepushIds\/([A-Za-z0-9_-]+)(?:\?|$)/u.exec(
    path,
  )?.[1];
  const teamList = path.endsWith("/listTeams.action");
  if (!teamList && state.csrf && state.csrfTime) {
    headers.set("csrf", state.csrf);
    headers.set("csrf_ts", state.csrfTime);
  } else if (!read) return { status: 0 };
  const response = await (send ?? fetch)(path, {
    method,
    headers,
    body: method === "GET" ? undefined : body,
    mode: "same-origin",
    credentials: "same-origin",
    redirect: "error",
    referrer: agreement
      ? "https://developer.apple.com/account"
      : websitePushId
        ? "https://developer.apple.com/account/resources/identifiers/websitePushId/edit/" +
          websitePushId
        : "https://developer.apple.com/account/resources/identifiers/list",
    cache: "no-store",
    signal: send ? undefined : AbortSignal.timeout(25_000),
  });
  // A team-list response must not overwrite the headers issued for a specific key or identifier list.
  const token = response.headers.get("csrf");
  const timestamp = response.headers.get("csrf_ts");
  if (response.ok && token && timestamp && (!teamList || !state.csrf || !state.csrfTime)) {
    state.csrf = token;
    state.csrfTime = timestamp;
  }
  const status = response.status;
  // Only fixed categories and numeric result codes may leave the tab for diagnostics.
  const mime = response.headers.get("content-type") ?? "";
  const diagnostic = debug
    ? {
        page: location.pathname?.startsWith("/account/resources/")
          ? "resources"
          : location.pathname?.startsWith("/account")
            ? "account"
            : "other",
        sentCsrf: headers.has("csrf"),
        receivedCsrf: token && timestamp ? "pair" : token || timestamp ? "partial" : "none",
        response: mime.includes("json") ? "json" : mime.includes("html") ? "html" : "other",
      }
    : undefined;
  if (!response.ok || status === 204 || method === "PATCH") {
    let code: number | undefined;
    if (debug && !response.ok && mime.includes("json")) {
      const failure = (await response.json().catch(() => undefined)) as
        | { resultCode?: unknown; errors?: { code?: unknown }[] }
        | undefined;
      const value = failure?.resultCode ?? failure?.errors?.[0]?.code;
      if (
        (typeof value === "string" || typeof value === "number") &&
        /^-?\d{1,8}$/.test(String(value))
      )
        code = Number(value);
    }
    return { status, diagnostic, code };
  }
  const text = await response.text();
  if (format === "p8") return { status, result: text };
  const result = text ? JSON.parse(text) : undefined;
  if (path.includes("/account/auth/key/") && result?.keys) {
    result.keys = result.keys.map(
      ({ keyId, keyName, canRevoke, canDownload, services }: Record<string, unknown>) => ({
        keyId,
        keyName,
        canRevoke,
        canDownload,
        services,
      }),
    );
  }
  return { status, result, diagnostic };
}

interface BrowserResponse {
  status: number;
  result?: unknown;
  diagnostic?: object;
  code?: number;
}
interface BrowserCommands {
  "Target.getTargets": { targetInfos: { type: string; url: string; targetId: string }[] };
  "Target.attachToTarget": { sessionId: string };
  "Page.getFrameTree": { frameTree: { frame: { id: string; loaderId: string } } };
  "Page.createIsolatedWorld": { executionContextId: number };
  "Runtime.evaluate": { result: { value?: BrowserResponse }; exceptionDetails?: unknown };
}

export async function openBrowser(profile: string, debug = false, persistent = false) {
  // Dedicated profiles and inherited pipes only. Never attach to a user's browser.
  const env = Object.fromEntries(
    [
      "HOME",
      "PATH",
      "LANG",
      "DISPLAY",
      "WAYLAND_DISPLAY",
      "XDG_RUNTIME_DIR",
      "XAUTHORITY",
      "DBUS_SESSION_BUS_ADDRESS",
      "TMPDIR",
      "USER",
      "LOGNAME",
      "HTTPS_PROXY",
      "HTTP_PROXY",
      "NO_PROXY",
    ].map((name) => [name, process.env[name]]),
  );
  const browser = spawn(
    executable(),
    [
      `--user-data-dir=${profile}`,
      "--remote-debugging-pipe",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-sync",
      "--disable-extensions",
      ...(persistent ? [] : ["--incognito"]),
      origin,
    ],
    { env, stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
  );
  const input = browser.stdio[3] as Writable;
  const output = browser.stdio[4] as Readable;
  const pending = new Map<number, (message?: { result?: unknown }) => void>();
  let sequence = 0;
  let closed = false;
  const done = new Promise<void>((resolve) => browser.once("close", () => resolve()));
  function disconnect() {
    closed = true;
    for (const complete of pending.values()) complete();
  }
  browser.on("error", disconnect);
  input.on("error", disconnect);
  output.on("error", disconnect);
  output.on("close", disconnect);
  const decoder = new StringDecoder();
  let buffer = "";
  output.on("data", (chunk) => {
    buffer += decoder.write(chunk);
    let end;
    while ((end = buffer.indexOf("\0")) !== -1) {
      const frame = buffer.slice(0, end);
      buffer = buffer.slice(end + 1);
      try {
        const message = JSON.parse(frame);
        pending.get(message.id)?.(message);
      } catch {
        disconnect();
      }
    }
  });
  function send<K extends keyof BrowserCommands>(
    method: K,
    params: object = {},
    sessionId?: string,
  ) {
    return new Promise<BrowserCommands[K]>((resolve, reject) => {
      if (closed) return reject(new WebFailure("Apple login window closed."));
      const id = ++sequence;
      const timeout = setTimeout(() => pending.get(id)?.(), 30_000);
      pending.set(id, (message) => {
        clearTimeout(timeout);
        pending.delete(id);
        if (message?.result) resolve(message.result as BrowserCommands[K]);
        else
          reject(
            new WebFailure("Cannot reach the Apple tab. Check the browser and sign in again."),
          );
      });
      input.write(JSON.stringify({ id, method, params, sessionId }) + "\0");
    });
  }
  const sessions = new Map<string, string>();
  const worlds = new Map<string, { loaderId: string; executionContextId: number }>();
  async function evaluate(site: string, expression: string): Promise<BrowserResponse> {
    // A tab can be replaced after login. Resolve the current target before dispatch, never replay a request.
    const { targetInfos } = await send("Target.getTargets");
    const tabs = targetInfos.filter(
      (target) => target.type === "page" && target.url.startsWith(site + "/"),
    );
    if (tabs.length !== 1) throw new WebFailure(`Keep exactly one signed-in tab open for ${site}.`);
    const { targetId } = tabs[0]!;
    let sessionId = sessions.get(targetId);
    if (!sessionId) {
      sessionId = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
      sessions.set(targetId, sessionId);
    }
    const { frameTree } = await send("Page.getFrameTree", {}, sessionId);
    const { id, loaderId } = frameTree.frame;
    let world = worlds.get(sessionId);
    if (!world || world.loaderId !== loaderId) {
      const { executionContextId } = await send(
        "Page.createIsolatedWorld",
        {
          frameId: id,
          worldName: "AlchemyAppleWeb",
        },
        sessionId,
      );
      world = { loaderId, executionContextId };
      worlds.set(sessionId, world);
    }
    const { result, exceptionDetails } = await send(
      "Runtime.evaluate",
      {
        contextId: world.executionContextId,
        awaitPromise: true,
        returnByValue: true,
        expression,
      },
      sessionId,
    );
    if (exceptionDetails || !result.value)
      throw new WebFailure("Apple request failed. Check sign-in before retrying.");
    return result.value;
  }
  return {
    done,
    call(path: string, method = "GET", body?: object) {
      const args = body ? [path, method, body] : [path, method];
      return evaluate(origin, `(${connectRequest.toString()})(...${JSON.stringify(args)})`);
    },
    agreementDocument(url: string) {
      return evaluate(
        "https://developer.apple.com",
        `(${agreementDocumentRequest.toString()})(${JSON.stringify(url)})`,
      );
    },
    async portal(input: PortalRequest) {
      const start = Date.now();
      const { path, read, format, method } = input;
      const resource = path.endsWith("/listTeams.action")
        ? "teams"
        : path.includes("/account/auth/key/")
          ? "keys"
          : /websitepushid/iu.test(path)
            ? "websitePushIds"
            : path.includes("/ios/identifiers/")
              ? "appGroups"
              : path.includes("/cloudContainers")
                ? "cloudContainers"
                : path.includes("/bundleIds/")
                  ? "detail"
                  : "bundleIds";
      let reply: BrowserResponse | undefined;
      try {
        reply = await evaluate(
          "https://developer.apple.com",
          `(${portalRequest.toString()})(${JSON.stringify(input)},${debug})`,
        );
        return reply;
      } finally {
        if (debug)
          console.error(
            "[apple-web]",
            JSON.stringify({
              resource,
              method,
              format,
              read,
              ms: Date.now() - start,
              status:
                reply?.status === -1
                  ? "wrong-tab"
                  : reply?.status === 0
                    ? "missing-csrf"
                    : (reply?.status ?? "browser-error"),
              ...reply?.diagnostic,
              code: reply?.code,
            }),
          );
      }
    },
    async close() {
      if (browser.exitCode === null && browser.signalCode === null) browser.kill();
      await done;
    },
  };
}

export type Browser = Awaited<ReturnType<typeof openBrowser>>;
export type AppleTransport = Pick<Browser, "call" | "portal" | "agreementDocument">;
