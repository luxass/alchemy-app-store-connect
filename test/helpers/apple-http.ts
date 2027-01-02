import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";

import { Redacted } from "effect";

export function testSigningKey() {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  return {
    publicKey,
    privateKey: Redacted.make(privateKey.export({ format: "pem", type: "pkcs8" }).toString()),
  };
}

export type AppleResponder = (...args: Parameters<typeof fetch>) => Response | Promise<Response>;

export function mockAppleFetch(respond: AppleResponder): typeof fetch {
  return (...args) => Promise.resolve().then(() => respond(...args));
}

export async function requestData(body: RequestInit["body"]) {
  const document: unknown = await new Response(body).json();
  assert.ok(document !== null && typeof document === "object" && "data" in document);
  const { data } = document;
  assert.ok(data !== null && typeof data === "object");
  return data;
}
