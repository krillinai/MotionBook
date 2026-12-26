import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {readPreset} from './dist/index.js';

const cli = fileURLToPath(new URL('./cli.mjs', import.meta.url));

test('all five Signature motions and Orbit import edited gallery links', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'motionbook-links-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  for (const component of ['Folio', 'Relief', 'Traverse', 'Rise', 'ChipExplode', 'Orbit']) {
    const preset = {...readPreset(component), format: '9:16', speed: 1.25, accent: '#FF92C4'};
    const key = Object.keys(preset.params).find(k => typeof preset.params[k] === 'string');
    preset.params[key] = '\u52a8\u6548 "#?';
    const link = 'https://krillinai.github.io/MotionBook/#' + component + '?' + encodeURIComponent(JSON.stringify(preset));
    const result = spawnSync(process.execPath, [cli, 'add', link], {cwd, encoding: 'utf8'});
    assert.equal(result.status, 0, result.stderr);
    const code = readFileSync(join(cwd, 'src', component + '.tsx'), 'utf8');
    assert.ok(code.includes(JSON.stringify(preset, null, 2)));
  }
});

test('add preserves local edits, even when a different motion targets the same file', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'motionbook-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  const add = (...args) => spawnSync(process.execPath, [cli, 'add', ...args], {cwd, encoding: 'utf8'});
  const file = join(cwd, 'src/Rise.tsx');
  assert.equal(add('Rise').status, 0);
  writeFileSync(file, '// local edit');
  assert.equal(add('Rise').status, 1);
  assert.equal(add('Folio', 'src/Rise.tsx').status, 1);
  assert.equal(readFileSync(file, 'utf8'), '// local edit');
});

test('invalid data cannot silently produce another motion or misleading shares', () => {
  const chart = readPreset('Orbit');
  assert.throws(() => readPreset({...chart, params: {...chart.params, a: 68, b: 32}}), /third share/);
  assert.throws(() => readPreset({...chart, speed: 0}), /Invalid preset/);
  const chip = readPreset('ChipExplode');
  assert.throws(() => readPreset({...chip, params: {...chip.params, layers: 10}}), /Layer count/);
  assert.throws(() => readPreset('ShareRing'), /Choose/);
  assert.throws(() => readPreset({...readPreset('Folio'), params: {rank: 8, total: 2, title: 'Test'}}), /Chapter/);
});
