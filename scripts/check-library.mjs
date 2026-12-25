import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { deepStrictEqual } from 'node:assert/strict';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const required = [
  'catalog.tsx', 'index.ts', 'discovery.ts', 'recommend.ts', 'wall-timing.json',
  'src/screens/MotionWall.tsx',
  'src/diagrams/OneChange.tsx',
  'src/editorial/BootRace.tsx','src/editorial/BootWorkbench.ts',
  'src/diagrams/ActionContinuity.tsx',
  'src/editorial/EvidenceReading.tsx',
  'src/editorial/ArchiveReading.tsx',
  'src/core/StudyPalette.ts',
  'src/core/ChartMarks.ts',
  'src/diagrams/LayerStack.tsx',
  'src/charts/TechNumbers.tsx',
  'src/charts/TechCompare.tsx',
  'src/charts/DiagramShots.tsx',
  'src/diagrams/CrossEpisode.tsx',
  'src/diagrams/MarketStories.tsx',
  'src/charts/LedgerRelay.ts',
  'src/diagrams/Explain.tsx', 'src/core/DepthStage.tsx',
  'src/screens/Showcase.tsx', 'src/editorial/NarrativeBeats.tsx',
  'src/titles/ChapterMarker.tsx',
  'src/registry/discovery.ts',
  'src/registry/recommend.ts',
  'src/screens/Continuity.tsx',
  'src/titles/Cues.tsx',
  'src/charts/Data.tsx',
  'src/screens/Focus.tsx',
  'src/diagrams/FeedbackLoop.tsx',
  'src/diagrams/InterviewDiagrams.tsx',
  'src/diagrams/Reasoning.tsx',
  'src/charts/TimeStories.tsx',
  'src/titles/Lists.tsx',
  'src/core/Packaging.tsx',
  'src/screens/PhoneApproval.tsx',
  'src/screens/Screens.tsx',
  'src/titles/Titles.tsx',
  'src/registry/catalog.tsx',
  'motion.ts',
  'src/core/theme.ts',
  'src/core/ui.tsx',
  'src/editorial/case-scenes.tsx',
  'THIRD-PARTY-NOTICES.md',
];

for (const file of required) {
  if (!existsSync(join(root, file))) throw new Error(`Missing library file: ${file}`);
}

const source = readFileSync(join(root, 'src/registry/catalog.tsx'), 'utf8');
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

const variants = [...readFileSync(join(root, 'src/registry/discovery.ts'), 'utf8').matchAll(/params:\s*\{variant:\s*(\d+)/g)].map(match=>Number(match[1]));
if (variants.join(',') !== '1,2,3') throw Error('Missing or duplicate chapter variant');

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
for (const [alias, file] of Object.entries(pkg.browser)) {
  if (!existsSync(join(root, file))) throw Error(`Missing browser target: ${alias} -> ${file}`);
}

const index = readFileSync(join(root, 'docs/catalog.md'), 'utf8');
const ids = [...source.matchAll(/\bid:\s*'([A-Z]\w*)'/g)].map(m => m[1]);
const rows = [...index.matchAll(/^\| [^|]+ \| `([A-Z]\w*)` \|/gm)].map(m => m[1]);
deepStrictEqual(rows.sort(), ids.sort(), 'Component index is out of date');
const readme = readFileSync(join(root, 'README.md'), 'utf8');
const featured = [...readme.matchAll(/<img src="docs\/previews\/([^"/]+\.gif)"/g)].map(m => m[1]);
const indexed = [...index.matchAll(/\]\(previews\/([^)/]+\.gif)\)/g)].map(m => m[1]);
const previews = new Set([...featured, ...indexed]);
deepStrictEqual([...previews].sort(), readdirSync(join(root, 'docs/previews')).filter(f => f.endsWith('.gif')).sort(),
  'Each preview should be reachable from the README or the component index');
if (featured.length !== new Set(featured).size || featured.length % 3 !== 0) {
  throw Error('Expected three distinct previews per README row');
}
const badge = readFileSync(join(root, 'docs/brand/previews.svg'), 'utf8');
if (!badge.includes(`>${featured.length}</text>`) || !readme.includes(`alt="${featured.length} 个动图预览"`)) {
  throw Error('README preview count is out of date');
}

for (const file of ['README.md', 'docs/guide.md', 'docs/catalog.md']) {
  const doc = readFileSync(join(root, file), 'utf8');
  const links = doc.matchAll(/\]\(([^)]+)\)|(?:href|src)="([^"]+)"/g);
  for (const [, md, html] of links) {
    const link = md ?? html;
    if (/^(?:https?:|mailto:)/.test(link)) continue;
    const [path, anchor] = link.split('#');
    const target = path ? resolve(root, dirname(file), path) : join(root, file);
    if (relative(root, target).startsWith('..') || !existsSync(target)) {
      throw Error(`Broken local link in ${file}: ${link}`);
    }
    if (anchor && target.endsWith('.md')) {
      const headings = readFileSync(target, 'utf8').matchAll(/^#+ (.+)$/gm);
      if (![...headings].some(([, title]) => title.toLowerCase().replaceAll(' ', '-') === anchor)) {
        throw Error(`Missing section in ${file}: ${link}`);
      }
    }
  }
}
console.log('library ok: component catalog, chapter variants, browser aliases and docs');
