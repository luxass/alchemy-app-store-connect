import { WebFailure } from "./Iris.js";

/** An absent relationship is not evidence that the app can be transferred. */
export type AppTransferStatus =
  | { appId: string; presence: "unknown" | "none" }
  | { appId: string; presence: "present"; requestId: string; state?: string };

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Invalid app transfer response.");
  return value as Record<string, unknown>;
}

export async function appTransferStatus(
  appId: string,
  get: (path: string) => Promise<unknown>,
): Promise<AppTransferStatus> {
  if (typeof appId !== "string" || !/^\d+$/u.test(appId))
    throw new WebFailure("Expected the numeric App Store Connect app ID.");
  const { data, included } = record(await get(`apps/${appId}?include=appTransferRequest`));
  const app = record(data);
  if (app.type !== "apps" || app.id !== appId)
    throw new WebFailure("App transfer response does not match the requested app.");

  const relation = record(app.relationships ?? {}).appTransferRequest;
  const linkage = record(relation ?? {}).data;
  if (linkage === undefined) return { appId, presence: "unknown" };
  if (linkage === null) return { appId, presence: "none" };
  const { type, id } = record(linkage);
  if (type !== "appTransferRequests" || typeof id !== "string" || !id.trim())
    throw new WebFailure("Invalid app transfer request reference.");

  // Never follow action links, or infer a state from unrelated included records.
  if (included != null && !Array.isArray(included))
    throw new WebFailure("Invalid app transfer resources.");
  const matches = (included ?? [])
    .map(record)
    .filter((item) => item.type === type && item.id === id);
  if (matches.length > 1) throw new WebFailure("Duplicate app transfer request.");
  const { state } = record(matches[0]?.attributes ?? {});
  return { appId, presence: "present", requestId: id, ...(typeof state === "string" && { state }) };
}
