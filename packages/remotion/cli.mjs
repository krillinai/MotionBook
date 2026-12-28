#!/usr/bin/env node
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {readPreset, listMotions, describeMotion} from './dist/index.js';

const usage = `Usage: motionbook list [query]
       motionbook describe <key>
       motionbook validate <key|preset.json|share-url>
       motionbook add <key|preset.json|share-url> [output.tsx]`;

async function load(source) {
  if (/^https?:\/\//.test(source)) {
    const hash = new URL(source).hash.slice(1);
    const split = hash.indexOf('?');
    if (split < 0) return readPreset(hash);
    const key = hash.slice(0, split);
    const config = hash.slice(split + 1);
    if (config.startsWith('style=')) return readPreset({...readPreset(key), stylebook: config.slice(6)});
    const data = JSON.parse(decodeURIComponent(config));
    const preset = readPreset({schema: 1, ...data});
    const expected = preset.component === 'ChapterMarker' ? 'ChapterMarker-' + preset.params.variant : preset.component;
    if (expected !== key) throw Error('Link and preset describe different motions.');
    return preset;
  }
  if (source.endsWith('.json')) {
    const data = JSON.parse(await readFile(source, 'utf8'));
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Expected a complete JSON preset.');
    return readPreset(data);
  }
  return readPreset(source);
}

async function main([command, source, output, ...extra]) {
  if (command === '--help') return console.log(usage);
  if (!output && !extra.length) {
    if (command === 'list') return console.log(JSON.stringify(listMotions(source), null, 2));
    if (command === 'describe' && source) return console.log(JSON.stringify(describeMotion(source), null, 2));
    if (command === 'validate' && source) return console.log(JSON.stringify(await load(source), null, 2));
  }
  if (command !== 'add' || !source || extra.length || (output && !output.endsWith('.tsx'))) {
    throw Error(usage);
  }
  const preset = await load(source);
  const key = preset.component === 'ChapterMarker' ? 'ChapterMarker-' + preset.params.variant : preset.component;
  const file = output ?? `src/${key}.tsx`;
  const entry = `import React from 'react';
import {registerRoot} from 'remotion';
import {MotionBookScene, type MotionPreset} from '@krillinai/motionbook-remotion';

const preset: MotionPreset = ${JSON.stringify(preset, null, 2)};

const Root = () => <MotionBookScene preset={preset} />;
registerRoot(Root);
`;
  await mkdir(dirname(file), {recursive: true});
  await writeFile(file, entry, {flag: 'wx'});
  console.log(`Created ${file} (composition: ${preset.component})`);
}

main(process.argv.slice(2)).catch(error => {
  console.error(error.code === 'EEXIST'
    ? `${error.path} already exists. Choose a different output.tsx.`
    : error.message);
  process.exitCode = 1;
});
