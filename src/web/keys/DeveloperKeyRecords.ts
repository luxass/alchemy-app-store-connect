import { WebFailure, teamRoles } from "../Iris.js";
import type { Portal } from "../Portal.js";
import type { KeyProps } from "./KeyManagement.js";
import type { DeveloperKeyProps } from "./Keys.js";

export function record(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Invalid Apple key metadata.");
  return value as Record<string, unknown>;
}

export function text(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Missing Apple key metadata.");
  return value.trim();
}

function isResourceId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9]{1,32}$/u.test(value);
}

export function keyId(value: unknown, seen?: Set<string>) {
  if (!isResourceId(value) || seen?.has(value) === true)
    throw new WebFailure("Invalid or duplicate Apple key ID.");
  seen?.add(value);
  return value;
}

export function portalKeys(value: unknown) {
  const page = record(value);
  if (page.resultCode !== 0 || !Array.isArray(page.keys))
    throw new WebFailure("Could not read Developer Portal keys.");
  return { page, keys: page.keys.map(record) };
}

export async function keyDetail(portal: Portal, id: string) {
  const { keys } = portalKeys(await portal.legacy("/account/auth/key/get", { keyId: keyId(id) }));
  if (keys.length !== 1 || keys[0]?.keyId !== id)
    throw new WebFailure("Developer key identity changed.");
  return keys[0];
}

export function keyServices(key: Record<string, unknown>) {
  if (!Array.isArray(key.services)) throw new WebFailure("Missing Developer Portal key services.");
  return key.services.map(record);
}

export function keyCount(count: unknown, total: number | undefined, source: string) {
  if (count === undefined) return total;
  if (
    typeof count !== "number" ||
    !Number.isSafeInteger(count) ||
    count < 0 ||
    (total !== undefined && total !== count)
  )
    throw new WebFailure(`Inconsistent ${source} key count.`);
  return count;
}

// Listing all services also obtains the CSRF headers required for mutations.
export async function keySummaries(portal: Portal) {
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
    total = keyCount(page.totalRecords, total, "Developer Portal");
    for (const key of keys) {
      keyId(key.keyId, seen);
      result.push(key);
    }
    if (total === undefined ? keys.length < size : seen.size === total) return result;
    if (keys.length === 0 || (total !== undefined && seen.size > total)) break;
  }
  throw new WebFailure("Incomplete Developer Portal key list.");
}

export function developerService(portal: Portal, kind: DeveloperKeyProps["kind"]) {
  if (!portal.teamId) throw new WebFailure("Select a Developer Portal team first.");
  if (kind === "apnsKey") return "U27F4V844T";
  if (kind === "signInKey") return "APPLE_ID_AUTH_KEY_CONFIGURATION";
  throw new WebFailure("Unsupported developer key kind.");
}

export function describeKey(props: KeyProps) {
  if (props.kind === "individualApiKey") {
    if (
      typeof props.userId !== "string" ||
      !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/iu.test(props.userId)
    )
      throw new WebFailure("Expected an App Store Connect user UUID.");
    return `individual API key for ${props.userId}`;
  }
  if (
    typeof props.name !== "string" ||
    !props.name.trim() ||
    props.name.trim() !== props.name ||
    /\p{Cc}/u.test(props.name)
  )
    throw new WebFailure(
      "Expected a nonempty key name without control characters or surrounding spaces.",
    );
  const name = JSON.stringify(props.name);
  if (props.kind === "apiKey" && teamRoles.includes(props.role))
    return `${name} with ${props.role} access to ALL apps`;
  if (props.kind === "apnsKey") {
    const access = apnsScope(props);
    if (access.scope === "topic")
      return `${name} with ${props.environment} APNs access only to bundle resources ${access.bundleIds.join(", ")}`;
    return `${name} with team-wide APNs access to sandbox and production`;
  }
  if (props.kind === "signInKey" && isResourceId(props.bundleId))
    return `${name} for Sign in with Apple on bundle resource ${props.bundleId}`;
  throw new WebFailure("Check the key kind, role and primary bundle resource ID.");
}

export function apnsScope(props: Extract<DeveloperKeyProps, { kind: "apnsKey" }>) {
  const { bundleIds, environment } = props;
  if ("bundleId" in props || "scope" in props)
    throw new WebFailure("Use bundleIds and environment together for topic-specific APNs keys.");
  if (bundleIds === undefined && environment === undefined)
    return { scope: "team", environment: "all" } as const;
  if (
    !Array.isArray(bundleIds) ||
    bundleIds.length === 0 ||
    (environment !== "production" && environment !== "sandbox")
  )
    throw new WebFailure(
      "Topic-specific APNs keys require bundleIds and a production or sandbox environment.",
    );
  for (const id of bundleIds) {
    if (!isResourceId(id))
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
    const bundle = Array.isArray(configs) && configs.length === 1 ? record(configs[0]) : null;
    if (bundle?.type !== "bundle" || bundle.id !== props.bundleId)
      throw new WebFailure("Sign in with Apple key does not match the primary bundle.");
    return;
  }
  const expected = apnsScope(props);
  if (expected.scope === "team") {
    if (
      service.scope !== "team" ||
      service.environment !== "all" ||
      (configs != null && (!Array.isArray(configs) || configs.length > 0))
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
  target: DeveloperKeyProps["kind"] | DeveloperKeyProps,
  id: string,
) {
  const serviceId = developerService(portal, typeof target === "string" ? target : target.kind);
  const key = await keyDetail(portal, id);
  const targets = keyServices(key);
  const service = targets[0];
  if (targets.length !== 1 || !service || service.id !== serviceId)
    throw new WebFailure("Expected a key dedicated to the selected service.");
  if (typeof target !== "string") verifyDeveloperScope(service, target);
  return { key, service };
}
