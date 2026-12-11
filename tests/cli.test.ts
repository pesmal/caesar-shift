import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cli = fileURLToPath(new URL('../src/cli.ts', import.meta.url));

function run(args: string[]) {
  return spawnSync(process.execPath, ['--experimental-strip-types', cli, ...args], {
    encoding: 'utf8',
  });
}

test('encodes text from the cli', () => {
  const result = run(['Attack at dawn', '--shift', '3']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), 'Dwwdfn dw gdzq');
});

test('decodes text from the cli', () => {
  const result = run(['Dwwdfn dw gdzq', '--shift', '3', '--decode']);
  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), 'Attack at dawn');
});

test('reports mixed alphabets with a useful error', () => {
  const result = run(['Aа', '--shift', '1']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /explicit alphabet/);
});

test('prints help without text', () => {
  const result = run(['--help']);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /Usage: caesar/);
});

test('rejects an invalid shift', () => {
  const result = run(['hello', '--shift', 'three']);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /invalid shift/);
});
