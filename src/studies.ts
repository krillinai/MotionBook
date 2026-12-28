import type {Preset, Spec} from './registry/catalog';
import palette from './core/palettes.json';
import {isDocumentary} from './editorial/documentary';

export const formats = {'16:9':[1920,1080], '9:16':[1080,1920], '1:1':[1080,1080]} as const;
export const curves = ['Natural', 'Linear', 'Glide', 'Snap'] as const;
export type Format = keyof typeof formats;
export type Curve = typeof curves[number];
export const clamp = (t:number) => Math.min(1,Math.max(0,t));
export function ease(t:number, curve:Curve='Natural') {
  t = clamp(t);
  if (curve === 'Glide') return t*t*(3-2*t);
  if (curve === 'Snap') return 1-(1-t)**5;
  return t; // Natural retains each shot's own choreography.
}

const word = (label:string,value:string,max=16) => ({label,value,max});
const n = (label:string,value:number,min:number,max:number) => ({label,value,min,max});
type Study = Omit<Spec,'draw'> & {color:number; tags:string};
export const studies: Study[] = [
  {id:'Rise',name:'Growth Counter',group:'Data',color:0,seconds:3,poster:2.3,tags:'percentage number roll growth metric',
    fields:{label:word('Label','Completion'),value:{...n('Target',98.6,0,999999),decimals:2},unit:{...word('Unit','%',4),optional:true},roll:n('Roll time (ms)',1550,300,2200)}},
  {id:'Folio',name:'Chapter Fan',group:'Chapters',color:1,seconds:3.6,poster:2.6,tags:'chapter opener title fan fold',
    fields:{title:word('Chapter title','New perspectives',20),rank:n('Chapter',3,1,99),total:n('Total chapters',8,1,99)}},
  {id:'Orbit',name:'Chart Focus',group:'Data',color:4,seconds:4,poster:3.2,tags:'chart ring donut share allocation focus',
    fields:{one:word('First label','Inference',12),two:word('Second label','Training',12),three:word('Third label','Testing',12),
      a:n('First share (%)',52,1,98),b:n('Second share (%)',32,1,98),pick:{...n('Focus',0,0,2),options:['First','Second','Third']}}},
  {id:'Aftertype',name:'Type Echo',group:'Type',color:5,seconds:3,poster:2.2,tags:'kinetic text typography word title opener',
    fields:{title:word('Word','Motion',12),layers:n('Echoes',4,1,6)}},
  {id:'Traverse',name:'Shutter Wipe',group:'Transitions',color:5,seconds:3.2,poster:1.6,tags:'slats transition wipe split screen reveal',
    fields:{from:word('From','Day',10),to:word('To','Night',10),blades:n('Shutters',12,6,20)}},
  {id:'Signal',name:'Signal Trace',group:'Processes',color:2,seconds:4,poster:2.8,tags:'waveform frequency generative line oscillator',
    fields:{title:word('Title','Frequency'),cycles:n('Cycles',3,1,6),amplitude:n('Amplitude (%)',82,10,100)}},
  {id:'Typeset',name:'Line Break',group:'Type',color:5,seconds:2.8,poster:2.2,tags:'kinetic text typography headline mask tracking',
    fields:{first:word('First line','Make it',15),second:word('Second line','move.',15),delay:n('Line delay (ms)',240,0,750)}},
  {id:'Aperture',name:'Iris Exchange',group:'Transitions',color:2,seconds:3.5,poster:1.65,tags:'circular iris exchange reveal transition eclipse',
    fields:{from:word('From','01',8),to:word('To','02',8),rings:n('Rings',7,3,10)}},
  {id:'Relief',name:'Contour Field',group:'Processes',color:2,seconds:4.5,poster:2.8,tags:'topographic elevation landscape generative lines wave',
    fields:{title:word('Title','Altitude'),density:n('Contours',36,12,60),height:n('Height (%)',85,10,100)}},
];
const compactIds=new Set([
  'GitHubTrendOpening','RankReveal','ChapterMarker','KeywordReveal','ChapterWindow','DockTitle','Handoff',
  'StarGain','CapRace','ModelBoard','AreaLayers','LedgerRelay','WordRelay','BottleneckFlow',
  'OneChange','RateCalendar','ParallelClock','FeedbackLoop','SelectionWall','LogoGroups','HorizonSteps',
  'PredictionGap','HorizonRuler','RegionLift','ScreenshotSpot','BeforeAfter','PhoneApproval','RenaissanceTurn',
  'GitHubStarDifference','CardMerge','EvidenceBoundary','PageTurn','ListExpand','RecordFocus','CurveTrace',
  'StockEvent','DocumentPair','StockWindow','TokenSteps','CadenceGrid','TokenPrice','RankShift',
  'ChipExplode','CrowdLedger','CardSpotlight','OffsetColumns','ArticleSweep','MarketStack','TierPyramid',
  'CashSplit','TrendBand','DeltaMeasure','LimitLine','ShareRing','AllocationShift','LedgerReveal',
  'ColumnArc','ReportZoom','RouteDetour','RequestFork','BillBridge','SplitRejoin','FactorDeck',
  'EvidenceDates','MotionWall','ChatExchange','SubjectRelay','SubjectBridge','BranchElimination','ScaleGrid',
  'AgentGrid','CompareBars','MediaWall','GalleryRelay','WindowStack','TerminalRun','StepChain',
  'GitHubWorkflowHandoff','KeywordCaption','EvidenceChecklist','Focus','MorphWindow','ScreenExpand','InterviewHook',
  'TimeFold',
]);
export const reflows = (id:string) => !!studyFor(id) || compactIds.has(id) || isDocumentary(id);
export const studyFor = (id:string) => studies.find(s=>s.id===id);
export function studyPreset(s:Study):Preset {
  return {schema:1,component:s.id, params:Object.fromEntries(Object.entries(s.fields).map(([k,f])=>[k,f.value])),
    accent:palette[s.color].accent,speed:1,format:'16:9',curve:'Natural'};
}
