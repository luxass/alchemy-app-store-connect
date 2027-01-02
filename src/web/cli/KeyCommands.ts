import { log } from "node:console";

import { type iris, teamRoles, type WebAccount, WebFailure } from "../Iris.js";
import { keyDirectory } from "../keys/KeyFiles.js";
import { keyManagement, type KeyApproval, type KeyProps } from "../keys/KeyManagement.js";
import { revokeDeveloperKey } from "../keys/Keys.js";
import type { Portal } from "../Portal.js";
import type { Ask } from "./Terminal.js";

const directoryPrompt = "Absolute path to a private directory outside the repository: ";

export function keyApproval(
  account: WebAccount,
  portal: Portal | undefined,
  ask: Ask,
  sessionSignal: AbortSignal,
): KeyApproval {
  return async (description, signal = sessionSignal) => {
    signal.throwIfAborted();
    const output = await keyDirectory(await ask(directoryPrompt, signal));
    const target = portal
      ? `provider ${account.providerId}, team ${portal.teamId}`
      : `provider ${account.providerId}`;
    if (
      (await ask(
        `Create ${description} (${target}) and save the one-time .p8 in ${JSON.stringify(output)}? Type CREATE to proceed: `,
        signal,
      )) !== "CREATE"
    )
      throw new WebFailure("Key creation not confirmed.");
    return output;
  };
}

async function apnsKeyProps(name: string, ask: Ask): Promise<KeyProps> {
  const scope = (await ask("APNs scope (team or topic): ")).toLowerCase();
  if (scope === "team") return { kind: "apnsKey", name };
  if (scope !== "topic") throw new WebFailure("Expected team or topic for the APNs scope.");
  const bundleIds = (await ask("Opaque bundle resource IDs (comma-separated): "))
    .split(",")
    .map((id) => id.trim());
  const environment = (await ask("APNs environment (production or sandbox): ")).toLowerCase();
  if (environment !== "production" && environment !== "sandbox")
    throw new WebFailure("Expected production or sandbox.");
  return { kind: "apnsKey", name, bundleIds, environment };
}

async function promptKeyProps(kind: string, ask: Ask): Promise<KeyProps> {
  if (kind === "individual")
    return { kind: "individualApiKey", userId: await ask("Your App Store Connect user UUID: ") };
  const name = await ask("Key name: ");
  if (kind === "team") {
    const input = (await ask("Role (e.g. DEVELOPER): ")).toUpperCase();
    const role = teamRoles.find((value) => value === input);
    if (!role) throw new WebFailure("Unsupported team API key role.");
    return { kind: "apiKey", name, role };
  }
  if (kind === "apns") return apnsKeyProps(name, ask);
  return {
    kind: "signInKey",
    name,
    bundleId: await ask("Primary app’s opaque bundle resource ID: "),
  };
}

export async function manageKey(
  api: ReturnType<typeof iris>,
  portal: Portal | undefined,
  action: string,
  kind: string,
  ask: Ask,
  approve: KeyApproval,
) {
  const keys = keyManagement(api, portal, approve);
  if (action === "create") {
    const createdId = await keys.create(await promptKeyProps(kind, ask));
    log(`Created key ${createdId} and saved its private file.`);
    return;
  }
  const id = await ask("Active key ID: ");
  if (!/^[a-zA-Z0-9]{1,32}$/u.test(id)) throw new WebFailure("Invalid key ID.");
  const developerKind = kind === "apns" ? "apnsKey" : "signInKey";
  if (action === "download") {
    const directory = await keyDirectory(await ask(directoryPrompt));
    if (
      (await ask(`This consumes the one-time download. Type DOWNLOAD ${id} to proceed: `)) !==
      `DOWNLOAD ${id}`
    )
      throw new WebFailure("Download not confirmed.");
    await keys.download(kind === "team" ? "apiKey" : developerKind, id, directory);
    log(`Saved AuthKey_${id}.p8.`);
    return;
  }
  if ((await ask(`Revocation is permanent. Type REVOKE ${id} to proceed: `)) !== `REVOKE ${id}`)
    throw new WebFailure("Revocation not confirmed.");
  if (kind === "individual") {
    const userId = await ask("Your App Store Connect user UUID: ");
    const active = (await api.individualKeys(userId)).filter((key) => key.isActive);
    if (active.length !== 1 || active[0]?.id !== id)
      throw new WebFailure("Expected your active individual key ID.");
    await api.updateIndividualKey(id, { isActive: false });
  } else if (kind === "team") {
    await api.revokeTeamKey(id);
  } else if (portal) {
    await revokeDeveloperKey(portal, developerKind, id);
  } else throw new WebFailure("Missing Developer team.");
  log("Apple accepted the key revocation.");
}
