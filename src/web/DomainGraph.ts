import { createHash } from "node:crypto";
import { isIP } from "node:net";

import { WebFailure } from "./Iris.js";
import type { Portal } from "./Portal.js";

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
const inputFields = new Set([
  "key",
  "values",
  "name",
  "description",
  "allowedInstances",
  "minInstances",
  "displayOrder",
  "maxLimit",
]);
const navigation = new Set([
  "appGroups",
  "associatedBundleIds",
  "bundleId",
  "certificates",
  "cloudContainers",
  "identityMerchantIds",
  "macBundleId",
  "mediaSharingProtocolIds",
  "merchantIds",
  "parentBundleId",
  "relatedAppConsentBundleIds",
]);

type Fields = Record<string, unknown>;

function record(value: unknown): Fields {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Missing Services ID configuration data.");
  return value as Fields;
}

function text(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Expected a nonempty Services ID field.");
  return value.trim();
}

function resourceId(value: unknown) {
  const id = text(value);
  if (!/^[A-Za-z0-9_-]+$/.test(id))
    throw new WebFailure("Expected an opaque Services ID or primary app resource ID.");
  return id;
}

function sorted(values: string[]) {
  return [...new Set(values)].toSorted();
}

/** Validate both complete replacement lists without changing the spelling of callback paths or queries. */
export function normalizeDomains(props: DomainProps): DomainProps {
  const serviceId = resourceId(props?.serviceId);
  const primaryBundleId = resourceId(props.primaryBundleId);
  if (
    !Array.isArray(props.domains) ||
    !props.domains.length ||
    !Array.isArray(props.returnUrls) ||
    !props.returnUrls.length
  ) {
    throw new WebFailure("Provide at least one Services ID domain and one return URL.");
  }
  const domains = sorted(
    props.domains.map((value) => {
      const host = text(value);
      if (
        !host.includes(".") ||
        host.length > 253 ||
        isIP(host) ||
        host
          .split(".")
          .some((label) => !/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label)) ||
        URL.parse(`https://${host}`)?.hostname !== host.toLowerCase()
      ) {
        throw new WebFailure("Use ASCII DNS hostnames without a scheme, port or path.");
      }
      return host.toLowerCase();
    }),
  );
  const returnUrls = sorted(
    props.returnUrls.map((value) => {
      const raw = text(value);
      const url = URL.parse(raw);
      const authority = /^https:\/\/([^/?#]+)/i.exec(raw)?.[1];
      if (
        !url ||
        !authority ||
        url.protocol !== "https:" ||
        authority.includes("@") ||
        /[\s\\#]|%(?![\da-fA-F]{2})/.test(raw)
      ) {
        throw new WebFailure(
          "Use absolute HTTPS return URLs without credentials, whitespace or fragments.",
        );
      }
      if (
        authority.replace(/:\d+$/, "").toLowerCase() !== url.hostname ||
        !domains.includes(url.hostname)
      ) {
        throw new WebFailure("Each return URL host must match a declared domain exactly.");
      }
      return raw;
    }),
  );
  return { serviceId, primaryBundleId, domains, returnUrls };
}

function linkage(value: unknown, type?: string) {
  const ref = record(value);
  if (text(ref.id) !== ref.id || text(ref.type) !== ref.type || (type && ref.type !== type)) {
    throw new WebFailure("Invalid Services ID relationship reference.");
  }
  return { type: text(ref.type), id: text(ref.id) };
}

function checkPage(relation: Fields, count: number, capabilities = false) {
  const next = record(relation.links ?? {}).next;
  const { total, limit, nextCursor, offset } = record(record(relation.meta ?? {}).paging ?? {});
  // Services ID details sometimes report a zero placeholder with the maximum page size.
  // loadGraph also requires a one-to-one match between the references and included capabilities.
  const placeholder = capabilities && total === 0 && limit === 2147483647 && count > 0;
  if (
    (next != null && next !== "") ||
    nextCursor ||
    (offset != null && offset !== 0) ||
    (limit != null &&
      (typeof limit !== "number" || !Number.isSafeInteger(limit) || limit < count)) ||
    ((capabilities || total != null) && total !== count && !placeholder) ||
    (total == null && limit != null && limit === count)
  ) {
    throw new WebFailure(
      "Incomplete Services ID relationship. Refusing to replace a partial capability graph.",
    );
  }
}

// Keep explicit nulls and empty lists. Missing linkage is not an instruction to clear a relationship.
function relationshipData(relationships: Fields, parent = false) {
  const result: Record<string, { data: unknown }> = Object.create(null);
  for (const [key, value] of Object.entries(relationships)) {
    const relation = record(value);
    if (!Object.hasOwn(relation, "data")) {
      if (parent || navigation.has(key)) continue;
      throw new WebFailure("Unresolved Services ID capability relationship.");
    }
    const { data } = relation;
    if (Array.isArray(data)) {
      checkPage(relation, data.length);
      const ids = data.map((ref) => JSON.stringify(linkage(ref)));
      if (ids.length !== new Set(ids).size)
        throw new WebFailure("Duplicate Services ID relationship reference.");
    } else if (data !== null) linkage(data);
    result[key] = { data };
  }
  return result;
}

function parseInputs(value: unknown) {
  const inputs = new Map<string, string[]>();
  if (value == null) return inputs;
  if (!Array.isArray(value)) throw new WebFailure("Invalid Services ID inputs.");
  for (const raw of value) {
    const input = record(raw);
    const key = text(input.key);
    if (
      key !== input.key ||
      inputs.has(key) ||
      !Array.isArray(input.values) ||
      Object.keys(input).some((k) => !inputFields.has(k))
    ) {
      throw new WebFailure("Duplicate or unsupported Services ID capability input.");
    }
    inputs.set(
      key,
      input.values.map((item) => {
        const entry = record(item);
        if (typeof entry.value !== "string" || Object.keys(entry).length !== 1)
          throw new WebFailure("Unsupported Services ID input value.");
        return entry.value;
      }),
    );
  }
  return inputs;
}

function parseCapability(item: Fields) {
  const attributes = record(item.attributes);
  const relationships = relationshipData(record(item.relationships));
  const kind = linkage(relationships.capability?.data, "capabilities").id;
  const { enabled, settings, inputs } = attributes;
  if (typeof enabled !== "boolean" || (settings != null && !Array.isArray(settings))) {
    throw new WebFailure("Cannot preserve Services ID capability settings.");
  }
  return { kind, relationships, enabled, settings, inputs: parseInputs(inputs), rawInputs: inputs };
}

async function loadGraph(portal: Portal, serviceId: string) {
  const teamId = text(portal.teamId);
  const response = record(await portal.serviceDetail(serviceId));
  const data = record(response.data);
  const attributes = record(data.attributes);
  if (
    response.errors ||
    linkage(data, "bundleIds").id !== serviceId ||
    attributes.platform !== "SERVICES" ||
    teamId !== portal.teamId ||
    (attributes.teamId != null && attributes.teamId !== teamId) ||
    !Array.isArray(response.included)
  ) {
    throw new WebFailure("Cannot confirm Services ID identity and Developer Program team.");
  }
  text(attributes.name);
  text(attributes.identifier);
  const { bundleIdCapabilities, ...relationships } = record(data.relationships);
  const relation = record(bundleIdCapabilities);
  if (!Array.isArray(relation.data)) throw new WebFailure("Missing Services ID capability list.");
  checkPage(relation, relation.data.length, true);
  const included = new Map<string, Fields>();
  for (const raw of response.included) {
    const item = record(raw);
    if (item.type !== "bundleIdCapabilities") continue;
    const { id } = linkage(item);
    if (included.has(id)) throw new WebFailure("Duplicate included Services ID capability.");
    included.set(id, item);
  }
  const capabilities = new Map<string, ReturnType<typeof parseCapability>>();
  const kinds = new Set<string>();
  for (const ref of relation.data) {
    const { id } = linkage(ref, "bundleIdCapabilities");
    const item = included.get(id);
    if (!item) throw new WebFailure("Unresolved or duplicate Services ID capability reference.");
    included.delete(id);
    const capability = parseCapability(item);
    if (kinds.has(capability.kind)) throw new WebFailure("Ambiguous Services ID capability.");
    kinds.add(capability.kind);
    capabilities.set(id, capability);
  }
  if (included.size) throw new WebFailure("Unrelated included Services ID capability.");
  const auth = [...capabilities.values()].find((cap) => cap.kind === "APPLE_ID_AUTH");
  if (!auth?.enabled || !auth.relationships.appConsentBundleId?.data) {
    throw new WebFailure(
      "Enable Sign in with Apple and configure the primary app in the Developer portal first.",
    );
  }
  const primaryBundleId = resourceId(
    linkage(auth.relationships.appConsentBundleId.data, "bundleIds").id,
  );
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
  return JSON.stringify(value, (_, item) =>
    item && typeof item === "object" && !Array.isArray(item)
      ? Object.fromEntries(
          Object.keys(item)
            .toSorted()
            .map((key) => [key, item[key]]),
        )
      : item,
  );
}

// PATCH omits capability IDs, but verification matches them to detect a substituted or missing capability.
function domainRecord(graph: DomainGraph): DomainRecord {
  const { serviceId, primaryBundleId, teamId, auth } = graph;
  const capabilities = Object.fromEntries(
    [...graph.capabilities].map(([id, cap]) => [
      id,
      {
        enabled: cap.enabled,
        settings: cap.settings == null ? cap.settings : cap.settings.map(canonical).toSorted(),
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
        relationships: relationshipData(graph.relationships, true),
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
    domains: sorted((auth.inputs.get(domainKey) ?? []).map((value) => text(value).toLowerCase())),
    returnUrls: sorted((auth.inputs.get(returnUrlKey) ?? []).map(text)),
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
        cap.inputs.size || Array.isArray(cap.rawInputs)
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
  ) {
    return before;
  }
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
