import { portalRecordParser, type PortalFields } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";

export const serviceRecord = portalRecordParser("Missing Services ID configuration data.");

export function serviceText(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Expected a nonempty Services ID field.");
  return value.trim();
}

export function serviceLinkage(value: unknown, type?: string) {
  const ref = serviceRecord(value);
  const id = serviceText(ref.id);
  if (
    id !== ref.id ||
    serviceText(ref.type) !== ref.type ||
    (type !== undefined && ref.type !== type)
  ) {
    throw new WebFailure("Invalid Services ID relationship reference.");
  }
  return { type: ref.type, id };
}

export function checkServicePage(relation: PortalFields, count: number, capabilities = false) {
  const next = serviceRecord(relation.links ?? {}).next;
  const { total, limit, nextCursor, offset } = serviceRecord(
    serviceRecord(relation.meta ?? {}).paging ?? {},
  );
  // Services ID details sometimes report a zero placeholder with the maximum page size.
  // The graph must also match references to included capabilities one-to-one.
  const placeholder = capabilities && total === 0 && limit === 2147483647 && count > 0;
  if (
    (next != null && next !== "") ||
    Boolean(nextCursor) ||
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

// Keep explicit nulls and empty lists. Missing linkage is not an instruction to clear a relationship.
export function serviceRelationshipData(relationships: PortalFields, parent = false) {
  const result = Object.create(null) as Record<string, { data: unknown }>;
  for (const [key, value] of Object.entries(relationships)) {
    const relation = serviceRecord(value);
    if (!Object.hasOwn(relation, "data")) {
      if (parent || navigation.has(key)) continue;
      throw new WebFailure("Unresolved Services ID capability relationship.");
    }
    const { data } = relation;
    if (Array.isArray(data)) {
      checkServicePage(relation, data.length);
      const ids = data.map((ref) => JSON.stringify(serviceLinkage(ref)));
      if (ids.length !== new Set(ids).size)
        throw new WebFailure("Duplicate Services ID relationship reference.");
    } else if (data !== null) serviceLinkage(data);
    result[key] = { data };
  }
  return result;
}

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

function parseInputs(value: unknown) {
  const inputs = new Map<string, string[]>();
  if (value == null) return inputs;
  if (!Array.isArray(value)) throw new WebFailure("Invalid Services ID inputs.");
  for (const raw of value) {
    const input = serviceRecord(raw);
    const key = serviceText(input.key);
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
        const entry = serviceRecord(item);
        if (typeof entry.value !== "string" || Object.keys(entry).length !== 1)
          throw new WebFailure("Unsupported Services ID input value.");
        return entry.value;
      }),
    );
  }
  return inputs;
}

export function parseServiceCapability(item: PortalFields) {
  const attributes = serviceRecord(item.attributes);
  const relationships = serviceRelationshipData(serviceRecord(item.relationships));
  const kind = serviceLinkage(relationships.capability?.data, "capabilities").id;
  const { enabled, settings, inputs } = attributes;
  if (typeof enabled !== "boolean" || (settings != null && !Array.isArray(settings))) {
    throw new WebFailure("Cannot preserve Services ID capability settings.");
  }
  return { kind, relationships, enabled, settings, inputs: parseInputs(inputs), rawInputs: inputs };
}
