import {initial, validate, type Preset, type Spec} from '../catalog';
import {chapterStyles} from '../discovery';
import {formats} from '../src/studies';

const examples: Record<string, Preset['params']> = {
  GitHubTrendOpening: {title:'Top Downloads', metric:'This week', rows:'Atlas\t19830\nEcho\t14600\nVista\t9650\nPrism\t7210'},
  KeywordReveal: {lead:'Data in ', keyword:'Motion'},
  StarGain: {label:'Completion', value:98.6, unit:'%'},
};

export function defaults(spec: Spec, key: string) {
  const preset = initial(spec);
  Object.assign(preset.params, examples[key]);
  if (spec.id === 'ChapterMarker') Object.assign(preset.params, chapterStyles[Number(key.split('-')[1])-1].params);
  validate(preset);
  return preset;
}

export function readLink(spec: Spec, key: string, config?: string): {preset:Preset;warning?:string} {
  const preset = defaults(spec, key);
  if (!config) return {preset};
  try {
    const {params, accent, speed, format, curve} = JSON.parse(decodeURIComponent(config));
    const next = {...preset, params, accent, speed, format, curve};
    validate(next);
    return {preset: next};
  } catch { return {preset, warning: 'Invalid link. Default settings restored.'}; }
}

export function shareURL(preset: Preset) {
  const key = preset.component === 'ChapterMarker' ? `ChapterMarker-${preset.params.variant}` : preset.component;
  return `${location.href.split('#')[0]}#${key}?${encodeURIComponent(JSON.stringify(preset))}`;
}

export function snippet(preset: Preset, seconds: number, fps: number) {
  const frames = Math.round(seconds * fps);
  const [width,height]=formats[preset.format ?? '16:9'];
  return `import React from 'react';
import {Composition, Freeze, useCurrentFrame} from 'remotion';
import {Composition as Motion, type Preset} from './catalog';

const preset: Preset = ${JSON.stringify(preset, null, 2)};

function Shot() {
  const frame = useCurrentFrame();
  return <Freeze frame={Math.floor(frame * preset.speed)}>
    <Motion preset={preset} />
  </Freeze>;
}

export function MotionBookScene() {
  return <Composition id="${preset.component}" component={Shot} width={${width}} height={${height}}
    fps={${fps}} durationInFrames={Math.ceil(${frames} / preset.speed)} />;
}
`;
}
