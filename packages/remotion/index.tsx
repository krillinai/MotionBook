import React from 'react';
import {Composition, Freeze, useCurrentFrame} from 'remotion';
import {Composition as Artwork, fps, studioCatalog, validate, motionMeta, type Preset} from '../../catalog';
import {formats, studyFor} from '../../src/studies';
import {defaults} from '../../website/preset';
import {chapterStyles, componentInfo} from '../../discovery';
import {suggestMotion} from '../../recommend';
import zh from '../../website/zh-CN.json';
import type {CatalogPreset} from './dist/motions';

export type MotionId = MotionPreset['component'];
export type MotionKey = MotionId | 'ChapterMarker-1' | 'ChapterMarker-2' | 'ChapterMarker-3';
export type MotionPreset = {
  schema: 1;
  accent: string;
  stylebook?: string;
  speed: 0.5 | 0.75 | 1 | 1.25 | 1.5 | 2;
  format?: '16:9' | '9:16' | '1:1';
  curve?: 'Natural' | 'Linear' | 'Glide' | 'Snap';
} & CatalogPreset;

export type MotionInfo = {
  key: MotionKey; component: MotionId; name: string; zh: string; group: string;
  seconds: number; posterFrame: number; media: 'demo' | 'optional' | 'none';
  webgl: boolean;
};

const demo = new Set('EvidenceBoundary EvidenceDates MotionWall GalleryRelay RegionLift SubjectRelay BeforeAfter WindowStack MediaWall ChapterWindow Focus ScreenshotSpot CardMerge ScreenExpand MorphWindow SubjectBridge'.split(' '));
const optional = new Set('KeywordReveal DockTitle KeywordCaption EvidenceChecklist LogoGroups Handoff'.split(' '));
const entries = studioCatalog.flatMap(spec =>
  (spec.id === 'ChapterMarker' ? chapterStyles : [undefined]).map(style => {
    const name = style?.name ?? spec.name;
    const info: MotionInfo = {
      key: (style ? spec.id + '-' + style.params.variant : spec.id) as MotionKey,
      component: spec.id as MotionId, name, zh: (zh as Record<string,string>)[name], group: spec.group,
      seconds: spec.seconds, posterFrame: Math.round(spec.poster * fps),
      media: demo.has(spec.id) ? 'demo' : optional.has(spec.id) ? 'optional' : 'none',
      webgl: ['ChipExplode', 'LedgerRelay'].includes(spec.id),
    };
    const text = [componentInfo(spec).text, studyFor(spec.id)?.tags, style?.description, style?.alias].join(' ').toLowerCase();
    return {spec, info, text, style};
  })
);

function lookup(key: string) {
  const found = entries.find(e => e.info.key === key || (key === 'ChapterMarker' && e.spec.id === key));
  if (!found) throw Error('Choose a MotionBook key from motionbook list. Unknown key: ' + key);
  return found;
}

export function listMotions(query = ''): MotionInfo[] {
  const q = query.trim().toLowerCase();
  const exact = entries.filter(({info}) => [info.name.toLowerCase(), info.key.toLowerCase(), info.zh].includes(q));
  if (exact.length) return exact.map(e => ({...e.info}));
  if (q && /\b(avoid|not|never|without|no|skip|don't)\b|\u4e0d\u8981|\u907f\u514d|\u7981\u6b62/.test(q)) return [];
  const match = q && suggestMotion(q);
  const id = /\bhbm\b|\u82af\u7247|\u7206\u70b8\u56fe|chip stack/.test(q) ? 'ChipExplode'
    : /\u5b8c\u6210\u7387|\u589e\u957f\u8ba1\u6570|\u8ba1\u6570\u5668|completion|counter/.test(q) ? 'Rise'
    : /\u73af\u5f62\u56fe|\u5360\u6bd4|\u997c\u56fe/.test(q) ? 'ShareRing'
    : /\u7ae0\u8282/.test(q) ? 'ChapterMarker'
    : /\u622a\u56fe/.test(q) ? 'ScreenshotSpot'
    : /\u8f6c\u573a/.test(q) ? 'Traverse'
    : match && 'component' in match ? match.component : undefined;
  const words = q.split(/\s+/);
  return entries.flatMap(({info, text}) => {
    const score = q && (q.includes(info.zh) || q.includes(info.name.toLowerCase())) ? 4
      : id === info.component ? 3
      : words.every(word => text.includes(word) || info.zh.includes(word)) ? 1 : 0;
    return score ? [{info, score}] : [];
  }).sort((a,b) => b.score - a.score).map(e => ({...e.info}));
}

export function describeMotion(key: string): MotionInfo & {
  fields: Record<string, object>; preset: MotionPreset; usage: string; adaptation: string;
} {
  const {spec, info, style} = lookup(key);
  const meta = motionMeta[spec.id];
  const preset = readPreset(key);
  const params: Preset['params'] = preset.params;
  const fields = Object.fromEntries(Object.entries(spec.fields).map(([k, field]) =>
    [k, {...field, value: params[k]}]));
  return {...info, fields, preset, usage: style?.description ?? meta?.description ?? studyFor(spec.id)?.tags ?? spec.name,
    adaptation: meta?.adaptation ?? ''};
}

export function readPreset(input: unknown): MotionPreset {
  const id = typeof input === 'string' ? input : (input as Preset | null)?.component;
  if (!id || typeof id !== 'string') throw Error('Expected a motion key or a complete preset.');
  const {spec, info} = lookup(id);
  const value = typeof input === 'string' ? defaults(spec, info.key) : input as Preset;
  if (typeof input !== 'string') {
    for (const key of Object.keys(value)) {
      if (key === 'example' || key === 'replacements') throw Error('This preset requires external media. Use the original media workspace.');
      if (!['schema','component','params','accent','stylebook','speed','format','curve'].includes(key)) throw Error('Unknown preset field: ' + key);
    }
    if (!value.params || typeof value.params !== 'object' || Array.isArray(value.params)) throw Error('Expected a complete params object.');
    for (const key of Object.keys(spec.fields)) {
      if (!Object.hasOwn(value.params, key)) throw Error('Missing parameter: ' + key);
    }
    for (const key of Object.keys(value.params)) {
      if (!Object.hasOwn(spec.fields, key)) throw Error('Unknown parameter: ' + key);
    }
  }
  validate(value);
  const {schema, component, params, accent, stylebook, speed, format = '16:9', curve = 'Natural'} = value;
  return {schema, component, params, accent, ...(stylebook?{stylebook}:{}), speed, format, curve} as MotionPreset;
}

function Shot({preset}: {preset: MotionPreset}) {
  return <Freeze frame={Math.floor(useCurrentFrame() * preset.speed)}>
    <Artwork preset={preset} />
  </Freeze>;
}

export function MotionBookScene({preset: input, id}: {
  preset: MotionPreset | MotionKey;
  id?: string;
}): React.ReactElement {
  const preset = readPreset(input);
  const [width, height] = formats[preset.format ?? '16:9'];
  const frames = Math.round(studioCatalog.find(item => item.id === preset.component)!.seconds * fps);
  return <Composition id={id ?? preset.component} component={Shot} defaultProps={{preset}}
    width={width} height={height} fps={fps} durationInFrames={Math.ceil(frames / preset.speed)} />;
}
