import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import type { Readable, Writable } from 'node:stream';
import { StringDecoder } from 'node:string_decoder';
import { WebFailure } from './Iris.js';

const origin = 'https://appstoreconnect.apple.com';

function executable() {
  const path = process.env.APPLE_WEB_BROWSER ?? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium',
    '/usr/bin/chromium-browser'].find(path => path && path.startsWith('/') && existsSync(path));
  if (!path?.startsWith('/') || !existsSync(path)) {
    throw new WebFailure('Set APPLE_WEB_BROWSER to the absolute path of Chrome or Chromium.');
  }
  return path;
}

// Runs in an isolated world on the Apple tab. The browser handles cookies and redirects
// to login are rejected. No cookie, password or verification code crosses the pipe.
async function request(path: string, method: string, body?: object) {
  if (location.origin !== 'https://appstoreconnect.apple.com') return { status: 401 };
  const response = await fetch(path, {
    method, mode: 'same-origin', credentials: 'same-origin', redirect: 'error', cache: 'no-store',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
    signal: AbortSignal.timeout(25_000), body: JSON.stringify(body),
  });
  const status = response.status;
  if (!response.ok || status === 204) return { status };
  if (method === 'PATCH') return { status };
  const result = await response.json();
  if (path === '/olympus/v1/session') {
    return { status, result: { account: result.user?.emailAddress, providerId: result.provider?.providerId } };
  }
  if (path.startsWith('/iris/v1/apiKeys')) {
    const { type, id, attributes } = result.data;
    return { status, result: { data: { type, id, attributes: { isActive: attributes?.isActive, keyType: attributes?.keyType } } } };
  }
  return { status, result };
}

interface BrowserResponse { status: number; result?: unknown }
interface BrowserCommands {
  'Target.getTargets': { targetInfos: { type: string; url: string; targetId: string }[] };
  'Target.attachToTarget': { sessionId: string };
  'Page.getFrameTree': { frameTree: { frame: { id: string } } };
  'Page.createIsolatedWorld': { executionContextId: number };
  'Runtime.evaluate': { result: { value?: BrowserResponse }; exceptionDetails?: unknown };
}

export async function openBrowser(profile: string) {
  // Dedicated temporary profile and inherited pipes only. Never attach to a user's browser.
  const env = Object.fromEntries(['HOME', 'PATH', 'LANG', 'DISPLAY', 'WAYLAND_DISPLAY', 'XDG_RUNTIME_DIR',
    'XAUTHORITY', 'DBUS_SESSION_BUS_ADDRESS', 'TMPDIR', 'USER', 'LOGNAME', 'HTTPS_PROXY', 'HTTP_PROXY', 'NO_PROXY']
    .map(name => [name, process.env[name]]));
  const browser = spawn(executable(), [
    `--user-data-dir=${profile}`, '--remote-debugging-pipe', '--no-first-run', '--no-default-browser-check',
    '--disable-sync', '--disable-extensions', '--incognito', origin,
  ], { env, stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const input = browser.stdio[3] as Writable;
  const output = browser.stdio[4] as Readable;
  const pending = new Map<number, (message?: { result?: unknown }) => void>();
  let sequence = 0;
  let closed = false;
  const done = new Promise<void>(resolve => browser.once('close', () => resolve()));
  function disconnect() {
    closed = true;
    for (const complete of pending.values()) complete();
  }
  browser.on('error', disconnect);
  input.on('error', disconnect);
  output.on('error', disconnect);
  output.on('close', disconnect);
  const decoder = new StringDecoder();
  let buffer = '';
  output.on('data', chunk => {
    buffer += decoder.write(chunk);
    let end;
    while ((end = buffer.indexOf('\0')) !== -1) {
      const frame = buffer.slice(0, end);
      buffer = buffer.slice(end + 1);
      try {
        const message = JSON.parse(frame);
        pending.get(message.id)?.(message);
      } catch { disconnect(); }
    }
  });
  function send<K extends keyof BrowserCommands>(method: K, params: object = {}, sessionId?: string) {
    return new Promise<BrowserCommands[K]>((resolve, reject) => {
      if (closed) return reject(new WebFailure('Apple login window closed.'));
      const id = ++sequence;
      const timeout = setTimeout(() => pending.get(id)?.(), 30_000);
      pending.set(id, message => {
        clearTimeout(timeout);
        pending.delete(id);
        if (message?.result) resolve(message.result as BrowserCommands[K]);
        else reject(new WebFailure('Cannot reach the Apple tab. Check the browser and sign in again.'));
      });
      input.write(JSON.stringify({ id, method, params, sessionId }) + '\0');
    });
  }
  let sessionId: string | undefined;
  return {
    done,
    async call(path: string, method = 'GET', body?: object): Promise<BrowserResponse> {
      if (!sessionId) {
        const { targetInfos } = await send('Target.getTargets');
        const tabs = targetInfos.filter(target =>
          target.type === 'page' && target.url.startsWith(origin + '/'));
        if (tabs.length !== 1) throw new WebFailure('Keep exactly one signed-in App Store Connect tab open.');
        sessionId = (await send('Target.attachToTarget', { targetId: tabs[0].targetId, flatten: true })).sessionId;
      }
      const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
      const { executionContextId } = await send('Page.createIsolatedWorld', {
        frameId: frameTree.frame.id, worldName: 'AlchemyAppleWeb',
      }, sessionId);
      const { result, exceptionDetails } = await send('Runtime.evaluate', {
        contextId: executionContextId, awaitPromise: true, returnByValue: true,
        expression: `(${request.toString()})(...${JSON.stringify(body ? [path, method, body] : [path, method])})`,
      }, sessionId);
      if (exceptionDetails || !result.value) throw new WebFailure('Apple request failed. Check sign-in before retrying.');
      return result.value;
    },
    async close() {
      if (browser.exitCode === null && browser.signalCode === null) browser.kill();
      await done;
    },
  };
}

export type Browser = Awaited<ReturnType<typeof openBrowser>>;
