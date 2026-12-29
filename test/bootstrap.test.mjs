import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { inspect } from 'node:util';
import { bootstrapAppleKey } from '@luxass/alchemy-app-store-connect/bootstrap';

const filename = 'AuthKey_XXXXXXXXXX.p8';
const title = 'Test key';
const list = ['item', 'list', '--vault', 'Test', '--format', 'json'];
const create = ['document', 'create', '-', '--file-name', filename, '--title', title, '--vault', 'Test', '--format', 'json'];
const get = id => ['document', 'get', id, '--vault', 'Test'];

function generateKey() {
  return generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey
    .export({ format: 'pem', type: 'pkcs8' });
}

// Runs in a separate Node process as the only executable on PATH.
function fakeOp() {
  const { appendFileSync, readFileSync, writeFileSync } = require('node:fs');
  process.chdir(__dirname);
  const args = process.argv.slice(2);
  appendFileSync('calls', JSON.stringify(args) + '\n');
  const command = args.slice(0, 2).join(' ');
  if (command === process.env.FAIL_COMMAND) {
    console.log('private-stdout-marker');
    console.error('private-stderr-marker');
    process.exitCode = 1;
  } else if (command === 'item list') {
    process.stdout.write(readFileSync('items'));
  } else if (command === 'document create') {
    writeFileSync('document', readFileSync(0));
    console.log(JSON.stringify({ id: process.env.CREATED_ID || 'created-id' }));
  } else if (command === 'document get') {
    process.stdout.write(readFileSync('document'));
  } else if (command !== 'item delete') {
    process.exitCode = 2;
  }
}

function setup(t, items = []) {
  const dir = mkdtempSync(join(homedir(), '.bootstrap-test-'));
  const env = process.env;
  process.env = { HOME: dir, PATH: dir };
  const file = join(dir, filename);
  const key = generateKey();
  t.after(() => {
    process.env = env;
    try {
      assert.ok(readFileSync(file, 'utf8') === key, 'source key must remain unchanged');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
  writeFileSync(file, key, { mode: 0o600 });
  writeFileSync(join(dir, 'op'), `#!${process.execPath}\n(${fakeOp})();\n`, { mode: 0o700 });
  writeFileSync(join(dir, 'items'), JSON.stringify(items));
  writeFileSync(join(dir, 'calls'), '');
  return {
    key,
    document: join(dir, 'document'),
    calls: () => readFileSync(join(dir, 'calls'), 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line)),
    run: async mode => bootstrapAppleKey({ mode, file, vault: 'Test', title }),
  };
}

test('rejects malformed PKCS#8 before vault access', async t => {
  const { calls, document } = setup(t);
  const file = document + '.p8';
  writeFileSync(file, 'not a private key');
  await assert.rejects(bootstrapAppleKey({ mode: 'import', file, vault: 'Test', title }), /PKCS#8/);
  assert.deepEqual(calls(), []);
});

test('plan checks the vault without writing a document', async t => {
  const { run, calls } = setup(t);
  assert.deepEqual(await run('plan'), { status: 'ready' });
  assert.deepEqual(calls(), [list]);
});

test('import sends the exact key on stdin and verifies the returned document ID', async t => {
  const { run, calls, document, key } = setup(t, [{ id: 'other-id', title: 'Other key' }]);
  assert.deepEqual(await run('import'), { status: 'verified', itemId: 'created-id' });
  assert.deepEqual(calls(), [list, create, get('created-id')]);
  assert.ok(readFileSync(document).equals(Buffer.from(key)), 'stdin must match the source bytes');
});

const existing = { id: 'existing-id', title };
const archive = ['item', 'delete', 'created-id', '--vault', 'Test', '--archive'];

test('temporary imports use unique names and archive only the created ID', async t => {
  const { calls } = setup(t, [existing]);
  const result = await bootstrapAppleKey({ mode: 'test', vault: 'Test' });
  assert.equal(result.status, 'archived');
  assert.match(calls()[1][6], /^Apple bootstrap test [0-9a-f-]+$/);
  assert.deepEqual(calls().slice(2), [get('created-id'), archive]);
});

test('temporary import archives its document even when verification fails', async t => {
  const { run, calls } = setup(t, [existing]);
  process.env.FAIL_COMMAND = 'document get';
  await assert.rejects(run('test'), /verify/);
  assert.deepEqual(calls().at(-1), archive);
});

test('an uncertain create never archives by title or touches a pre-existing ID', async t => {
  const { run, calls } = setup(t, [existing]);
  process.env.CREATED_ID = existing.id;
  await assert.rejects(run('test'), /uncertain/);
  assert.equal(calls().length, 2);
});

test('archive failure reports the exact item for manual cleanup', async t => {
  const { run, calls } = setup(t);
  process.env.FAIL_COMMAND = 'item delete';
  await assert.rejects(run('test'), /cleanup failed.*created-id/);
  assert.deepEqual(calls().at(-1), archive);
});

test('verify reads the matching title by ID without creating a document', async t => {
  const { run, calls, document, key } = setup(t, [{ id: 'other-id', title: 'Other key' }, existing]);
  writeFileSync(document, key);
  assert.deepEqual(await run('verify'), { status: 'verified', itemId: existing.id });
  assert.deepEqual(calls(), [list, get(existing.id)]);
});

test('import refuses to create a duplicate title', async t => {
  const { run, calls } = setup(t, [existing]);
  await assert.rejects(run('import'));
  assert.deepEqual(calls(), [list]);
});

test('verify refuses ambiguous titles before reading either document', async t => {
  const { run, calls } = setup(t, [existing, { id: 'duplicate-id', title }]);
  await assert.rejects(run('verify'));
  assert.deepEqual(calls(), [list]);
});

test('verify rejects a different P-256 key without exposing either key', async t => {
  const { run, calls, document, key } = setup(t, [existing]);
  const otherKey = generateKey();
  writeFileSync(document, otherKey);
  await assert.rejects(run('verify'), error => {
    const output = inspect(error, { depth: null });
    assert.ok(!output.includes('BEGIN PRIVATE KEY'));
    for (const pem of [key, otherKey]) assert.ok(!output.includes(pem.split('\n')[2]));
    return true;
  });
  assert.deepEqual(calls(), [list, get(existing.id)]);
});

for (const [command, expected] of [
  ['item list', [list]],
  ['document create', [list, create]],
  ['document get', [list, create, get('created-id')]],
]) {
  test(`import does not expose stdout or stderr when op ${command} fails`, async t => {
    const { run, calls } = setup(t);
    process.env.FAIL_COMMAND = command;
    await assert.rejects(run('import'), error => {
      assert.doesNotMatch(inspect(error, { depth: null }), /private-(stdout|stderr)-marker/);
      return true;
    });
    assert.deepEqual(calls(), expected);
  });
}

for (const flag of ['CI', 'GITHUB_ACTIONS']) {
  test(`${flag}=true blocks bootstrap before invoking op`, async t => {
    const { run, calls } = setup(t);
    process.env[flag] = 'true';
    for (const mode of ['plan', 'import', 'verify', 'test']) await assert.rejects(run(mode));
    assert.deepEqual(calls(), []);
  });
}
