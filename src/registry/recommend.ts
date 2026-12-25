import {catalog, initial, validate, type Example, type Params} from './catalog';
import {archived, chapterStyles, componentInfo} from './discovery';

// Specific cues come before general topics. Exact names and IDs take priority.
const actions: [RegExp, string][] = [
  [/tilted (?:gallery|wall)|(?:moving|motion|media) wall/, 'MotionWall'],
  [/(?:change|vary) (?:only |just )?one (?:variable|condition)/, 'OneChange'],
  [/boot (?:speed|times?|race)|dual clock/, 'BootRace'],
  [/move .*(?:row|entry|text).*column/, 'MoveToGrid'],
  [/(?:route|forward|escalate).*(?:ticket|request)|request.*handed off/, 'RequestFork'],
  [/turn (?:the )?pages|flip through/, 'PageTurn'],
  [/open (?:the |a )?(?:file|document|report)/, 'DocumentOpen'],
  [/stack of (?:paper|documents)/, 'PaperStack'],
  [/adjacent (?:rows|entries)/, 'ListExpand'],
  [/trace .*curve|mark a data point/, 'CurveTrace'],
  [/zoom.*(?:archive|photo)/, 'Focus'],
  [/compare .*documents|side.by.side excerpts/, 'DocumentPair'],
  [/(?:verify|check|inspect).*row/, 'RecordFocus'],
  [/stock.*(?:benchmark|index)|benchmark.*stock/, 'StockWindow'],
  [/market cap.*(?:rank|race|overtake)/, 'CapRace'],
  [/(?:token|model|api).*price.*(?:history|versions)/, 'TokenSteps'],
  [/(?:model|ai|coding).*benchmark|humaneval/, 'ModelBoard'],
  [/(?:annual|yearly|rocket).*launch/, 'CadenceGrid'],
  [/exploded view|separate .*layers/, 'ChipExplode'],
  [/fly over .*chip array/, 'ChipFlyover'],
  [/stock.*(?:event|earnings|release)|earnings.*stock/, 'StockEvent'],
  [/(?:token|inference|api).*(?:price|cost|budget)/, 'TokenPrice'],
  [/rank(?:s|ings?)? (?:change|shift)|change.*rankings/, 'RankShift'],
  [/stacked area/, 'AreaLayers'],
  [/percentage (?:change|gain|drop)/, 'DeltaMeasure'],
  [/group.*(?:per.person|average|ledger)/, 'CrowdLedger'],
  [/arc.*columns|columns.*arc/, 'ColumnArc'],
  [/cards?.*(?:spotlight|focus)/, 'CardSpotlight'],
  [/post.money|funding.*ownership/, 'FundingPartition'],
  [/zoom.*report|report.*final column/, 'ReportZoom'],
  [/payment.*intermediary/, 'BillBridge'],
  [/gains.*losses|negative.*positive columns/, 'OffsetColumns'],
  [/highlight.*(?:passage|paragraph|sentence)/, 'ArticleSweep'],
  [/stacked bars|market share over time/, 'MarketStack'],
  [/five (?:levels|tiers)/, 'TierPyramid'],
  [/split .*payment|platform fee/, 'CashSplit'],
  [/dilution|issue new shares/, 'EquityIssue'],
  [/(?:table|ledger).*(?:ring|donut)/, 'LedgerRelay'],
  [/cross.*(?:limit|threshold)/, 'LimitLine'],
  [/highlight.*(?:trend|line chart)/, 'TrendBand'],
  [/(?:ring|pie|donut) chart/, 'ShareRing'],
  [/redistribute|reallocate/, 'AllocationShift'],
  [/table.*(?:reveal|row focus)/, 'LedgerReveal'],
  [/route.*intermediary|indirect route/, 'RouteDetour'],
  [/paths.*(?:merge|rejoin)/, 'SplitRejoin'],
  [/reveal .*factors|flip .*cards/, 'FactorDeck'],
  [/correlation.*causation|evidence.*claim/, 'EvidenceBoundary'],
  [/compare .*dates|publication dates/, 'EvidenceDates'],
  [/rule out.*(?:path|branch|hypothesis)/, 'BranchElimination'],
  [/bottleneck|queue.*review|backlog/, 'BottleneckFlow'],
  [/(?:per day|daily rate|each day)/, 'RateCalendar'],
  [/filter.*(?:detail|candidate)|shortlist/, 'SelectionWall'],
  [/carousel|slideshow/, 'GalleryRelay'],
  [/(?:lift|zoom).*screenshot/, 'RegionLift'],
  [/chat bubbles|chat.*replies/, 'ChatExchange'],
  [/new subject|subject handoff/, 'SubjectRelay'],
  [/before and after|comparison slider/, 'BeforeAfter'],
  [/stack.*windows|layered windows/, 'WindowStack'],
  [/three keywords|word morph/, 'WordRelay'],
  [/(?:each|per) (?:cell|square)/, 'ScaleGrid'],
  [/parallel (?:tasks|groups|tests|experiments)|groups of experiments/, 'ParallelClock'],
  [/compress.*(?:time|years?|months?|days?)|(?:years?|days?|months?) (?:to|into) \d/, 'TimeFold'],
  [/(?:agents|robots).*(?:parallel|split|reroute|divide)/, 'AgentReroute'],
];
const broad: [RegExp, string][] = [
  [/agents/, 'AgentGrid'], [/iteration|feedback/, 'FeedbackLoop'], [/forecast/, 'PredictionGap'],
  [/approval|permission/, 'PhoneApproval'], [/click/, 'Pointer'], [/rank|leaderboard/, 'RankReveal'],
  [/stars|growth/, 'StarGain'], [/data|number|percent|compare/, 'CompareBars'],
  [/website|interface/, 'ScreenExpand'], [/steps|first.*then/, 'StepChain'],
  [/zoom|detail/, 'Focus'], [/chapter/, 'ChapterMarker'], [/keyword/, 'KeywordReveal'],
];

function explicitNumber(line: string) {
  const stars = line.match(/^(?:gained |added )?(\d+|\d{1,3}(?:,\d{3})+) (?:new )?stars?(?: this (week|month)| today)?[.!]?$/i);
  if (stars) return {label: stars[2] ? `This ${stars[2]}` : 'Stars', value: Number(stars[1].replaceAll(',', '')), prefix: '+', unit: '', star: 1};
  const rate = line.match(/^(accuracy|success rate|pass rate|recall)(?: is| reached|:)?\s+(\d+(?:\.\d{1,4})?)\s*%[.!]?$/i);
  if (rate && Number(rate[2]) <= 100) return {label: rate[1], value: Number(rate[2]), prefix: '', unit: '%', star: 0};
}

export function suggestMotion(line: string, examples: ReadonlyMap<string, Example> = new Map(), specificOnly = false) {
  const name = line.trim().toLowerCase();
  const exact = catalog.find(s => s.name.toLowerCase() === name || s.id.toLowerCase() === name);
  const chapter = chapterStyles.find(s => [s.name, s.alias, s.params.title].some(text => text.toLowerCase() === name));
  const number = explicitNumber(line.trim());
  const patterns = specificOnly ? actions : [...actions, ...broad];
  const negative = /\b(?:avoid|not|never|without|no|skip|don't)\b/.test(name);
  const id = exact?.id ?? (chapter ? 'ChapterMarker' : number ? 'StarGain' : negative ? undefined : patterns.find(([re]) => re.test(name))?.[1]);
  const spec = catalog.find(s => s.id === id);
  if (!spec || (!specificOnly && !exact && archived.has(spec.id))) return {reason: 'No matching action'};
  const example = examples.get(spec.id);
  const suggestion = {component: spec.id, name: chapter?.name ?? spec.name, seconds: spec.seconds};
  const review = (reason: string) => ({...suggestion, reason});
  if (chapter) return {...review('Check the chapter title, number and total.'), variant: chapter.params.variant};
  if (!number && !example) return review(exact ? 'Enter the parameters for this shot.' : 'No registered example.');

  // Only build presets from explicit quantities. Never borrow missing values from another shot.
  const input = name.replace(/\b\d{1,3}(?:,\d{3})+\b/g, n => n.replaceAll(',', ''));
  const invalidCount = /[+-]\d|\d[.,]\d/.test(input);
  const info = componentInfo(spec, example);
  let params: Params;
  if (number) {
    params = {...initial(spec).params, ...number};
  } else if (id === 'RateCalendar' || id === 'ScaleGrid') {
    const total = input.match(/\b(\d+) (items|tasks|agents|people|units|files)\b(?! (?:per|each))/);
    const rate = id === 'RateCalendar'
      ? input.match(/\b(\d+) (items?|tasks?|agents?|people|units?|files?) (?:per|each) day\b/)
      : input.match(/\b(\d+) (items?|tasks?|agents?|people|units?|files?) per (?:cell|square)\b/) ??
        input.match(/each (?:cell|square) (?:represents|means) (\d+) (items?|tasks?|agents?|people|units?|files?)\b/);
    if (invalidCount || !total || !rate || total.index === rate.index || total[2].replace(/s$/, '') !== rate[2].replace(/s$/, ''))
      return review('Specify a total and a matching count per day or cell.');
    params = id === 'RateCalendar' ? {total: +total[1], daily: +rate[1], unit: total[2]}
      : {title: 'Scale', total: +total[1], perCell: +rate[1], unit: total[2]};
  } else if (id === 'TimeFold') {
    const spans = [...input.matchAll(/\b(\d+) (year|month|day)s?\b/g)];
    if (invalidCount || spans.length !== 2 || spans[0][2] !== spans[1][2]) return review('Check both durations and their units.');
    const before = +spans[0][1], target = +spans[1][1];
    const copies = [10,9,8,7,6,5,4,3,2].find(n => before % n === 0);
    if (!copies) return review('Adjust the calendar grouping.');
    const unit = spans[0][2] === 'year' ? 'yr' : spans[0][2] === 'month' ? 'mo' : 'day';
    params = {block: before / copies, copies, target, unit, title: 'Workload'};
  } else if (id === 'AgentReroute') {
    const count = input.match(/\b(\d+) (agents|robots)\b/);
    if (invalidCount || !count) return review('Check the group size.');
    params = {perGroup: +count[1] / 100, task: 'One task', unit: count[2]};
  } else if (id === 'ParallelClock') {
    const groups = input.match(/\b(\d+) (?:parallel )?(?:groups|tasks|tests|experiments)\b/);
    const elapsed = input.match(/\b(\d+) days? (?:elapsed|passed)\b/);
    const duration = input.match(/\b(?:for|duration:?) (\d+) days?\b/);
    if (invalidCount || !groups || !elapsed || !duration) return review('Specify group count, duration and elapsed days.');
    params = {groups: +groups[1], elapsed: +elapsed[1], duration: +duration[1], action: 'Wait', unit: 'days', subject: 'Tasks', title: 'Parallel tasks'};
  } else {
    const checks: Record<string, string> = {
      MotionWall: 'Check that the main action starts after the clip returns to full screen.',
      OneChange: 'Change only one condition, pause for a prediction and verify the outcome.',
      BootRace: 'Check both deadlines, success counts and boot times. Use a landscape frame.',
      MoveToGrid: 'Check both columns, the moved item and error counts against equal totals.',
      RequestFork: 'Verify the notification, exception and default route.',
    };
    return review(checks[spec.id] ?? (info.reuse === 'Replace media' ? 'Replace the media.' : 'Enter the parameters for this shot.'));
  }
  const preset = {...initial(spec, example), params};
  try { validate(preset, example); } catch { return review('Check the values and grouping.'); }
  return {...suggestion, preset, reason: info.reuse === 'Adapt scene' ? 'Check the routing diagram.' : 'Matched'};
}
