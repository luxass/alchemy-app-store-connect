#!/usr/bin/env node
import { once } from 'node:events';
import { chmod, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { Buffer } from 'node:buffer';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { Effect } from 'effect';
import { openBrowser } from './Browser.js';
import { checkAccount, currentAccount, iris, webAccount, WebFailure, type WebAccount } from './Iris.js';
import { createDeveloperKey, revokeDeveloperKey } from './Keys.js';
import { webOperations } from './Operations.js';
import { developerPortal, developerTeams, type Portal } from './Portal.js';
import { webClient, type AppleWebError } from './Session.js';

const help = `Usage: apple-web login [--allow-app-creation] [--developer [--allow-identifier-creation] [--allow-assignments] [--allow-service-id-domains]]
       apple-web check [--developer]
       apple-web create-team-key | revoke-team-key
       apple-web create-apns-key | revoke-apns-key
       apple-web create-sign-in-key | revoke-sign-in-key

Login opens a temporary Chrome or Chromium window. Sign in directly with Apple.
Check uses the running session and prints counts, not resource names or key IDs.
Login is read-only by default. Keep this terminal open.
Key commands require separate confirmation and never download private keys.`;

async function serve(socket: string, account: WebAccount, run: ReturnType<typeof webOperations>, access: string, signal: AbortSignal) {
  // Serialize preflight and creation so a concurrent plan cannot race a local write.
  let queue = Promise.resolve();
  const server = createServer({ requestTimeout: 10_000 }, async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
      if (req.method !== 'POST' || req.url !== '/web' || req.headers['content-type'] !== 'application/json') {
        throw new WebFailure('Expected a web request.');
      }
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 16_384) throw new WebFailure('Request too large.');
      }
      const message = JSON.parse(body);
      checkAccount(account, webAccount(message.account));
      const task = queue.then(async () => {
        if (res.destroyed || signal.aborted) return;
        const value = await run(message.operation, message.teamId);
        res.end(JSON.stringify({ value }));
      });
      queue = task.catch(() => {});
      await task;
    } catch (error) {
      res.statusCode = 400;
      res.end(JSON.stringify({ error: error instanceof WebFailure ? error.message : 'Check the signed-in Apple tab and retry reads only.' }));
    }
  });
  if (Buffer.byteLength(socket) > 103) throw new WebFailure('Home directory path too long for the local web session socket.');
  server.listen(socket);
  await once(server, 'listening');
  try {
    console.log(`Session ready (${access}). In another terminal run:\nexport APPLE_WEB_SOCKET='${socket.replaceAll("'", "'\\''")}'`);
    console.log('Press Ctrl+C or close the browser to end the session.');
    if (!signal.aborted) await once(signal, 'abort');
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

async function manageDeveloperKey(portal: Portal, action: string, kind: 'apnsKey' | 'signInKey', ask: (label: string) => Promise<string>) {
  if (action === 'create') {
    const name = await ask('Developer key name: ');
    const bundleId = kind === 'signInKey' ? await ask('Primary app’s opaque bundle resource ID (not the bundle identifier): ') : undefined;
    const scope = kind === 'apnsKey' ? 'team-wide APNs access to sandbox and production' : 'Sign in with Apple access for the selected bundle';
    if (await ask(`Grant ${scope} on team ${portal.teamId}? Type CREATE to proceed: `) !== 'CREATE') return;
    const id = await createDeveloperKey(portal, kind, name, bundleId);
    console.log(`Created key ${id}. Download it directly from the Developer portal.`);
  } else {
    const id = await ask('Developer key ID: ');
    if (!/^[a-zA-Z0-9]+$/.test(id)) throw new WebFailure('Invalid developer key ID.');
    if (await ask(`Permanent revocation on team ${portal.teamId}. Type REVOKE ${id} to proceed: `) !== `REVOKE ${id}`) return;
    await revokeDeveloperKey(portal, kind, id);
    console.log('Verified key revocation.');
  }
}

async function checkAccess(developer: boolean, ask: (label: string) => Promise<string>) {
  if (!process.env.APPLE_WEB_SOCKET) throw new WebFailure('Set APPLE_WEB_SOCKET from the running login terminal.');
  const account = await ask('Apple Account email from login: ');
  const providerId = Number(await ask('Numeric App Store Connect provider ID: '));
  const teamId = developer ? await ask('Developer Program team ID: ') : undefined;
  if (developer && !/^[A-Z0-9]{10}$/.test(teamId ?? '')) throw new WebFailure('Expected a 10-character Developer Program team ID.');
  const client = webClient({ ...webAccount({ account, providerId }), teamId });
  const reads: [string, Effect.Effect<readonly unknown[], AppleWebError>][] = [
    ['Team API keys', client.listKeys('apiKey')],
  ];
  if (developer) reads.push(
    ['Bundle IDs', client.listBundleIds()],
    ['App Groups', client.listIdentifiers('appGroup')],
    ['Services IDs', client.listIdentifiers('serviceId')],
    ['iCloud containers', client.listIdentifiers('iCloudContainer')],
    ['APNs keys', client.listKeys('apnsKey')],
    ['Sign in with Apple keys', client.listKeys('signInKey')],
  );
  for (const [label, read] of reads) {
    await Effect.runPromise(read.pipe(Effect.match({
      onSuccess: rows => console.log(label + ': ' + rows.length),
      onFailure: error => {
        console.error(label + ': ' + error.message);
        process.exitCode = 1;
      },
    })));
  }
}

async function main(args: string[]) {
  const [command, ...flags] = args;
  if (!command || command === '--help') return console.log(help);
  const developerKey = /^(create|revoke)-(apns|sign-in)-key$/.exec(command);
  const developer = flags.includes('--developer') || !!developerKey;
  const permissions = {
    createApps: flags.includes('--allow-app-creation'),
    createIdentifiers: flags.includes('--allow-identifier-creation'),
    addAssignments: flags.includes('--allow-assignments'),
    replaceDomains: flags.includes('--allow-service-id-domains'),
  };
  if (command === 'check') {
    if (flags.length > 1 || (flags.length && !developer)) throw new WebFailure(help);
  } else if (command === 'login') {
    if (flags.some(flag => !['--developer', '--allow-app-creation', '--allow-identifier-creation', '--allow-assignments', '--allow-service-id-domains'].includes(flag)) ||
      (!developer && (permissions.createIdentifiers || permissions.addAssignments || permissions.replaceDomains))) throw new WebFailure(help);
  } else if (flags.length || (!developerKey && !['create-team-key', 'revoke-team-key'].includes(command))) throw new WebFailure(help);
  if (!stdin.isTTY || !stdout.isTTY || process.platform === 'win32') throw new WebFailure('Run apple-web in an interactive macOS or Linux terminal.');
  let directory: string | undefined;
  const terminal = createInterface({ input: stdin, output: stdout });
  const controller = new AbortController();
  const stop = () => controller.abort();
  terminal.on('SIGINT', stop);
  terminal.on('close', stop);
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  const ask = async (label: string) => (await terminal.question(label, { signal: controller.signal })).trim();
  try {
    if (command === 'check') {
      await checkAccess(developer, ask);
      return;
    }
    directory = await mkdtemp(join(homedir(), '.alchemy-apple-'));
    await chmod(directory, 0o700);
    const browser = await openBrowser(join(directory, 'profile'));
    let signedIn = false;
    browser.done.then(() => {
      if (!controller.signal.aborted && !signedIn) {
        console.error('Browser closed before sign-in. Check APPLE_WEB_BROWSER and your desktop session.');
        process.exitCode = 1;
      }
      stop();
    });
    try {
      await ask('Sign in and select your provider in the Apple window. Press Enter here when ready. ');
      const account = await currentAccount(browser);
      signedIn = true;
      console.log(`Signed in as ${JSON.stringify(account.account)}. App Store Connect provider: ${account.providerId}`);
      if (await ask('Confirm by typing the numeric provider ID: ') !== String(account.providerId)) throw new WebFailure('Provider not confirmed.');
      const api = iris(browser, account);
      let portal: Portal | undefined;
      if (developer) {
        await ask('In the same window, open https://developer.apple.com/account/ in a second tab. Sign in and press Enter here. ');
        const teams = await developerTeams(browser);
        for (const team of teams) console.log(team.teamId, JSON.stringify(team.name));
        const teamId = await ask('Type the Developer Program team ID to use: ');
        if (teams.filter(team => team.teamId === teamId).length !== 1) throw new WebFailure('Developer team not confirmed.');
        if (permissions.replaceDomains && await ask('Allow replacing complete Sign in with Apple domain and return URL lists? Type REPLACE to proceed: ') !== 'REPLACE') {
          throw new WebFailure('Services ID domain changes not confirmed.');
        }
        const writable = permissions.createIdentifiers || permissions.addAssignments || permissions.replaceDomains;
        const access = developerKey ? 'keys' : writable ? 'identifiers' : 'read';
        portal = developerPortal(browser, account, teamId, access);
      }
      if (developerKey && portal) {
        await manageDeveloperKey(portal, developerKey[1], developerKey[2] === 'apns' ? 'apnsKey' : 'signInKey', ask);
      } else if (command === 'login') {
        const bundleId = await ask('Optional: enter an existing bundle ID to verify read access, or press Enter to skip: ');
        if (bundleId) {
          const app = await api.app({ operation: 'find', bundleId }, false);
          console.log(app ? 'Verified read access to the selected app.' : 'No matching app visible to this provider.');
        }
        const access = flags.filter(flag => flag.startsWith('--allow-')).join(' ') || 'read-only';
        await serve(join(directory, 'session.sock'), account, webOperations(api, portal, permissions), access, controller.signal);
      } else if (command === 'create-team-key') {
        const nickname = await ask('Team key name: ');
        const role = (await ask('Role (e.g. DEVELOPER): ')).toUpperCase();
        if (await ask(`Grant ${JSON.stringify(role)} access to ALL apps? Type CREATE to proceed: `) !== 'CREATE') return;
        const id = await api.createTeamKey(nickname, role).catch(error => {
          if (error instanceof WebFailure) throw new WebFailure(`${error.message} Check Integrations before retrying.`);
          throw error;
        });
        console.log(`Created team key ${id}. Download it directly from Apple under Users and Access > Integrations.`);
      } else {
        const id = await ask('Active team key ID: ');
        if (await ask(`Revocation is permanent. Type REVOKE ${JSON.stringify(id)} without quotes to proceed: `) !== `REVOKE ${id}`) return;
        await api.revokeTeamKey(id);
        console.log('Apple accepted the team key revocation.');
      }
    } finally {
      stop();
      await browser.close();
    }
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') return;
    throw error;
  } finally {
    terminal.close();
    if (directory) await rm(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

main(process.argv.slice(2)).catch(error => {
  console.error(error instanceof WebFailure ? error.message : 'Could not complete the web command. Check Chrome or Chromium and your Apple session.');
  process.exitCode = 1;
});
