import { createHash } from "node:crypto";
import { isIP } from "node:net";

import type { Portal } from "../Portal.js";
import { isPortalRecord, type PortalFields, portalIdPattern } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";
import {
  checkServicePage,
  parseServiceCapability,
  serviceLinkage,
  serviceRecord,
  serviceRelationshipData,
  serviceText,
} from "./ServiceIdRecords.js";

export interface DomainProps {
  /** Opaque Services ID resource ID, not its reverse-DNS identifier. */
  serviceId: string;
  primaryBundleId: string;
  domains: string[];
  returnUrls: string[];
}

export interface DomainRecord extends DomainProps {
  id: string;
  teamId: string;
  revision: string;
}

const domainKey = "APPLE_ID_AUTH_WEB_DOMAIN";
const returnUrlKey = "APPLE_ID_AUTH_WEB_RETURN_URL";

function resourceId(value: unknown) {
  const id = serviceText(value);
  if (!portalIdPattern.test(id))
    throw new WebFailure("Expected an opaque Services ID or primary app resource ID.");
  return id;
}

function sorted(values: string[]) {
  return [...new Set(values)].toSorted();
}

function normalizeHost(value: string) {
  const host = serviceText(value);
  if (
    !host.includes(".") ||
    host.length > 253 ||
    isIP(host) ||
    host
      .split(".")
      .some((label) => !/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/u.test(label)) ||
    URL.parse(`https://${host}`)?.hostname !== host.toLowerCase()
  )
    throw new WebFailure("Use ASCII DNS hostnames without a scheme, port or path.");
  return host.toLowerCase();
}

function validateReturnUrl(value: string, domains: string[]) {
  const raw = serviceText(value);
  const url = URL.parse(raw);
  const authority = /^https:\/\/([^/?#]+)/iu.exec(raw)?.[1];
  if (
    !url ||
    authority === undefined ||
    url.protocol !== "https:" ||
    authority.includes("@") ||
    /[\s\\#]|%(?![\da-fA-F]{2})/u.test(raw)
  )
    throw new WebFailure(
      "Use absolute HTTPS return URLs without credentials, whitespace or fragments.",
    );
  if (
    authority.replace(/:\d+$/u, "").toLowerCase() !== url.hostname ||
    !domains.includes(url.hostname)
  )
    throw new WebFailure("Each return URL host must match a declared domain exactly.");
  return raw;
}

/** Validate both complete replacement lists without changing the spelling of callback paths or queries. */
export function normalizeDomains(props: DomainProps): DomainProps {
  const serviceId = resourceId(props?.serviceId);
  const primaryBundleId = resourceId(props.primaryBundleId);
  if (
    !Array.isArray(props.domains) ||
    props.domains.length === 0 ||
    !Array.isArray(props.returnUrls) ||
    props.returnUrls.length === 0
  )
    throw new WebFailure("Provide at least one Services ID domain and one return URL.");
  const domains = sorted(props.domains.map((value) => normalizeHost(value)));
  const returnUrls = sorted(props.returnUrls.map((value) => validateReturnUrl(value, domains)));
  return { serviceId, primaryBundleId, domains, returnUrls };
}

function resolveCapabilities(value: unknown, resources: unknown[]) {
  const relation = serviceRecord(value);
  if (!Array.isArray(relation.data)) throw new WebFailure("Missing Services ID capability list.");
  checkServicePage(relation, relation.data.length, true);
  const included = new Map<string, PortalFields>();
  for (const raw of resources) {
    const item = serviceRecord(raw);
    if (item.type !== "bundleIdCapabilities") continue;
    const { id } = serviceLinkage(item);
    if (included.has(id)) throw new WebFailure("Duplicate included Services ID capability.");
    included.set(id, item);
  }
  const capabilities = new Map<string, ReturnType<typeof parseServiceCapability>>();
  const kinds = new Set<string>();
  for (const ref of relation.data) {
    const { id } = serviceLinkage(ref, "bundleIdCapabilities");
    const item = included.get(id);
    if (!item) throw new WebFailure("Unresolved or duplicate Services ID capability reference.");
    included.delete(id);
    const capability = parseServiceCapability(item);
    if (kinds.has(capability.kind)) throw new WebFailure("Ambiguous Services ID capability.");
    kinds.add(capability.kind);
    capabilities.set(id, capability);
  }
  if (included.size > 0) throw new WebFailure("Unrelated included Services ID capability.");
  return capabilities;
}

async function loadGraph(portal: Portal, serviceId: string) {
  const teamId = serviceText(portal.teamId);
  const response = serviceRecord(await portal.serviceDetail(serviceId));
  const data = serviceRecord(response.data);
  const attributes = serviceRecord(data.attributes);
  if (
    Boolean(response.errors) ||
    serviceLinkage(data, "bundleIds").id !== serviceId ||
    attributes.platform !== "SERVICES" ||
    teamId !== portal.teamId ||
    (attributes.teamId != null && attributes.teamId !== teamId) ||
    !Array.isArray(response.included)
  )
    throw new WebFailure("Cannot confirm Services ID identity and Developer Program team.");
  serviceText(attributes.name);
  serviceText(attributes.identifier);
  const { bundleIdCapabilities, ...relationships } = serviceRecord(data.relationships);
  const capabilities = resolveCapabilities(bundleIdCapabilities, response.included);
  const auth = [...capabilities.values()].find((cap) => cap.kind === "APPLE_ID_AUTH");
  const primary = auth?.relationships.appConsentBundleId?.data;
  if (auth?.enabled !== true || primary == null) {
    throw new WebFailure(
      "Enable Sign in with Apple and configure the primary app in the Developer portal first.",
    );
  }
  const primaryBundleId = resourceId(serviceLinkage(primary, "bundleIds").id);
  const writable = Object.fromEntries(
    Object.entries(attributes).filter(
      ([key]) => key !== "permissions" && !key.startsWith("~permissions."),
    ),
  );
  return {
    serviceId,
    teamId,
    primaryBundleId,
    auth,
    capabilities,
    attributes: { ...writable, teamId },
    relationships,
    editable: attributes["~permissions.edit"] !== false,
  };
}

type DomainGraph = Awaited<ReturnType<typeof loadGraph>>;

function canonical(value: unknown): string {
  return JSON.stringify(value, (_, item: unknown) => {
    if (!isPortalRecord(item)) return item;
    return Object.fromEntries(
      Object.keys(item)
        .toSorted()
        .map((key) => [key, item[key]]),
    );
  });
}

// PATCH omits capability IDs, but verification matches them to detect a substituted or missing capability.
function domainRecord(graph: DomainGraph): DomainRecord {
  const { serviceId, primaryBundleId, teamId, auth } = graph;
  const capabilities = Object.fromEntries(
    [...graph.capabilities].map(([id, cap]) => [
      id,
      {
        enabled: cap.enabled,
        settings:
          cap.settings == null
            ? cap.settings
            : cap.settings.map((item) => canonical(item)).toSorted(),
        inputs: Object.fromEntries([...cap.inputs].map(([key, values]) => [key, sorted(values)])),
        relationships: cap.relationships,
      },
    ]),
  );
  const revision = createHash("sha256")
    .update(
      canonical({
        serviceId,
        attributes: graph.attributes,
        relationships: serviceRelationshipData(graph.relationships, true),
        capabilities,
      }),
    )
    .digest("hex");
  return {
    id: serviceId,
    serviceId,
    teamId,
    primaryBundleId,
    revision,
    domains: sorted(
      (auth.inputs.get(domainKey) ?? []).map((value) => serviceText(value).toLowerCase()),
    ),
    returnUrls: sorted((auth.inputs.get(returnUrlKey) ?? []).map((value) => serviceText(value))),
  };
}

export async function readDomains(portal: Portal, serviceId: string): Promise<DomainRecord> {
  return domainRecord(await loadGraph(portal, resourceId(serviceId)));
}

function replacement(graph: DomainGraph) {
  const capabilities = [...graph.capabilities.values()].map((cap) => ({
    type: "bundleIdCapabilities",
    relationships: cap.relationships,
    attributes: {
      enabled: cap.enabled,
      settings: cap.settings ?? undefined,
      inputs:
        cap.inputs.size > 0 || Array.isArray(cap.rawInputs)
          ? [...cap.inputs].map(([key, values]) => ({
              key,
              values: values.map((value) => ({ value })),
            }))
          : cap.rawInputs,
    },
  }));
  return {
    data: {
      id: graph.serviceId,
      type: "bundleIds",
      attributes: graph.attributes,
      relationships: { ...graph.relationships, bundleIdCapabilities: { data: capabilities } },
    },
  };
}

/** Replace both lists once, only against the revision observed when planning. */
export async function updateDomains(
  portal: Portal,
  props: DomainProps,
  expectedRevision: string,
): Promise<DomainRecord> {
  const desired = normalizeDomains(props);
  const graph = await loadGraph(portal, desired.serviceId);
  const before = domainRecord(graph);
  if (before.primaryBundleId !== desired.primaryBundleId)
    throw new WebFailure("Cannot change the primary app of a Services ID.");
  if (before.revision !== expectedRevision)
    throw new WebFailure("Services ID configuration changed. Review a new plan before applying.");
  if (
    canonical(before.domains) === canonical(desired.domains) &&
    canonical(before.returnUrls) === canonical(desired.returnUrls)
  )
    return before;
  if (!graph.editable)
    throw new WebFailure("The selected team does not allow changes to this Services ID.");
  graph.auth.inputs.set(domainKey, desired.domains);
  graph.auth.inputs.set(returnUrlKey, desired.returnUrls);
  const expected = domainRecord(graph);
  try {
    await portal.request("/bundleIds/" + desired.serviceId, "PATCH", replacement(graph));
    const live = await readDomains(portal, desired.serviceId);
    if (live.revision === expected.revision) return live;
  } catch {
    // Apple can apply the change before returning an error. Do not retry the replacement.
  }
  throw new WebFailure(
    "Could not verify the Services ID domain update. Inspect the Developer portal before retrying.",
  );
}
