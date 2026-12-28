import {colors, initial, validate, upgradeParams, type Preset, type Spec} from '../catalog';
import {hasRegion,readRegion} from './region';
import {chapterStyles} from '../discovery';
import {formats} from '../src/studies';

import {paletteFor} from '../src/core/stylebook';
import {demos} from './demo';

const examples: Record<string, Preset['params']> = {
  GitHubTrendOpening: {title:'Top Downloads', metric:'This week', rows:'Atlas\t19830\nEcho\t14600\nVista\t9650\nPrism\t7210'},
  ...demos,
};

// Keep each demo's color stable across filters, saved items and direct links.
const accents = new Map<string,string>();
const swatches:Record<string,string[]> = {
  amber:['DockTitle','AreaLayers','OneChange','LogoGroups','GitHubStarDifference','CurveTrace','RankShift','OffsetColumns','CashSplit','RouteDetour','ChatExchange','MediaWall','TimeFold','HorizonRuler','BillBridge'],
  iris:['ChapterMarker-2','StarGain','BottleneckFlow','SelectionWall','PhoneApproval','PageTurn','TokenSteps','CrowdLedger','MarketStack','ShareRing','FactorDeck','ScaleGrid','StepChain','RecordFocus','ColumnArc','WindowStack'],
  mint:['ChapterMarker-3','CapRace','RateCalendar','HorizonSteps','CardMerge','DocumentPair','ChipExplode','TierPyramid','AllocationShift','MotionWall','CompareBars','EvidenceChecklist','ChapterWindow','DeltaMeasure','AgentGrid','ScreenExpand'],
  rose:['KeywordReveal','ModelBoard','FeedbackLoop','BeforeAfter','ListExpand','CadenceGrid','CardSpotlight','TrendBand','LedgerReveal','SubjectRelay','KeywordCaption','RankReveal','ScreenshotSpot','ReportZoom','GitHubWorkflowHandoff'],
  ice:['LedgerRelay','ParallelClock','RegionLift','EvidenceBoundary','TokenPrice','ArticleSweep','LimitLine','SplitRejoin','BranchElimination','MorphWindow','Handoff','PredictionGap','StockEvent','RequestFork','GalleryRelay'],
};
for(const {id,accent} of colors)for(const key of swatches[id]??[])accents.set(key,accent);

export function defaults(spec: Spec, key: string) {
  const preset = initial(spec);
  preset.accent = accents.get(key) ?? preset.accent;
  if (spec.id === 'ChapterMarker') Object.assign(preset.params, chapterStyles[Number(key.split('-')[1])-1].params);
  Object.assign(preset.params, examples[key]);
  validate(preset);
  return preset;
}

export function readLink(spec: Spec, key: string, config?: string): {preset:Preset;warning?:string} {
  const preset = defaults(spec, key);
  if (!config) return {preset};
  if(config.startsWith('style=')){
    const style=paletteFor(config.slice(6));
    if(style)return {preset:{...preset,stylebook:style.id}};
  }
  try {
    return {preset:importPreset(spec,preset,JSON.parse(decodeURIComponent(config)))};
  } catch { return {preset, warning: 'Invalid link. Default settings restored.'}; }
}

export function importPreset(spec:Spec,current:Preset,value:Preset|Preset['params']):Preset {
  if(hasRegion(spec.id)&&!('params' in value)) {
    const next={...current,params:{...current.params,...readRegion(value)}};
    validate(next);
    return next;
  }
  const {component,schema,params,accent,speed,format,curve,stylebook}=value as Preset;
  if((component!==undefined&&component!==spec.id)||(schema!==undefined&&schema!==1))throw Error('Invalid preset format.');
  const next:Preset={component:spec.id,schema:1,params:upgradeParams(spec,params),accent,speed,format,curve,
    ...(stylebook===undefined?{}:{stylebook})};
  validate(next);
  return next;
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
