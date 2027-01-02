import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import type { Readable, Writable } from "node:stream";
import { StringDecoder } from "node:string_decoder";

import { WebFailure } from "../WebAccount.js";

export interface BrowserResponse {
  status: number;
  result?: unknown;
  diagnostic?: object;
  code?: number;
}
interface BrowserCommands {
  "Target.getTargets": { targetInfos: { type: string; url: string; targetId: string }[] };
  "Target.attachToTarget": { sessionId: string };
  "Page.getFrameTree": { frameTree: { frame: { id: string; loaderId: string } } };
  "Page.createIsolatedWorld": { executionContextId: number };
  "Runtime.evaluate": { result: { value?: BrowserResponse }; exceptionDetails?: unknown };
}

function executable() {
  const path =
    process.env.APPLE_WEB_BROWSER ??
    [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/usr/bin/google-chrome",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
    ].find((candidate) => existsSync(candidate));
  if (path === undefined || !path.startsWith("/") || !existsSync(path)) {
    throw new WebFailure("Set APPLE_WEB_BROWSER to the absolute path of Chrome or Chromium.");
  }
  return path;
}

function launchBrowser(profile: string, persistent: boolean, origin: string) {
  // Dedicated profiles and inherited pipes only. Never attach to a user's browser.
  const env = Object.fromEntries(
    [
      "HOME",
      "PATH",
      "LANG",
      "DISPLAY",
      "WAYLAND_DISPLAY",
      "XDG_RUNTIME_DIR",
      "XAUTHORITY",
      "DBUS_SESSION_BUS_ADDRESS",
      "TMPDIR",
      "USER",
      "LOGNAME",
      "HTTPS_PROXY",
      "HTTP_PROXY",
      "NO_PROXY",
    ].map((name) => [name, process.env[name]]),
  );
  return spawn(
    executable(),
    [
      `--user-data-dir=${profile}`,
      "--remote-debugging-pipe",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-sync",
      "--disable-extensions",
      ...(persistent ? [] : ["--incognito"]),
      origin,
    ],
    { env, stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
  );
}

type Pending = Map<number, (message?: { result?: unknown }) => void>;

function readFrames(output: Readable, pending: Pending, disconnect: () => void) {
  const decoder = new StringDecoder();
  let buffer = "";
  output.on("data", (chunk: Buffer) => {
    buffer += decoder.write(chunk);
    let end;
    while ((end = buffer.indexOf("\0")) !== -1) {
      const frame = buffer.slice(0, end);
      buffer = buffer.slice(end + 1);
      try {
        const message = JSON.parse(frame) as { id: number; result?: unknown };
        pending.get(message.id)?.(message);
      } catch {
        disconnect();
      }
    }
  });
}

function commandPipe(browser: ReturnType<typeof launchBrowser>) {
  const input = browser.stdio[3] as Writable;
  const output = browser.stdio[4] as Readable;
  const pending: Pending = new Map();
  let sequence = 0;
  let closed = false;
  function disconnect() {
    closed = true;
    for (const complete of pending.values()) complete();
  }
  browser.on("error", disconnect);
  input.on("error", disconnect);
  output.on("error", disconnect);
  output.on("close", disconnect);
  readFrames(output, pending, disconnect);
  return function send<K extends keyof BrowserCommands>(
    method: K,
    params: object = {},
    sessionId?: string,
  ) {
    return new Promise<BrowserCommands[K]>((resolve, reject) => {
      if (closed) throw new WebFailure("Apple login window closed.");
      const id = ++sequence;
      const timeout = setTimeout(() => {
        pending.get(id)?.();
      }, 30_000);
      pending.set(id, (message) => {
        clearTimeout(timeout);
        pending.delete(id);
        const received = Boolean(message?.result);
        if (received) resolve(message?.result as BrowserCommands[K]);
        else
          reject(
            new WebFailure("Cannot reach the Apple tab. Check the browser and sign in again."),
          );
      });
      input.write(JSON.stringify({ id, method, params, sessionId }) + "\0");
    });
  };
}

function tabContext(send: ReturnType<typeof commandPipe>) {
  const sessions = new Map<string, string>();
  const worlds = new Map<string, { loaderId: string; executionContextId: number }>();
  return async (site: string) => {
    // Re-resolve the tab after login. Never replay a request.
    const { targetInfos } = await send("Target.getTargets");
    const tabs = targetInfos.filter(
      (target) => target.type === "page" && target.url.startsWith(site + "/"),
    );
    if (tabs.length !== 1) throw new WebFailure(`Keep exactly one signed-in tab open for ${site}.`);
    const { targetId } = tabs[0]!;
    let sessionId = sessions.get(targetId);
    if (sessionId === undefined || sessionId === "") {
      sessionId = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
      sessions.set(targetId, sessionId);
    }
    const { frameTree } = await send("Page.getFrameTree", {}, sessionId);
    const { id, loaderId } = frameTree.frame;
    let world = worlds.get(sessionId);
    if (!world || world.loaderId !== loaderId) {
      const { executionContextId } = await send(
        "Page.createIsolatedWorld",
        { frameId: id, worldName: "AlchemyAppleWeb" },
        sessionId,
      );
      world = { loaderId, executionContextId };
      worlds.set(sessionId, world);
    }
    return { sessionId, contextId: world.executionContextId };
  };
}

export function openDevToolsPipe(profile: string, persistent: boolean, origin: string) {
  const browser = launchBrowser(profile, persistent, origin);
  const done = new Promise<void>((resolve) => {
    browser.once("close", () => {
      resolve();
    });
  });
  const send = commandPipe(browser);
  const context = tabContext(send);
  return {
    done,
    async evaluate(this: void, site: string, expression: string): Promise<BrowserResponse> {
      const { sessionId, contextId } = await context(site);
      const { result, exceptionDetails } = await send(
        "Runtime.evaluate",
        { contextId, awaitPromise: true, returnByValue: true, expression },
        sessionId,
      );
      if (Boolean(exceptionDetails) || !result.value)
        throw new WebFailure("Apple request failed. Check sign-in before retrying.");
      return result.value;
    },
    async close(this: void) {
      if (browser.exitCode === null && browser.signalCode === null) browser.kill();
      await done;
    },
  };
}
