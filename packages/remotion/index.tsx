import React from 'react';
import {Composition, Freeze, useCurrentFrame} from 'remotion';
import {Composition as Artwork, fps, studioCatalog, validate, type Preset} from '../../catalog';
import {formats} from '../../src/studies';
import {defaults} from '../../website/preset';
import {motionIds} from './package.json';

export type MotionId = MotionPreset['component'];
export type MotionPreset = {
  schema: 1;
  accent: string;
  speed: 0.5 | 0.75 | 1 | 1.25 | 1.5 | 2;
  format?: '16:9' | '9:16' | '1:1';
  curve?: 'Natural' | 'Linear' | 'Glide' | 'Snap';
} & (
  | {component: 'Rise'; params: {label: string; value: number; unit: string; roll: number}}
  | {component: 'Folio'; params: {title: string; rank: number; total: number}}
  | {component: 'Orbit'; params: {one: string; two: string; three: string; a: number; b: number; pick: 0 | 1 | 2}}
  | {component: 'Relief'; params: {title: string; density: number; height: number}}
  | {component: 'Traverse'; params: {from: string; to: string; blades: number}}
  | {component: 'ChipExplode'; params: {showNotes: 0 | 1; label: string; detail: string; layers: number}}
);

export function readPreset(input: unknown): MotionPreset {
  const id = typeof input === 'string' ? input : (input as Preset | null)?.component;
  if (!id || !motionIds.includes(id)) throw Error('Choose one of: ' + motionIds.join(', ') + '.');
  const spec = studioCatalog.find(item => item.id === id)!;
  const value = typeof input === 'string' ? defaults(spec, id) : input as Preset;
  validate(value);
  const {schema, component, params, accent, speed, format = '16:9', curve = 'Natural'} = value;
  return {schema, component, params, accent, speed, format, curve} as MotionPreset;
}

function Shot({preset}: {preset: MotionPreset}) {
  return <Freeze frame={Math.floor(useCurrentFrame() * preset.speed)}>
    <Artwork preset={preset} />
  </Freeze>;
}

export function MotionBookScene({preset: input, id}: {
  preset: MotionPreset | MotionId;
  id?: string;
}): React.ReactElement {
  const preset = readPreset(input);
  const [width, height] = formats[preset.format ?? '16:9'];
  const frames = Math.round(studioCatalog.find(item => item.id === preset.component)!.seconds * fps);
  return <Composition id={id ?? preset.component} component={Shot} defaultProps={{preset}}
    width={width} height={height} fps={fps} durationInFrames={Math.ceil(frames / preset.speed)} />;
}
