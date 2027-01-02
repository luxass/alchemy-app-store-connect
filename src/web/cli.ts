#!/usr/bin/env node
import { chmod, mkdtemp, rm } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

import { getAgreementsStatus, runAgreementCommand } from "./agreements/Agreements.js";
import { businessAgreements } from "./agreements/BusinessAgreements.js";
import { withNativeSession } from "./auth/NativeSessionStore.js";
import { clearSavedProfile, openSavedProfile, profileStatus } from "./auth/Profile.js";
import { openBrowser, type Browser } from "./browser/Browser.js";
import { help, parseWebArguments, type InteractiveOptions } from "./cli/Arguments.js";
import { checkAccess } from "./cli/CheckAccess.js";
import { keyApproval, manageKey } from "./cli/KeyCommands.js";
import { runWithSession, serve } from "./cli/SessionServer.js";
import { interactiveTerminal, type Ask, type Terminal } from "./cli/Terminal.js";
import { websitePushApi } from "./identifiers/WebsitePushApi.js";
import { currentAccount, iris, webAccount, WebFailure, type WebAccount } from "./Iris.js";
import { developerPortal, developerTeams, type Portal } from "./Portal.js";
import { webOperations } from "./session/Operations.js";

function portalAccess({
  command,
  deleteWebsitePush,
  developerKey,
  allowKeyCreation,
  permissions,
}: InteractiveOptions) {
  if (command === "accept-agreements") return "agreements";
  if (deleteWebsitePush) return "deleteWebsitePush";
  if (developerKey || allowKeyCreation) return "keys";
  if (permissions.createIdentifiers || permissions.addAssignments || permissions.replaceDomains)
    return "identifiers";
  return "read";
}

async function confirmPortal(
  browser: Browser,
  account: WebAccount,
  options: InteractiveOptions,
  ask: Ask,
) {
  await ask(
    "In the same window, open https://developer.apple.com/account/ in a second tab. Sign in and press Enter here. ",
  );
  const teams = await developerTeams(browser);
  for (const team of teams) console.log(team.teamId, JSON.stringify(team.name));
  const teamId = await ask("Type the Developer Program team ID to use: ");
  if (teams.filter((team) => team.teamId === teamId).length !== 1)
    throw new WebFailure("Developer team not confirmed.");
  if (
    options.permissions.replaceDomains &&
    (await ask(
      "Allow replacing complete Sign in with Apple domain and return URL lists? Type REPLACE to proceed: ",
    )) !== "REPLACE"
  )
    throw new WebFailure("Services ID domain changes not confirmed.");
  return developerPortal(browser, account, teamId, portalAccess(options));
}

async function deleteWebsitePushId(portal: Portal, ask: Ask) {
  const website = websitePushApi(portal);
  const id = await ask("Opaque Website Push resource ID: ");
  const entry = await website.get(id);
  if (
    (await ask(
      `Delete ${JSON.stringify(entry.identifier)} from team ${portal.teamId}? Type DELETE ${id} to proceed: `,
    )) !== `DELETE ${id}`
  )
    throw new WebFailure("Website Push ID deletion not confirmed.");
  await website.delete(id, entry.identifier);
  console.log("Verified Website Push ID deletion.");
}

async function programAgreements(portal: Portal, command: string, ask: Ask) {
  const result =
    command === "agreements-status"
      ? await getAgreementsStatus(portal)
      : await runAgreementCommand(
          portal,
          command === "download-agreement" ? "download" : "accept",
          ask,
        );
  console.log(JSON.stringify(result, null, 2));
}

interface LoginSession {
  api: ReturnType<typeof iris>;
  portal?: Portal;
  contracts: ReturnType<typeof businessAgreements>;
  account: WebAccount;
  directory: string;
}

async function serveLogin(
  { api, portal, contracts, account, directory }: LoginSession,
  options: InteractiveOptions,
  terminal: Terminal,
) {
  const { ask, signal } = terminal;
  const { child, flags, permissions, allowKeyCreation } = options;
  const bundleId = await ask(
    "Optional: enter an existing bundle ID to verify read access, or press Enter to skip: ",
  );
  if (bundleId) {
    const app = await api.app({ operation: "find", bundleId }, false);
    console.log(
      app
        ? "Verified read access to the selected app."
        : "No matching app visible to this provider.",
    );
  }
  const access = flags.filter((flag) => flag.startsWith("--allow-")).join(" ") || "read-only";
  const socket = join(directory, "session.sock");
  if (child) terminal.releaseInput();
  const approve = allowKeyCreation ? keyApproval(account, portal, ask, signal) : undefined;
  await serve(
    socket,
    account,
    webOperations(api, portal, permissions, contracts.list, approve),
    access,
    signal,
    child ? () => runWithSession(child, socket, account, portal?.teamId, signal) : undefined,
  );
}

async function runSignedInCommand(
  browser: Browser,
  account: WebAccount,
  directory: string,
  options: InteractiveOptions,
  terminal: Terminal,
) {
  const { command, keyCommand } = options;
  const { ask, signal } = terminal;
  const api = iris(browser, account);
  if (command === "app-transfer-status") {
    const appId = await ask("Numeric App Store Connect app ID: ");
    console.log(JSON.stringify(await api.transferStatus(appId)));
    return;
  }
  const contracts = businessAgreements(browser, account);
  if (options.business) {
    const result =
      command === "business-agreements" ? await contracts.list() : await contracts.accept(ask);
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  const portal = options.developer
    ? await confirmPortal(browser, account, options, ask)
    : undefined;
  if (options.deleteWebsitePush && portal) {
    await deleteWebsitePushId(portal, ask);
  } else if (options.program && portal) {
    await programAgreements(portal, command, ask);
  } else if (keyCommand) {
    const approve = keyApproval(account, portal, ask, signal);
    await manageKey(api, portal, keyCommand[1]!, keyCommand[2]!, ask, approve);
  } else if (command === "login") {
    await serveLogin({ api, portal, contracts, account, directory }, options, terminal);
  }
}

async function signIn(
  browser: Browser,
  directory: string,
  options: InteractiveOptions,
  terminal: Terminal,
) {
  const { signal, ask, stop } = terminal;
  let signedIn = false;
  void browser.done.then(() => {
    if (!signal.aborted && !signedIn) {
      console.error(
        "Browser closed before sign-in. Check APPLE_WEB_BROWSER and your desktop session.",
      );
      process.exitCode = 1;
    }
    stop();
  });
  try {
    await ask(
      "Sign in and select your provider in the Apple window. Press Enter here when ready. ",
    );
    const account = await currentAccount(browser);
    signedIn = true;
    console.log(
      `Signed in as ${JSON.stringify(account.account)}. App Store Connect provider: ${account.providerId}`,
    );
    if ((await ask("Confirm by typing the numeric provider ID: ")) !== String(account.providerId))
      throw new WebFailure("Provider not confirmed.");
    await runSignedInCommand(browser, account, directory, options, terminal);
  } finally {
    stop();
    await browser.close();
  }
}

async function runInteractive(options: InteractiveOptions) {
  const terminal = interactiveTerminal();
  const { ask, signal } = terminal;
  const { command, developer, flags, persist } = options;
  let directory: string | undefined;
  let saved: Awaited<ReturnType<typeof openSavedProfile>> | undefined;
  try {
    if (command === "logout") {
      if (
        (await ask("Delete the saved local Apple browser profile? Type LOGOUT to confirm: ")) !==
        "LOGOUT"
      )
        return;
      await clearSavedProfile();
      console.log("No saved local Apple profile remains. This does not revoke sessions at Apple.");
      return;
    }
    if (command === "check") {
      await checkAccess(developer, flags.includes("--details"), ask, signal);
      return;
    }
    directory = await mkdtemp(join(homedir(), ".alchemy-apple-"));
    await chmod(directory, 0o700);
    if (persist) {
      saved = await openSavedProfile();
      console.log(
        "Using a saved Apple browser profile on this machine. Use apple-web logout to remove it later.",
      );
    }
    const browser = await openBrowser(
      saved?.profile ?? join(directory, "profile"),
      flags.includes("--debug"),
      persist,
    );
    await signIn(browser, directory, options, terminal);
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return;
    throw error;
  } finally {
    terminal.close();
    await saved?.release();
    if (directory !== undefined)
      await rm(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

async function main(args: string[]) {
  const options = parseWebArguments(args);
  if (options.command === "--help") {
    console.log(help);
  } else if (options.command === "status") {
    console.log(await profileStatus());
    console.log("Use apple-web check with a running login to verify Apple access.");
  } else if (options.command === "native-logout") {
    const account = webAccount({
      account: process.env.APPLE_ACCOUNT,
      providerId: Number(process.env.APPLE_PROVIDER_ID),
    });
    await withNativeSession(account, (cache) => cache.clear());
    console.log(
      "Removed the local Apple session for this account and provider. This does not revoke sessions at Apple.",
    );
  } else if (options.flags) {
    await runInteractive(options);
  }
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(
    error instanceof WebFailure
      ? error.message
      : "Could not complete the web command. Check Chrome or Chromium and your Apple session.",
  );
  process.exitCode = 1;
}
