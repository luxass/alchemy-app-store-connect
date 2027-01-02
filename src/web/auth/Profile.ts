import { lstat, mkdir, mkdtemp, readFile, rename, rm, rmdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

import { WebFailure } from "../WebAccount.js";

// Chromium owns all session data. Never read or copy files from inside the profile.
const root = join(homedir(), ".alchemy-apple-web");
const profile = join(root, "profile");
const lock = join(root, "in-use");
const marker = "alchemy-apple-web-profile-v1\n";

async function privateDirectory(path: string) {
  const stat = await lstat(path).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!stat) return false;
  if (!stat.isDirectory() || stat.uid !== process.getuid?.() || stat.mode & 0o077) {
    throw new WebFailure(
      "Expected a private, user-owned Apple web directory. Refusing to use this profile.",
    );
  }
  return true;
}

async function profileExists() {
  if (!(await privateDirectory(root))) return false;
  const tag = join(root, "owner");
  const stat = await lstat(tag).catch(() => null);
  if (
    stat?.isFile() !== true ||
    stat.uid !== process.getuid?.() ||
    stat.size !== marker.length ||
    (await readFile(tag, "utf8")) !== marker
  ) {
    throw new WebFailure(
      "Unrecognized Apple web profile directory. Refusing to open or remove it.",
    );
  }
  return privateDirectory(profile);
}

export async function profileStatus() {
  if (!(await profileExists())) return "No saved browser profile.";
  return (await privateDirectory(lock))
    ? "Saved browser profile locked."
    : "Saved browser profile available.";
}

async function acquireLock() {
  try {
    await mkdir(lock, { mode: 0o700 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      throw new WebFailure(
        "Saved profile locked. Close the other login first. After a crash, check that Chrome and apple-web have stopped before removing the empty ~/.alchemy-apple-web/in-use directory.",
      );
    }
    throw error;
  }
  return () => rmdir(lock);
}

export async function openSavedProfile() {
  if (!(await privateDirectory(root))) {
    const staging = await mkdtemp(root + "-");
    try {
      await writeFile(join(staging, "owner"), marker, { mode: 0o600, flag: "wx" });
      await rename(staging, root);
    } catch (error) {
      await rm(staging, { recursive: true, force: true });
      throw error;
    }
  }
  await profileExists();
  const release = await acquireLock();
  try {
    if (!(await privateDirectory(profile))) await mkdir(profile, { mode: 0o700 });
    return { profile, release };
  } catch (error) {
    await release();
    throw error;
  }
}

export async function clearSavedProfile() {
  if (!(await profileExists())) return;
  const release = await acquireLock();
  try {
    if (await profileExists()) await rm(profile, { recursive: true, maxRetries: 3 });
  } finally {
    await release();
  }
}
