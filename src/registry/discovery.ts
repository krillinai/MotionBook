import {motionMeta, type Spec, type Example} from './catalog';

export const componentGroups = ['全部','开场与强调','流程与关系','数据与时间','界面与操作','素材与结果','章节与转场'];

function matchesWords(query: string, text: string) {
  const haystack = text.toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(word => haystack.includes(word));
}

const objects: Record<string, string> = {
  MotionWall:'影像',
  OneChange:'表格',
  BootRace:'窗口',
  MoveToGrid:'点阵',RequestFork:'流程图',
  DocumentPair:'文字',RecordFocus:'表格',
  DocumentOpen:'文档',PageTurn:'文档',PaperStack:'文档',ListExpand:'榜单',CurveTrace:'图表',
  StockEvent:'图表',TokenPrice:'数字',RankShift:'榜单',
  StockWindow:'图表',CapRace:'榜单',TokenSteps:'数字',ModelBoard:'榜单',CadenceGrid:'点阵',
  ChipFlyover:'芯片',ChipExplode:'芯片',
  AreaLayers:'图表',DeltaMeasure:'图表',CrowdLedger:'表格',ColumnArc:'表格',CardSpotlight:'卡片',
  FundingPartition:'图表',ReportZoom:'表格',BillBridge:'流程图',OffsetColumns:'表格',ArticleSweep:'文字',MarketStack:'图表',TierPyramid:'图表',
  CashSplit:'流程图',EquityIssue:'图表',
  LedgerRelay:'表格',
  TrendBand:'图表',LimitLine:'图表',ShareRing:'图表',AllocationShift:'图表',LedgerReveal:'表格',RouteDetour:'流程图',SplitRejoin:'流程图',FactorDeck:'卡片',
  EvidenceBoundary:'图表',
  EvidenceDates:'时间轴',
  BottleneckFlow:'流程图',
  BranchElimination:'流程图',
  RateCalendar:'时间轴',SelectionWall:'卡片',
  GalleryRelay:'影像',RegionLift:'截图',ChatExchange:'消息',SubjectRelay:'影像',BeforeAfter:'影像',WindowStack:'窗口',WordRelay:'文字',ScaleGrid:'点阵',
  KeywordReveal:'文字',KeywordCaption:'文字',InterviewHook:'文字',RenaissanceTurn:'文字',
  SkydiveEmailQuestion:'消息',SkydiveReplyReveal:'消息',PhoneApproval:'消息',
  StepChain:'流程图',GitHubWorkflowHandoff:'流程图',SkydiveTaskFlow:'流程图',FeedbackLoop:'流程图',GovernanceBridge:'流程图',
  AgentGrid:'点阵',AgentReroute:'点阵',SiliconStory:'芯片',EvidenceChecklist:'卡片',LogoGroups:'卡片',CardMerge:'卡片',
  CompareBars:'图表',GitHubTrendOpening:'图表',GitHubStarDifference:'图表',StarGain:'数字',RankReveal:'数字',
  TimeFold:'日历',ParallelClock:'时钟',HorizonRuler:'时间轴',HorizonSteps:'时间轴',PredictionGap:'时间轴',
  Focus:'截图',ScreenshotSpot:'截图',Pointer:'截图',GitHubRepoEvidence:'窗口',SkydiveInterfaceDemo:'窗口',
  TerminalRun:'窗口',ScreenExpand:'窗口',MorphWindow:'窗口',ChapterWindow:'窗口',DockTitle:'文字',ChapterMarker:'数字',
  MediaWall:'影像',SubjectBridge:'影像',Handoff:'影像',
};

export function sourceOf(s: Spec, example?: Example) {
  const source = example?.source ?? '';
  if (/^GitHub/i.test(source || s.id)) return 'GitHub 周榜';
  if (/^Skydive/i.test(source || s.id)) return 'Skydive';
  if (/^可灵/.test(source)) return '可灵 4.5';
  if (/达里奥/.test(source)) return '达里奥访谈';
  if (/访谈|a16z/.test(source)) return '奥特曼访谈';
  return '原生组件';
}

export function componentInfo(s: Spec, example?: Example) {
  const meta = motionMeta[s.id];
  const source = sourceOf(s, example);
  const object = objects[s.id] ?? '其他';
  const reuse = ['SiliconStory','AgentReroute','GitHubRepoEvidence','SkydiveInterfaceDemo','GovernanceBridge','RenaissanceTurn'].includes(s.id)
    ? '需适配场景' : example?.media.length ? '需换素材' : '可改参数';
  const text = [s.id,s.name,s.group,meta?.usage,meta?.description,meta?.adaptation,meta?.tags,object,source,example?.source,
    source === '奥特曼访谈' ? '访谈解读' : '',reuse].join(' ');
  return {source, object, reuse, text};
}

export function durationBand(seconds: number | null) {
  return seconds == null ? '时长未知' : seconds <= 3 ? '3 秒以内' : seconds <= 6 ? '3 至 6 秒' : '6 秒以上';
}

export function findComponents(specs:Spec[], examples:ReadonlyMap<string,Example>, query:string, group:string) {
  return specs.filter(s => (group==='全部' || s.group===group) && matchesWords(query,componentInfo(s,examples.get(s.id)).text));
}

export const chapterStyles = [
  {name:'序号填充', alias:'任务拆解', description:'从数字下缘开始填色，用实心序号引出任务', params:{variant:1, title:'Task Breakdown', rank:2, total:5}},
  {name:'键帽切章', alias:'语音输入', description:'将章节编号排作快捷键，按下后带出标题', params:{variant:2, title:'Voice Input', rank:3, total:5}},
  {name:'环形进度', alias:'图片放大', description:'按实际章节总数标出当前阅读位置', params:{variant:3, title:'Image Zoom', rank:3, total:5}},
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
    const eligible=(s:Spec)=>(group==='全部'||s.group===group) && accepts(s);
    if (spec.id !== 'ChapterMarker') {
      const candidates=familyStyles(specs,spec.id).filter(eligible);
      const exact=query.trim().toLowerCase();
      const hit=candidates.find(s=>[s.id.toLowerCase(),s.name.toLowerCase()].includes(exact)) ??
        candidates.find(s=>matchesWords(query,componentInfo(s,examples.get(s.id)).text));
      return hit ? [{spec:hit}] : [];
    }
    if(!eligible(spec))return [];
    const shared=[spec.id,spec.name,spec.group,info.source,info.object,info.reuse,motionMeta[spec.id].usage,motionMeta[spec.id].adaptation,motionMeta[spec.id].tags];
    return chapterStyles.filter(style=>matchesWords(query,[...shared,style.name,style.alias,style.description,style.params.title].join(' ')))
      .map(style=>({spec,style}));
  });
}
