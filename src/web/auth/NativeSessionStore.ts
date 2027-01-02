import { createHash, randomUUID } from "node:crypto";
import type { Stats } from "node:fs";
import { constants, lstat, mkdir, open, realpath, rename, rmdir, unlink } from "node:fs/promises";
import { homedir } from "node:os";
import { isAbsolute, join } from "node:path";
import { performance } from "node:perf_hooks";
import { setTimeout as delay } from "node:timers/promises";
import { TextDecoder } from "node:util";

import { WebFailure, type WebAccount } from "../WebAccount.js";

const maxJarBytes = 1024 * 1024;
const maxAgeMs = 24 * 60 * 60 * 1000;
const lockTimeoutMs = 10_000;

interface NativeSessionCache {
  load(): Promise<string | undefined>;
  save(serializedJar: string): Promise<void>;
  clear(): Promise<void>;
}

// Keep filesystem paths, account identifiers and decoder input out of diagnostics.
async function cacheOperation<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (error instanceof WebFailure) throw error;
    throw new WebFailure(
      "Cannot access the native Apple session cache. Check its ownership and permissions.",
    );
  }
}

function sameEntry(left: Stats, right: Stats) {
  return left.dev === right.dev && left.ino === right.ino;
}

async function privateDirectory(path: string) {
  const entry = await lstat(path);
  if (
    !entry.isDirectory() ||
    entry.uid !== process.getuid?.() ||
    (entry.mode & 0o7777) !== 0o700 ||
    (await realpath(path)) !== path
  ) {
    throw new WebFailure(
      "Use a native Apple session directory you own with mode 0700 and no symlinks.",
    );
  }
  return entry;
}

async function createDirectory(path: string) {
  try {
    await mkdir(path, { mode: 0o700 });
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") return false;
    throw error;
  }
}

function sessionKey(account: WebAccount) {
  if (process.platform !== "darwin" && process.platform !== "linux") {
    throw new WebFailure("Native Apple sessions require macOS or Linux.");
  }
  const email = account.account.trim().toLowerCase();
  if (!email || !Number.isSafeInteger(account.providerId) || account.providerId <= 0) {
    throw new WebFailure("Select an Apple account and provider.");
  }
  return createHash("sha256")
    .update(JSON.stringify([email, account.providerId]))
    .digest("hex");
}

async function acquireSession(account: WebAccount) {
  const key = sessionKey(account);
  const home = homedir();
  const owner = await lstat(home);
  if (
    !isAbsolute(home) ||
    !owner.isDirectory() ||
    owner.uid !== process.getuid?.() ||
    (owner.mode & 0o022) !== 0 ||
    (await realpath(home)) !== home
  ) {
    throw new WebFailure(
      "Use a home directory you own without symlinks or write access for other users.",
    );
  }
  const root = join(home, ".alchemy-apple-native");
  await createDirectory(root);
  const directory = await privateDirectory(root);
  const lock = join(root, `${key}.lock`);
  const file = join(root, `${key}.jar`);
  const deadline = performance.now() + lockTimeoutMs;
  while (!(await createDirectory(lock))) {
    if (performance.now() >= deadline) {
      throw new WebFailure(
        "Native Apple session is busy. Retry later. Remove stale .lock directories in ~/.alchemy-apple-native only after all native Apple commands have stopped.",
      );
    }
    await delay(100);
  }
  try {
    const held = await privateDirectory(lock);
    const verifyLock = async () => {
      if (
        !sameEntry(directory, await privateDirectory(root)) ||
        !sameEntry(held, await privateDirectory(lock))
      ) {
        throw new WebFailure("The native Apple session lock changed. Retry the command.");
      }
    };
    return { file, lock, verifyLock };
  } catch (error) {
    await rmdir(lock);
    throw error;
  }
}

function verifyJarFile(entry: Stats) {
  if (
    !entry.isFile() ||
    entry.uid !== process.getuid?.() ||
    entry.nlink !== 1 ||
    (entry.mode & 0o7777) !== 0o600
  ) {
    throw new WebFailure(
      "Expected a private native Apple session file you own with mode 0600 and no links.",
    );
  }
}

async function inspectJar(file: string) {
  const entry = await lstat(file).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (entry) verifyJarFile(entry);
  return entry;
}

async function loadJar(file: string) {
  const entry = await inspectJar(file);
  if (!entry) return null;
  const handle = await open(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const info = await handle.stat();
    verifyJarFile(info);
    if (!sameEntry(entry, info)) throw new WebFailure("The native Apple session file changed.");
    const age = Date.now() - Math.floor(info.mtimeMs);
    if (age < 0 || age >= maxAgeMs || info.size === 0 || info.size > maxJarBytes) return null;
    // Bound the read even if the file grows after stat.
    const bytes = Buffer.alloc(info.size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await handle.read(bytes, offset, bytes.length - offset, offset);
      if (!bytesRead) break;
      offset += bytesRead;
    }
    if (offset !== info.size) return null;
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, offset));
  } finally {
    await handle.close();
  }
}

async function saveJar(file: string, lock: string, serializedJar: string) {
  if (
    typeof serializedJar !== "string" ||
    !serializedJar.trim() ||
    Buffer.byteLength(serializedJar) > maxJarBytes
  ) {
    throw new WebFailure("The native Apple session jar must be nonempty and at most 1 MiB.");
  }
  const previous = await inspectJar(file);
  const pending = join(lock, `${randomUUID()}.tmp`);
  const handle = await open(pending, "wx", 0o600);
  let published = false;
  try {
    try {
      const created = await handle.stat();
      verifyJarFile(created);
      await handle.writeFile(serializedJar);
      await handle.sync();
      const source = await inspectJar(pending);
      const current = await inspectJar(file);
      const changed = previous && current ? !sameEntry(previous, current) : previous !== current;
      if (!source || !sameEntry(created, source) || changed) {
        throw new WebFailure("The native Apple session file changed. Retry the command.");
      }
      await rename(pending, file);
      published = true;
    } finally {
      await handle.close();
    }
  } finally {
    if (!published) await unlink(pending);
  }
}

// A failed operation must not prevent later session work from running.
export function sessionQueue() {
  let pending = Promise.resolve();
  return {
    enqueue<T>(operation: () => Promise<T>) {
      const result = pending.then(operation);
      pending = result.then(
        () => {},
        () => {},
      );
      return result;
    },
    drain: () => pending,
  };
}

/**
 * Hold the account/provider lock across session validation, use and refresh.
 * Pass only the application jar serializer's output, never login credentials.
 * The caller owns deserialization and must verify the live account before reuse.
 */
export async function withNativeSession<T>(
  account: WebAccount,
  run: (cache: NativeSessionCache) => Promise<T>,
): Promise<T> {
  const { file, lock, verifyLock } = await cacheOperation(() => acquireSession(account));
  let active = true;
  const queue = sessionQueue();

  // Drain even concurrent cache calls before releasing the cross-process lock.
  function enqueue<R>(operation: () => Promise<R>): Promise<R> {
    if (!active) return Promise.reject(new WebFailure("The native Apple session cache is closed."));
    return queue.enqueue(() =>
      cacheOperation(async () => {
        await verifyLock();
        return operation();
      }),
    );
  }

  try {
    return await run({
      load: () => enqueue(async () => (await loadJar(file)) ?? undefined),
      save: (serializedJar) => enqueue(() => saveJar(file, lock, serializedJar)),
      clear: () =>
        enqueue(async () => {
          if (await inspectJar(file)) await unlink(file);
        }),
    });
  } finally {
    active = false;
    await queue.drain();
    await cacheOperation(async () => {
      await verifyLock();
      await rmdir(lock);
    });
  }
}
