import type { AppleRequestSender, PortalRequest, PortalState } from "./Browser.js";

declare const location: Pick<URL, "origin" | "pathname">;

/**
 * Serialized into the isolated tab. Never return verification headers to the caller.
 */
export class PortalPage {
  async request(
    input: PortalRequest,
    debug: boolean,
    send?: AppleRequestSender,
    state: PortalState = globalThis as typeof globalThis & PortalState,
  ) {
    const { path, method, body, read } = input;
    if (
      (!send && location.origin !== "https://developer.apple.com") ||
      !path.startsWith("/services-account/")
    )
      return { status: -1 };
    const agreement = /\/account\/(?:getAgreementHistory|getNotifications|acceptAgreements)$/u.test(
      path,
    );
    const headers = this.headers(input, agreement);
    const teamList = path.endsWith("/listTeams.action");
    const { csrf = "", csrfTime = "" } = state;
    if (!teamList && csrf && csrfTime) {
      headers.set("csrf", csrf);
      headers.set("csrf_ts", csrfTime);
    } else if (!read) return { status: 0 };
    const response = await (send ?? fetch)(path, {
      method,
      headers,
      body: method === "GET" ? undefined : body,
      mode: "same-origin",
      credentials: "same-origin",
      redirect: "error",
      referrer: this.referrer(path, agreement),
      cache: "no-store",
      signal: send ? undefined : AbortSignal.timeout(25_000),
    });
    const received = this.updateVerification(response, state, teamList);
    const mime = response.headers.get("content-type") ?? "";
    const diagnostic = debug ? this.diagnostic(headers, received, mime) : undefined;
    const status = response.status;
    if (!response.ok || status === 204 || method === "PATCH") {
      const code =
        debug && !response.ok && mime.includes("json")
          ? await this.failureCode(response)
          : undefined;
      return { status, diagnostic, code };
    }
    const text = await response.text();
    if (input.format === "p8") return { status, result: text };
    return { status, result: this.parseResult(path, text), diagnostic };
  }

  headers({ format, read, deleteWebsitePush }: PortalRequest, agreement: boolean): Headers {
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
    if (deleteWebsitePush === true) headers.set("X-HTTP-Method-Override", "DELETE");
    return headers;
  }

  referrer(path: string, agreement: boolean) {
    if (agreement) return "https://developer.apple.com/account";
    const websitePushId = /^\/services-account\/v1\/websitepushIds\/([A-Za-z0-9_-]+)(?:\?|$)/u.exec(
      path,
    )?.[1];
    if (websitePushId !== undefined)
      return (
        "https://developer.apple.com/account/resources/identifiers/websitePushId/edit/" +
        websitePushId
      );
    return "https://developer.apple.com/account/resources/identifiers/list";
  }

  updateVerification(response: Response, state: PortalState, teamList: boolean) {
    const token = response.headers.get("csrf") ?? "";
    const timestamp = response.headers.get("csrf_ts") ?? "";
    if (!token || !timestamp) return token || timestamp ? "partial" : "none";
    // Team lists must not overwrite headers issued for a specific key or identifier list.
    if (response.ok && (!teamList || !(state.csrf ?? "") || !(state.csrfTime ?? ""))) {
      state.csrf = token;
      state.csrfTime = timestamp;
    }
    return "pair";
  }

  diagnostic(headers: Headers, receivedCsrf: string, mime: string) {
    return {
      page: location.pathname?.startsWith("/account/resources/")
        ? "resources"
        : location.pathname?.startsWith("/account")
          ? "account"
          : "other",
      sentCsrf: headers.has("csrf"),
      receivedCsrf,
      response: mime.includes("json") ? "json" : mime.includes("html") ? "html" : "other",
    };
  }

  async failureCode(response: Response): Promise<number | undefined> {
    const failure = (await response.json().catch(() => null)) as {
      resultCode?: unknown;
      errors?: { code?: unknown }[];
    } | null;
    const value = failure?.resultCode ?? failure?.errors?.[0]?.code;
    if (
      (typeof value === "string" || typeof value === "number") &&
      /^-?\d{1,8}$/u.test(String(value))
    )
      return Number(value);
    return undefined;
  }

  parseResult(path: string, text: string): unknown {
    if (!text) return undefined;
    const result = JSON.parse(text) as { keys?: Record<string, unknown>[] } | null;
    if (path.includes("/account/auth/key/") && result?.keys) {
      result.keys = result.keys.map(({ keyId, keyName, canRevoke, canDownload, services }) => ({
        keyId,
        keyName,
        canRevoke,
        canDownload,
        services,
      }));
    }
    return result;
  }
}
