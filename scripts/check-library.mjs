import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const required = [
  'MotionWall.tsx',
  'OneChange.tsx',
  'BootRace.tsx','BootWorkbench.ts',
  'ActionContinuity.tsx',
  'EvidenceReading.tsx',
  'ArchiveReading.tsx',
  'StudyPalette.ts',
  'ChartMarks.ts',
  'LayerStack.tsx',
  'TechNumbers.tsx',
  'TechCompare.tsx',
  'DiagramShots.tsx',
  'CrossEpisode.tsx',
  'MarketStories.tsx',
  'LedgerRelay.ts',
  'Explain.tsx', 'DepthStage.tsx',
  'Showcase.tsx', 'NarrativeBeats.tsx',
  'ChapterMarker.tsx',
  'discovery.ts',
  'recommend.ts',
  'Continuity.tsx',
  'Cues.tsx',
  'Data.tsx',
  'Focus.tsx',
  'FeedbackLoop.tsx',
  'InterviewDiagrams.tsx',
  'Reasoning.tsx',
  'TimeStories.tsx',
  'Lists.tsx',
  'Packaging.tsx',
  'PhoneApproval.tsx',
  'Screens.tsx',
  'Titles.tsx',
  'catalog.tsx',
  'motion.ts',
  'theme.ts',
  'ui.tsx',
  'case-scenes.tsx',
  'THIRD-PARTY-NOTICES.md',
];

for (const file of required) {
  if (!existsSync(join(root, file))) throw new Error(`Missing library file: ${file}`);
}

const source = readFileSync(join(root, 'catalog.tsx'), 'utf8');
for (const component of [
  'MotionWall',
  'OneChange',
  'BootRace',
  'MoveToGrid','RequestFork',
  'DocumentPair','RecordFocus',
  'DocumentOpen','PageTurn','PaperStack','ListExpand','CurveTrace',
  'ChipFlyover','ChipExplode','StockEvent','TokenPrice','RankShift',
  'StockWindow','CapRace','TokenSteps','ModelBoard','CadenceGrid',
  'AreaLayers','DeltaMeasure','CrowdLedger','ColumnArc','CardSpotlight',
  'FundingPartition','ReportZoom','BillBridge','OffsetColumns','ArticleSweep','MarketStack','TierPyramid',
  'CashSplit','EquityIssue',
  'LedgerRelay',
  'FactorDeck','TrendBand','LimitLine','LedgerReveal','ShareRing','AllocationShift','RouteDetour','SplitRejoin',
  'GalleryRelay','RegionLift','ChatExchange','SubjectRelay','BeforeAfter','WindowStack','WordRelay','ScaleGrid',
  'ChapterMarker',
  'KeywordReveal',
  'CompareBars',
  'FeedbackLoop',
  'HorizonSteps',
  'AgentGrid',
  'AgentReroute',
  'SiliconStory',
  'HorizonRuler',
  'TimeFold',
  'RateCalendar','SelectionWall','BottleneckFlow','EvidenceDates','BranchElimination','EvidenceBoundary',
  'ParallelClock',
  'MediaWall',
  'DockTitle',
  'StarGain',
  'TerminalRun',
  'RankReveal',
  'StepChain',
  'PhoneApproval',
  'KeywordCaption',
  'ChapterWindow',
  'EvidenceChecklist',
  'LogoGroups',
  'Focus',
  'ScreenshotSpot',
  'Pointer',
  'CardMerge',
  'ScreenExpand',
  'MorphWindow',
  'SubjectBridge',
  'Handoff',
  'GitHubTrendOpening',
  'GitHubStarDifference',
  'GitHubRepoEvidence',
  'GitHubWorkflowHandoff',
  'SkydiveEmailQuestion',
  'SkydiveTaskFlow',
  'SkydiveInterfaceDemo',
  'SkydiveReplyReveal',
]) {
  if (!new RegExp(`\\bid:\\s*'${component}'`).test(source))
    throw new Error(`Missing executable component: ${component}`);
}

const variants = [...readFileSync(join(root, 'discovery.ts'), 'utf8').matchAll(/params:\s*\{variant:\s*(\d+)/g)].map(match=>Number(match[1]));
if (variants.join(',') !== '1,2,3') throw Error('Missing or duplicate chapter variant');
console.log('library ok: component catalog and three chapter variants');
