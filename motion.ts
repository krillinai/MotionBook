import { Easing } from 'remotion';

export function clamp(value: number, lower = 0, upper = 1) {
  return value < lower ? lower : value > upper ? upper : value;
}

export function mix(start: number, end: number, amount: number) {
  return start + amount * (end - start);
}

// Zero-length cues cut directly to the end state.
function windowed(curve: (phase: number) => number) {
  return (seconds: number, start: number, end: number) => {
    if (seconds < start) return 0;
    if (seconds >= end) return 1;
    return curve((seconds - start) / (end - start));
  };
}

export const p = windowed(Easing.out(Easing.cubic));
export const wipe = windowed(Easing.inOut(Easing.cubic));
export const q = windowed(u => (3 - 2 * u) * u ** 2);
export const quintic = windowed(u => u ** 3 * (10 - 15 * u + 6 * u ** 2));
const progress = windowed(u => u);
const settle = windowed(Easing.out(Easing.back(1.12)));

export function springAt(seconds: number, start: number, duration = .8) {
  return settle(seconds, start, start + duration);
}

export function typed(value: string, seconds: number, start: number, end: number) {
  const phase = progress(seconds, start, end);
  if (!phase) return '';
  if (phase === 1) return value;
  const letters = [...value];
  letters.length = Math.trunc(letters.length * phase);
  return letters.join('');
}

export function textWidth(value: string, size: number) {
  let units = 0;
  for (const glyph of value) units += glyph.charCodeAt(0) > 255 ? 100 : 58;
  return size * units / 100;
}

export function cameraTransform(x: number, y: number, magnification: number, phase: number) {
  const k = mix(1, magnification, phase);
  const offset = (mid: number, point: number) => mid - k * mix(mid, point, phase);
  return `matrix(${k},0,0,${k},${offset(960, x)},${offset(540, y)})`;
}

export function requireTimes(...cues: number[]) {
  let previous = -Infinity;
  for (const seconds of cues) {
    if (!(Number.isFinite(seconds) && seconds >= 0 && seconds > previous)) {
      throw new RangeError(`Expected increasing cue times in seconds: ${cues}`);
    }
    previous = seconds;
  }
}
