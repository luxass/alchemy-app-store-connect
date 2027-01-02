import { WebFailure } from "./Iris.js";

const blockedStates = new Set([
  "READY_FOR_REVIEW",
  "WAITING_FOR_REVIEW",
  "IN_REVIEW",
  "METADATA_REJECTED",
  "REJECTED",
]);

function record(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Incomplete app removal response. Check App Store Connect.");
  return value as Record<string, unknown>;
}

function checkState(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return false;
  const state = value.trim().toUpperCase();
  if (blockedStates.has(state)) throw new WebFailure(`Cannot remove an app in ${state}.`);
  return true;
}

export function checkRemovalState(data: unknown, included: unknown) {
  const app = record(data);
  const attributes = record(app.attributes);
  const marketplace = attributes.marketplace;
  if (
    marketplace != null &&
    marketplace !== false &&
    marketplace !== "" &&
    marketplace !== "APP_STORE"
  )
    throw new WebFailure("Remove the app from alternative marketplace distribution first.");
  const hasState = checkState(attributes.appStoreLegacyStatus);
  const versions = record(record(app.relationships).displayableVersions);
  const refs = versions.data;
  const paging = record(record(versions.meta ?? {}).paging ?? {});
  if (
    !Array.isArray(refs) ||
    (refs.length === 0 && !hasState) ||
    (paging.total != null && paging.total !== refs.length) ||
    paging.nextCursor != null ||
    record(versions.links ?? {}).next != null ||
    (refs.length > 0 && !Array.isArray(included))
  )
    throw new WebFailure("Cannot verify all displayable app versions.");
  const resources = Array.isArray(included) ? included.map(record) : [];
  for (const item of refs) {
    const ref = record(item);
    const matches = resources.filter((v) => v.type === "appStoreVersions" && v.id === ref.id);
    if (
      ref.type !== "appStoreVersions" ||
      typeof ref.id !== "string" ||
      !ref.id ||
      matches.length !== 1
    )
      throw new WebFailure("Missing or ambiguous app version.");
    const version = record(matches[0]?.attributes);
    const store = checkState(version.appStoreState);
    const review = checkState(version.appVersionState);
    if (!store && !review) throw new WebFailure("Missing app version review state.");
  }
}

// Iris may include the available territories directly or only link to the v2 collection.
export async function checkAppAvailability(
  response: unknown,
  getTerritories: (path: string) => Promise<unknown>,
) {
  const document = record(response);
  if (document.errors != null) throw new WebFailure("Cannot verify sales availability.");
  if (document.data === null) return;
  const availability = record(document.data);
  const id = availability.id;
  if (availability.type !== "appAvailabilities" || typeof id !== "string" || !/^[\w-]+$/u.test(id))
    throw new WebFailure("Invalid app availability record.");
  if (record(availability.attributes).availableInNewTerritories !== false)
    throw new WebFailure("Check that automatic availability in new territories is disabled.");
  const territories = record(record(availability.relationships ?? {}).availableTerritories ?? {});
  if (Array.isArray(territories.data)) {
    const paging = record(record(territories.meta ?? {}).paging ?? {});
    if (
      territories.data.length > 0 ||
      record(territories.links ?? {}).next != null ||
      paging.nextCursor != null ||
      (paging.total != null && paging.total !== 0)
    )
      throw new WebFailure("Verify that the app is off sale in every territory.");
    return;
  }
  const path = `appAvailabilities/${id}/territoryAvailabilities`;
  const page = record(await getTerritories(`${path}?include=territory&limit=200`));
  const paging = record(record(page.meta ?? {}).paging ?? {});
  if (
    page.errors != null ||
    !Array.isArray(page.data) ||
    record(page.links).next != null ||
    paging.nextCursor != null ||
    (paging.total != null && paging.total !== page.data.length)
  )
    throw new WebFailure("Incomplete territory availability list. Check App Store Connect.");
  for (const row of page.data) {
    const territory = record(row);
    if (
      territory.type !== "territoryAvailabilities" ||
      record(territory.attributes).available !== false
    )
      throw new WebFailure("Verify that the app is off sale in every territory.");
  }
}
