import { Context, Layer } from 'effect';
import { AppleClient, type AppleCredentials } from './client.js';

/** Each stack has its own team credentials, HTTP client and short-lived token cache. */
export class AppleApi extends Context.Service<AppleApi, AppleClient>()('AppStoreConnect.Api') {
  declare readonly kind: 'Credentials';
}

export const credentialsLayer = (credentials?: AppleCredentials) =>
  Layer.sync(AppleApi, () => new AppleClient(credentials));
