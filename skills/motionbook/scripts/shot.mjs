import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const local = path => resolve('node_modules', path);
const run = (bin, ...args) => execFileSync(process.execPath, [local(bin), ...args], {stdio: 'inherit'});
const pkg = '@krillinai/motionbook-remotion';
const usage = 'node shot.mjs <ID|preset.json> [--save copy.json] [--tsx src/shot.tsx [--render out/shot.mp4 [--browser chrome-path]]]';

async function main() {
  const {values: {save, tsx, render, browser}, positionals} = parseArgs({
    allowPositionals: true,
    options: {save: {type: 'string'}, tsx: {type: 'string'}, render: {type: 'string'}, browser: {type: 'string'}},
  });
  if (positionals.length !== 1 || (render && !tsx) || (browser && !render)) throw Error(usage);
  const [source] = positionals;
  const entry = local(pkg + '/dist/index.js');
  if (!existsSync(entry)) throw Error('Run from the installed MotionBook host directory. See references/install.md.');
  const {readPreset} = await import(pathToFileURL(entry));
  const file = source.endsWith('.json');
  const input = file ? JSON.parse(readFileSync(source, 'utf8')) : source;
  if (file && (!input?.params || typeof input !== 'object')) throw Error('Expected a complete preset with params.');
  const preset = readPreset(input);
  if (file) {
    for (const key of Object.keys(input)) {
      if (!Object.hasOwn(preset, key)) throw Error('Unknown preset field: ' + key);
    }
    // The gallery upgrades some older overlays. A TSX entry needs all current fields.
    const defaults = readPreset(preset.component);
    for (const key of Object.keys(defaults.params)) {
      if (!Object.hasOwn(input.params, key)) throw Error('Missing parameter: ' + key);
    }
  }

  for (const [path, suffix] of [[save, '.json'], [tsx, '.tsx'], [render, '.mp4']]) {
    if (path === undefined) continue;
    if (!path.endsWith(suffix)) throw Error(usage);
    if (existsSync(path)) throw Error('Choose a new output path: ' + path + ' already exists.');
  }
  const json = JSON.stringify(preset, null, 2);
  console.log(json);
  if (save) {
    mkdirSync(dirname(save), {recursive: true});
    writeFileSync(save, json + '\n', {flag: 'wx'});
  }
  if (!tsx) return;
  run(pkg + '/cli.mjs', 'add', save ?? source, resolve(tsx));
  run('typescript/bin/tsc', '--noEmit', '--strict', '--skipLibCheck', '--jsx', 'react-jsx',
    '--target', 'es2022', '--module', 'esnext', '--moduleResolution', 'bundler', resolve(tsx));
  if (!render) return;
  run('@remotion/cli/remotion-cli.js', 'render', resolve(tsx), preset.component, resolve(render),
    '--muted', '--codec=h264', ...(browser ? ['--browser-executable=' + resolve(browser)] : []));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
