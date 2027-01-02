import { createHash } from "node:crypto";
import { setImmediate } from "node:timers/promises";

import { checkAccount, webAccount, WebFailure, type WebAccount } from "../WebAccount.js";
import { AppleHttp } from "./AppleHttp.js";
import { appleSrp } from "./AppleSrp.js";

const connect = "https://appstoreconnect.apple.com";
const session = connect + "/olympus/v1/session";
const auth = "https://idmsa.apple.com/appleauth/auth";
export type SecretPrompt = (message: string) => Promise<string>;

async function json(response: Response) {
  const value: unknown = await response.json().catch(() => null);
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Unexpected Apple authentication response.");
  return value as Record<string, unknown>;
}

// Discover the public App Store Connect widget without sending cookies to /logout.
async function widgetKey() {
  const anonymous = new AppleHttp();
  const head = await anonymous.request(connect + "/logout", { method: "HEAD" });
  const location = head.headers.get("location");
  const target = URL.parse(location ?? "");
  if (
    head.status >= 300 &&
    head.status < 400 &&
    target &&
    !target.username &&
    !target.password &&
    target.origin + target.pathname === "https://idmsa.apple.com/appleauth/signout"
  ) {
    const keys = target.searchParams.getAll("widgetKey");
    if (keys.length === 1 && keys[0] !== undefined && keys[0] !== "") return keys[0];
  }
  const response = await anonymous.request(
    connect + "/olympus/v1/app/config?hostname=itunesconnect.apple.com",
  );
  if (response.status === 404)
    return "e0b80c3bf78523bfe80974d320935bfa30add02e1bff88ec2166c6bd5a706c42";
  const config = await json(response);
  const hasAuthServiceKey = Boolean(config.authServiceKey);
  const key = hasAuthServiceKey ? config.authServiceKey : config.serviceKey;
  if (!response.ok || typeof key !== "string" || !key)
    throw new WebFailure("Apple sign-in configuration unavailable.");
  return key;
}

async function challengeHeader(http: AppleHttp, widget: string, signal?: AbortSignal) {
  const response = await http.request(
    auth + "/signin?" + new URLSearchParams({ widgetKey: widget }).toString(),
  );
  await response.body?.cancel();
  if (!response.ok) throw new WebFailure("Apple could not start the sign-in challenge.");
  const challenge = response.headers.get("X-Apple-HC-Challenge") ?? "";
  const value = response.headers.get("X-Apple-HC-Bits") ?? "";
  if (!challenge && !value) return null;
  const bits = Number(value);
  if (!challenge || challenge.length > 1024 || !Number.isInteger(bits) || bits < 1 || bits > 24)
    throw new WebFailure("Unexpected Apple sign-in challenge.");
  const date = new Date().toISOString().replaceAll(/\D/gu, "").slice(0, 14);
  const prefix = `1:${bits}:${date}:${challenge}::`;
  const deadline = Date.now() + 30_000;
  for (let nonce = 0; Date.now() < deadline; nonce++) {
    if (nonce % 4096 === 0) {
      signal?.throwIfAborted();
      await setImmediate();
    }
    const stamp = prefix + nonce;
    // Apple's Hashcash header specifies SHA-1, independently of the SHA-256 password exchange.
    if (Math.clz32(createHash("sha1").update(stamp).digest().readUInt32BE()) >= bits) return stamp;
  }
  throw new WebFailure("Apple sign-in challenge timed out. Use browser login instead.");
}

function continuation(response: Response, headers: Headers) {
  for (const key of ["scnt", "X-Apple-ID-Session-Id"]) {
    const value = response.headers.get(key);
    if (value !== null && value !== "") headers.set(key, value);
  }
}

async function verifyDevice(
  http: AppleHttp,
  response: Response,
  widget: string,
  prompt: SecretPrompt,
) {
  const headers = new Headers({
    "X-Apple-Widget-Key": widget,
    Accept: "application/json",
    "Content-Type": "application/json",
  });
  continuation(response, headers);
  if (!headers.has("scnt") || !headers.has("X-Apple-ID-Session-Id"))
    throw new WebFailure("Apple requires additional verification. Use browser login.");
  const code = (await prompt("Verification code from your trusted Apple device")).trim();
  if (!/^\d{6}$/u.test(code)) throw new WebFailure("Expected a six-digit Apple verification code.");
  const verification = await http.request(auth + "/verify/trusteddevice/securitycode", {
    method: "POST",
    headers,
    body: JSON.stringify({ securityCode: { code } }),
  });
  await verification.body?.cancel();
  if (!verification.ok)
    throw new WebFailure(
      "Apple did not verify the device code. For SMS or other verification, use browser login.",
    );
  continuation(verification, headers);
  const trust = await http.request(auth + "/2sv/trust", { headers });
  await trust.body?.cancel();
  if (!trust.ok)
    throw new WebFailure("Apple verified the code but did not establish a trusted session.");
}

function needsSignInRetry(status: number, errors: unknown) {
  return (
    status === 400 &&
    Array.isArray(errors) &&
    errors.some(
      (error: unknown) =>
        typeof error === "object" && error !== null && "code" in error && error.code === "-900007",
    )
  );
}

export async function signIn(
  http: AppleHttp,
  accountName: string,
  prompt: SecretPrompt,
  signal?: AbortSignal,
) {
  const widget = await widgetKey();
  const headers = new Headers({
    "X-Apple-Widget-Key": widget,
    "X-Requested-With": "XMLHttpRequest",
    Accept: "application/json, text/javascript",
    "Content-Type": "application/json",
  });
  const password = await prompt(`Apple Account password for ${accountName}`);
  if (!password) throw new WebFailure("Apple sign-in cancelled.");
  for (let attempt = 0; attempt < 2; attempt++) {
    const srp = appleSrp(accountName);
    const init = await http.request(auth + "/signin/init", {
      method: "POST",
      headers,
      body: JSON.stringify({ accountName, protocols: ["s2k", "s2k_fo"], a: srp.a }),
    });
    const challenge = await json(init);
    if (attempt === 0 && needsSignInRetry(init.status, challenge.serviceErrors)) {
      continuation(init, headers);
      continue;
    }
    if (init.status !== 200 || challenge.c == null)
      throw new WebFailure("Apple did not start sign-in. Check your account or use browser login.");
    const proof = await srp.proof(password, challenge);
    const stamp = await challengeHeader(http, widget, signal);
    if (stamp !== null) headers.set("X-Apple-HC", stamp);
    const complete = await http.request(auth + "/signin/complete?isRememberMeEnabled=false", {
      method: "POST",
      headers,
      body: JSON.stringify({ accountName, rememberMe: false, ...proof, c: challenge.c }),
    });
    await complete.body?.cancel();
    if (complete.status === 409) return verifyDevice(http, complete, widget, prompt);
    if (complete.status !== 200)
      throw new WebFailure(
        "Apple did not complete sign-in. Check the account or use browser login.",
      );
    return;
  }
  throw new WebFailure("Apple did not accept the sign-in request.");
}

/** Never select a different provider on an existing session or replay a resource operation. */
export async function verifySession(
  http: AppleHttp,
  expected: WebAccount,
  select = false,
): Promise<boolean> {
  const result = await http.request(session);
  if (result.status === 401 || result.status === 403 || result.status === 302) {
    await result.body?.cancel();
    return false;
  }
  if (!result.ok) throw new WebFailure("Could not check the Apple session.");
  const info = (await json(result)) as {
    user?: { emailAddress?: string };
    provider?: { providerId?: number };
    availableProviders?: { providerId?: number }[];
  };
  const actual = webAccount({
    account: info.user?.emailAddress,
    providerId: info.provider?.providerId,
  });
  if (
    actual.account === expected.account &&
    actual.providerId !== expected.providerId &&
    select &&
    Array.isArray(info.availableProviders) &&
    info.availableProviders.some((p) => p?.providerId === expected.providerId)
  ) {
    const switched = await http.request(session, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Requested-With": "olympus-ui" },
      body: JSON.stringify({ provider: { providerId: expected.providerId } }),
    });
    await switched.body?.cancel();
    if (!switched.ok) throw new WebFailure("Apple did not switch providers.");
    return verifySession(http, expected);
  }
  checkAccount(expected, actual);
  return true;
}
