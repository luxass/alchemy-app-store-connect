import { createPrivateKey, createPublicKey, generateKeyPairSync } from "node:crypto";
import { access, constants, link, lstat, open, realpath, unlink } from "node:fs/promises";
import { dirname, isAbsolute, join, resolve } from "node:path";

import { WebFailure, type iris } from "./Iris.js";

// Only the interactive browser process knows the directory. Neither the caller nor
// a project running on the session socket can choose a destination for key bytes.
export async function keyDirectory(input: string) {
  if (!isAbsolute(input))
    throw new WebFailure("Enter the absolute path to the private key directory.");
  const path = resolve(input);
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
  for (let parent = path; parent !== dirname(parent); parent = dirname(parent)) {
    const git = await lstat(join(parent, ".git")).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT")
        throw new WebFailure("Cannot verify the private directory is outside Git.");
      return null;
    });
    if (git) throw new WebFailure("Choose a private key directory outside a Git working tree.");
  }
  await access(path, constants.W_OK | constants.X_OK).catch(() => {
    throw new WebFailure("The private key directory is not writable.");
  });
  return path;
}

// A failed validation or interrupted write must not discard a one-time response.
// Publish the synced file by hard link so a concurrent file is never overwritten.
export async function saveKey(
  directory: string,
  id: string,
  load: () => string | Promise<string>,
  individual = false,
) {
  if (!/^[a-zA-Z0-9]{1,32}$/.test(id)) throw new WebFailure("Invalid key ID.");
  const file = join(await keyDirectory(directory), `${individual ? "ApiKey" : "AuthKey"}_${id}.p8`);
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
    if (
      !/^-----BEGIN PRIVATE KEY-----\r?\n[A-Za-z0-9+/=\r\n]+\r?\n-----END PRIVATE KEY-----$/.test(
        pem,
      )
    )
      throw new WebFailure("Expected a PKCS#8 private key.");
    const key = createPrivateKey(pem);
    if (key.asymmetricKeyType !== "ec" || key.asymmetricKeyDetails?.namedCurve !== "prime256v1")
      throw new WebFailure("Expected a P-256 private key.");
    await link(pending, file);
    const parent = await open(directory, "r");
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
      created.publicKey ||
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
    if (!live?.publicKey || !pair.publicKey.equals(createPublicKey(live.publicKey)))
      throw new WebFailure("Individual key registration mismatch.");
    return id;
  } catch {
    throw new WebFailure(
      `Could not confirm individual key registration${id ? " for " + id : ""}. Keep any saved file and inspect App Store Connect before retrying.`,
    );
  }
}
