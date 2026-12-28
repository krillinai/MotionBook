import {readFileSync, mkdirSync} from 'node:fs';
import {dirname, extname, resolve, sep} from 'node:path';
import {parseArgs} from 'node:util';
import {plan, timeline, checked} from './timeline.mjs';

const usage = `Run in script-to-motion/:
  node cli.mjs plan <script.txt|script.srt> <plan.json>
  node cli.mjs edit <plan.json> <new.json> [--skip 005] [--replace 003=preset.json]
  node cli.mjs render <plan.json> <new-directory>`;
const read = file => JSON.parse(readFileSync(file, 'utf8'));

async function main() {
  const {positionals, values} = parseArgs({allowPositionals: true, options: {
    skip: {type: 'string', multiple: true}, replace: {type: 'string', multiple: true},
    help: {type: 'boolean'},
  }});
  if (values.help) return console.log(usage);
  const [cmd, source, output] = positionals;
  if (positionals.length !== 3 || !['plan','edit','render'].includes(cmd) ||
      ((cmd === 'edit') !== Boolean(values.skip || values.replace))) throw Error(usage);
  if (process.cwd() !== import.meta.dirname || !resolve(output).startsWith(import.meta.dirname + sep)) {
    throw Error('Run and save outputs within script-to-motion/');
  }
  if (cmd !== 'render' && extname(output) !== '.json') throw Error(usage);
  let value;
  if (cmd === 'plan') {
    const ext = extname(source).toLowerCase();
    if (!['.txt','.srt'].includes(ext)) throw Error(usage);
    value = plan(readFileSync(source, 'utf8'), ext === '.srt');
  } else value = read(source);
  timeline(value);
  if (cmd === 'edit') {
    const used = new Set();
    function find(id) {
      const shot = value.shots.find(s => s.id === id);
      if (!shot || used.has(id)) throw Error('Unknown or repeated shot: ' + id);
      used.add(id);
      return shot;
    }
    for (const id of values.skip ?? []) Object.assign(find(id), {action: 'skip', reason: '\u624b\u52a8\u8df3\u8fc7 / skipped'});
    for (const arg of values.replace ?? []) {
      const i = arg.indexOf('=');
      if (i < 1) throw Error(usage);
      const shot = find(arg.slice(0, i));
      const preset = checked(read(arg.slice(i+1)));
      for (const field of ['proposal','draft','required','alternatives']) delete shot[field];
      const key = preset.component === 'ChapterMarker' ? 'ChapterMarker-'+preset.params.variant : preset.component;
      Object.assign(shot, {action: 'render', reason: '\u624b\u52a8\u66ff\u6362 / replaced', key, preset});
    }
  }
  const shots = timeline(value);
  mkdirSync(dirname(output), {recursive: true});
  const {render, json} = await import('./render.mjs');
  if (cmd === 'render') return render(value, output);
  json(output, value);
  for (const s of shots) console.log(s.id, s.start, s.stop, s.preset?.component ?? s.action, s.reason);
}
main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
