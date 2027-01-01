#!/usr/bin/env node
import { Buffer } from "node:buffer";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { chmod, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { join } from "node:path";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";

import { Effect } from "effect";

import { getAgreementsStatus, runAgreementCommand } from "./Agreements.js";
import { openBrowser } from "./Browser.js";
import { businessAgreements } from "./BusinessAgreements.js";
import {
  checkAccount,
  currentAccount,
  teamRoles,
  iris,
  webAccount,
  WebFailure,
  type WebAccount,
} from "./Iris.js";
import { keyDirectory } from "./KeyFiles.js";
import { keyManagement, type KeyApproval } from "./KeyManagement.js";
import { revokeDeveloperKey } from "./Keys.js";
import { withNativeSession } from "./NativeSessionStore.js";
import { webOperations } from "./Operations.js";
import { developerPortal, developerTeams, type Portal } from "./Portal.js";
import { clearSavedProfile, openSavedProfile, profileStatus } from "./Profile.js";
import { webClient, type AppleWebError } from "./Session.js";
import { websitePushApi } from "./WebsitePushApi.js";

const help = `Usage: apple-web login [--persist] [--allow-app-creation] [--developer [--debug] [--allow-identifier-creation] [--allow-assignments] [--allow-service-id-domains]] [-- command ...]
       apple-web status | logout | native-logout
       apple-web app-transfer-status
       apple-web agreements-status | download-agreement | accept-agreements
       apple-web business-agreements | accept-business-agreement
       apple-web check [--developer [--details]]
       apple-web login [--developer] --allow-key-creation
       apple-web create-team-key | download-team-key | revoke-team-key
       apple-web create-individual-key | revoke-individual-key
       apple-web create-apns-key | download-apns-key | revoke-apns-key
       apple-web create-sign-in-key | download-sign-in-key | revoke-sign-in-key
       apple-web delete-website-push-id

Login opens a temporary Chrome or Chromium window. Sign in directly with Apple.
Check uses the running session and prints counts, not resource names or key IDs.
Login is read-only by default. Keep this terminal open or run a trusted command after --.
--persist reuses a dedicated local browser profile. Status checks local storage, not Apple.
Logout removes that profile after login stops. It does not revoke sessions at Apple.
Use a second terminal for key deployments. Confirm each creation in this terminal.
Keys are saved once to an existing private directory (0700). Never share .p8 files.`;

async function runWithSession(
  command: string[],
  socket: string,
  account: WebAccount,
  teamId: string | undefined,
  signal: AbortSignal,
) {
  const env = {
    ...process.env,
    APPLE_WEB_SOCKET: socket,
    APPLE_ACCOUNT: account.account,
    APPLE_PROVIDER_ID: String(account.providerId),
    APPLE_TEAM_ID: teamId,
  };
  // Never silently redirect a project pinned to a different account or team.
  for (const key of ["APPLE_ACCOUNT", "APPLE_PROVIDER_ID", "APPLE_TEAM_ID"] as const) {
    const expected = process.env[key]?.trim();
    if (expected && (key === "APPLE_ACCOUNT" ? expected.toLowerCase() : expected) !== env[key]) {
      throw new WebFailure(
        `${key} does not match the confirmed login. Check the selected account and team.`,
      );
    }
  }
  signal.throwIfAborted();
  if (!command[0]) throw new WebFailure("Missing command to run.");
  const child = spawn(command[0], command.slice(1), { env, stdio: "inherit", shell: false });
  const stop = () => {
    child.kill("SIGTERM");
  };
  signal.addEventListener("abort", stop, { once: true });
  try {
    const [code] = await once(child, "close");
    process.exitCode = code ?? 1;
  } catch {
    throw new WebFailure("Could not launch the command. Check the executable and PATH.");
  } finally {
    signal.removeEventListener("abort", stop);
  }
}

async function serve(
  socket: string,
  account: WebAccount,
  run: ReturnType<typeof webOperations>,
  access: string,
  signal: AbortSignal,
  command?: () => Promise<void>,
) {
  // Serialize preflight and creation so a concurrent plan cannot race a local write.
  let queue = Promise.resolve();
  const server = createServer({ requestTimeout: 10_000 }, async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    try {
      if (
        req.method !== "POST" ||
        req.url !== "/web" ||
        req.headers["content-type"] !== "application/json"
      ) {
        throw new WebFailure("Expected a web request.");
      }
      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 16_384) throw new WebFailure("Request too large.");
      }
      const message = JSON.parse(body);
      checkAccount(account, webAccount(message.account));
      if (
        message.operation?.operation === "createKey" &&
        message.operation.props?.privateKey !== undefined
      )
        throw new WebFailure("A socket request cannot select a private key directory.");
      const task = queue.then(async () => {
        if (res.destroyed || signal.aborted) return;
        const disconnected = new AbortController();
        res.once("close", () => disconnected.abort());
        const value = await run(
          message.operation,
          message.teamId,
          AbortSignal.any([signal, disconnected.signal]),
        );
        if (
          message.operation.operation === "createKey" &&
          value &&
          typeof value === "object" &&
          "keyId" in value &&
          value.keyId
        )
          console.log(`Created key ${value.keyId} and saved its private file.`);
        res.end(JSON.stringify({ value }));
      });
      queue = task.catch(() => {});
      await task;
    } catch (error) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          error:
            error instanceof WebFailure
              ? error.message
              : "Check the signed-in Apple tab and retry reads only.",
        }),
      );
    }
  });
  if (Buffer.byteLength(socket) > 103)
    throw new WebFailure("Home directory path too long for the local web session socket.");
  server.listen(socket);
  await once(server, "listening");
  try {
    if (command) {
      console.log(`Session ready (${access}). Running command.`);
      await command();
      return;
    }
    console.log(
      `Session ready (${access}). In another terminal run:\nexport APPLE_WEB_SOCKET='${socket.replaceAll("'", "'\\''")}'`,
    );
    console.log("Press Ctrl+C or close the browser to end the session.");
    if (!signal.aborted) await once(signal, "abort");
  } finally {
    server.close();
    server.closeAllConnections();
    await queue;
  }
}

async function manageKey(
  api: ReturnType<typeof iris>,
  portal: Portal | undefined,
  action: string,
  kind: string,
  ask: (label: string) => Promise<string>,
  approve: KeyApproval,
) {
  const keys = keyManagement(api, portal, approve);
  if (action === "create") {
    let createdId: string;
    if (kind === "individual") {
      createdId = await keys.create({
        kind: "individualApiKey",
        userId: await ask("Your App Store Connect user UUID: "),
      });
    } else {
      const name = await ask("Key name: ");
      if (kind === "team") {
        const input = (await ask("Role (e.g. DEVELOPER): ")).toUpperCase();
        const role = teamRoles.find((value) => value === input);
        if (!role) throw new WebFailure("Unsupported team API key role.");
        createdId = await keys.create({ kind: "apiKey", name, role });
      } else if (kind === "apns") {
        const scope = (await ask("APNs scope (team or topic): ")).toLowerCase();
        if (scope === "team") {
          createdId = await keys.create({ kind: "apnsKey", name });
        } else if (scope === "topic") {
          const bundleIds = (await ask("Opaque bundle resource IDs (comma-separated): "))
            .split(",")
            .map((id) => id.trim());
          const environment = (
            await ask("APNs environment (production or sandbox): ")
          ).toLowerCase();
          if (environment !== "production" && environment !== "sandbox")
            throw new WebFailure("Expected production or sandbox.");
          createdId = await keys.create({ kind: "apnsKey", name, bundleIds, environment });
        } else {
          throw new WebFailure("Expected team or topic for the APNs scope.");
        }
      } else {
        createdId = await keys.create({
          kind: "signInKey",
          name,
          bundleId: await ask("Primary app’s opaque bundle resource ID: "),
        });
      }
    }
    console.log(`Created key ${createdId} and saved its private file.`);
    return;
  }
  const id = await ask("Active key ID: ");
  if (!/^[a-zA-Z0-9]{1,32}$/.test(id)) throw new WebFailure("Invalid key ID.");
  const developerKind = kind === "apns" ? "apnsKey" : "signInKey";
  if (action === "download") {
    const directory = await keyDirectory(
      await ask("Absolute path to a private directory outside the repository: "),
    );
    if (
      (await ask(`This consumes the one-time download. Type DOWNLOAD ${id} to proceed: `)) !==
      `DOWNLOAD ${id}`
    )
      throw new WebFailure("Download not confirmed.");
    await keys.download(kind === "team" ? "apiKey" : developerKind, id, directory);
    console.log(`Saved AuthKey_${id}.p8.`);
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
  console.log("Apple accepted the key revocation.");
}

const count = (rows: readonly unknown[]) => String(rows.length);

async function checkAccess(
  developer: boolean,
  details: boolean,
  ask: (label: string) => Promise<string>,
  signal: AbortSignal,
) {
  if (!process.env.APPLE_WEB_SOCKET)
    throw new WebFailure("Set APPLE_WEB_SOCKET from the running login terminal.");
  const account = await ask("Apple Account email from login: ");
  const providerId = Number(await ask("Numeric App Store Connect provider ID: "));
  const teamId = developer ? await ask("Developer Program team ID: ") : undefined;
  if (developer && !/^[A-Z0-9]{10}$/.test(teamId ?? ""))
    throw new WebFailure("Expected a 10-character Developer Program team ID.");
  const client = webClient({ ...webAccount({ account, providerId }), teamId });
  async function inspect<T>(
    label: string,
    read: Effect.Effect<T, AppleWebError>,
    describe: (value: T) => string,
  ) {
    signal.throwIfAborted();
    return Effect.runPromise(
      read.pipe(
        Effect.match({
          onSuccess: (value) => {
            console.log(label + ": " + describe(value));
            return value;
          },
          onFailure: (error) => {
            console.error(label + ": " + error.message);
            process.exitCode = 1;
            return undefined;
          },
        }),
      ),
      { signal },
    );
  }
  await inspect("Team API keys", client.listKeys("apiKey"), count);
  if (!developer) return;
  const bundles = await inspect("Bundle IDs", client.listBundleIds(), count);
  await inspect("App Groups", client.listIdentifiers("appGroup"), count);
  await inspect("Website Push IDs", client.listWebsitePushIds(), count);
  const services = await inspect("Services IDs", client.listIdentifiers("serviceId"), count);
  await inspect("iCloud containers", client.listIdentifiers("iCloudContainer"), count);
  await inspect("APNs keys", client.listKeys("apnsKey"), count);
  await inspect("Sign in with Apple keys", client.listKeys("signInKey"), count);
  if (!details) return;

  // Resolve typed identifiers against the lists above. Do not query every app or print callback URLs.
  if (services?.length) {
    const identifier = await ask("Services ID identifier to check (Enter to skip): ");
    if (identifier) {
      const service = services.find((item) => item.identifier === identifier);
      if (!service) {
        console.error("Services ID not found in this team.");
        process.exitCode = 1;
      } else {
        await inspect(
          "Sign in with Apple",
          client.getServiceIdDomains(service.id),
          (value) => value.domains.length + " domains, " + value.returnUrls.length + " return URLs",
        );
      }
    }
  }
  if (bundles?.length) {
    const identifier = await ask("Bundle identifier to check (Enter to skip): ");
    if (!identifier) return;
    const matches = bundles.filter((item) => item.identifier === identifier);
    if (matches.length !== 1)
      throw new WebFailure("Expected one matching bundle identifier in this team.");
    await inspect("Bundle capabilities", client.inspectAssignments(matches[0]!.id), (rows) =>
      rows
        .map((row) => {
          const status = row.enabled ? String(row.count) : "not enabled";
          return (
            row.kind + " links: " + status + (row.exact ? "" : " (observed only; total unverified)")
          );
        })
        .join("; "),
    );
  }
}

async function main(args: string[]) {
  const separator = args.indexOf("--");
  const [command, ...flags] = separator < 0 ? args : args.slice(0, separator);
  const child = separator < 0 ? undefined : args.slice(separator + 1);
  if (child && (command !== "login" || !child[0])) throw new WebFailure(help);
  if (!command || command === "--help") return console.log(help);
  if (command === "status" && !flags.length) {
    console.log(await profileStatus());
    console.log("Use apple-web check with a running login to verify Apple access.");
    return;
  }
  if (command === "native-logout" && !flags.length) {
    const account = webAccount({
      account: process.env.APPLE_ACCOUNT,
      providerId: Number(process.env.APPLE_PROVIDER_ID),
    });
    await withNativeSession(account, (cache) => cache.clear());
    console.log(
      "Removed the local Apple session for this account and provider. This does not revoke sessions at Apple.",
    );
    return;
  }
  const persist = flags.includes("--persist");
  const program = ["agreements-status", "download-agreement", "accept-agreements"].includes(
    command,
  );
  const business = command === "business-agreements" || command === "accept-business-agreement";
  const keyCommand = /^(create|download|revoke)-(team|individual|apns|sign-in)-key$/.exec(command);
  if (command === "download-individual-key")
    throw new WebFailure(
      "Individual keys are generated locally. Apple does not have a private copy.",
    );
  const developerKey = keyCommand?.[2] === "apns" || keyCommand?.[2] === "sign-in";
  const deleteWebsitePush = command === "delete-website-push-id";
  const developer = program || deleteWebsitePush || flags.includes("--developer") || developerKey;
  const allowKeyCreation = flags.includes("--allow-key-creation");
  if (
    allowKeyCreation &&
    (child || flags.some((flag) => flag !== "--developer" && flag !== "--allow-key-creation"))
  )
    throw new WebFailure(
      "Use a separate login terminal with --allow-key-creation and optionally --developer. No child commands or other permissions.",
    );
  const permissions = {
    createApps: flags.includes("--allow-app-creation"),
    createIdentifiers: flags.includes("--allow-identifier-creation"),
    addAssignments: flags.includes("--allow-assignments"),
    replaceDomains: flags.includes("--allow-service-id-domains"),
  };
  if (command === "check") {
    if (
      flags.some((flag) => flag !== "--developer" && flag !== "--details") ||
      (flags.length && !developer)
    ) {
      throw new WebFailure(help);
    }
  } else if (command === "login") {
    if (
      flags.some(
        (flag) =>
          ![
            "--developer",
            "--debug",
            "--persist",
            "--allow-key-creation",
            "--allow-app-creation",
            "--allow-identifier-creation",
            "--allow-assignments",
            "--allow-service-id-domains",
          ].includes(flag),
      ) ||
      (!developer &&
        (flags.includes("--debug") ||
          permissions.createIdentifiers ||
          permissions.addAssignments ||
          permissions.replaceDomains))
    )
      throw new WebFailure(help);
  } else if (
    flags.length ||
    (!business &&
      !program &&
      !deleteWebsitePush &&
      !keyCommand &&
      !["logout", "app-transfer-status"].includes(command))
  )
    throw new WebFailure(help);
  if (!stdin.isTTY || !stdout.isTTY || process.platform === "win32")
    throw new WebFailure("Run apple-web in an interactive macOS or Linux terminal.");
  let directory: string | undefined;
  let saved: Awaited<ReturnType<typeof openSavedProfile>> | undefined;
  const terminal = createInterface({ input: stdin, output: stdout });
  const controller = new AbortController();
  const stop = () => controller.abort();
  terminal.on("SIGINT", stop);
  terminal.on("close", stop);
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  const ask = async (label: string) =>
    (await terminal.question(label, { signal: controller.signal })).trim();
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
      await checkAccess(developer, flags.includes("--details"), ask, controller.signal);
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
    let signedIn = false;
    void browser.done.then(() => {
      if (!controller.signal.aborted && !signedIn) {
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
      const api = iris(browser, account);
      if (command === "app-transfer-status") {
        const appId = await ask("Numeric App Store Connect app ID: ");
        console.log(JSON.stringify(await api.transferStatus(appId)));
        return;
      }
      const contracts = businessAgreements(browser, account);
      if (business) {
        const result =
          command === "business-agreements" ? await contracts.list() : await contracts.accept(ask);
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      let portal: Portal | undefined;
      if (developer) {
        await ask(
          "In the same window, open https://developer.apple.com/account/ in a second tab. Sign in and press Enter here. ",
        );
        const teams = await developerTeams(browser);
        for (const team of teams) console.log(team.teamId, JSON.stringify(team.name));
        const teamId = await ask("Type the Developer Program team ID to use: ");
        if (teams.filter((team) => team.teamId === teamId).length !== 1)
          throw new WebFailure("Developer team not confirmed.");
        if (
          permissions.replaceDomains &&
          (await ask(
            "Allow replacing complete Sign in with Apple domain and return URL lists? Type REPLACE to proceed: ",
          )) !== "REPLACE"
        ) {
          throw new WebFailure("Services ID domain changes not confirmed.");
        }
        const writable =
          permissions.createIdentifiers || permissions.addAssignments || permissions.replaceDomains;
        const access =
          command === "accept-agreements"
            ? "agreements"
            : deleteWebsitePush
              ? "deleteWebsitePush"
              : developerKey || allowKeyCreation
                ? "keys"
                : writable
                  ? "identifiers"
                  : "read";
        portal = developerPortal(browser, account, teamId, access);
      }
      if (deleteWebsitePush && portal) {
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
        return;
      }
      if (program && portal) {
        const result =
          command === "agreements-status"
            ? await getAgreementsStatus(portal)
            : await runAgreementCommand(
                portal,
                command === "download-agreement" ? "download" : "accept",
                ask,
              );
        console.log(JSON.stringify(result, null, 2));
        return;
      }
      const approveKey: KeyApproval = async (description, requestSignal) => {
        const signal = requestSignal ?? controller.signal;
        signal.throwIfAborted();
        const prompt = async (label: string) => (await terminal.question(label, { signal })).trim();
        const output = await keyDirectory(
          await prompt("Absolute path to a private directory outside the repository: "),
        );
        const target = portal
          ? `provider ${account.providerId}, team ${portal.teamId}`
          : `provider ${account.providerId}`;
        if (
          (await prompt(
            `Create ${description} (${target}) and save the one-time .p8 in ${JSON.stringify(output)}? Type CREATE to proceed: `,
          )) !== "CREATE"
        )
          throw new WebFailure("Key creation not confirmed.");
        return output;
      };
      if (keyCommand) {
        await manageKey(api, portal, keyCommand[1]!, keyCommand[2]!, ask, approveKey);
      } else if (command === "login") {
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
        if (child) {
          // Give the child exclusive use of stdin, including interactive Alchemy prompts.
          terminal.off("close", stop);
          terminal.close();
        }
        await serve(
          socket,
          account,
          webOperations(
            api,
            portal,
            permissions,
            contracts.list,
            allowKeyCreation ? approveKey : undefined,
          ),
          access,
          controller.signal,
          child
            ? () => runWithSession(child, socket, account, portal?.teamId, controller.signal)
            : undefined,
        );
      }
    } finally {
      stop();
      await browser.close();
    }
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return;
    throw error;
  } finally {
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
    terminal.close();
    await saved?.release();
    if (directory) await rm(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

main(process.argv.slice(2)).catch((error) => {
  console.error(
    error instanceof WebFailure
      ? error.message
      : "Could not complete the web command. Check Chrome or Chromium and your Apple session.",
  );
  process.exitCode = 1;
});
