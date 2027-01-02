import type { Portal } from "../Portal.js";
import { portalIdPattern, portalRecordParser } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";

export interface WebsitePushProps {
  identifier: string;
  name: string;
}

export interface WebsitePushRecord extends WebsitePushProps {
  // Legacy websitePushId is an identifier, not the opaque JSON:API id.
  id?: string;
  canDelete?: boolean;
}

const resourceType = "websitepushIds";
const capabilities = "websitepushIdCapabilities";
const collection = `/${resourceType}`;

const record = portalRecordParser("Invalid Website Push ID response.");

function field(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Missing Website Push ID field.");
  return value.trim();
}

function resourceId(value: unknown) {
  const id = field(value);
  if (!portalIdPattern.test(id)) throw new WebFailure("Invalid Website Push ID resource ID.");
  return id;
}

function responseId(value: unknown) {
  const resource = record(value);
  if (resource.type !== resourceType)
    throw new WebFailure("Unexpected Website Push ID resource type.");
  return resourceId(resource.id);
}

function requireEmptyCapabilities(value: unknown) {
  const { data, errors, links, meta } = record(value);
  const paging = meta == null ? undefined : record(meta).paging;
  const next = links == null ? undefined : record(links).next;
  if (
    Boolean(errors) ||
    !Array.isArray(data) ||
    data.length > 0 ||
    (next != null && next !== "") ||
    (paging !== undefined && (record(paging).total !== 0 || Boolean(record(paging).nextCursor)))
  )
    throw new WebFailure("Cannot confirm that Website Push ID capabilities are empty.");
}

function statusOf(error: unknown) {
  return error instanceof Error && "status" in error && typeof error.status === "number"
    ? error.status
    : undefined;
}

// Never replay a write. Recover an ambiguous response using independent reads only.
async function writeOnce(write: () => Promise<unknown>) {
  let receipt: unknown;
  try {
    receipt = await write();
  } catch (error) {
    const status = statusOf(error);
    if (
      status === undefined
        ? error instanceof WebFailure
        : status >= 400 && status < 500 && status !== 408
    )
      throw error;
  }
  return receipt;
}

function unverified(operation: string, cause: unknown) {
  return new WebFailure(
    `Website Push ID ${operation} may have succeeded. Check the selected team before retrying.`,
    { cause },
  );
}

async function listWebsitePushIds(portal: Portal, teamId: string): Promise<WebsitePushRecord[]> {
  const { resultCode, websitePushIdList, pageNumber, pageSize, totalRecords } = record(
    await portal.legacy("/account/ios/identifiers/listWebsitePushIds.action", {
      onlyCountLists: "true",
      pageSize: "1000",
      pageNumber: "1",
      sort: "name=asc",
    }),
  );
  // There is no captured continuation contract. Provider lookup needs a complete list.
  if (
    resultCode !== 0 ||
    !Array.isArray(websitePushIdList) ||
    pageNumber !== 1 ||
    typeof pageSize !== "number" ||
    !Number.isSafeInteger(pageSize) ||
    websitePushIdList.length >= pageSize ||
    (totalRecords !== undefined && totalRecords !== websitePushIdList.length)
  )
    throw new WebFailure("Incomplete Developer Portal Website Push ID list.");
  const identifiers = new Set<string>();
  const ids = new Set<string>();
  return websitePushIdList.map((value: unknown) => {
    const row = record(value);
    const identifier = field(row.identifier ?? row.websitePushId);
    const id = row.id == null ? undefined : resourceId(row.id);
    if (
      identifiers.has(identifier) ||
      (id !== undefined && ids.has(id)) ||
      (row.teamId !== undefined && row.teamId !== teamId)
    )
      throw new WebFailure("Duplicate or out-of-team Website Push ID.");
    identifiers.add(identifier);
    if (id !== undefined) ids.add(id);
    return { id, identifier, name: field(row.name) };
  });
}

async function websitePushDetail(portal: Portal, teamId: string, id: string) {
  const response = record(
    await portal.websitePush(`${collection}/${id}?include=${capabilities}`, { teamId }),
  );
  const data = record(response.data);
  const attrs = record(data.attributes);
  if (
    Boolean(response.errors) ||
    responseId(data) !== id ||
    (attrs.teamId !== undefined && attrs.teamId !== teamId)
  )
    throw new WebFailure("Unexpected Website Push ID detail response.");
  const entry = {
    id,
    identifier: field(attrs.identifier),
    name: field(attrs.name),
    ...(typeof attrs.canDelete === "boolean" && { canDelete: attrs.canDelete }),
  };
  return {
    entry,
    checkCapabilities() {
      if (
        response.included != null &&
        (!Array.isArray(response.included) || response.included.length > 0)
      )
        throw new WebFailure("Unexpected resources attached to Website Push ID.");
      requireEmptyCapabilities(record(data.relationships)[capabilities]);
    },
  };
}

async function registerWebsitePush(
  portal: Portal,
  teamId: string,
  props: WebsitePushProps,
): Promise<WebsitePushRecord> {
  const name = field(props.name);
  const identifier = field(props.identifier);
  if (name !== props.name || identifier !== props.identifier)
    throw new WebFailure(
      "Remove surrounding whitespace from the Website Push ID name and identifier.",
    );
  if (!/^[A-Za-z0-9 ]{1,50}$/u.test(name))
    throw new WebFailure("Website Push ID name must be 1–50 letters, numbers or spaces.");
  if (!/^[A-Za-z0-9.-]{1,155}$/u.test(identifier))
    throw new WebFailure(
      "Website Push ID identifier must be 1–155 letters, numbers, periods or hyphens.",
    );
  if ((await listWebsitePushIds(portal, teamId)).some((row) => row.identifier === identifier))
    throw new WebFailure("Website Push ID identifier already exists.");
  requireEmptyCapabilities(
    await portal.websitePush("/capabilities?filter[referenceType]=websitepushId", { teamId }),
  );
  const response = await writeOnce(() =>
    portal.websitePush(collection, {
      data: {
        type: resourceType,
        attributes: { name, identifier, teamId },
        relationships: { [capabilities]: { data: [] } },
      },
    }),
  );
  try {
    let id: string | undefined;
    try {
      id = responseId(record(response).data);
    } catch {
      id = (await listWebsitePushIds(portal, teamId)).find(
        (row) => row.identifier === identifier,
      )?.id;
    }
    if (id === undefined) throw new WebFailure("Could not identify the new Website Push ID.");
    const current = await websitePushDetail(portal, teamId, id);
    if (current.entry.identifier !== identifier || current.entry.name !== name)
      throw new WebFailure("Website Push ID does not match the registration.");
    current.checkCapabilities();
    return current.entry;
  } catch (cause) {
    throw unverified("creation", cause);
  }
}

export function websitePushApi(portal: Portal) {
  const { teamId } = portal;
  if (!teamId) throw new WebFailure("Select a Developer team for Website Push IDs.");
  const list = () => listWebsitePushIds(portal, teamId);
  const detail = (id: string) => websitePushDetail(portal, teamId, id);
  return {
    list,
    async get(id: string): Promise<WebsitePushRecord> {
      return (await detail(resourceId(id))).entry;
    },
    create: (props: WebsitePushProps) => registerWebsitePush(portal, teamId, props),
    async delete(input: string, expectedIdentifier: string) {
      const id = resourceId(input);
      const current = await detail(id);
      if (current.entry.identifier !== expectedIdentifier)
        throw new WebFailure("Website Push identifier changed after confirmation.");
      if (current.entry.canDelete !== true)
        throw new WebFailure("Website Push ID is not deletable.");
      current.checkCapabilities();
      await writeOnce(() => portal.websitePush(`${collection}/${id}`, { teamId }));
      try {
        try {
          await detail(id);
          throw new WebFailure("Website Push ID is still readable.");
        } catch (error) {
          if (statusOf(error) !== 404) throw error;
        }
        if (
          (await list()).some((row) => row.id === id || row.identifier === current.entry.identifier)
        )
          throw new WebFailure("Website Push ID is still listed.");
        return current.entry;
      } catch (cause) {
        throw unverified("deletion", cause);
      }
    },
  };
}
