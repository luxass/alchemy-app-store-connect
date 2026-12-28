import { Context, Layer } from 'effect';
import { AppleClient, type AppleCredentials } from './client.js';

/** Each stack has its own team credentials, HTTP client and short-lived token cache. */
export class AppleApi extends Context.Service<AppleApi, AppleClient>()('AppStoreConnect.Api') {
  declare readonly kind: 'Credentials';
}

function environmentCredentials(): AppleCredentials {
  function required(key: string) {
    const value = process.env[`APP_STORE_CONNECT_${key}`];
    if (!value) throw new Error(`Missing APP_STORE_CONNECT_${key}`);
    return value;
  }
  return {
    issuerId: required('ISSUER_ID'),
    keyId: required('KEY_ID'),
    privateKey: required('PRIVATE_KEY'),
  };
}

export const credentialsLayer = (credentials?: AppleCredentials) =>
  Layer.suspend(() => Layer.succeed(AppleApi, new AppleClient(credentials ?? environmentCredentials())));
