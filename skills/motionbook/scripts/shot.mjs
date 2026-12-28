import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const local = path => resolve('node_modules', path);
const run = (bin, ...args) => execFileSync(process.execPath, [local(bin), ...args], {stdio: 'inherit'});
const pkg = '@krillinai/motionbook-remotion';
const usage = `node shot.mjs list [query] | describe <key>
node shot.mjs <key|preset.json|share-url> [--patch edit.json] [--save copy.json] [--tsx src/shot.tsx [--render out/shot.mp4 [--browser chrome-path]]]`;

async function main() {
  const {values, positionals} = parseArgs({
    allowPositionals: true,
    options: {save: {type: 'string'}, tsx: {type: 'string'}, render: {type: 'string'}, browser: {type: 'string'},
      patch: {type: 'string'}, help: {type: 'boolean'}},
  });
  const {save, tsx, render, browser, patch, help} = values;
  if (help) return console.log(usage);
  const [source] = positionals;
  const entry = local(pkg + '/dist/index.js');
  if (!existsSync(entry)) throw Error('Run from the installed MotionBook host directory. See references/install.md.');
  const {readPreset, listMotions, describeMotion} = await import(pathToFileURL(entry));
  if (!listMotions) throw Error('This host predates the full catalog. Prepare a new host from the current checkout.');
  if (source === 'list' || source === 'describe') {
    if (Object.keys(values).length || positionals.length > 2 || (source === 'describe' && !positionals[1])) throw Error(usage);
    return console.log(JSON.stringify((source === 'list' ? listMotions : describeMotion)(positionals[1]), null, 2));
  }
  if (positionals.length !== 1 || (render && !tsx) || (browser && !render)) throw Error(usage);
  let preset = JSON.parse(execFileSync(process.execPath, [local(pkg + '/cli.mjs'), 'validate', source],
    {encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']}));
  if (patch) {
    const edits = JSON.parse(readFileSync(patch, 'utf8'));
    const object = value => value && typeof value === 'object' && !Array.isArray(value);
    if (!object(edits) || ('params' in edits && !object(edits.params))) throw Error('Expected a patch object with optional params object.');
    for (const key of Object.keys(edits)) {
      if (!['accent', 'stylebook', 'speed', 'format', 'curve', 'params'].includes(key)) throw Error('Cannot patch: ' + key);
    }
    preset = readPreset({...preset, ...edits, params: {...preset.params, ...edits.params}});
  }
  const info = describeMotion(preset.component);
  if (info.media === 'demo') console.error('Demo artwork: built-in visuals only. External media are not included.');
  if (info.webgl) console.error('Check WebGL 2 availability: the gallery can switch to a flat view.');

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
  const temp = mkdtempSync(join(tmpdir(), 'motionbook-preset-'));
  try {
    const snapshot = join(temp, 'preset.json');
    writeFileSync(snapshot, json);
    run(pkg + '/cli.mjs', 'add', snapshot, resolve(tsx));
  } finally {
    rmSync(temp, {recursive: true, force: true});
  }
  run('typescript/bin/tsc', '--noEmit', '--strict', '--skipLibCheck', '--jsx', 'react-jsx',
    '--target', 'es2022', '--module', 'esnext', '--moduleResolution', 'bundler', resolve(tsx));
  if (!render) return;
  run('@remotion/cli/remotion-cli.js', 'render', resolve(tsx), preset.component, resolve(render),
    '--muted', '--codec=h264', '--concurrency=2', ...(info.webgl ? ['--gl=angle'] : []),
    ...(browser ? ['--browser-executable=' + resolve(browser)] : []));
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
