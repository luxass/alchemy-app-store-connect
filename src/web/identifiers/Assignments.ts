import { isDeepStrictEqual } from "node:util";

import type { Portal } from "../Portal.js";
import { portalIdPattern, portalRecordParser } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";

export type AssignmentProps = {
  /** Apple resource ID, not the reverse-DNS bundle identifier. */
  bundleId: string;
  kind: "appGroup" | "merchantId" | "iCloudContainer";
  targetId: string;
};

export type AssignmentLookup = Pick<AssignmentProps, "bundleId" | "kind">;

const associations = {
  appGroup: { capability: "APP_GROUPS", relationship: "appGroups" },
  merchantId: { capability: "APPLE_PAY", relationship: "merchantIds" },
  iCloudContainer: { capability: "ICLOUD", relationship: "cloudContainers" },
} as const;

const limit = 50;
const query = new URLSearchParams({
  "fields[bundleIds]":
    "name,identifier,platform,seedId,wildcard,bundleIdCapabilities,~permissions.edit",
  include: [
    "bundleIdCapabilities",
    "bundleIdCapabilities.capability",
    "bundleIdCapabilities.appGroups",
    "bundleIdCapabilities.merchantIds",
    "bundleIdCapabilities.cloudContainers",
  ].join(","),
  "limit[bundleIdCapabilities]": String(limit),
});

const record = portalRecordParser("Missing Developer Portal capability data.");

function resourceId(value: unknown) {
  if (typeof value !== "string" || !value || value.trim() !== value)
    throw new WebFailure("Invalid Apple resource ID.");
  return value;
}

function linkage(value: unknown, type: string) {
  const ref = record(value);
  if (ref.type !== type) throw new WebFailure(`Unexpected resource in ${type} relationship.`);
  return resourceId(ref.id);
}

function pageCount(value: unknown) {
  return value == null
    ? "missing"
    : typeof value === "number" && Number.isSafeInteger(value)
      ? String(value)
      : "invalid";
}

// A PATCH replaces the selected relationship. Never infer an empty list from missing data.
function members(value: unknown, type: string, requireTotal: boolean, requestedLimit?: number) {
  const { data, links, meta } = record(value);
  if (!Array.isArray(data)) throw new WebFailure(`Missing ${type} linkage.`);
  const ids = new Set(data.map((item) => linkage(item, type)));
  const next = record(links ?? {}).next;
  const paging = record(record(meta ?? {}).paging ?? {});
  const pageSize = paging.limit ?? requestedLimit;
  // Apple sometimes reports zero for an unbounded page or a page shorter than the requested limit.
  const placeholder =
    paging.total === 0 &&
    (paging.limit === 2147483647 ||
      (requestedLimit !== undefined &&
        paging.limit === requestedLimit &&
        ids.size < requestedLimit));
  // A short page or a placeholder count can support a lookup, but not a replacement PATCH.
  if (
    (requireTotal && paging.total !== ids.size) ||
    ids.size !== data.length ||
    (next != null && next !== "") ||
    Boolean(paging.nextCursor) ||
    (paging.offset != null && paging.offset !== 0) ||
    (pageSize != null &&
      (typeof pageSize !== "number" ||
        !Number.isSafeInteger(pageSize) ||
        pageSize <= 0 ||
        ids.size > pageSize)) ||
    (paging.total != null && paging.total !== ids.size && !placeholder) ||
    (paging.total == null &&
      ((requestedLimit !== undefined && ids.size >= requestedLimit) ||
        (typeof pageSize === "number" && ids.size >= pageSize)))
  ) {
    const counts = `rows=${data.length}, unique=${ids.size}, total=${pageCount(paging.total)}, limit=${pageCount(paging.limit)}`;
    throw new WebFailure(
      `Incomplete or duplicate ${type} linkage (${counts}, next=${Boolean(next) || Boolean(paging.nextCursor)}, offset=${pageCount(paging.offset)}).`,
    );
  }
  return { ids, exact: paging.total === ids.size };
}

async function bundleDetail(portal: Portal, bundleId: string) {
  if (!portalIdPattern.test(resourceId(bundleId)))
    throw new WebFailure("Use an Apple bundle ID resource ID.");
  const path = `/bundleIds/${bundleId}`;
  const teamId = resourceId(portal.teamId);
  const response = record(await portal.request(`${path}?${query.toString()}`, "GET"));
  const bundle = record(response.data);
  const attributes = record(bundle.attributes);
  if (
    Boolean(response.errors) ||
    linkage(bundle, "bundleIds") !== bundleId ||
    teamId !== portal.teamId ||
    (attributes.teamId != null && attributes.teamId !== teamId) ||
    !Array.isArray(response.included)
  ) {
    throw new WebFailure("Cannot confirm bundle ID and team in Developer Portal.");
  }
  return {
    path,
    teamId,
    attributes,
    capabilities: record(bundle.relationships).bundleIdCapabilities,
    included: response.included,
  };
}

function parseSnapshot(
  detail: Awaited<ReturnType<typeof bundleDetail>>,
  kindName: AssignmentLookup["kind"],
  requireTotal: boolean,
) {
  if (typeof kindName !== "string" || !Object.hasOwn(associations, kindName)) {
    throw new WebFailure("Unsupported bundle ID association.");
  }
  const { capability, relationship } = associations[kindName];
  const { path, teamId, attributes, capabilities, included } = detail;
  const { ids: pending, exact } = members(
    capabilities,
    "bundleIdCapabilities",
    requireTotal,
    limit,
  );
  const otherCapabilities = new Map<string, unknown>();
  let target;
  for (const raw of included) {
    const item = record(raw);
    if (item.type !== "bundleIdCapabilities") continue;
    const id = resourceId(item.id);
    if (!pending.delete(id)) throw new WebFailure("Duplicate or unrelated bundle ID capability.");
    const relationships = record(item.relationships);
    const kind = linkage(record(relationships.capability).data, "capabilities");
    const { enabled, settings, editable } = record(item.attributes);
    if (kind !== capability) {
      otherCapabilities.set(id, { kind, enabled, settings, relationships });
      continue;
    }
    if (target || typeof enabled !== "boolean")
      throw new WebFailure(`Ambiguous ${capability} capability.`);
    const links =
      !enabled && !requireTotal
        ? { ids: new Set<string>(), exact: true }
        : members(relationships[relationship], relationship, requireTotal);
    const otherLinks = Object.entries(relationships).some(([name, value]) => {
      if (name === "capability" || name === relationship) return false;
      const { data } = record(value);
      return data !== null && !(Array.isArray(data) && data.length === 0);
    });
    target = { id, enabled, settings, editable, ids: links.ids, exact: links.exact, otherLinks };
  }
  if (pending.size > 0) throw new WebFailure("Missing included bundle ID capabilities.");
  return { path, teamId, attributes, exact, otherCapabilities, capability, relationship, target };
}

async function snapshot(portal: Portal, props: AssignmentLookup, requireTotal: boolean) {
  return parseSnapshot(await bundleDetail(portal, props.bundleId), props.kind, requireTotal);
}

export interface AssignmentSummary {
  kind: AssignmentLookup["kind"];
  count: number;
  enabled: boolean;
  exact: boolean;
}

function checkTarget(id: string) {
  if (!portalIdPattern.test(resourceId(id)))
    throw new WebFailure("Use an Apple target resource ID.");
}

export function assignments(portal: Portal) {
  const pendingWrites = new Set<string>();
  async function list({ bundleId, kind }: AssignmentLookup): Promise<AssignmentProps[]> {
    const { target } = await snapshot(portal, { bundleId, kind }, true);
    if (target?.enabled !== true) return [];
    return Array.from(target.ids, (targetId) => ({ bundleId, kind, targetId }));
  }
  return {
    list,
    // Inspect one response for all three capabilities. Observed counts cannot authorize a PATCH.
    async inspect(bundleId: string): Promise<AssignmentSummary[]> {
      const detail = await bundleDetail(portal, bundleId);
      return (["appGroup", "iCloudContainer", "merchantId"] as const).map((kind) => {
        const { target, exact } = parseSnapshot(detail, kind, false);
        return {
          kind,
          count: target?.ids.size ?? 0,
          enabled: target?.enabled === true,
          exact: exact && (target?.exact ?? true),
        };
      });
    },
    async has(props: AssignmentProps): Promise<boolean> {
      checkTarget(props.targetId);
      const { target } = await snapshot(portal, props, false);
      return target?.enabled === true && target.ids.has(props.targetId);
    },
    add: (props: AssignmentProps) => addAssignment(portal, pendingWrites, props),
  };
}

function writableAssignment(before: Awaited<ReturnType<typeof snapshot>>, targetId: string) {
  const { attributes, target, capability } = before;
  if (target?.enabled !== true)
    throw new WebFailure(`Enable ${capability} in Developer Portal before assigning.`);
  if (target.ids.has(targetId))
    throw new WebFailure("Assignment already exists. Review it before adoption.");
  const { name, identifier, platform, seedId, wildcard } = attributes;
  if (
    ![name, identifier, platform, seedId].every(
      (value) => typeof value === "string" && value.trim().length > 0,
    ) ||
    target.editable === false ||
    attributes["~permissions.edit"] === false ||
    wildcard !== false ||
    target.otherLinks ||
    !Array.isArray(target.settings)
  ) {
    throw new WebFailure(
      "Cannot safely preserve this capability. Assign the resource in Developer Portal.",
    );
  }
  return {
    target,
    attributes: { name, identifier, platform, seedId, wildcard, teamId: before.teamId },
  };
}

async function addAssignment(
  portal: Portal,
  pendingWrites: Set<string>,
  props: AssignmentProps,
): Promise<void> {
  checkTarget(props.targetId);
  const before = await snapshot(portal, props, true);
  const { relationship, capability, path } = before;
  const { target, attributes } = writableAssignment(before, props.targetId);
  // There is no atomic append endpoint. Reject a changed snapshot and send only the selected capability.
  if (!isDeepStrictEqual(before, await snapshot(portal, props, true))) {
    throw new WebFailure("Bundle ID changed before assignment. Review its capabilities.");
  }
  if (pendingWrites.has(path)) {
    throw new WebFailure(
      "Bundle ID write pending or unverified. Check Developer Portal before assigning.",
    );
  }
  pendingWrites.add(path);
  target.ids.add(props.targetId);
  const changed = {
    type: "bundleIdCapabilities",
    id: target.id,
    attributes: { enabled: true, settings: target.settings },
    relationships: {
      capability: { data: { type: "capabilities", id: capability } },
      [relationship]: { data: Array.from(target.ids, (id) => ({ type: relationship, id })) },
    },
  };
  try {
    await portal.request(path, "PATCH", {
      data: {
        type: "bundleIds",
        id: props.bundleId,
        attributes,
        relationships: { bundleIdCapabilities: { data: [changed] } },
      },
    });
    if (isDeepStrictEqual(before, await snapshot(portal, props, true))) {
      pendingWrites.delete(path);
      return;
    }
  } catch {
    // A failed response may still mean Apple applied the change. Never replay a replacement PATCH.
  }
  throw new WebFailure(
    "Cannot verify bundle ID assignment. Inspect the capability in Developer Portal before retrying.",
  );
}
