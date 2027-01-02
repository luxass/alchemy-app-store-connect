import type { AppleTransport } from "../browser/Browser.js";
import { developerPortal, developerTeams, type Portal } from "../Portal.js";
import { WebFailure, type WebAccount } from "../WebAccount.js";
import {
  describeKey,
  developerKeyDetail,
  keyId,
  keySummaries,
  record,
  text,
} from "./DeveloperKeyRecords.js";
import { prepareKeyRemoval } from "./KeyFiles.js";
import type { DeveloperKeyProps } from "./Keys.js";

// Check the complete team list, not just keys matching a service or display name.
export async function managedKeyPresent(portal: Portal, props: DeveloperKeyProps, id: string) {
  keyId(id);
  const rows = await keySummaries(portal);
  const match = rows.find((row) => row.keyId === id);
  if (rows.some((row) => row.keyId !== id && text(row.keyName) === props.name))
    throw new WebFailure("A different key has the managed key name. Check the Developer Portal.");
  if (!match) return false;
  if (text(match.keyName) !== props.name) throw new WebFailure("The managed key name changed.");
  await developerKeyDetail(portal, props, id);
  return true;
}

export async function revokeDeveloperKey(
  portal: Portal,
  target: DeveloperKeyProps | "apnsKey" | "signInKey",
  id: string,
  signal?: AbortSignal,
): Promise<void> {
  const { key } = await developerKeyDetail(portal, target, id);
  if (key.canRevoke !== true)
    throw new WebFailure("Apple does not allow this account to revoke the key.");
  const match = (await keySummaries(portal)).find((row) => row.keyId === id);
  if (!match || (typeof target !== "string" && text(match.keyName) !== target.name))
    throw new WebFailure("Key no longer listed or renamed.");
  signal?.throwIfAborted();
  try {
    const response = record(await portal.legacy("/account/auth/key/revoke", { keyId: id }));
    if (response.resultCode !== 0) throw new WebFailure("Invalid revocation response.");
    if ((await keySummaries(portal)).some((key) => key.keyId === id))
      throw new WebFailure("Key still listed.");
  } catch {
    throw new WebFailure(
      "Could not confirm key revocation. Check the Developer Portal before retrying.",
    );
  }
}

// This operation is deliberately absent from the browser session protocol.
export type DestroyDeveloperKey = {
  operation: "destroyDeveloperKey";
  props: DeveloperKeyProps;
  id: string;
  directory: string;
  savedPath: string;
};

export async function destroyDeveloperKey(
  transport: AppleTransport,
  account: WebAccount,
  teamId: string,
  request: DestroyDeveloperKey,
  confirm: (message: string) => Promise<string>,
  signal: AbortSignal,
) {
  const { props, id, directory, savedPath } = request;
  const description = describeKey(props);
  const teams = await developerTeams(transport);
  if (teams.filter((team) => team.teamId === teamId).length !== 1)
    throw new WebFailure("The Apple Account cannot access the configured Developer team.");
  const developer = developerPortal(transport, account, teamId, "keys");
  const present = await managedKeyPresent(developer, props, id);
  const removeFile = await prepareKeyRemoval(directory, id, savedPath);
  if (!present && !removeFile) return;
  const action = present ? "REVOKE" : "UNLINK";
  const file = removeFile ? " Delete " + JSON.stringify(savedPath) + "." : "";
  const warning = present ? "Permanently revoke" : "Key no longer listed. Clean up";
  signal.throwIfAborted();
  const answer = await confirm(
    `${warning} ${description} (ID ${id}, provider ${account.providerId}, team ${teamId}).${file} Type ${action} ${id} to confirm:`,
  );
  signal.throwIfAborted();
  if (answer !== action + " " + id) throw new WebFailure("Key removal not confirmed.");
  if (present) await revokeDeveloperKey(developer, props, id, signal);
  else if (await managedKeyPresent(developer, props, id))
    throw new WebFailure("Key appeared during cleanup. Check the Developer Portal.");
  signal.throwIfAborted();
  if (removeFile) {
    try {
      await removeFile();
    } catch {
      throw new WebFailure(
        "Key no longer listed. Check the remaining private file before retrying cleanup.",
      );
    }
  }
}
