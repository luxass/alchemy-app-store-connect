import { irisApps } from "./apps/IrisApps.js";
import type { AppleTransport } from "./browser/Browser.js";
import { irisKeys } from "./keys/IrisKeys.js";
import { checkAccount, currentAccount, WebFailure, type WebAccount } from "./WebAccount.js";

export {
  checkAccount,
  currentAccount,
  WebFailure,
  webAccount,
  type WebAccount,
} from "./WebAccount.js";
export type { AppProps, AppRecord, AppRequest } from "./apps/IrisApps.js";
export { teamRoles, type TeamKeyRole } from "./keys/IrisKeys.js";

export type IrisCall = (
  path: string,
  method?: string,
  body?: object,
  version?: "v1" | "v2",
) => Promise<unknown>;

// Verify the signed-in provider before every private request. Keep the raw transport
// inside the session: only named operations are available to callers.
export function iris(browser: AppleTransport, account: WebAccount) {
  async function call(path: string, method = "GET", body?: object, version: "v1" | "v2" = "v1") {
    checkAccount(account, await currentAccount(browser));
    const { status, result } = await browser.call(`/iris/${version}/${path}`, method, body);
    if (status === 401 || status === 403)
      throw new WebFailure("Apple denied access. Check the session and role.");
    if (status < 200 || status >= 300) {
      const resource = /^apps\/\d+\/(\w+)(?:\?|$)/u.exec(path)?.[1];
      throw new WebFailure(
        `Apple web request failed${resource === undefined ? "" : " for " + resource} (HTTP ${status}).`,
      );
    }
    return result;
  }

  return { ...irisApps(call, account), ...irisKeys(call, account) };
}
