import { spawnSync } from 'node:child_process';
import { createPrivateKey, generateKeyPairSync, randomUUID } from 'node:crypto';
import { constants, openSync, closeSync, fstatSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';

export type AppleKeyBootstrap = { vault: string } & (
  | { mode: 'plan' | 'import' | 'verify'; title: string; file: string }
  | { mode: 'test'; file?: string }
);

// Keep CLI output, including error text and document bytes, out of diagnostics.
function op(args: string[], input?: Buffer): Buffer {
  const result = spawnSync('op', args, {
    input, stdio: ['pipe', 'pipe', 'pipe'], timeout: 90_000, maxBuffer: 8 * 1024 * 1024,
  });
  if (result.status !== 0 || result.error) {
    throw new Error(`op ${args[0]} ${args[1]} failed. Check your 1Password sign-in and vault access.`);
  }
  return result.stdout;
}

function metadata(args: string[], input?: Buffer): unknown {
  const output = op([...args, '--format', 'json'], input);
  try {
    return JSON.parse(output.toString());
  } catch {
    throw new Error('Invalid 1Password metadata.');
  } finally {
    output.fill(0);
  }
}

function itemId(item: unknown): string {
  if (!item || typeof item !== 'object' || !('id' in item) || typeof item.id !== 'string'
    || !/^[a-zA-Z0-9][a-zA-Z0-9_-]+$/.test(item.id)) throw new Error('Missing 1Password item ID.');
  return item.id;
}

function readKey(path: string) {
  const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.size > 16384) throw new Error('Expected a small regular .p8 file.');
    const bytes = readFileSync(fd);
    try {
      if (!/^-----BEGIN PRIVATE KEY-----\r?\n[A-Za-z0-9+/=\r\n]+-----END PRIVATE KEY-----\s*$/.test(bytes.toString('ascii'))
        || createPrivateKey(bytes).asymmetricKeyDetails?.namedCurve !== 'prime256v1') {
        throw new Error();
      }
      return bytes;
    } catch {
      bytes.fill(0);
      throw new Error('Expected a single unencrypted P-256 PKCS#8 private key.');
    }
  } finally {
    closeSync(fd);
  }
}

function createDocument(vault: string, title: string, filename: string, key: Buffer, existing: Set<string>) {
  try {
    const item = metadata([
      'document', 'create', '-', '--file-name', filename, '--title', title, '--vault', vault,
    ], key);
    const id = itemId(item);
    if (existing.has(id)) throw new Error('Not a new item.');
    return id;
  } catch {
    // Never retry a write or clean up by title after a lost response.
    throw new Error(`Creation uncertain. Check 1Password for “${title}” before retrying. No cleanup attempted.`);
  }
}

function archiveTestDocument(vault: string, id: string) {
  try {
    op(['item', 'delete', id, '--vault', vault, '--archive']);
  } catch {
    throw new Error(`Test cleanup failed. Check and archive document ${id} manually.`);
  }
}

function verify(id: string, vault: string, key: Buffer) {
  const stored = op(['document', 'get', id, '--vault', vault]);
  try {
    if (!stored.equals(key)) throw new Error(`Document ${id} does not match the selected key.`);
  } finally {
    stored.fill(0);
  }
}

/** Local only. Never invoke from an Alchemy resource, plan or automated retry. */
export async function bootstrapAppleKey(options: AppleKeyBootstrap) {
  if (process.env.CI || process.env.GITHUB_ACTIONS) throw new Error('Apple key bootstrap is local only.');
  const { vault, mode, file } = options;
  if (!['plan', 'verify', 'import', 'test'].includes(mode)) throw new Error('Unknown bootstrap mode.');
  const title = options.mode === 'test' ? `Apple bootstrap test ${randomUUID()}` : options.title;
  if (![title, vault].every(value => value?.trim() && !value.startsWith('-') && !/[\r\n]/.test(value))) {
    throw new Error('Specify a 1Password vault and document title.');
  }
  if ((!file && mode !== 'test') || (file && !file.endsWith('.p8'))) throw new Error('Select a .p8 file.');
  const key = file ? readKey(file) : Buffer.from(generateKeyPairSync('ec', { namedCurve: 'prime256v1' })
    .privateKey.export({ type: 'pkcs8', format: 'pem' }));
  try {
    const items = metadata(['item', 'list', '--vault', vault]);
    if (!Array.isArray(items)) throw new Error('Invalid 1Password item list.');
    const existing = new Set(items.map(itemId));
    const matches = items.filter(item => item.title === title);
    if (mode === 'verify') {
      if (matches.length !== 1) throw new Error('Expected exactly one document with this title.');
      const id = itemId(matches[0]);
      verify(id, vault, key);
      return { status: 'verified', itemId: id } as const;
    }
    if (matches.length) throw new Error('Title already exists. Use verify or choose another title.');
    if (mode === 'plan') return { status: 'ready' } as const;

    const id = createDocument(vault, title, file ? basename(file) : 'sample.p8', key, existing);
    try {
      verify(id, vault, key);
    } catch {
      throw new Error(`Could not verify document ${id}. Keep the source file and check 1Password.`);
    } finally {
      if (mode === 'test') archiveTestDocument(vault, id);
    }
    return { status: mode === 'test' ? 'archived' : 'verified', itemId: id } as const;
  } finally {
    key.fill(0);
  }
}
