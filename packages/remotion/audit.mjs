// Run from a prepared host. The source checkout supplies sharp, never the artwork.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';

const requireHost = createRequire(resolve('package.json'));
const {bundle} = requireHost('@remotion/bundler');
const {openBrowser, getCompositions, renderStill} = requireHost('@remotion/renderer');
const pkg = resolve('node_modules/@krillinai/motionbook-remotion');
const {listMotions, readPreset, describeMotion} = await import(pathToFileURL(pkg + '/dist/index.js'));
const rows = listMotions();
assert.equal(new Set(rows.map(r => r.key)).size, 99);
const dir = resolve(process.argv[2] ?? 'audit');
mkdirSync(dir);
const files = [];
const scenes = [];
for (const {key, component, zh, name} of rows) {
  assert.equal(listMotions(zh)[0]?.key, key);
  assert.equal(listMotions(name)[0]?.key, key);
  const {preset} = describeMotion(key);
  assert.deepEqual(readPreset(preset), preset);
  assert.equal(preset.component, component);
  if (component === 'ChapterMarker') assert.equal(key, component + '-' + preset.params.variant);
  const file = dir + '/' + key + '.tsx';
  execFileSync(process.execPath, [pkg + '/cli.mjs', 'add', key, file]);
  assert.ok(readFileSync(file, 'utf8').includes(JSON.stringify(preset, null, 2)));
  files.push(file);
  scenes.push('<MotionBookScene id="' + key + '" preset={' + JSON.stringify(preset) + '} />');
}
const entryPoint = dir + '/index.tsx';
writeFileSync(entryPoint, `import React from 'react';
import {registerRoot} from 'remotion';
import {MotionBookScene} from '@krillinai/motionbook-remotion';
const original = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = new Proxy(original, {
  apply(fn, target, args) {
    const result = Reflect.apply(fn, target, args);
    if (args[0] === 'webgl2' && !result) throw Error('WebGL 2 unavailable: flat fallback');
    return result;
  }
});
registerRoot(() => <>${scenes.join('\n')}</>);
`);
execFileSync(process.execPath, [resolve('node_modules/typescript/bin/tsc'), '--noEmit', '--strict',
  '--skipLibCheck', '--jsx', 'react-jsx', '--target', 'es2022', '--module', 'esnext',
  '--moduleResolution', 'bundler', ...files, entryPoint], {stdio: 'inherit'});
console.log('Discovery, preset round trips and typed entries:', rows.length);
const serveUrl = await bundle({entryPoint});
const chromiumOptions = {gl: 'angle'};
const browser = await openBrowser('chrome', {browserExecutable: process.argv[3], chromiumOptions});
const options = {serveUrl, puppeteerInstance: browser, chromiumOptions};
const seen = new Map();
const matrix = ['| Key | Chinese | Discover | JSON + TSX | Frames | RGB σ | Media | WebGL 2 |',
  '|---|---|---|---|---|---|---|---|'];
try {
  const compositions = await getCompositions(serveUrl, options);
  for (const {key, zh, posterFrame, seconds, media, webgl} of rows) {
    const composition = compositions.find(c => c.id === key);
    // InterviewHook's short-title entrance finishes before frame 29.
    const frames = [key === 'InterviewHook' ? 7 : Math.floor(posterFrame * .35), posterFrame];
    const scores = [];
    try {
      assert.equal(composition.durationInFrames, Math.round(seconds * 30));
      for (const frame of frames) {
        const output = dir + '/' + key + '-' + frame + '.png';
        await renderStill({...options, composition, output, frame, scale: .2, imageFormat: 'png'});
        const pixels = sharp(output).removeAlpha();
        const hash = createHash('sha256').update(await pixels.raw().toBuffer()).digest('hex');
        assert(!seen.has(hash), 'Duplicate pixels: ' + seen.get(hash));
        seen.set(hash, key + ':' + frame);
        const {channels} = await pixels.stats();
        const score = Math.max(...channels.map(c => c.stdev));
        scores.push(score.toFixed(1));
        assert(score > 3, 'Low contrast at frame ' + frame);
      }
    } catch (e) {
      console.error(key, e.message);
      scores.push('FAIL');
      process.exitCode = 1;
    }
    matrix.push('| ' + [key, zh, 'yes', 'yes', frames.join(', '), scores.join(', '), media, webgl ? 'yes' : ''].join(' | ') + ' |');
    writeFileSync(dir + '/matrix.md', matrix.join('\n') + '\n');
    console.log(key, scores.join(', '));
  }
} finally {
  await browser.close({silent: true});
}
