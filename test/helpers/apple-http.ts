import { generateKeyPairSync } from "node:crypto";

import { Redacted } from "effect";
import { expect } from "vitest";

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
  if (document === null || typeof document !== "object" || !("data" in document))
    expect.fail("Expected a JSON:API document with data");
  const { data } = document;
  if (data === null || typeof data !== "object") expect.fail("Expected a JSON:API resource");
  return data;
}
