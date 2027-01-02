import { createPrivateKey, createPublicKey, generateKeyPairSync } from "node:crypto";
import { access, constants, link, lstat, mkdir, open, realpath, unlink } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, resolve } from "node:path";

import { WebFailure, type iris } from "../Iris.js";

export function normalizeKeyDirectory(input: string) {
  if (typeof input !== "string" || /\p{Cc}/u.test(input))
    throw new WebFailure("Invalid private key directory.");
  const path = input === "~" || input.startsWith("~/") ? join(homedir(), input.slice(1)) : input;
  if (!isAbsolute(path))
    throw new WebFailure("Enter the absolute path to the private key directory.");
  return resolve(path);
}

function inspectPath(path: string) {
  return lstat(path).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw new WebFailure("Cannot verify the private key directory.");
  });
}

export async function keyDirectory(input: string, { create = false } = {}): Promise<string> {
  const path = normalizeKeyDirectory(input);
  const ancestors = [path];
  for (let parent = path; parent !== dirname(parent); parent = dirname(parent)) {
    ancestors.push(dirname(parent));
  }
  for (const parent of ancestors.toReversed()) {
    const entry = await inspectPath(parent);
    if (entry && !entry.isDirectory()) throw new WebFailure("Use a directory without symlinks.");
    if (await inspectPath(join(parent, ".git")))
      throw new WebFailure("Choose a private key directory outside a Git working tree.");
  }
  if (create) {
    await mkdir(path, { recursive: true, mode: 0o700 });
    return keyDirectory(path);
  }
  const info = await lstat(path).catch(() => null);
  if (
    !info ||
    !info.isDirectory() ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o077) !== 0 ||
    (await realpath(path)) !== path
  ) {
    throw new WebFailure(
      "Use an existing absolute directory you own with mode 0700, without symlinks.",
    );
  }
  await access(path, constants.W_OK | constants.X_OK).catch(() => {
    throw new WebFailure("The private key directory is not writable.");
  });
  return path;
}

function keyFilePath(directory: string, id: string, individual: boolean) {
  if (!/^[a-zA-Z0-9]{1,32}$/u.test(id)) throw new WebFailure("Invalid key ID.");
  return join(directory, `${individual ? "ApiKey" : "AuthKey"}_${id}.p8`);
}

// Resource refresh checks metadata only. Never read private bytes into the stack.
async function inspectManagedKey(directory: string, id: string, individual: boolean) {
  const file = keyFilePath(await keyDirectory(directory), id, individual);
  const info = await inspectPath(file);
  if (
    info?.isFile() !== true ||
    info.uid !== process.getuid?.() ||
    (info.mode & 0o777) !== 0o600 ||
    info.size === 0 ||
    info.nlink !== 1
  )
    throw new WebFailure("Missing or unsafe private key file.");
  return { file, info };
}

export async function verifyKeyFile(directory: string, id: string, individual: boolean) {
  const { file } = await inspectManagedKey(directory, id, individual);
  return file;
}

// Only remove the exact managed file inspected before interactive confirmation.
export async function prepareKeyRemoval(directory: string, id: string, savedPath: string) {
  const path = keyFilePath(normalizeKeyDirectory(directory), id, false);
  if (path !== savedPath) throw new WebFailure("Managed private key destination changed.");
  const entry = await inspectPath(path);
  if (!entry) return entry;
  const { info: original } = await inspectManagedKey(directory, id, false);
  return async () => {
    const { info: current } = await inspectManagedKey(directory, id, false);
    if (
      original.dev !== current.dev ||
      original.ino !== current.ino ||
      original.ctimeMs !== current.ctimeMs
    )
      throw new WebFailure("Private key file changed during revocation. Check the file manually.");
    await unlink(path);
  };
}

function validatePrivateKey(pem: string) {
  if (
    !/^-----BEGIN PRIVATE KEY-----\r?\n[A-Za-z0-9+/=\r\n]+\r?\n-----END PRIVATE KEY-----$/u.test(
      pem,
    )
  )
    throw new WebFailure("Expected a PKCS#8 private key.");
  const key = createPrivateKey(pem);
  if (key.asymmetricKeyType !== "ec" || key.asymmetricKeyDetails?.namedCurve !== "prime256v1")
    throw new WebFailure("Expected a P-256 private key.");
}

// A failed validation or interrupted write must not discard a one-time response.
// Publish the synced file by hard link so a concurrent file is never overwritten.
export async function saveKey(
  directory: string,
  id: string,
  load: () => string | Promise<string>,
  individual = false,
) {
  const path = await keyDirectory(directory);
  const file = keyFilePath(path, id, individual);
  const pending = file + ".pending";
  const exists = await lstat(file).then(
    () => true,
    (error: NodeJS.ErrnoException) => error.code !== "ENOENT",
  );
  if (exists) throw new WebFailure(`Cannot reserve the file for ${id}. Check for an existing key.`);
  const handle = await open(pending, "wx", 0o600).catch(() => {
    throw new WebFailure(
      `Cannot reserve the file for ${id}. No key was downloaded or overwritten.`,
    );
  });
  let writing = false;
  try {
    const pem = (await load()).trim();
    writing = true;
    await handle.writeFile(pem + "\n");
    await handle.sync();
    validatePrivateKey(pem);
    await link(pending, file);
    const parent = await open(path, "r");
    try {
      await parent.sync();
      await unlink(pending);
    } finally {
      await parent.close();
    }
  } catch (error) {
    if (!writing) {
      await unlink(pending).catch(() => {});
      if (error instanceof WebFailure) throw error;
    }
    throw new WebFailure(
      `Could not verify or save key ${id}. Check Apple and keep any .pending file private for recovery. Do not use it as a verified key.`,
    );
  } finally {
    await handle.close();
  }
}

export async function createIndividualKey(
  api: ReturnType<typeof iris>,
  userId: string,
  directory: string,
) {
  const before = await api.individualKeys(userId);
  if (before.some((key) => key.isActive))
    throw new WebFailure("This user already has an active individual API key.");
  const pair = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  let id: string | undefined;
  try {
    await api.reserveIndividualKey();
    const after = await api.individualKeys(userId);
    const active = after.filter((key) => key.isActive);
    const created = active[0];
    if (
      active.length !== 1 ||
      !created ||
      (created.publicKey ?? "") !== "" ||
      before.some((key) => key.id === created.id)
    )
      throw new WebFailure("Ambiguous individual key reservation.");
    id = created.id;
    // Apple receives only the public half, and only after the private half is durable.
    await saveKey(
      directory,
      id,
      () => pair.privateKey.export({ format: "pem", type: "pkcs8" }).toString(),
      true,
    );
    await api.updateIndividualKey(id, {
      publicKey: pair.publicKey.export({ format: "pem", type: "spki" }).toString(),
    });
    const live = (await api.individualKeys(userId)).find((key) => key.id === id && key.isActive);
    if (
      !live ||
      live.publicKey == null ||
      live.publicKey === "" ||
      !pair.publicKey.equals(createPublicKey(live.publicKey))
    )
      throw new WebFailure("Individual key registration mismatch.");
    return id;
  } catch {
    throw new WebFailure(
      `Could not confirm individual key registration${id === undefined ? "" : " for " + id}. Keep any saved file and inspect App Store Connect before retrying.`,
    );
  }
}
