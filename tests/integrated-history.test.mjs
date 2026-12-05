import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const root = new URL('../', import.meta.url);
const source = readFileSync(new URL('docs/integrated-history.md', root), 'utf8');
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'history-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'docs'));
  mkdirSync(join(dir, 'scripts'));
  const md = join(dir, 'docs/integrated-history.md');
  const target = join(dir, 'app/integrated-history/page.tsx');
  copyFileSync(new URL('scripts/generate-integrated-history.mjs', root), join(dir, 'scripts/generate-integrated-history.mjs'));
  writeFileSync(md, source);
  const run = (...args) => spawnSync(process.execPath, ['scripts/generate-integrated-history.mjs', ...args], { cwd: dir, encoding: 'utf8' });
  return { md, target, run };
}
test('generation is deterministic and matches tracked output', t => {
  const { target, run } = fixture(t);
  assert.equal(run().status, 0);
  assert.equal(readFileSync(target, 'utf8'), readFileSync(new URL('app/integrated-history/page.tsx', root), 'utf8'));
  assert.equal(run('--check').status, 0);
});
test('edit detects stale output, then regenerates without losing other locales', t => {
  const { md, target, run } = fixture(t);
  assert.equal(run().status, 0);
  writeFileSync(md, source.replace('관람 준비의 정보 구조', '변경된 제목'));
  const stale = run('--check'); assert.equal(stale.status, 1); assert.match(stale.stderr, /stale/);
  assert.equal(run().status, 0);
  const out = readFileSync(target, 'utf8');
  assert.match(out, /변경된 제목/); assert.match(out, /Information architecture/); assert.match(out, /来館準備/);
});
for (const [label, edit, error] of [
  ['missing locale', s => s.replace('## EN', '## XX'), /Unsupported Markdown heading/],
  ['duplicate locale', s => s.replace('## EN', '## KO'), /Invalid section order or duplicate/],
  ['evidence parity', s => s.replace('remain unverified. [E1]', 'remain unverified. [E2]'), /Locale structure or evidence mismatch/],
  ['unknown evidence', s => s.replace('[E1]', '[E99]'), /Unknown evidence ID/],
  ['unsafe link', s => s.replace('https://github.com/hslcrb/', 'javascript:alert(1)/'), /Invalid evidence record/],
  ['raw HTML', s => s.replace('## EN', '<script>alert(1)</script>\n## EN'), /Unsupported Markdown line/],
]) test(label + ' fails without changing output', t => {
  const { md, target, run } = fixture(t);
  assert.equal(run().status, 0);
  const old = readFileSync(target, 'utf8'); writeFileSync(md, edit(source));
  const result = run(); assert.equal(result.status, 1); assert.match(result.stderr, error);
  assert.equal(readFileSync(target, 'utf8'), old);
});
