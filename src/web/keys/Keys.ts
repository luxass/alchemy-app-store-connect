import type { Portal } from "../Portal.js";
import { WebFailure } from "../WebAccount.js";
import {
  apnsScope,
  developerKeyDetail,
  developerService,
  keyCount,
  keyDetail,
  keyId,
  keyServices,
  keySummaries,
  portalKeys,
  record,
  text,
} from "./DeveloperKeyRecords.js";

export { apnsScope, developerKeyDetail } from "./DeveloperKeyRecords.js";
export { managedKeyPresent, revokeDeveloperKey } from "./DestroyDeveloperKey.js";

export type KeyKind = "apnsKey" | "signInKey" | "apiKey";

type ApnsKeyProps = { kind: "apnsKey"; name: string } & (
  | { bundleIds?: never; environment?: never }
  | { bundleIds: readonly string[]; environment: "production" | "sandbox" }
);

export type DeveloperKeyProps =
  | ApnsKeyProps
  | { kind: "signInKey"; name: string; bundleId: string };

export interface KeyRecord {
  id: string;
  name: string;
  kind: KeyKind;
  serviceIds?: string[];
  canRevoke?: boolean;
  canDownload?: boolean;
  roles?: string[];
  isActive?: boolean;
  keyType?: string;
  allAppsVisible?: boolean;
}

export async function listKeys(
  kind: KeyKind,
  portal: Portal | undefined,
  irisGet: (path: string) => Promise<unknown>,
): Promise<KeyRecord[]> {
  if (kind === "apiKey") return teamKeys(irisGet);
  if (kind !== "apnsKey" && kind !== "signInKey")
    throw new WebFailure("Unsupported Apple key kind.");
  if (!portal || !portal.teamId)
    throw new WebFailure("Select a Developer Portal team to list keys.");
  const serviceId = developerService(portal, kind);
  const result: KeyRecord[] = [];
  for (const summary of await keySummaries(portal)) {
    const id = keyId(summary.keyId);
    const key = summary.services == null ? await keyDetail(portal, id) : summary;
    const serviceIds = keyServices(key).map((service) => text(service.id));
    if (!serviceIds.includes(serviceId)) continue;
    const canRevoke = key.canRevoke ?? summary.canRevoke;
    const canDownload = key.canDownload ?? summary.canDownload;
    result.push({
      id,
      name: text(key.keyName ?? summary.keyName),
      kind,
      serviceIds,
      ...(typeof canDownload === "boolean" && { canDownload }),
      ...(typeof canRevoke === "boolean" && { canRevoke }),
    });
  }
  return result;
}

const teamKeyPath =
  "apiKeys?include=createdBy,revokedBy,provider&sort=-isActive,-revokingDate&limit=2000";
const teamKeyUrl = new URL(teamKeyPath, "https://appstoreconnect.apple.com/iris/v1/");

function nextTeamKeyPage(link: unknown) {
  const href = text(typeof link === "string" ? link : record(link).href);
  const url = URL.parse(href, teamKeyUrl.href);
  if (
    !url ||
    url.origin !== teamKeyUrl.origin ||
    url.pathname !== teamKeyUrl.pathname ||
    url.username ||
    url.password ||
    url.hash
  ) {
    throw new WebFailure("Invalid team key pagination link.");
  }
  // Rebuild the query so a response cannot request additional fields or a different key endpoint.
  const next = new URL(teamKeyUrl);
  let advanced = false;
  for (const [name, value] of url.searchParams) {
    if (teamKeyUrl.searchParams.get(name) === value) continue;
    if (!["cursor", "page", "offset"].includes(name) || !value || next.searchParams.has(name)) {
      throw new WebFailure("Unexpected team key pagination parameter.");
    }
    next.searchParams.set(name, value);
    advanced = true;
  }
  if (!advanced) throw new WebFailure("Missing team key pagination cursor.");
  return "apiKeys" + next.search;
}

function teamKeyRecord(item: unknown, seen: Set<string>): KeyRecord {
  const { id, type, attributes } = record(item);
  if (type !== "apiKeys") throw new WebFailure("Unexpected team key resource type.");
  const { nickname, isActive, roles, keyType, allAppsVisible, canDownload } = record(attributes);
  if (typeof isActive !== "boolean" || (roles != null && !Array.isArray(roles)))
    throw new WebFailure("Invalid team API key metadata.");
  return {
    id: keyId(id, seen),
    name: text(nickname),
    kind: "apiKey",
    isActive,
    ...(Array.isArray(roles) && { roles: roles.map((role) => text(role)) }),
    ...(keyType != null && { keyType: text(keyType) }),
    ...(typeof canDownload === "boolean" && { canDownload }),
    ...(typeof allAppsVisible === "boolean" && { allAppsVisible }),
  };
}

async function teamKeys(irisGet: (path: string) => Promise<unknown>): Promise<KeyRecord[]> {
  const pages = new Set<string>();
  const seen = new Set<string>();
  const keys: KeyRecord[] = [];
  let path: string | undefined = teamKeyPath;
  let total: number | undefined;
  while (path !== undefined) {
    if (pages.has(path) || pages.size >= 100)
      throw new WebFailure("Team key pagination did not terminate.");
    pages.add(path);
    const { data, links, meta } = record(await irisGet(path));
    if (!Array.isArray(data)) throw new WebFailure("Missing team API key list.");
    for (const item of data) keys.push(teamKeyRecord(item, seen));
    const next = links == null ? undefined : record(links).next;
    path = next == null ? undefined : nextTeamKeyPage(next);
    const paging = meta == null ? undefined : record(meta).paging;
    if (paging != null) {
      const { total: count, nextCursor } = record(paging);
      if (Boolean(nextCursor) && path === undefined)
        throw new WebFailure("Missing team key pagination link.");
      total = keyCount(count, total, "team");
    }
  }
  if (total !== undefined && keys.length !== total)
    throw new WebFailure("Incomplete team key list.");
  return keys;
}

export async function downloadDeveloperKey(
  portal: Portal,
  target: DeveloperKeyProps["kind"] | DeveloperKeyProps,
  id: string,
) {
  await keySummaries(portal);
  const { key } = await developerKeyDetail(portal, target, id);
  if (key.canDownload !== true)
    throw new WebFailure("This developer key is not available for download.");
  return text(await portal.downloadKey(id));
}

function apnsConfiguration(props: ApnsKeyProps) {
  const access = apnsScope(props);
  return {
    scope: access.scope,
    environment: access.environment,
    identifiers: access.scope === "topic" ? { bundle: access.bundleIds } : {},
  };
}

export async function createDeveloperKey(
  portal: Portal,
  props: DeveloperKeyProps,
): Promise<string> {
  const serviceId = developerService(portal, props.kind);
  const keyName = text(props.name);
  const configuration =
    props.kind === "apnsKey"
      ? apnsConfiguration(props)
      : { identifiers: { bundle: [keyId(props.bundleId)] } };
  const existing = await keySummaries(portal);
  if (existing.some((key) => text(key.keyName) === keyName))
    throw new WebFailure("A developer key already has that name.");
  let id: string;
  try {
    const { keys } = portalKeys(
      await portal.legacyJson("/account/auth/key/v2/create", {
        name: keyName,
        serviceConfigurationsRequests: [{ isNew: true, serviceId, ...configuration }],
      }),
    );
    if (keys.length !== 1) throw new WebFailure("Unexpected created key count.");
    id = keyId(keys[0]!.keyId);
    if (existing.some((key) => key.keyId === id))
      throw new WebFailure("Unexpected existing key ID.");
  } catch {
    throw new WebFailure(
      "Could not confirm key creation. Check the Developer Portal before retrying.",
    );
  }
  try {
    await developerKeyDetail(portal, props, id);
  } catch {
    throw new WebFailure(
      `Created key ${id}, but its configuration could not be verified. Inspect it before retrying.`,
    );
  }
  return id;
}
