import {fps, readPreset, studioCatalog} from './.build/library.mjs';
import * as library from './.build/library.mjs';
import {match} from './match.mjs';
import {fixtureText} from './fixture-text.mjs';

export const frame = ms => Math.round(ms * fps / 1000);
export const nativeFrames = id => Math.round(studioCatalog.find(s => s.id === id).seconds * fps);

function timestamp(value, where) {
  const m = /^(\d{2,}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(value);
  if (!m) throw Error(where + ': invalid timestamp ' + value);
  return ((Number(m[1]) * 60 + Number(m[2])) * 60 + Number(m[3])) * 1000 + Number(m[4]);
}

function srt(block, index) {
  const where = 'SRT block ' + (index + 1);
  const lines = block.split('\n');
  const cue = /^\d+$/.test(lines[0].trim()) ? lines.shift().trim() : null;
  const time = lines.shift().trim().split(/\s*-->\s*/);
  if (time.length !== 2 || lines.some(l => l.includes('-->'))) throw Error(where + ': invalid or unseparated timecode');
  const text = fixtureText(lines.join('\n').trim());
  if (!text) throw Error(where + ': empty cue');
  return {cue, text, startMs: timestamp(time[0], where), endMs: timestamp(time[1], where)};
}

export function plan(input, timed) {
  const raw = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  if (!raw) throw Error('Empty script');
  const cues = timed ? raw.split(/\n(?:[ \t]*\n)+/).map(srt)
    : raw.split(/\n|(?<=[\u3002\uff01\uff1f])|(?<=[.!?])\s+/u).map(t => t.trim()).filter(Boolean).map(text => ({text}));
  let cursor = 0, previous;
  const shots = cues.map((cue, i) => {
    const durationMs = timed ? cue.endMs-cue.startMs : undefined;
    const adjacent = !timed || cue.startMs - cursor <= 1000;
    const result = match(cue.text,{previous:adjacent ? previous?.key : undefined, durationMs,
      previousPreset:adjacent && previous?.action === 'render' ? previous.preset : undefined});
    const frames = result.preset ? nativeFrames(result.preset.component) : 3 * fps;
    if (previous && cue.text === previous.text && (!timed || cue.startMs <= cursor + 250)) {
      result.action = 'skip';
      result.reason = '\u76f8\u90bb\u91cd\u590d / consecutive duplicate';
    }
    previous = {...result, text:cue.text};
    const startMs = cue.startMs ?? cursor;
    const endMs = cue.endMs ?? startMs + Math.round(frames * 1000 / fps);
    cursor = endMs;
    return {id: String(i + 1).padStart(3, '0'), ...cue, startMs, endMs, ...result};
  });
  const value = {schema: 1, fps, timing: timed ? 'srt' : 'estimated', shots};
  timeline(value);
  return value;
}

export function checked(preset) {
  if (!preset?.params) throw Error('Expected complete preset JSON');
  const parsed = readPreset(preset);
  if (library.describeMotion?.(parsed.component).media === 'demo') {
    throw Error('Requires original media; leave pending and insert the asset manually');
  }
  for (const key of Object.keys(preset)) if (!Object.hasOwn(parsed, key)) throw Error('Unknown preset field: ' + key);
  for (const key of Object.keys(readPreset(parsed.component).params)) {
    if (!Object.hasOwn(preset.params, key)) throw Error('Missing parameter: ' + key);
  }
  if (parsed.format !== '16:9') throw Error('This timeline requires 16:9 presets');
  return parsed;
}

// Half-open frame intervals, always quantized from absolute milliseconds.
export function timeline(value) {
  if (value?.schema !== 1 || value.fps !== fps || !Array.isArray(value.shots) || !value.shots.length) {
    throw Error('Expected schema 1, ' + fps + ' fps and non-empty shots');
  }
  const ids = new Set();
  let lastStart = -1, end = 0;
  return value.shots.map((s, i) => {
    try {
      if (typeof s.id !== 'string' || !/^\d+$/.test(s.id) || ids.has(s.id)) throw Error('Invalid or duplicate ID');
      ids.add(s.id);
      if (typeof s.text !== 'string' || !s.text.trim()) throw Error('Empty source text');
      if (![s.startMs, s.endMs].every(t => Number.isSafeInteger(t) && t >= 0 && Number.isSafeInteger(t * fps)) ||
          s.startMs < lastStart || frame(s.endMs) <= frame(s.startMs)) {
        throw Error('Invalid, out-of-order or sub-frame interval');
      }
      if (!['render', 'pending', 'skip'].includes(s.action)) throw Error('Invalid action');
      const start = frame(s.startMs), stop = frame(s.endMs);
      const gap = Math.max(0, start - end), overlap = Math.max(0, Math.min(end, stop) - start);
      end = Math.max(end, stop);
      lastStart = s.startMs;
      const preset = s.action === 'render' ? checked(s.preset) : null;
      return {...s, preset, start, stop, frames: stop - start, gap, overlap};
    } catch (e) {
      throw Error('Shot ' + (i + 1) + ': ' + e.message);
    }
  });
}
