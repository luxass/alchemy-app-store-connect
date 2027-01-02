import { WebFailure, type TeamKeyRole, type iris } from "../Iris.js";
import type { Portal } from "../Portal.js";
import { describeKey } from "./DeveloperKeyRecords.js";
import { createIndividualKey, keyDirectory, normalizeKeyDirectory, saveKey } from "./KeyFiles.js";
import {
  createDeveloperKey,
  developerKeyDetail,
  downloadDeveloperKey,
  listKeys,
  type DeveloperKeyProps,
} from "./Keys.js";

export { describeKey };

export type KeyProps = (
  | { kind: "apiKey"; name: string; role: TeamKeyRole }
  | { kind: "individualApiKey"; userId: string }
  | DeveloperKeyProps
) & { privateKey?: { directory: string; type: "file" } };

export type KeyApproval = (
  description: string,
  signal?: AbortSignal,
  destination?: string,
) => Promise<string>;

type KeyApi = ReturnType<typeof iris>;

function checkPortal(portal?: Portal) {
  if (!portal) throw new WebFailure("Sign in with --developer to manage Developer portal keys.");
  return portal;
}

// Lookup and adoption never call a download endpoint.
async function findKey(api: KeyApi, portal: Portal | undefined, props: KeyProps) {
  describeKey(props);
  if (props.kind === "individualApiKey") {
    const keys = (await api.individualKeys(props.userId)).filter((key) => key.isActive);
    if (keys.length === 0) return null;
    const key = keys[0];
    if (keys.length !== 1 || !key || (key.publicKey ?? "") === "")
      throw new WebFailure("Incomplete or ambiguous individual key. Inspect your Apple account.");
    return key.id;
  }
  const keys = await listKeys(props.kind, portal, api.getKeyPage);
  const matches = keys.filter((key) => key.name === props.name && key.isActive !== false);
  if (matches.length > 1)
    throw new WebFailure("Multiple active keys have this name. Choose a unique name.");
  const match = matches[0];
  if (!match) return null;
  if (props.kind === "apiKey") {
    if (
      match.keyType !== "PUBLIC_API" ||
      match.allAppsVisible !== true ||
      match.roles?.length !== 1 ||
      match.roles[0] !== props.role
    )
      throw new WebFailure("The existing team key has a different role or app scope.");
  } else {
    await developerKeyDetail(checkPortal(portal), props, match.id);
  }
  return match.id;
}

async function approvedDirectory(
  approve: KeyApproval,
  description: string,
  privateKey: KeyProps["privateKey"],
  signal?: AbortSignal,
) {
  let destination: string | undefined;
  if (privateKey !== undefined) {
    if (privateKey?.type !== "file") throw new WebFailure("Invalid private key destination.");
    destination = normalizeKeyDirectory(privateKey.directory);
  }
  const approved = normalizeKeyDirectory(await approve(description, signal, destination));
  signal?.throwIfAborted();
  if (destination !== undefined && approved !== destination)
    throw new WebFailure("Approved private key directory differs from the declared destination.");
  return keyDirectory(approved, { create: destination !== undefined });
}

async function createTeamKey(
  api: KeyApi,
  props: Extract<KeyProps, { kind: "apiKey" }>,
  signal?: AbortSignal,
) {
  if ((await findKey(api, undefined, props)) !== null)
    throw new WebFailure("An API key with that name appeared. Review before retrying.");
  try {
    signal?.throwIfAborted();
    return await api.createTeamKey(props.name, props.role);
  } catch {
    throw new WebFailure(
      "Could not confirm team key creation. Inspect App Store Connect before retrying.",
    );
  }
}

function checkCreationAttempt(attempted: Set<string>, props: KeyProps) {
  const identity = props.kind === "individualApiKey" ? props.userId : props.name;
  const operation = `${props.kind}:${identity}`;
  if (attempted.has(operation))
    throw new WebFailure(
      "Key creation already attempted. Inspect Apple and the private directory before retrying.",
    );
  return operation;
}

export function keyManagement(api: KeyApi, portal?: Portal, approve?: KeyApproval) {
  const attempted = new Set<string>();
  const find = (props: KeyProps) => findKey(api, portal, props);

  function download(
    target: Exclude<KeyProps["kind"], "individualApiKey"> | DeveloperKeyProps,
    id: string,
    directory: string,
  ) {
    return saveKey(directory, id, () =>
      target === "apiKey"
        ? api.downloadTeamKey(id)
        : downloadDeveloperKey(checkPortal(portal), target, id),
    );
  }

  async function create(props: KeyProps, signal?: AbortSignal) {
    if (!approve)
      throw new WebFailure("Key creation requires a separate login with --allow-key-creation.");
    const description = describeKey(props);
    const operation = checkCreationAttempt(attempted, props);
    if ((await find(props)) !== null)
      throw new WebFailure("Key already exists. Review the plan and adopt it explicitly.");
    const directory = await approvedDirectory(approve, description, props.privateKey, signal);
    signal?.throwIfAborted();
    attempted.add(operation);
    if (props.kind === "individualApiKey") return createIndividualKey(api, props.userId, directory);
    const id =
      props.kind === "apiKey"
        ? await createTeamKey(api, props, signal)
        : await createDeveloperKey(checkPortal(portal), props);
    try {
      if ((await find(props)) !== id)
        throw new WebFailure("Could not confirm the new key's identity and access.");
      await download(props.kind === "apiKey" ? "apiKey" : props, id, directory);
    } catch (error) {
      const reason =
        error instanceof WebFailure ? error.message : "Could not save the private key.";
      throw new WebFailure(
        `Created key ${id}. ${reason} Inspect the private directory and Apple. Do not create another key automatically.`,
      );
    }
    return id;
  }
  return { find, create, download };
}
