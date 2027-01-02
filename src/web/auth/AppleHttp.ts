import { CookieJar } from "tough-cookie";

import { WebFailure } from "../WebAccount.js";

const origins = new Set([
  "https://idmsa.apple.com",
  "https://appstoreconnect.apple.com",
  "https://developer.apple.com",
]);

/** A single Apple account session. Never follow a redirect with credentials or replay a write. */
export class AppleHttp {
  readonly #jar: CookieJar;
  readonly #signal?: AbortSignal;

  constructor(serialized?: string, signal?: AbortSignal) {
    this.#signal = signal;
    try {
      this.#jar =
        serialized === undefined ? new CookieJar() : CookieJar.deserializeSync(serialized);
    } catch {
      throw new WebFailure("Invalid saved Apple session. Remove it with apple-web native-logout.");
    }
  }

  serialize() {
    const jar = this.#jar.serializeSync();
    if (jar == null) throw new WebFailure("Could not save the Apple session.");
    // Keep application cookies, not sign-in-only or device trust cookies.
    jar.cookies = jar.cookies.filter(
      (cookie) =>
        (cookie.domain === "apple.com" ||
          cookie.domain === "appstoreconnect.apple.com" ||
          cookie.domain === "developer.apple.com") &&
        typeof cookie.key === "string" &&
        !cookie.key.includes("DES"),
    );
    return JSON.stringify(jar);
  }

  async request(url: string, init: RequestInit = {}): Promise<Response> {
    try {
      const target = new URL(url);
      if (!origins.has(target.origin) || target.username || target.password)
        throw new WebFailure("Unexpected Apple origin.");
      const headers = new Headers(init.headers);
      headers.delete("cookie");
      const cookies = await this.#jar.getCookieString(target.href);
      if (cookies) headers.set("cookie", cookies);
      const signals = [AbortSignal.timeout(30_000)];
      if (init.signal) signals.push(init.signal);
      if (this.#signal) signals.push(this.#signal);
      const response = await fetch(target, {
        ...init,
        headers,
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.any(signals),
      });
      for (const cookie of response.headers.getSetCookie()) {
        await this.#jar.setCookie(cookie, target.href, { ignoreError: true });
      }
      return response;
    } catch {
      throw new WebFailure(
        "Apple request failed. Check connectivity and inspect Apple before retrying a write.",
      );
    }
  }
}
