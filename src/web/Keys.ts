import { WebFailure } from "./Iris.js";
import type { Portal } from "./Portal.js";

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

const services = { apnsKey: "U27F4V844T", signInKey: "APPLE_ID_AUTH_KEY_CONFIGURATION" };

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Invalid Apple key metadata.");
  return value as Record<string, unknown>;
}

function text(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Missing Apple key metadata.");
  return value.trim();
}

function keyId(value: unknown, seen?: Set<string>) {
  if (typeof value !== "string" || !/^[A-Za-z0-9]{1,32}$/.test(value) || seen?.has(value)) {
    throw new WebFailure("Invalid or duplicate Apple key ID.");
  }
  seen?.add(value);
  return value;
}

function portalKeys(value: unknown) {
  const page = record(value);
  if (page.resultCode !== 0 || !Array.isArray(page.keys))
    throw new WebFailure("Could not read Developer Portal keys.");
  return { page, keys: page.keys.map(record) };
}

async function keyDetail(portal: Portal, id: string) {
  const { keys } = portalKeys(await portal.legacy("/account/auth/key/get", { keyId: keyId(id) }));
  if (keys.length !== 1 || keys[0]?.keyId !== id)
    throw new WebFailure("Developer key identity changed.");
  return keys[0];
}

function keyServices(key: Record<string, unknown>) {
  if (!Array.isArray(key.services)) throw new WebFailure("Missing Developer Portal key services.");
  return key.services.map(record);
}

// The list covers all services, including those outside this provider. Apple also returns
// the CSRF headers for key mutations on this request, not the team selection request.
async function keySummaries(portal: Portal) {
  const seen = new Set<string>();
  const result: Record<string, unknown>[] = [];
  let total: number | undefined;
  for (let number = 1; number <= 100; number++) {
    const { page, keys } = portalKeys(
      await portal.legacy("/account/auth/key/list", {
        pageNumber: String(number),
        pageSize: "1000",
        sort: "name=asc",
      }),
    );
    const size = page.pageSize ?? 1000;
    if (
      (page.pageNumber !== undefined && page.pageNumber !== number) ||
      typeof size !== "number" ||
      !Number.isSafeInteger(size) ||
      size <= 0 ||
      keys.length > size
    )
      throw new WebFailure("Invalid key pagination.");
    if (page.totalRecords !== undefined) {
      const count = page.totalRecords;
      if (
        typeof count !== "number" ||
        !Number.isSafeInteger(count) ||
        count < 0 ||
        (total !== undefined && total !== count)
      ) {
        throw new WebFailure("Inconsistent Developer Portal key count.");
      }
      total = count;
    }
    for (const key of keys) {
      keyId(key.keyId, seen);
      result.push(key);
    }
    if (total === undefined ? keys.length < size : seen.size === total) return result;
    if (!keys.length || (total !== undefined && seen.size > total)) break;
  }
  throw new WebFailure("Incomplete Developer Portal key list.");
}

async function developerKeys(kind: keyof typeof services, portal: Portal): Promise<KeyRecord[]> {
  const result: KeyRecord[] = [];
  for (const summary of await keySummaries(portal)) {
    const id = keyId(summary.keyId);
    const key = summary.services == null ? await keyDetail(portal, id) : summary;
    const serviceIds = keyServices(key).map((service) => text(service.id));
    if (!serviceIds.includes(services[kind])) continue;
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
  if (link == null) return undefined;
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

async function teamKeys(irisGet: (path: string) => Promise<unknown>): Promise<KeyRecord[]> {
  const pages = new Set<string>();
  const seen = new Set<string>();
  const keys: KeyRecord[] = [];
  let path: string | undefined = teamKeyPath;
  let total: number | undefined;
  while (path) {
    if (pages.has(path) || pages.size >= 100)
      throw new WebFailure("Team key pagination did not terminate.");
    pages.add(path);
    const { data, links, meta } = record(await irisGet(path));
    if (!Array.isArray(data)) throw new WebFailure("Missing team API key list.");
    for (const item of data) {
      const { id, type, attributes } = record(item);
      if (type !== "apiKeys") throw new WebFailure("Unexpected team key resource type.");
      const { nickname, isActive, roles, keyType, allAppsVisible, canDownload } =
        record(attributes);
      if (typeof isActive !== "boolean" || (roles != null && !Array.isArray(roles))) {
        throw new WebFailure("Invalid team API key metadata.");
      }
      keys.push({
        id: keyId(id, seen),
        name: text(nickname),
        kind: "apiKey",
        isActive,
        ...(Array.isArray(roles) && { roles: roles.map(text) }),
        ...(keyType != null && { keyType: text(keyType) }),
        ...(typeof canDownload === "boolean" && { canDownload }),
        ...(typeof allAppsVisible === "boolean" && { allAppsVisible }),
      });
    }
    path = nextTeamKeyPage(links == null ? undefined : record(links).next);
    const paging = meta == null ? undefined : record(meta).paging;
    if (paging != null) {
      const { total: count, nextCursor } = record(paging);
      if (nextCursor && !path) throw new WebFailure("Missing team key pagination link.");
      if (count !== undefined) {
        if (
          typeof count !== "number" ||
          !Number.isSafeInteger(count) ||
          count < 0 ||
          (total !== undefined && count !== total)
        ) {
          throw new WebFailure("Inconsistent team key count.");
        }
        total = count;
      }
    }
  }
  if (total !== undefined && keys.length !== total)
    throw new WebFailure("Incomplete team key list.");
  return keys;
}

export async function listKeys(
  kind: KeyKind,
  portal: Portal | undefined,
  irisGet: (path: string) => Promise<unknown>,
): Promise<KeyRecord[]> {
  if (kind === "apiKey") return teamKeys(irisGet);
  if (kind !== "apnsKey" && kind !== "signInKey")
    throw new WebFailure("Unsupported Apple key kind.");
  if (!portal?.teamId) throw new WebFailure("Select a Developer Portal team to list keys.");
  return developerKeys(kind, portal);
}

// Key mutations are confined to the confirmed login process.
function developerService(portal: Portal, kind: keyof typeof services) {
  if (!portal.teamId) throw new WebFailure("Select a Developer Portal team first.");
  if (kind !== "apnsKey" && kind !== "signInKey")
    throw new WebFailure("Unsupported developer key kind.");
  return services[kind];
}

export function apnsScope(props: ApnsKeyProps) {
  const { bundleIds, environment } = props;
  if ("bundleId" in props || "scope" in props)
    throw new WebFailure("Use bundleIds and environment together for topic-specific APNs keys.");
  if (bundleIds === undefined && environment === undefined)
    return { scope: "team", environment: "all" } as const;
  if (
    !Array.isArray(bundleIds) ||
    !bundleIds.length ||
    (environment !== "production" && environment !== "sandbox")
  )
    throw new WebFailure(
      "Topic-specific APNs keys require bundleIds and a production or sandbox environment.",
    );
  for (const id of bundleIds) {
    if (typeof id !== "string" || !/^[A-Za-z0-9]{1,32}$/.test(id))
      throw new WebFailure(
        "Expected opaque APNs bundle resource IDs, not reverse-DNS identifiers.",
      );
  }
  return {
    scope: "topic",
    environment: environment === "production" ? "prod" : "sandbox",
    bundleIds: [...new Set<string>(bundleIds)].toSorted(),
  } as const;
}

function verifyDeveloperScope(service: Record<string, unknown>, props: DeveloperKeyProps) {
  const configs = service.configurations;
  if (props.kind === "signInKey") {
    if (
      !Array.isArray(configs) ||
      configs.length !== 1 ||
      configs[0]?.type !== "bundle" ||
      configs[0]?.id !== props.bundleId
    )
      throw new WebFailure("Sign in with Apple key does not match the primary bundle.");
    return;
  }
  const expected = apnsScope(props);
  if (expected.scope === "team") {
    if (
      service.scope !== "team" ||
      service.environment !== "all" ||
      (configs != null && (!Array.isArray(configs) || configs.length !== 0))
    )
      throw new WebFailure("Expected a team-wide APNs key for sandbox and production.");
    return;
  }
  if (
    service.scope !== "topic" ||
    service.environment !== expected.environment ||
    !Array.isArray(configs)
  )
    throw new WebFailure("APNs key does not match the requested topic scope and environment.");
  const ids = new Set<string>();
  for (const config of configs) {
    const { type, id } = record(config);
    if (type !== "bundle" || typeof id !== "string")
      throw new WebFailure("Unexpected APNs key configuration.");
    ids.add(id);
  }
  if (ids.size !== expected.bundleIds.length || !expected.bundleIds.every((id) => ids.has(id)))
    throw new WebFailure("APNs key does not match the exact set of bundle resource IDs.");
}

export async function developerKeyDetail(
  portal: Portal,
  target: keyof typeof services | DeveloperKeyProps,
  id: string,
) {
  const serviceId = developerService(portal, typeof target === "string" ? target : target.kind);
  const key = await keyDetail(portal, keyId(id));
  const targets = keyServices(key);
  const service = targets[0];
  if (targets.length !== 1 || !service || service.id !== serviceId)
    throw new WebFailure("Expected a key dedicated to the selected service.");
  if (typeof target !== "string") verifyDeveloperScope(service, target);
  return { key, service };
}

export async function downloadDeveloperKey(
  portal: Portal,
  target: keyof typeof services | DeveloperKeyProps,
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

// Check the complete team list, not just keys matching a service or display name.
export async function managedKeyPresent(portal: Portal, props: DeveloperKeyProps, id: string) {
  keyId(id);
  const rows = await keySummaries(portal);
  const match = rows.find((row) => row.keyId === id);
  if (rows.some((row) => row.keyId !== id && text(row.keyName) === props.name))
    throw new WebFailure("A different key has the managed key name. Check the Developer Portal.");
  if (!match) return false;
  if (text(match.keyName) !== props.name) throw new WebFailure("The managed key name changed.");
  await developerKeyDetail(portal, props, id);
  return true;
}

export async function revokeDeveloperKey(
  portal: Portal,
  target: DeveloperKeyProps | "apnsKey" | "signInKey",
  id: string,
  signal?: AbortSignal,
): Promise<void> {
  const { key } = await developerKeyDetail(portal, target, id);
  if (key.canRevoke !== true)
    throw new WebFailure("Apple does not allow this account to revoke the key.");
  const match = (await keySummaries(portal)).find((row) => row.keyId === id);
  if (!match || (typeof target !== "string" && text(match.keyName) !== target.name))
    throw new WebFailure("Key no longer listed or renamed.");
  signal?.throwIfAborted();
  try {
    const response = record(await portal.legacy("/account/auth/key/revoke", { keyId: id }));
    if (response.resultCode !== 0) throw new WebFailure("Invalid revocation response.");
    if ((await keySummaries(portal)).some((key) => key.keyId === id))
      throw new WebFailure("Key still listed.");
  } catch {
    throw new WebFailure(
      "Could not confirm key revocation. Check the Developer Portal before retrying.",
    );
  }
}
