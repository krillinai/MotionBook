import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {readPreset, listMotions, describeMotion} from './dist/index.js';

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
  assert.throws(() => readPreset('UnknownRing'), /Choose/);
  assert.throws(() => readPreset({...readPreset('Folio'), params: {rank: 8, total: 2, title: 'Test'}}), /Chapter/);
});

test('each gallery key has a bilingual identity, strict preset and the correct variant', () => {
  const entries = listMotions();
  assert.equal(new Set(entries.map(e => e.key)).size, 99);
  assert.equal(new Set(entries.map(e => e.component)).size, 97);
  for (const {key, name, zh, component} of entries) {
    assert.ok(zh && name);
    for (const query of [key, name, zh]) assert.equal(listMotions(query)[0]?.key, key);
    const {preset, fields} = describeMotion(key);
    assert.equal(preset.component, component);
    assert.deepEqual(readPreset(preset), preset);
    if (component === 'ChapterMarker') assert.equal('ChapterMarker-' + preset.params.variant, key);
    const params = {...preset.params};
    delete params[Object.keys(fields)[0]];
    assert.throws(() => readPreset({...preset, params}), /Missing/);
    assert.throws(() => readPreset({...preset, example: 'external'}), /media/);
  }
  for (const q of ['\u5b8c\u6210\u7387\u8fbe\u523087.5%', 'Completion reached 87.5%']) assert.equal(listMotions(q)[0].key, 'Rise');
  for (const q of ['\u4e03\u5c42 HBM', 'Seven HBM layers']) assert.equal(listMotions(q)[0].key, 'ChipExplode');
  assert.deepEqual(listMotions('no counter'), []);
  assert.deepEqual(listMotions('\u4e0d\u8981\u82af\u7247'), []);
  assert.deepEqual(listMotions('zzzz-missing'), []);
});

test('share links keep chapter identity and reject invalid input instead of using defaults', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'motionbook-variants-'));
  t.after(() => rmSync(cwd, {recursive: true, force: true}));
  const validate = source => spawnSync(process.execPath, [cli, 'validate', source], {cwd, encoding: 'utf8'});
  const preset = readPreset('ChapterMarker-2');
  const config = encodeURIComponent(JSON.stringify(preset));
  const base = 'https://example.com/#ChapterMarker-';
  assert.deepEqual(JSON.parse(validate(base + '2?' + config).stdout), preset);
  assert.deepEqual(JSON.parse(validate(base + '2?style=ember').stdout), {...preset, stylebook: 'ember'});
  for (const bad of [base + '2?style=unknown', base + '1?' + config, base + '2?', base + '4', base + '1?%GG']) assert.equal(validate(bad).status, 1);
  writeFileSync(join(cwd, 'bad.json'), '"Rise"');
  assert.equal(validate('bad.json').status, 1);
});
