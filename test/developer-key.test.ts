import { mkdtemp, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, onTestFinished, test, vi } from "vitest";

import type { AppleTransport } from "../src/web/browser/Browser.js";
import { destroyDeveloperKey } from "../src/web/keys/DestroyDeveloperKey.js";
import type { DeveloperKeyProps } from "../src/web/keys/Keys.js";

const account = { account: "admin@example.test", providerId: 7 };
const teamId = "AAAAAAAAAA";
const id = "TESTKEY";

function portal(props: DeveloperKeyProps) {
  const service = {
    id: props.kind === "signInKey" ? "APPLE_ID_AUTH_KEY_CONFIGURATION" : "U27F4V844T",
    scope: "topic",
    environment: "sandbox",
    configurations: [{ type: "bundle", id: "123" }],
  };
  const key = { keyName: props.name, keyId: id, canRevoke: true, services: [service] };
  const state = { key, service, present: true, teamId, revoke: true, writes: 0 };
  const transport: AppleTransport = {
    call: () => Promise.resolve({ status: 200, result: account }),
    portal({ path, body, read }) {
      if (path.endsWith("listTeams.action"))
        return Promise.resolve({
          status: 200,
          result: { teams: [{ teamId: state.teamId, name: "Team" }] },
        });
      if (!read) {
        expect(path).toMatch(/\/key\/revoke$/u);
        expect(new URLSearchParams(body).get("keyId")).toBe(id);
        state.writes++;
        state.present = !state.revoke;
      }
      return Promise.resolve({
        status: 200,
        result: { resultCode: 0, keys: state.present ? [key] : [] },
      });
    },
    agreementDocument: () => {
      throw new Error("Unexpected agreement");
    },
  };
  return { state, transport };
}

async function fixture(props: DeveloperKeyProps) {
  const directory = await mkdtemp(join(await realpath(tmpdir()), "apple-key-"));
  onTestFinished(() => rm(directory, { recursive: true, force: true }));
  const savedPath = join(directory, `AuthKey_${id}.p8`);
  await writeFile(savedPath, "fixture", { mode: 0o600 });
  const { state, transport } = portal(props);
  const confirm = vi.fn<() => Promise<string>>().mockResolvedValue(`REVOKE ${id}`);
  const destroy = () =>
    destroyDeveloperKey(
      transport,
      account,
      teamId,
      { operation: "destroyDeveloperKey", props, id, directory, savedPath },
      confirm,
      new AbortController().signal,
    );
  return { state, confirm, destroy, savedPath };
}

const inputs: DeveloperKeyProps[] = [
  { kind: "signInKey", name: "Example", bundleId: "123" },
  { kind: "apnsKey", name: "Example", environment: "sandbox", bundleIds: ["123"] },
];

describe.each(inputs)("$kind removal", (props) => {
  test("revokes once, then removes only the managed file", async () => {
    const { state, confirm, destroy, savedPath } = await fixture(props);
    await destroy();
    await destroy();
    expect(state.writes).toBe(1);
    expect(confirm).toHaveBeenCalledOnce();
    await expect(readFile(savedPath)).rejects.toMatchObject({ code: "ENOENT" });
  });

  test("an already absent key requires separate unlink confirmation", async () => {
    const { state, confirm, destroy, savedPath } = await fixture(props);
    state.present = false;
    await expect(destroy()).rejects.toThrow("not confirmed");
    confirm.mockResolvedValue(`UNLINK ${id}`);
    await destroy();
    expect(state.writes).toBe(0);
    await expect(readFile(savedPath)).rejects.toMatchObject({ code: "ENOENT" });
  });

  test.each(["team", "scope", "name", "identity", "confirmation"])(
    "rejects a changed %s",
    async (change) => {
      const { state, confirm, destroy, savedPath } = await fixture(props);
      if (change === "team") state.teamId = "BBBBBBBBBB";
      if (change === "scope") state.service.configurations = [{ type: "bundle", id: "999" }];
      if (change === "name") state.key.keyName = "Other";
      if (change === "identity") state.key.keyId = "OTHER";
      if (change === "confirmation") confirm.mockResolvedValue("yes");
      await expect(destroy()).rejects.toThrow();
      expect(state.writes).toBe(0);
      expect(await readFile(savedPath, "utf8")).toBe("fixture");
    },
  );
});

describe.each(inputs)("$kind file safety", (props) => {
  test("keeps the file if the key is still listed after revocation", async () => {
    const { state, destroy, savedPath } = await fixture(props);
    state.revoke = false;
    await expect(destroy()).rejects.toThrow("Could not confirm");
    expect(state.writes).toBe(1);
    expect(await readFile(savedPath, "utf8")).toBe("fixture");
  });

  test("never unlinks a replacement file", async () => {
    const { confirm, destroy, savedPath } = await fixture(props);
    confirm.mockImplementation(async () => {
      await rename(savedPath, savedPath + ".original");
      await writeFile(savedPath, "other", { mode: 0o600 });
      return `REVOKE ${id}`;
    });
    await expect(destroy()).rejects.toThrow("remaining private file");
    expect(await readFile(savedPath, "utf8")).toBe("other");
  });
});
