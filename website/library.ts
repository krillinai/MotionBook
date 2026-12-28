import original from './gallery.json';
import {studies} from '../src/studies';
import {documentaries} from '../src/editorial/documentary';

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
const interviews=documentaries.map(({id,name,group,seconds},order)=>({id,name,group,seconds,order,key:id,family:id,asset:'',
  search:(id+' '+name+' interview documentary \u7eaa\u5f55\u7247 \u8bbf\u8c08 \u53e3\u64ad '+['\u4eba\u7269\u4ecb\u7ecd \u4eba\u540d\u6761 lower third','\u8ddd\u79bb \u533a\u95f4 \u6807\u5c3a','\u8d77\u70b9 \u7ec8\u70b9 \u8f68\u8ff9 \u8def\u7ebf'][order]).toLowerCase()}));
export const entries=[...live,...original,...interviews].map(item=>({...item,family:families[item.key]??item.family}));

// Keys, not families: variations of one component can serve different purposes.
const byKey = new Map(entries.map(item => [item.key, item]));
const keys = {
  Signature: [
    'Folio', 'Relief', 'Traverse', 'Rise', 'ChipExplode',
  ],
  Essentials: [
    ...interviews.map(i=>i.key),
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

export const collections = {
  Signature:resolve(keys.Signature),
  Essentials:resolve(keys.Essentials),
  Library:resolve(keys.Library),
  All:resolve([...keys.Signature,...keys.Essentials,...keys.Library]),
};

// A shot may serve multiple purposes. Keep the same editorial order in every filter.
const topics = {
  Documentary: interviews.map(i=>i.key),
  Openers: ['Folio','ChapterMarker-1','ChapterMarker-2','ChapterMarker-3','ChapterWindow','DockTitle',
    'GitHubTrendOpening','InterviewHook','Typeset','Aftertype','KeywordReveal','RankReveal'],
  Text: ['Typeset','Aftertype','KeywordCaption','KeywordReveal','WordRelay','DockTitle','ChapterWindow',
    'InterviewHook','RenaissanceTurn','ArticleSweep','Folio'],
  Transitions: ['Traverse','Aperture','SubjectRelay','SubjectBridge','Handoff','MorphWindow','ScreenExpand','PageTurn'],
  Data: ['Rise','Orbit', ...original.filter(item=>item.group==='Data and Time').map(item=>item.key),
    'ChapterMarker-1','ChapterMarker-3','CashSplit','TierPyramid'],
  Diagrams: ['ChipExplode','BottleneckFlow','OneChange','FeedbackLoop','LogoGroups','TierPyramid',
    'CashSplit','RouteDetour','RequestFork','BillBridge','SplitRejoin','BranchElimination','AgentGrid',
    'StepChain','GitHubWorkflowHandoff','EvidenceChecklist','FactorDeck','ScaleGrid','CardSpotlight'],
  'UI demos': ['RegionLift','ScreenshotSpot','PhoneApproval','ChatExchange','WindowStack','TerminalRun',
    'Focus','MorphWindow','ScreenExpand','ChapterMarker-2','ListExpand','RecordFocus','CardSpotlight'],
  Media: ['SelectionWall','BeforeAfter','CardMerge','PageTurn','MotionWall','MediaWall','GalleryRelay',
    'SubjectRelay','SubjectBridge','DocumentPair','ArticleSweep','EvidenceBoundary','ReportZoom','RegionLift','Focus'],
  Backgrounds: ['Relief','Signal'],
};

export type Category = 'All' | keyof typeof topics;
export const categories:Category[]=['All',...Object.keys(topics) as (keyof typeof topics)[]];
export function matchesCategory(key:string, category:Category) {
  return category==='All'||topics[category].includes(key);
}
