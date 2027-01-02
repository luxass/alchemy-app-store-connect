import { agreementDocumentRequest } from "../agreements/Agreements.js";
import { ConnectPage } from "./ConnectPage.js";
import { openDevToolsPipe, type BrowserResponse } from "./DevToolsPipe.js";
import { PortalPage } from "./PortalPage.js";

const origin = "https://appstoreconnect.apple.com";
const developerOrigin = "https://developer.apple.com";

export type AppleRequestSender = (path: string, init: RequestInit) => Promise<Response>;

export interface PortalState {
  csrf?: string;
  csrfTime?: string;
}

export interface PortalRequest {
  path: string;
  method: "POST" | "PATCH" | "GET";
  format: "form" | "json" | "api" | "p8";
  body: string;
  read: boolean;
  deleteWebsitePush?: boolean;
}

// Node uses the same page implementations and response allowlists without evaluating code.
export function connectRequest(
  path: string,
  method: string,
  body?: object,
  send?: AppleRequestSender,
) {
  return new ConnectPage().request(path, method, body, send);
}

export function portalRequest(
  input: PortalRequest,
  debug: boolean,
  send?: AppleRequestSender,
  state?: PortalState,
) {
  return new PortalPage().request(input, debug, send, state);
}

function portalResource(path: string) {
  if (path.endsWith("/listTeams.action")) return "teams";
  if (path.includes("/account/auth/key/")) return "keys";
  if (/websitepushid/iu.test(path)) return "websitePushIds";
  if (path.includes("/ios/identifiers/")) return "appGroups";
  if (path.includes("/cloudContainers")) return "cloudContainers";
  if (path.includes("/bundleIds/")) return "detail";
  return "bundleIds";
}

function logPortalRequest(
  { path, method, format, read }: PortalRequest,
  start: number,
  reply?: BrowserResponse,
) {
  console.error(
    "[apple-web]",
    JSON.stringify({
      resource: portalResource(path),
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

function browserSession(profile: string, debug: boolean, persistent: boolean) {
  const { done, evaluate, close } = openDevToolsPipe(profile, persistent, origin);
  return {
    done,
    call(path: string, method = "GET", body?: object) {
      const args = body ? [path, method, body] : [path, method];
      return evaluate(
        origin,
        `new (${ConnectPage.toString()})().request(...${JSON.stringify(args)})`,
      );
    },
    agreementDocument(url: string) {
      return evaluate(
        developerOrigin,
        `(${agreementDocumentRequest.toString()})(${JSON.stringify(url)})`,
      );
    },
    async portal(input: PortalRequest) {
      const start = Date.now();
      let reply: BrowserResponse | undefined;
      try {
        reply = await evaluate(
          developerOrigin,
          `new (${PortalPage.toString()})().request(${JSON.stringify(input)},${debug})`,
        );
        return reply;
      } finally {
        if (debug) logPortalRequest(input, start, reply);
      }
    },
    close,
  };
}

export function openBrowser(profile: string, debug = false, persistent = false) {
  return Promise.resolve().then(() => browserSession(profile, debug, persistent));
}

export type Browser = Awaited<ReturnType<typeof openBrowser>>;
export type AppleTransport = Pick<Browser, "call" | "portal" | "agreementDocument">;
