import type { AppleTransport, PortalRequest } from "./browser/Browser.js";
import { isPortalRecord, portalIdPattern } from "./PortalRecords.js";
import { checkAccount, currentAccount, WebFailure, type WebAccount } from "./WebAccount.js";

const legacyBase = "/services-account/QH65B2";
const apiBase = "/services-account/v1";
const teamList = "/account/listTeams.action";
const legacyReads = new Set([
  "/account/ios/identifiers/listApplicationGroups.action",
  "/account/ios/identifiers/listWebsitePushIds.action",
  "/account/auth/key/list",
  "/account/auth/key/get",
]);

export interface Portal {
  readonly teamId: string;
  contractMessages(): Promise<unknown>;
  agreementDocument(url: string): Promise<unknown>;
  legacy(path: string, fields: Record<string, string>): Promise<unknown>;
  legacyJson(path: string, body: object): Promise<unknown>;
  downloadKey(id: string): Promise<unknown>;
  websitePush(path: string, body: object): Promise<unknown>;
  serviceDetail(serviceId: string): Promise<unknown>;
  request(path: string, method?: "GET" | "POST" | "PATCH", body?: object): Promise<unknown>;
}

async function send(browser: AppleTransport, input: PortalRequest) {
  const { status, result } = await browser.portal(input);
  if (status === -1)
    throw new WebFailure(
      "The Developer tab left developer.apple.com. Return to the Developer account page.",
    );
  if (status === 401)
    throw new WebFailure(
      "Apple rejected the Developer portal session (HTTP 401). Restart login --developer --debug to diagnose.",
    );
  if (!status)
    throw new WebFailure(
      "Missing Developer portal verification headers. Sign in again before making changes.",
    );
  if (status < 200 || status >= 300)
    throw Object.assign(
      new WebFailure(
        `Developer portal request failed (HTTP ${status}). Check the selected team and role.`,
      ),
      { status },
    );
  if (
    input.path.startsWith(apiBase + "/websitepushIds") ||
    input.path.startsWith(apiBase + "/capabilities?")
  ) {
    const expected = input.read ? 200 : input.deleteWebsitePush === true ? 204 : 201;
    if (status !== expected)
      throw Object.assign(
        new WebFailure("Unexpected Website Push ID response. Check Apple before retrying."),
        { status },
      );
  }
  return result;
}

export async function developerTeams(browser: AppleTransport) {
  const response = await send(browser, {
    path: legacyBase + teamList,
    format: "form",
    method: "POST",
    read: true,
    body: "",
  });
  const result = isPortalRecord(response) ? response : {};
  const teams = result.teams ?? (isPortalRecord(result.data) ? result.data.teams : undefined);
  if (
    (result.resultCode !== undefined && result.resultCode !== 0) ||
    !Array.isArray(teams) ||
    teams.length === 0
  ) {
    throw new WebFailure(
      "No Developer Program teams found. Sign in at developer.apple.com/account.",
    );
  }
  return teams.map((team: unknown) => {
    if (
      !isPortalRecord(team) ||
      typeof team.teamId !== "string" ||
      !/^[A-Z0-9]{10}$/u.test(team.teamId) ||
      typeof team.name !== "string"
    ) {
      throw new WebFailure("Invalid Apple Developer team.");
    }
    return { teamId: team.teamId, name: team.name };
  });
}

export function developerPortal(
  browser: AppleTransport,
  account: WebAccount,
  teamId: string,
  access: "read" | "identifiers" | "keys" | "deleteWebsitePush" | "agreements",
): Portal {
  const attempted = new Set<string>();
  async function run(input: PortalRequest) {
    const keyAction = input.path.startsWith(legacyBase + "/account/auth/key/");
    const required =
      input.deleteWebsitePush === true
        ? "deleteWebsitePush"
        : input.path === legacyBase + "/account/acceptAgreements"
          ? "agreements"
          : keyAction
            ? "keys"
            : "identifiers";
    if (!input.read && access !== required)
      throw new WebFailure("Developer portal session is read-only.");
    checkAccount(account, await currentAccount(browser));
    if (!input.read) {
      const teams = await developerTeams(browser);
      if (teams.filter((team) => team.teamId === teamId).length !== 1)
        throw new WebFailure("Developer team is no longer available.");
      const operation = JSON.stringify(input);
      if (attempted.has(operation))
        throw new WebFailure("Write already attempted. Check Apple before trying again.");
      attempted.add(operation);
    }
    return send(browser, input);
  }
  return {
    teamId,
    ...portalForms(run, teamId),
    ...portalAgreements(browser, account),
    ...portalIdentifiers(run, teamId),
    request: portalRequest(run, teamId),
  };
}

type Run = (input: PortalRequest) => Promise<unknown>;

function portalForms(
  run: Run,
  teamId: string,
): Pick<Portal, "legacy" | "legacyJson" | "downloadKey"> {
  return {
    legacy(path, fields) {
      if (
        !legacyReads.has(path) &&
        path !== "/account/ios/identifiers/addApplicationGroup.action" &&
        path !== "/account/auth/key/revoke"
      ) {
        throw new WebFailure("Unsupported Developer portal form.");
      }
      return run({
        path: legacyBase + path,
        format: "form",
        method: "POST",
        read: legacyReads.has(path),
        body: new URLSearchParams({ ...fields, teamId }).toString(),
      });
    },
    legacyJson(path, body) {
      const read = path === "/account/getAgreementHistory" || path === "/account/getNotifications";
      if (!read && path !== "/account/acceptAgreements" && path !== "/account/auth/key/v2/create")
        throw new WebFailure("Unsupported Developer portal action.");
      return run({
        path: legacyBase + path,
        format: "json",
        method: "POST",
        read,
        body: JSON.stringify({ ...body, teamId }),
      });
    },
    downloadKey(id) {
      if (!/^[A-Za-z0-9]{1,32}$/u.test(id)) throw new WebFailure("Invalid developer key ID.");
      const query = new URLSearchParams({ teamId, keyId: id });
      // A GET consumes the download, so use the same permission and replay guard as a write.
      return run({
        path: legacyBase + "/account/auth/key/download?" + query.toString(),
        method: "GET",
        format: "p8",
        body: "",
        read: false,
      });
    },
  };
}

function portalAgreements(
  browser: AppleTransport,
  account: WebAccount,
): Pick<Portal, "contractMessages" | "agreementDocument"> {
  return {
    async contractMessages() {
      checkAccount(account, await currentAccount(browser));
      const { status, result } = await browser.call("/olympus/v1/contractMessages");
      if (status !== 200) throw new WebFailure("Cannot read App Store Connect agreement alerts.");
      return result;
    },
    async agreementDocument(url) {
      checkAccount(account, await currentAccount(browser));
      const { status, result } = await browser.agreementDocument(url);
      if (status !== 200) throw new WebFailure("Agreement download failed.");
      return result;
    },
  };
}

function portalIdentifiers(
  run: Run,
  teamId: string,
): Pick<Portal, "websitePush" | "serviceDetail"> {
  return {
    websitePush(path, body) {
      const read =
        path === "/capabilities?filter[referenceType]=websitepushId" ||
        /^\/websitepushIds\/[A-Za-z0-9_-]+\?include=websitepushIdCapabilities$/u.test(path);
      const deleteWebsitePush = /^\/websitepushIds\/[A-Za-z0-9_-]+$/u.test(path);
      if (!read && !deleteWebsitePush && path !== "/websitepushIds")
        throw new WebFailure("Unsupported Website Push ID operation.");
      return run({
        path: apiBase + path,
        format: "api",
        method: "POST",
        read,
        deleteWebsitePush,
        body: JSON.stringify(read || deleteWebsitePush ? { teamId } : body),
      });
    },
    serviceDetail(serviceId) {
      if (typeof serviceId !== "string" || !portalIdPattern.test(serviceId))
        throw new WebFailure("Expected a Services ID resource ID.");
      // Unlike capability assignment reads, Services ID details take includes in the URL.
      const include =
        "bundleIdCapabilities,bundleIdCapabilities.capability,bundleIdCapabilities.appConsentBundleId";
      return run({
        path: apiBase + "/bundleIds/" + serviceId + "?include=" + include,
        method: "POST",
        format: "api",
        read: true,
        body: JSON.stringify({ teamId }),
      });
    },
  };
}

function portalRequest(run: Run, teamId: string): Portal["request"] {
  return (path, method = "GET", body) => {
    const [route = "", query = ""] = path.split("?");
    if (!/^\/(bundleIds|cloudContainers)(\/[A-Za-z0-9_-]+)?$/u.test(route)) {
      throw new WebFailure("Unsupported Developer portal resource.");
    }
    if (method === "GET") {
      // Capability reads use the portal's proxy body. Only the cloud container
      // visibility filter stays in the URL.
      const params = new URLSearchParams(query);
      const url = new URLSearchParams();
      if (route === "/cloudContainers" && params.has("filter[AND][hidden]")) {
        url.set("filter[AND][hidden]", params.get("filter[AND][hidden]")!);
        params.delete("filter[AND][hidden]");
      }
      const target = route + (url.size > 0 ? "?" + url.toString() : "");
      return run({
        path: apiBase + target,
        method: "POST",
        format: "api",
        read: true,
        body: JSON.stringify({
          teamId,
          urlEncodedQueryParams: route === "/bundleIds" ? query : params.toString(),
        }),
      });
    }
    if (!body) throw new WebFailure("Missing Developer portal write body.");
    return run({
      path: apiBase + path,
      method,
      format: "api",
      read: false,
      body: JSON.stringify(body),
    });
  };
}
