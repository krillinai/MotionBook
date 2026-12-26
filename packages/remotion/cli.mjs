#!/usr/bin/env node
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {readPreset} from './dist/index.js';
import {createRequire} from 'node:module';

const {motionIds} = createRequire(import.meta.url)('./package.json');
const usage = `Usage: motionbook add <${motionIds.join('|')}|preset.json|share-url> [output.tsx]`;

async function load(source) {
  if (/^https?:\/\//.test(source)) {
    const [key, config] = new URL(source).hash.slice(1).split('?');
    if (!config) return readPreset(key);
    const preset = readPreset(JSON.parse(decodeURIComponent(config)));
    if (preset.component !== key) throw Error('Link and preset describe different motions.');
    return preset;
  }
  if (source.endsWith('.json')) return readPreset(JSON.parse(await readFile(source, 'utf8')));
  return readPreset(source);
}

async function main([command, source, output, ...extra]) {
  if (command === '--help') return console.log(usage);
  if (command !== 'add' || !source || extra.length || (output && !output.endsWith('.tsx'))) {
    throw Error(usage);
  }
  const preset = await load(source);
  const file = output ?? `src/${preset.component}.tsx`;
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
