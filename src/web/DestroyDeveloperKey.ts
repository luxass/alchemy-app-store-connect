import type { AppleTransport } from "./Browser.js";
import { WebFailure, type WebAccount } from "./Iris.js";
import { prepareKeyRemoval } from "./KeyFiles.js";
import { describeKey } from "./KeyManagement.js";
import { managedKeyPresent, revokeDeveloperKey, type DeveloperKeyProps } from "./Keys.js";
import { developerPortal, developerTeams } from "./Portal.js";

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
