import { WebFailure } from "./WebAccount.js";

export type PortalFields = Record<string, unknown>;

export function isPortalRecord(value: unknown): value is PortalFields {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function portalRecordParser(message: string) {
  return (value: unknown) => {
    if (!isPortalRecord(value)) throw new WebFailure(message);
    return value;
  };
}

export function hasPortalText(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

export const portalIdPattern = /^[A-Za-z0-9_-]+$/u;

export function matchesPortalIdentifier(
  teamId: string | undefined,
  desired: { identifier: string; name: string },
  current: { teamId: string; identifier: string; name: string },
) {
  return (
    current.teamId === teamId &&
    current.identifier === desired.identifier &&
    current.name === desired.name
  );
}
