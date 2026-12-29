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
  const keys = path.startsWith('/iris/v1/apiKeys');
  const response = await fetch(path, {
    method, mode: 'same-origin', credentials: 'same-origin', redirect: 'error', cache: 'no-store',
    referrer: keys ? 'https://appstoreconnect.apple.com/access/integrations/api' : undefined,
    headers: {
      Accept: 'application/json', 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest',
      ...(keys && { 'X-CSRF-ITC': '[asc-ui]' }),
    },
    signal: AbortSignal.timeout(25_000), body: JSON.stringify(body),
  });
  const status = response.status;
  if (!response.ok || status === 204) return { status };
  if (method === 'PATCH') return { status };
  const result = await response.json();
  if (path === '/olympus/v1/session') {
    return { status, result: { account: result.user?.emailAddress, providerId: result.provider?.providerId } };
  }
  if (keys) {
    const metadata = ({ type, id, attributes = {} }: { type: string; id: string; attributes?: Record<string, unknown> }) => {
      const { nickname, isActive, keyType, roles, canDownload, allAppsVisible, lastUsed } = attributes;
      return { type, id, attributes: { nickname, isActive, keyType, roles, canDownload, allAppsVisible, lastUsed } };
    };
    const data = Array.isArray(result.data) ? result.data.map(metadata) : metadata(result.data);
    return { status, result: { data, links: result.links, meta: result.meta } };
  }
  return { status, result };
}

export interface PortalRequest {
  path: string;
  method: 'POST' | 'PATCH';
  format: 'form' | 'json' | 'api';
  body: string;
  read: boolean;
}

// Keep the portal's request-verification headers in the isolated browser world.
async function portalRequest({ path, method, format, body, read }: PortalRequest) {
  if (location.origin !== 'https://developer.apple.com' || !path.startsWith('/services-account/')) return { status: 401 };
  const state = globalThis as typeof globalThis & { csrf?: string; csrfTime?: string };
  const headers = new Headers({
    'X-Requested-With': 'XMLHttpRequest',
    Accept: format === 'api' ? 'application/vnd.api+json, application/json' : 'application/json',
    'Content-Type': format === 'form' ? 'application/x-www-form-urlencoded' :
      format === 'api' ? 'application/vnd.api+json' : 'application/json',
  });
  if (format === 'api' && read) headers.set('X-HTTP-Method-Override', 'GET');
  if (state.csrf && state.csrfTime) {
    headers.set('csrf', state.csrf);
    headers.set('csrf_ts', state.csrfTime);
  } else if (!read) return { status: 0 };
  const response = await fetch(path, {
    method, headers, body, mode: 'same-origin', credentials: 'same-origin', redirect: 'error',
    cache: 'no-store', signal: AbortSignal.timeout(25_000),
  });
  // A team-list response must not overwrite the headers issued for a specific key or identifier list.
  if (!path.endsWith('/listTeams.action') || !state.csrf || !state.csrfTime) {
    state.csrf = response.headers.get('csrf') ?? state.csrf;
    state.csrfTime = response.headers.get('csrf_ts') ?? state.csrfTime;
  }
  const status = response.status;
  if (!response.ok || status === 204 || method === 'PATCH') return { status };
  const text = await response.text();
  const result = text ? JSON.parse(text) : undefined;
  if (path.includes('/account/auth/key/') && result?.keys) {
    result.keys = result.keys.map(({ keyId, keyName, canRevoke, services }: Record<string, unknown>) =>
      ({ keyId, keyName, canRevoke, services }));
  }
  return { status, result };
}

interface BrowserResponse { status: number; result?: unknown }
interface BrowserCommands {
  'Target.getTargets': { targetInfos: { type: string; url: string; targetId: string }[] };
  'Target.attachToTarget': { sessionId: string };
  'Page.getFrameTree': { frameTree: { frame: { id: string; loaderId: string } } };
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
  const sessions = new Map<string, string>();
  const worlds = new Map<string, { loaderId: string; executionContextId: number }>();
  async function evaluate(site: string, expression: string): Promise<BrowserResponse> {
    let sessionId = sessions.get(site);
    if (!sessionId) {
      const { targetInfos } = await send('Target.getTargets');
      const tabs = targetInfos.filter(target =>
        target.type === 'page' && target.url.startsWith(site + '/'));
      if (tabs.length !== 1) throw new WebFailure(`Keep exactly one signed-in tab open for ${site}.`);
      sessionId = (await send('Target.attachToTarget', { targetId: tabs[0].targetId, flatten: true })).sessionId;
      sessions.set(site, sessionId);
    }
    const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
    const { id, loaderId } = frameTree.frame;
    let world = worlds.get(sessionId);
    if (!world || world.loaderId !== loaderId) {
      const { executionContextId } = await send('Page.createIsolatedWorld', {
        frameId: id, worldName: 'AlchemyAppleWeb',
      }, sessionId);
      world = { loaderId, executionContextId };
      worlds.set(sessionId, world);
    }
    const { result, exceptionDetails } = await send('Runtime.evaluate', {
      contextId: world.executionContextId, awaitPromise: true, returnByValue: true,
      expression,
    }, sessionId);
    if (exceptionDetails || !result.value) throw new WebFailure('Apple request failed. Check sign-in before retrying.');
    return result.value;
  }
  return {
    done,
    call(path: string, method = 'GET', body?: object) {
      const args = body ? [path, method, body] : [path, method];
      return evaluate(origin, `(${request.toString()})(...${JSON.stringify(args)})`);
    },
    portal(input: PortalRequest) {
      return evaluate('https://developer.apple.com', `(${portalRequest.toString()})(${JSON.stringify(input)})`);
    },
    async close() {
      if (browser.exitCode === null && browser.signalCode === null) browser.kill();
      await done;
    },
  };
}

export type Browser = Awaited<ReturnType<typeof openBrowser>>;
