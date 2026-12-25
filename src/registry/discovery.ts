import {motionMeta, type Spec, type Example} from './catalog';

export const componentGroups = ['All','Openers and Emphasis','Processes and Relationships','Data and Time','Interfaces and Actions','Media and Results','Chapters and Transitions'];

function matchesWords(query: string, text: string) {
  const haystack = text.toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(word => haystack.includes(word));
}

const objects: Record<string, string> = {
  MotionWall:'Media',
  OneChange:'Table',
  BootRace:'Window',
  MoveToGrid:'Grid',RequestFork:'Flowchart',
  DocumentPair:'Text',RecordFocus:'Table',
  DocumentOpen:'Document',PageTurn:'Document',PaperStack:'Document',ListExpand:'Ranking',CurveTrace:'Chart',
  StockEvent:'Chart',TokenPrice:'Number',RankShift:'Ranking',
  StockWindow:'Chart',CapRace:'Ranking',TokenSteps:'Number',ModelBoard:'Ranking',CadenceGrid:'Grid',
  ChipFlyover:'Chip',ChipExplode:'Chip',
  AreaLayers:'Chart',DeltaMeasure:'Chart',CrowdLedger:'Table',ColumnArc:'Table',CardSpotlight:'Card',
  FundingPartition:'Chart',ReportZoom:'Table',BillBridge:'Flowchart',OffsetColumns:'Table',ArticleSweep:'Text',MarketStack:'Chart',TierPyramid:'Chart',
  CashSplit:'Flowchart',EquityIssue:'Chart',
  LedgerRelay:'Table',
  TrendBand:'Chart',LimitLine:'Chart',ShareRing:'Chart',AllocationShift:'Chart',LedgerReveal:'Table',RouteDetour:'Flowchart',SplitRejoin:'Flowchart',FactorDeck:'Card',
  EvidenceBoundary:'Chart',
  EvidenceDates:'Timeline',
  BottleneckFlow:'Flowchart',
  BranchElimination:'Flowchart',
  RateCalendar:'Timeline',SelectionWall:'Card',
  GalleryRelay:'Media',RegionLift:'Screenshot',ChatExchange:'Message',SubjectRelay:'Media',BeforeAfter:'Media',WindowStack:'Window',WordRelay:'Text',ScaleGrid:'Grid',
  KeywordReveal:'Text',KeywordCaption:'Text',InterviewHook:'Text',RenaissanceTurn:'Text',
  SkydiveEmailQuestion:'Message',SkydiveReplyReveal:'Message',PhoneApproval:'Message',
  StepChain:'Flowchart',GitHubWorkflowHandoff:'Flowchart',SkydiveTaskFlow:'Flowchart',FeedbackLoop:'Flowchart',GovernanceBridge:'Flowchart',
  AgentGrid:'Grid',AgentReroute:'Grid',SiliconStory:'Chip',EvidenceChecklist:'Card',LogoGroups:'Card',CardMerge:'Card',
  CompareBars:'Chart',GitHubTrendOpening:'Chart',GitHubStarDifference:'Chart',StarGain:'Number',RankReveal:'Number',
  TimeFold:'Calendar',ParallelClock:'Clock',HorizonRuler:'Timeline',HorizonSteps:'Timeline',PredictionGap:'Timeline',
  Focus:'Screenshot',ScreenshotSpot:'Screenshot',Pointer:'Screenshot',GitHubRepoEvidence:'Window',SkydiveInterfaceDemo:'Window',
  TerminalRun:'Window',ScreenExpand:'Window',MorphWindow:'Window',ChapterWindow:'Window',DockTitle:'Text',ChapterMarker:'Number',
  MediaWall:'Media',SubjectBridge:'Media',Handoff:'Media',
};

export function sourceOf(s: Spec, example?: Example) {
  const source = example?.source ?? '';
  if (/^GitHub/i.test(source || s.id)) return 'GitHub Weekly';
  if (/^Skydive/i.test(source || s.id)) return 'Skydive';
  if (/^Kling/i.test(source)) return 'Kling 4.5';
  if (/Dalio/i.test(source)) return 'Dalio interview';
  if (/Altman|a16z/i.test(source)) return 'Altman interview';
  return 'Built-in';
}

export function componentInfo(s: Spec, example?: Example) {
  const meta = motionMeta[s.id];
  const source = sourceOf(s, example);
  const object = objects[s.id] ?? 'Other';
  const reuse = ['SiliconStory','AgentReroute','GitHubRepoEvidence','SkydiveInterfaceDemo','GovernanceBridge','RenaissanceTurn'].includes(s.id)
    ? 'Adapt scene' : example?.media.length ? 'Replace media' : 'Edit parameters';
  const text = [s.id,s.name,s.group,meta?.usage,meta?.description,meta?.adaptation,meta?.tags,object,source,example?.source,
    source === 'Altman interview' ? 'Interview analysis' : '',reuse].join(' ');
  return {source, object, reuse, text};
}

export function durationBand(seconds: number | null) {
  return seconds == null ? 'Unknown duration' : seconds <= 3 ? 'Up to 3 s' : seconds <= 6 ? 'Over 3 to 6 s' : 'Over 6 s';
}

export function findComponents(specs:Spec[], examples:ReadonlyMap<string,Example>, query:string, group:string) {
  return specs.filter(s => (group==='All' || s.group===group) && matchesWords(query,componentInfo(s,examples.get(s.id)).text));
}

export const chapterStyles = [
  {name:'Number Fill', alias:'Filled numeral', description:'Fill the number from the bottom up to introduce the task.', params:{variant:1, title:'Task Breakdown', rank:2, total:5}},
  {name:'Keycap Press', alias:'Keyboard', description:'Press the chapter key to reveal the title.', params:{variant:2, title:'Voice Input', rank:3, total:5}},
  {name:'Progress Ring', alias:'Chapter progress', description:'Show the current chapter as a fraction of the total.', params:{variant:3, title:'Image Zoom', rank:3, total:5}},
];

// Group only the gallery. Timeline and preset IDs always refer to the actual renderer.
export const archived = new Set(['BootRace','ChipFlyover','SiliconStory','GovernanceBridge']);
const parents = new Map(Object.entries({
  PaperStack:'DocumentOpen', StockEvent:'CurveTrace', DeltaMeasure:'TrendBand',
  ColumnArc:'LedgerReveal', ReportZoom:'LedgerReveal', BillBridge:'RouteDetour',
  GalleryRelay:'MediaWall', RankReveal:'GitHubTrendOpening', ChapterWindow:'KeywordReveal',
  ScreenshotSpot:'RegionLift', ScreenExpand:'MorphWindow', SubjectBridge:'SubjectRelay',
  Handoff:'DockTitle', GitHubRepoEvidence:'Focus', GitHubWorkflowHandoff:'StepChain',
  SkydiveTaskFlow:'StepChain', SkydiveInterfaceDemo:'MorphWindow', PredictionGap:'HorizonSteps',
  AgentGrid:'ScaleGrid',
}));
export const familyOf = (id:string) => parents.get(id) ?? id;
export function familyStyles(specs:Spec[], id:string) {
  const family=familyOf(id);
  return specs.filter(s=>familyOf(s.id)===family).sort((a,b)=>Number(b.id===family)-Number(a.id===family));
}
const galleryPriority = new Map(['GitHubTrendOpening','ChapterMarker','KeywordReveal','DockTitle','StarGain',
  'CapRace','ModelBoard','AreaLayers','LedgerRelay',
  'WordRelay','BottleneckFlow','OneChange','RateCalendar','ParallelClock','FeedbackLoop',
  'WindowStack','SelectionWall','LogoGroups','SkydiveEmailQuestion','HorizonSteps',
  'RegionLift','BeforeAfter','RenaissanceTurn','SkydiveReplyReveal','PhoneApproval','GitHubStarDifference','CardMerge','EvidenceBoundary']
  .map((id,index)=>[id,index]));

export function componentCards(specs:Spec[], examples:ReadonlyMap<string,Example>, query:string, group:string, accepts:(s:Spec)=>boolean=()=>true) {
  const visible = specs.filter(s=>!archived.has(s.id) && !parents.has(s.id));
  const rank = (s:Spec) => galleryPriority.get(s.id) ?? galleryPriority.size;
  visible.sort((a,b)=>rank(a)-rank(b));
  return visible.flatMap<{spec:Spec; style?:typeof chapterStyles[number]}>(spec=>{
    const info=componentInfo(spec,examples.get(spec.id));
    const eligible=(s:Spec)=>(group==='All'||s.group===group) && accepts(s);
    if (spec.id !== 'ChapterMarker') {
      const candidates=familyStyles(specs,spec.id).filter(eligible);
      const exact=query.trim().toLowerCase();
      const hit=candidates.find(s=>[s.id.toLowerCase(),s.name.toLowerCase()].includes(exact)) ??
        candidates.find(s=>matchesWords(query,componentInfo(s,examples.get(s.id)).text));
      return hit ? [{spec:hit}] : [];
    }
    if(!eligible(spec))return [];
    const exactStyle = chapterStyles.find(style => [style.name, style.alias, style.params.title]
      .some(label => label.toLowerCase() === query.trim().toLowerCase()));
    if (exactStyle) return [{spec, style: exactStyle}];
    const shared=[spec.id,spec.name,spec.group,info.source,info.object,info.reuse,motionMeta[spec.id].usage,motionMeta[spec.id].adaptation,motionMeta[spec.id].tags];
    return chapterStyles.filter(style=>matchesWords(query,[...shared,style.name,style.alias,style.description,style.params.title].join(' ')))
      .map(style=>({spec,style}));
  });
}
