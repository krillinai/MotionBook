import {execFileSync} from 'node:child_process';
import {copyFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {clips} from './clips.mjs';
import {timeline} from './timeline.mjs';

export function json(file, data) {
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n', {flag: 'wx'});
}

function compose(dir, shots, frames, fps) {
  const args = ['-v', 'error', '-nostdin', '-f', 'lavfi', '-i', 'color=black:s=1920x1080:r=' + fps];
  const filters = ['[0:v]settb=1/' + fps + '[v0]'];
  let i = 0;
  for (const {file, start, stop} of shots) {
    if (!file) continue;
    args.push('-i', file);
    i++;
    filters.push('[' + i + ':v]settb=1/' + fps + ',setpts=PTS-STARTPTS+' + start + '[s' + i + ']');
    filters.push('[v' + (i-1) + '][s' + i + ']overlay=eof_action=pass:enable=\'between(n,' +
      start + ',' + (stop - 1) + ')\'[v' + i + ']');
  }
  execFileSync('ffmpeg', [...args, '-filter_complex', filters.join(';'), '-map', '[v' + i + ']',
    '-frames:v', String(frames), '-an', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'demo.mp4'], {cwd: dir, stdio: 'inherit'});
}

export async function render(plan, dir) {
  const shots = timeline(plan);
  const frames = Math.max(...shots.map(s => s.stop));
  const cache = '.build/clips';
  mkdirSync(cache, {recursive: true});
  mkdirSync(dir);
  mkdirSync(join(dir, 'clips'));
  mkdirSync(join(dir, 'presets'));
  json(join(dir, 'plan.json'), plan);
  await clips(shots, cache);
  for (const s of shots) {
    if (s.preset) {
      s.file = 'clips/' + s.id + '.mp4';
      s.json = 'presets/' + s.id + '.json';
      copyFileSync(s.cache, join(dir, s.file));
      delete s.cache;
      json(join(dir, s.json), s.preset);
    } else console.log(s.action, s.id, s.reason);
  }
  compose(dir, shots, frames, plan.fps);
  json(join(dir, 'manifest.json'), {fps: plan.fps, frames, shots});
  console.log(join(dir, 'demo.mp4'), frames + ' frames');
}
