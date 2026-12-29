#!/usr/bin/env node
import { once } from 'node:events';
import { chmod, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { Buffer } from 'node:buffer';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { openBrowser } from './Browser.js';
import { checkAccount, currentAccount, iris, webAccount, WebFailure, type WebAccount } from './Iris.js';

const help = `Usage: apple-web login [--allow-app-creation]
       apple-web create-team-key
       apple-web revoke-team-key

Opens a temporary Chrome or Chromium window. Sign in directly with Apple.
Login is read-only unless --allow-app-creation is set. Keep this terminal open.
Team key commands require separate confirmation and never download private keys.`;

async function serve(socket: string, account: WebAccount, api: ReturnType<typeof iris>, allowCreation: boolean, signal: AbortSignal) {
  // Serialize preflight and creation so a concurrent plan cannot race a local write.
  let queue = Promise.resolve();
  const server = createServer({ requestTimeout: 10_000 }, async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
      if (req.method !== 'POST' || req.url !== '/app' || req.headers['content-type'] !== 'application/json') {
        throw new WebFailure('Expected an app request.');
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
        const app = await api.app(message.operation, allowCreation);
        res.end(JSON.stringify({ app }));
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
    console.log(`Session ready (${allowCreation ? 'app creation enabled' : 'read-only'}). In another terminal run:\nexport APPLE_WEB_SOCKET='${socket.replaceAll("'", "'\\''")}'`);
    console.log('Press Ctrl+C or close the browser to end the session.');
    if (!signal.aborted) await once(signal, 'abort');
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

async function main(args: string[]) {
  const [command, flag] = args;
  if (!command || command === '--help') return console.log(help);
  if (!['login', 'create-team-key', 'revoke-team-key'].includes(command) || args.length > 2 ||
    (flag !== undefined && (command !== 'login' || flag !== '--allow-app-creation'))) throw new WebFailure(help);
  if (!stdin.isTTY || !stdout.isTTY || process.platform === 'win32') throw new WebFailure('Run apple-web in an interactive macOS or Linux terminal.');
  const directory = await mkdtemp(join(homedir(), '.alchemy-apple-'));
  const terminal = createInterface({ input: stdin, output: stdout });
  const controller = new AbortController();
  const stop = () => controller.abort();
  terminal.on('SIGINT', stop);
  terminal.on('close', stop);
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  const ask = async (label: string) => (await terminal.question(label, { signal: controller.signal })).trim();
  try {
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
      if (command === 'login') {
        const bundleId = await ask('Optional: enter an existing bundle ID to verify read access, or press Enter to skip: ');
        if (bundleId) {
          const app = await api.app({ operation: 'find', bundleId }, false);
          console.log(app ? 'Verified read access to the selected app.' : 'No matching app visible to this provider.');
        }
        await serve(join(directory, 'session.sock'), account, api, flag === '--allow-app-creation', controller.signal);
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
    await rm(directory, { recursive: true, force: true, maxRetries: 3 });
  }
}

main(process.argv.slice(2)).catch(error => {
  console.error(error instanceof WebFailure ? error.message : 'Could not complete the web command. Check Chrome or Chromium and your Apple session.');
  process.exitCode = 1;
});
