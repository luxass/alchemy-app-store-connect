import { Buffer } from "node:buffer";
import { createDiffieHellman, createHash, pbkdf2, randomBytes } from "node:crypto";
import { promisify } from "node:util";

import { WebFailure } from "../WebAccount.js";

// RFC 5054 Appendix A, 2048-bit group. Apple's GSA protocol uses SHA-256,
// an empty identity for x, and the account name in the final proof.
const modulus = Buffer.from(
  "AC6BDB41324A9A9BF166DE5E1389582FAF72B6651987EE07FC3192943DB56050" +
    "A37329CBB4A099ED8193E0757767A13DD52312AB4B03310DCD7F48A9DA04FD50" +
    "E8083969EDB767B0CF6095179A163AB3661A05FBD5FAAAE82918A9962F0B93B8" +
    "55F97993EC975EEAA80D740ADBF4FF747359D041D5C33EA71D281E446B14773B" +
    "CA97B43A23FB801676BD207A436C6481F1D2B9078717461A5B9D32E688F87748" +
    "544523B524B0D57D5EA77A2775D2ECFA032CFBDBF52FB3786160279004E57AE6" +
    "AF874E7303CE53299CCC041C7BC308D82A5698F3A8D0C38271AE35F8E9DBFBB6" +
    "94B5C803D89F7AE435DE236D525F54759B65E372FCD68EF20FA7111F9E4AFF73",
  "hex",
);
const generator = Buffer.from([2]);
const derive = promisify(pbkdf2);

function integer(bytes: Buffer) {
  return BigInt("0x" + bytes.toString("hex"));
}
function bytes(value: bigint) {
  const hex = value.toString(16);
  return Buffer.from(hex.length % 2 ? "0" + hex : hex, "hex");
}
function padded(value: Buffer) {
  return Buffer.concat([Buffer.alloc(modulus.length - value.length), value]);
}
function digest(...parts: (Buffer | string)[]) {
  const hash = createHash("sha256");
  for (const part of parts) hash.update(part);
  return hash.digest();
}
const N = integer(modulus);
const multiplier = integer(digest(modulus, padded(generator)));
const groupHash = bytes(integer(digest(modulus)) ^ integer(digest(padded(generator))));

// Keep secret exponentiation in OpenSSL instead of a JavaScript square-and-multiply loop.
function exponentiate(base: Buffer, exponent: Buffer) {
  const dh = createDiffieHellman(modulus, 2);
  dh.setPrivateKey(exponent);
  return bytes(integer(dh.computeSecret(base)));
}

function decode(value: unknown) {
  if (typeof value !== "string" || value.length > 344 || !/^[A-Za-z0-9+/]+={0,2}$/u.test(value))
    throw new WebFailure("Invalid Apple authentication challenge.");
  const decoded = Buffer.from(value, "base64");
  if (
    decoded.length === 0 ||
    decoded.length > modulus.length ||
    decoded.toString("base64") !== value
  )
    throw new WebFailure("Invalid Apple authentication encoding.");
  return decoded;
}

export function appleSrp(account: string) {
  const secret = randomBytes(32);
  const publicValue = exponentiate(generator, secret);
  return {
    a: publicValue.toString("base64"),
    async proof(password: string, challenge: Record<string, unknown>) {
      const { protocol, iteration } = challenge;
      if (
        (protocol !== "s2k" && protocol !== "s2k_fo") ||
        typeof iteration !== "number" ||
        !Number.isSafeInteger(iteration) ||
        iteration < 1 ||
        iteration > 2_000_000
      )
        throw new WebFailure("Unsupported Apple authentication parameters.");
      const salt = decode(challenge.salt);
      const server = decode(challenge.b);
      const B = integer(server);
      const u = integer(digest(padded(publicValue), padded(server)));
      if (B <= 1n || B >= N || !u) throw new WebFailure("Invalid Apple SRP exchange.");
      const hash = digest(password);
      const prepared = protocol === "s2k" ? hash : Buffer.from(hash.toString("hex"));
      const key = await derive(prepared, salt, iteration, 32, "sha256");
      const x = digest(salt, digest(":", key));
      const base = (B + N - ((multiplier * integer(exponentiate(generator, x))) % N)) % N;
      if (base <= 1n || base >= N - 1n) throw new WebFailure("Invalid Apple SRP server value.");
      const shared = exponentiate(bytes(base), bytes(integer(secret) + u * integer(x)));
      const sessionKey = digest(shared);
      const m1 = digest(groupHash, digest(account), salt, publicValue, server, sessionKey);
      const m2 = digest(publicValue, m1, sessionKey);
      return { m1: m1.toString("base64"), m2: m2.toString("base64") };
    },
  };
}
