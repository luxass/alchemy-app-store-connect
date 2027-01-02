import { teamRoles, WebFailure, type TeamKeyRole, type iris } from "./Iris.js";
import { createIndividualKey, keyDirectory, normalizeKeyDirectory, saveKey } from "./KeyFiles.js";
import {
  apnsScope,
  createDeveloperKey,
  developerKeyDetail,
  downloadDeveloperKey,
  listKeys,
  type DeveloperKeyProps,
} from "./Keys.js";
import type { Portal } from "./Portal.js";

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
  if (
    props.kind === "signInKey" &&
    typeof props.bundleId === "string" &&
    /^[a-zA-Z0-9]{1,32}$/.test(props.bundleId)
  )
    return `${name} for Sign in with Apple on bundle resource ${props.bundleId}`;
  throw new WebFailure("Check the key kind, role and primary bundle resource ID.");
}

function checkPortal(portal?: Portal) {
  if (!portal) throw new WebFailure("Sign in with --developer to manage Developer portal keys.");
  return portal;
}

// Lookup and adoption never call a download endpoint.
export function keyManagement(
  api: ReturnType<typeof iris>,
  portal?: Portal,
  approve?: KeyApproval,
) {
  const attempted = new Set<string>();
  async function find(props: KeyProps): Promise<string | null> {
    describeKey(props);
    if (props.kind === "individualApiKey") {
      const keys = (await api.individualKeys(props.userId)).filter((key) => key.isActive);
      if (keys.length === 0) return null;
      if (keys.length !== 1 || !keys[0]?.publicKey)
        throw new WebFailure("Incomplete or ambiguous individual key. Inspect your Apple account.");
      return keys[0].id;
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

  async function download(
    target: Exclude<KeyProps["kind"], "individualApiKey"> | DeveloperKeyProps,
    id: string,
    directory: string,
  ) {
    await saveKey(directory, id, () =>
      target === "apiKey"
        ? api.downloadTeamKey(id)
        : downloadDeveloperKey(checkPortal(portal), target, id),
    );
  }

  async function create(props: KeyProps, signal?: AbortSignal) {
    if (!approve)
      throw new WebFailure("Key creation requires a separate login with --allow-key-creation.");
    const description = describeKey(props);
    const identity = props.kind === "individualApiKey" ? props.userId : props.name;
    const operation = `${props.kind}:${identity}`;
    if (attempted.has(operation))
      throw new WebFailure(
        "Key creation already attempted. Inspect Apple and the private directory before retrying.",
      );
    if (await find(props))
      throw new WebFailure("Key already exists. Review the plan and adopt it explicitly.");
    let destination: string | undefined;
    if (props.privateKey !== undefined) {
      if (props.privateKey?.type !== "file")
        throw new WebFailure("Invalid private key destination.");
      destination = normalizeKeyDirectory(props.privateKey.directory);
    }
    const approved = normalizeKeyDirectory(await approve(description, signal, destination));
    signal?.throwIfAborted();
    if (destination !== undefined && approved !== destination)
      throw new WebFailure("Approved private key directory differs from the declared destination.");
    const directory = await keyDirectory(approved, { create: destination !== undefined });
    signal?.throwIfAborted();
    attempted.add(operation);
    if (props.kind === "individualApiKey") return createIndividualKey(api, props.userId, directory);
    let id: string;
    if (props.kind === "apiKey") {
      if (await find(props))
        throw new WebFailure("An API key with that name appeared. Review before retrying.");
      try {
        signal?.throwIfAborted();
        id = await api.createTeamKey(props.name, props.role);
      } catch {
        throw new WebFailure(
          "Could not confirm team key creation. Inspect App Store Connect before retrying.",
        );
      }
    } else {
      id = await createDeveloperKey(checkPortal(portal), props);
    }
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
