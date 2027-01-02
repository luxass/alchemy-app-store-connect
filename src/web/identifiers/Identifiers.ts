import type { Portal } from "../Portal.js";
import { portalRecordParser } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";

export type IdentifierKind = "appGroup" | "serviceId" | "iCloudContainer";
export interface IdentifierRecord {
  id: string;
  identifier: string;
  name: string;
}

export interface BundleRecord extends IdentifierRecord {
  teamId: string;
  platform: string;
  wildcard?: boolean;
}

export type IdentifierProps = Pick<IdentifierRecord, "identifier" | "name">;
const appGroups = "/account/ios/identifiers/";

const record = portalRecordParser("Expected a Developer Portal identifier record.");

function field(value: unknown): string {
  if (typeof value !== "string" || !value || value !== value.trim()) {
    throw new WebFailure("Expected a nonempty identifier field without surrounding whitespace.");
  }
  return value;
}

function legacyResponse(value: unknown) {
  const response = record(value);
  if (response.resultCode !== 0)
    throw new WebFailure("Apple did not confirm the App Group request.");
  return response;
}

function appGroup(value: unknown): IdentifierRecord {
  const { applicationGroup, identifier, name } = record(value);
  return { id: field(applicationGroup), identifier: field(identifier), name: field(name) };
}

async function listAppGroups(portal: Portal) {
  const groups: IdentifierRecord[] = [];
  const seen = new Set<string>();
  let total: number | undefined;
  for (let page = 1; ; page++) {
    const response = legacyResponse(
      await portal.legacy(appGroups + "listApplicationGroups.action", {
        pageNumber: String(page),
        pageSize: "500",
        sort: "name=asc",
      }),
    );
    const { totalRecords, pageNumber, applicationGroupList } = response;
    if (
      !Array.isArray(applicationGroupList) ||
      pageNumber !== page ||
      typeof totalRecords !== "number" ||
      !Number.isSafeInteger(totalRecords) ||
      (total !== undefined && total !== totalRecords) ||
      groups.length + applicationGroupList.length > totalRecords
    ) {
      throw new WebFailure("Inconsistent Developer Portal App Group page.");
    }
    total = totalRecords;
    for (const row of applicationGroupList) {
      const group = appGroup(row);
      if (seen.has(group.id)) throw new WebFailure("Repeated Developer Portal App Group ID.");
      seen.add(group.id);
      groups.push(group);
    }
    if (groups.length === total) return groups;
    if (applicationGroupList.length === 0)
      throw new WebFailure("Incomplete Developer Portal App Group list.");
  }
}

// The portal exposes bounded collections. A short page alone does not prove absence.
function completeCollection(value: unknown): unknown[] {
  const { data, errors, links, meta } = record(value);
  const pagingData = Boolean(meta) && record(meta).paging;
  const hasPaging = Boolean(pagingData);
  if (!hasPaging) throw new WebFailure("Missing Developer Portal identifier paging totals.");
  const paging = record(pagingData);
  const { limit, total, nextCursor, offset } = paging;
  if (
    !Array.isArray(data) ||
    Boolean(errors) ||
    (links !== undefined && Boolean(record(links).next)) ||
    Boolean(nextCursor) ||
    total !== data.length ||
    (offset !== undefined && offset !== 0) ||
    (limit !== undefined &&
      (typeof limit !== "number" || !Number.isSafeInteger(limit) || limit < data.length))
  ) {
    throw new WebFailure(
      "Incomplete Developer Portal identifier list. Check the selected team and paging totals.",
    );
  }
  return data;
}

// This list is scoped to the Developer team, unlike the JWT-based public BundleId.
export async function listBundleIds(portal: Portal): Promise<BundleRecord[]> {
  const response = await portal.request(
    "/bundleIds?limit=1000&sort=name&filter[platform]=IOS,MACOS",
  );
  const ids = new Set<string>();
  return completeCollection(response).map((row) => {
    const resource = record(row);
    const id = field(resource.id);
    const attrs = record(resource.attributes);
    const platform = field(attrs.platform);
    if (
      resource.type !== "bundleIds" ||
      ids.has(id) ||
      platform === "SERVICES" ||
      (attrs.teamId !== undefined && attrs.teamId !== portal.teamId)
    ) {
      throw new WebFailure("Unexpected bundle ID in Developer portal response.");
    }
    ids.add(id);
    const bundle: BundleRecord = {
      id,
      identifier: field(attrs.identifier),
      name: field(attrs.name),
      teamId: portal.teamId,
      platform,
    };
    if (typeof attrs.wildcard === "boolean")
      return Object.assign(bundle, { wildcard: attrs.wildcard });
    return bundle;
  });
}

async function listModern(portal: Portal, kind: "serviceId" | "iCloudContainer", hidden = false) {
  const service = kind === "serviceId";
  const type = service ? "bundleIds" : "cloudContainers";
  // Portal keeps the hidden filter in the URL and sends the other query fields in the proxy body.
  const path = service
    ? "/bundleIds?limit=1000&sort=name&filter[platform]=SERVICES"
    : `/cloudContainers?filter[AND][hidden]=${hidden}&limit=1000&offset=0&sort=name`;
  const response = await portal.request(path, "GET");
  return completeCollection(response).map((row) => {
    const resource = record(row);
    const attrs = record(resource.attributes);
    if (
      resource.type !== type ||
      (attrs.teamId !== undefined && attrs.teamId !== portal.teamId) ||
      (service ? attrs.platform !== "SERVICES" : attrs.hidden !== hidden)
    ) {
      throw new WebFailure(
        "Developer Portal returned an identifier outside the requested collection.",
      );
    }
    return { id: field(resource.id), identifier: field(attrs.identifier), name: field(attrs.name) };
  });
}

async function register(portal: Portal, kind: IdentifierKind, props: IdentifierProps) {
  const { identifier, name } = props;
  if (kind === "appGroup") {
    const result = legacyResponse(
      await portal.legacy(appGroups + "addApplicationGroup.action", { identifier, name }),
    );
    const group = appGroup(result.applicationGroup);
    if (group.identifier !== identifier || group.name !== name)
      throw new WebFailure("Unexpected App Group receipt.");
    return group.id;
  }
  if (kind !== "serviceId" && kind !== "iCloudContainer")
    throw new WebFailure("Unsupported portal identifier.");
  const teamId = portal.teamId;
  const data =
    kind === "serviceId"
      ? {
          type: "bundleIds",
          attributes: { identifier, name, teamId, seedId: teamId, platform: "SERVICES" },
          relationships: { bundleIdCapabilities: { data: [] } },
        }
      : { type: "cloudContainers", attributes: { identifier, name, teamId } };
  const result = await portal.request("/" + data.type, "POST", { data });
  // Some successful registrations have no body. Require a complete read-back in either case.
  const receipt = record(result ?? {});
  const failed = Boolean(receipt.errors);
  if (failed) throw new WebFailure("Apple returned an identifier registration error.");
  return receipt.data == null ? undefined : registeredIdentifier(receipt.data, data, teamId);
}

function registeredIdentifier(
  value: unknown,
  expected: { type: string; attributes: IdentifierProps },
  teamId: string,
) {
  const resource = record(value);
  const { identifier, name } = expected.attributes;
  const attrs = resource.attributes === undefined ? {} : record(resource.attributes);
  if (
    resource.type !== expected.type ||
    (attrs.identifier !== undefined && attrs.identifier !== identifier) ||
    (attrs.teamId !== undefined && attrs.teamId !== teamId) ||
    (attrs.name !== undefined && attrs.name !== name) ||
    (expected.type === "bundleIds" && attrs.platform !== undefined && attrs.platform !== "SERVICES")
  ) {
    throw new WebFailure("Unexpected Developer Portal identifier receipt.");
  }
  return field(resource.id);
}

async function listIdentifiers(
  portal: Portal,
  teamId: string,
  kind: IdentifierKind,
): Promise<IdentifierRecord[]> {
  if (field(portal.teamId) !== teamId)
    throw new WebFailure("Developer Portal team changed. Sign in again.");
  let rows: IdentifierRecord[];
  switch (kind) {
    case "appGroup":
      rows = await listAppGroups(portal);
      break;
    case "serviceId":
      rows = await listModern(portal, kind);
      break;
    case "iCloudContainer": {
      // Hidden containers also reserve their identifiers. Read both before a permanent write.
      const visible = await listModern(portal, kind);
      rows = visible.concat(await listModern(portal, kind, true));
      break;
    }
    default:
      throw new WebFailure("Unsupported portal identifier.");
  }
  if (portal.teamId !== teamId)
    throw new WebFailure("Developer Portal team changed during the lookup.");
  if (
    new Set(rows.map((row) => row.id)).size !== rows.length ||
    new Set(rows.map((row) => row.identifier.toLowerCase())).size !== rows.length
  ) {
    throw new WebFailure("Ambiguous Developer Portal identifier list.");
  }
  return rows;
}

export function identifiers(portal: Portal) {
  const attempted = new Set<string>();
  const teamId = portal.teamId;
  const list = (kind: IdentifierKind) => listIdentifiers(portal, teamId, kind);

  async function create(kind: IdentifierKind, props: IdentifierProps): Promise<IdentifierRecord> {
    const identifier = field(props.identifier);
    const name = field(props.name);
    const prefix = kind === "appGroup" ? "group." : kind === "iCloudContainer" ? "iCloud." : "";
    if (
      !identifier.startsWith(prefix) ||
      !/^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*$/u.test(identifier.slice(prefix.length))
    ) {
      throw new WebFailure("Invalid Developer Portal identifier or prefix.");
    }
    const before = await list(kind);
    if (before.some((row) => row.identifier.toLowerCase() === identifier.toLowerCase())) {
      throw new WebFailure("Identifier already exists. Review it before adoption.");
    }
    const key = `${kind}:${identifier.toLowerCase()}`;
    if (attempted.has(key))
      throw new WebFailure("Registration already attempted. Check Apple before signing in again.");
    attempted.add(key);
    try {
      const id = await register(portal, kind, { identifier, name });
      const live = (await list(kind)).find((row) => row.identifier === identifier);
      if (
        live &&
        live.name === name &&
        (id === undefined || live.id === id) &&
        !before.some((row) => row.id === live.id)
      )
        return live;
    } catch {
      // Do not retry a possibly accepted registration, especially a permanent iCloud container.
    }
    throw new WebFailure(
      "Registration not confirmed. Check the Developer Portal before trying again.",
    );
  }

  return { list, create };
}
