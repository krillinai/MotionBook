import original from './gallery.json';
import {studies} from '../src/studies';

// Both live studies and catalog presets participate in the same picker.
// Each variant keeps its own settings and route.
const families:Record<string,string>={
  'ChapterMarker-1':'Folio',Aftertype:'Typeset',
  Signal:'Relief',Aperture:'Traverse',
  Focus:'RegionLift',EvidenceDates:'EvidenceBoundary',InterviewHook:'RenaissanceTurn',
  ChapterWindow:'Typeset',ScreenshotSpot:'RegionLift',
};
const live=studies.map((s,order)=>({key:s.id,id:s.id,family:s.id,order,
  seconds:s.seconds,asset:'',group:s.group,name:s.name,search:s.id.toLowerCase()+' '+s.tags}));
export const entries=[...live,...original].map(item=>({...item,family:families[item.key]??item.family}));

// Keys, not families: variations of one component can serve different purposes.
const byKey = new Map(entries.map(item => [item.key, item]));
const keys = {
  Signature: [
    'Folio', 'Relief', 'Traverse', 'Rise', 'ChipExplode',
  ],
  Essentials: [
    'RankShift', 'Orbit', 'RegionLift', 'Typeset', 'ScaleGrid',
    'BeforeAfter', 'AreaLayers', 'CurveTrace', 'WindowStack', 'SubjectBridge',
    'GalleryRelay', 'KeywordCaption', 'AllocationShift', 'ChapterMarker-2', 'DockTitle',
    'CardMerge', 'LimitLine', 'ShareRing', 'MediaWall', 'EvidenceBoundary',
    'TrendBand', 'ScreenExpand', 'FeedbackLoop', 'DocumentPair', 'CardSpotlight',
    'DeltaMeasure', 'SplitRejoin', 'FactorDeck', 'ChatExchange', 'CompareBars',
    'TerminalRun', 'Focus', 'KeywordReveal', 'StarGain', 'WordRelay',
    'RenaissanceTurn', 'SubjectRelay', 'StepChain', 'GitHubTrendOpening', 'TokenPrice',
    'MorphWindow', 'LogoGroups', 'TokenSteps', 'ScreenshotSpot', 'ChapterMarker-3',
    'ChapterMarker-1', 'EvidenceChecklist', 'ArticleSweep',
  ],
  Library: [
    'Aperture', 'PageTurn', 'CashSplit', 'MotionWall', 'Aftertype',
    'LedgerRelay', 'BottleneckFlow', 'CapRace', 'SelectionWall', 'TimeFold',
    'RequestFork', 'RateCalendar', 'PhoneApproval', 'CadenceGrid', 'BranchElimination',
    'StockWindow', 'MarketStack', 'Signal', 'StockEvent', 'AgentGrid',
    'RouteDetour', 'GitHubWorkflowHandoff', 'ChapterWindow', 'EvidenceDates', 'PredictionGap',
    'ColumnArc', 'ParallelClock', 'GitHubStarDifference', 'ModelBoard', 'HorizonRuler',
    'RankReveal', 'InterviewHook', 'OneChange', 'RecordFocus', 'CrowdLedger',
    'BillBridge', 'HorizonSteps', 'LedgerReveal', 'Handoff', 'ListExpand',
    'OffsetColumns', 'TierPyramid', 'ReportZoom',
  ],
};
function resolve(list:string[]) {
  return list.map(key => {
    const item=byKey.get(key);
    if(!item)throw new Error('Unknown motion: '+key);
    return item;
  });
}

export const tiers = ['Signature','Essentials','Library','All'] as const;
export type Tier = typeof tiers[number];
export const collections = {
  Signature:resolve(keys.Signature),
  Essentials:resolve(keys.Essentials),
  Library:resolve(keys.Library),
  All:resolve([...keys.Signature,...keys.Essentials,...keys.Library]),
};
