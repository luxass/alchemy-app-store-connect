import { createPrivateKey, sign } from 'node:crypto';
import { Data, Effect, Redacted } from 'effect';

export type AppleCredentials = {
  keyId: string;
  privateKey: Redacted.Redacted<string>;
} & (
  | { type: 'team'; issuerId: string }
  | { type: 'individual'; issuerId?: never }
);

export class AppleAuthenticationError extends Data.TaggedError('AppleAuthenticationError') {
  readonly message = 'Cannot sign App Store Connect token';
}

function encode(value: object) {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

export function makeToken(credentials: AppleCredentials) {
  const { type, issuerId, keyId, privateKey } = credentials;
  let token = '';
  let expires = 0;
  return Effect.try({
    try: () => {
      const now = Math.floor(Date.now() / 1000);
      if (now < expires - 30) return token;
      if (!keyId.trim() || (type === 'team' ? !issuerId.trim() : type !== 'individual')) {
        throw new AppleAuthenticationError();
      }
      const key = createPrivateKey(Redacted.value(privateKey));
      if (key.asymmetricKeyDetails?.namedCurve !== 'prime256v1') throw new AppleAuthenticationError();
      const header = encode({ alg: 'ES256', kid: keyId, typ: 'JWT' });
      const identity = type === 'team' ? { iss: issuerId } : { sub: 'user' };
      const exp = now + 600;
      const payload = encode({ ...identity, iat: now, exp, aud: 'appstoreconnect-v1' });
      const input = header + '.' + payload;
      const signature = sign('sha256', Buffer.from(input), { key, dsaEncoding: 'ieee-p1363' });
      token = input + '.' + signature.toString('base64url');
      expires = exp;
      return token;
    },
    catch: () => new AppleAuthenticationError(),
  });
}
