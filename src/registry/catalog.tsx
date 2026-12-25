import React from 'react';
import {textWidth} from '../../motion';
import { AbsoluteFill, Img, OffthreadVideo } from 'remotion';
import { GalleryRelay, RegionLift, SubjectRelay, BeforeAfter, WindowStack } from '../screens/Showcase';
import { BottleneckFlow, ChatExchange, WordRelay, ScaleGrid } from '../editorial/NarrativeBeats';
import { RateCalendar, SelectionWall } from '../editorial/Editorial';
import { EvidenceBoundary, EvidenceDates } from '../editorial/ShotLayers';
import {
  Frame,
  S,
  StarGain,
  CompareBars,
  RankReveal,
  StepChain,
  KeywordReveal,
  KeywordCaption,
  DockTitle,
  ChapterWindow,
  TerminalRun,
  MediaWall,
  SubjectBridge,
  MorphWindow,
  ScreenExpand,
  CardMerge,
  EvidenceChecklist,
  PhoneApproval,
  ScreenshotSpot,
  Focus,
  LogoGroups,
  Pointer,
  Handoff,
  center,
  useT,
  q,
  stageBox,
} from '../../index';
import palettes from '../core/palettes.json';
import {
  GitHubRepoEvidence,
  GitHubStarDifference,
  GitHubTrendOpening,
  rankingData,
  GitHubWorkflowHandoff,
  SkydiveEmailQuestion,
  SkydiveInterfaceDemo,
  SkydiveReplyReveal,
  SkydiveTaskFlow,
  InterviewHook,
  PredictionGap,
  GovernanceBridge,
  RenaissanceTurn,
  caseSceneMeta,
} from '../editorial/case-scenes';
import { FeedbackLoop } from '../diagrams/FeedbackLoop';
import { HorizonSteps, AgentGrid } from '../diagrams/InterviewDiagrams';
import { AgentReroute, BranchElimination, SiliconStory, HorizonRuler } from '../diagrams/Reasoning';
import { TimeFold, ParallelClock } from '../charts/TimeStories';
import {DocumentPair,RecordFocus,rowsOf} from '../editorial/EvidenceReading';
import {MoveToGrid,RequestFork} from '../diagrams/ActionContinuity';
import {BootRace,checkRace} from '../editorial/BootRace';
import {MotionWall} from '../screens/MotionWall';
import {OneChange} from '../diagrams/OneChange';
import {DocumentOpen,PageTurn,PaperStack,ListExpand,CurveTrace,samples,valuesOf} from '../editorial/ArchiveReading';
import { ChapterMarker } from '../titles/ChapterMarker';
import {CashSplit,EquityIssue,settlement,issuance} from '../diagrams/MarketStories';
import {FundingPartition,ReportZoom,BillBridge,OffsetColumns,ArticleSweep,MarketStack,TierPyramid,validateCrossEpisode} from '../diagrams/CrossEpisode';
import {AreaLayers,DeltaMeasure,CrowdLedger,ColumnArc,CardSpotlight,validateDiagrams} from '../charts/DiagramShots';
import {ChipFlyover,ChipExplode} from '../diagrams/LayerStack';
import {StockEvent,TokenPrice,RankShift,validateTech} from '../charts/TechNumbers';
import {StockWindow,CapRace,TokenSteps,ModelBoard,CadenceGrid,validateCompare} from '../charts/TechCompare';
import {TrendBand,LimitLine,ShareRing,AllocationShift,LedgerReveal,LedgerRelay,RouteDetour,SplitRejoin,FactorDeck,validateExplanation} from '../diagrams/Explain';

export const fps = 30;
export const colors = palettes;
export type Params = Record<string, string | number>;
export type Example = {
  id: string;
  component: string;
  source: string;
  params: Params;
  media: string[];
  copy?: Record<string, string>;
  area?: { source: typeof source; target: typeof target };
  point?: [number, number];
  marks?: number[];
  dialFrom?: number;
  mediaBase?: string;
  render?: boolean;
};
type Input = Example & { still: boolean; playing: boolean; speed: number };
type Field =
  | { label: string; value: string; max: number; optional?: boolean; multiline?: boolean }
  | { label: string; value: number; min: number; max: number; overlay?: readonly string[]; decimals?: number; options?: readonly string[] };
export type Spec = {
  id: string;
  name: string;
  group: string;
  seconds: number;
  poster: number;
  fields: Record<string, Field>;
  draw: (p: Params, input?: Input) => React.ReactNode;
};
const text = (label: string, value: string, max = 8): Field => ({ label, value, max });
const num = (label: string, value: number, max: number, min = 0): Field => ({
  label,
  value,
  min,
  max,
});
const phrase = { lead: text('Lead-in', 'One take, ',10), keyword: text('Keyword', 'three edits',11) };
const steps = {
  one: text('Step 1', 'Script'),
  two: text('Step 2', 'Visuals'),
  three: text('Step 3', 'Export'),
};
const full = { ...stageBox, radius: 0 },
  inset = { x: 320, y: 180, w: 1280, h: 720, radius: 35 };
const pair = { left: text('Previous scene', 'Audio'), right: text('Next scene', 'Video') };
const source = { w: 2880, h: 1620 };
const target = { x: 1430, y: 722, w: 1030, h: 180 };

export type MotionMeta = {
  description: string;
  usage: string;
  adaptation?: string;
  tags: string[];
};

export const motionMeta: Record<string, MotionMeta> = {
  MotionWall: { usage: 'Move between a clip and a collection', description: 'Pull a playing clip into a tilted wall, then return it to full screen.', adaptation: 'Keep the same subject playing. Background tiles may repeat and do not indicate quantity.', tags: ['tilted gallery','media wall','continuous zoom'] },
  DocumentOpen: { usage: 'Introduce a source', description: 'Open a file, zoom in on its first page and highlight the title.', adaptation: 'Keep the file name separate from the title. A mock page is not an original document.', tags: ['archive reading','file','cover'] },
  PageTurn: { usage: 'Review selected pages', description: 'Flip through selected page numbers and hold on the last one.', adaptation: 'Use ascending page numbers and a matching image for each page when citing evidence.', tags: ['archive reading','page turn','book'] },
  PaperStack: { usage: 'Return to a cover', description: 'Drop sheets into a stack and lift the camera back to the cover.', adaptation: 'Stack thickness does not indicate a page count.', tags: ['archive reading','3D','document'] },
  ListExpand: { usage: 'Adjacent list entries', description: 'Pull two neighboring entries out of a list without reordering them.', adaptation: 'Keep the original order and do not add ranks.', tags: ['archive reading','list','neighbors'] },
  CurveTrace: { usage: 'Read a data point', description: 'Draw a curve and pause at a selected reading.', adaptation: 'Supply evenly spaced nonnegative samples. Distinguish examples from measurements.', tags: ['archive reading','line chart','marker'] },
  OneChange: { usage: 'Prediction and testing', description: 'Change one condition, pause for a prediction, then reveal the outcome.', adaptation: 'Hold the subject and test criteria constant. The result may stay the same.', tags: ['science explainer','hypothesis','controlled experiment'] },
  BootRace: { usage: 'Build limits and boot times', description: 'Compare two build deadlines and the time each system takes to boot.', adaptation: 'Use only when the left build times out, the right succeeds at least once, and both finish with more time.', tags: ['boot race','3D workbench','rack focus'] },
  MoveToGrid: { usage: 'Edit accuracy', description: 'Move an entry between columns, then compare two groups of edits.', adaptation: 'Move rather than copy. Use equal totals. The grid does not identify individual errors.', tags: ['object continuity','edit count','move row'] },
  RequestFork: { usage: 'Exceptions and notifications', description: 'Follow a request down the default path or through an exception.', adaptation: 'Specify the condition, notification and both destinations. Arrows do not measure traffic.', tags: ['object continuity','route','ticket','handoff'] },
  DocumentPair: { usage: 'Compare two sources', description: 'Put two short excerpts side by side with their sources.', adaptation: 'Check that the excerpts are comparable. Titles alone do not establish a claim.', tags: ['originals','excerpts','comparison'] },
  RecordFocus: { usage: 'Scope of a test', description: 'Locate one record and reveal the result for that row.', adaptation: 'Keep two to five rows in order. Do not generalize a single result to the entire table.', tags: ['verification','review','record'] },
  StockEvent: { usage: 'Price around an event', description: 'Mark an event between consecutive closing prices.', adaptation: 'Use 4 to 40 consistent daily closes. Timing alone does not show causation.', tags: ['stock price','earnings','line chart'] },
  StockWindow: { usage: 'Relative returns', description: 'Compare a stock with a benchmark around an event.', adaptation: 'Use 4 to 40 matching trading days with at least two closes on each side. Report the gap in percentage points.', tags: ['index','earnings','stock price'] },
  CapRace: { usage: 'Rank companies over time', description: 'Track four companies through four market cap snapshots.', adaptation: 'Keep currency and input order fixed. Avoid ties and show values only at snapshots.', tags: ['market value','ranking','leaderboard'] },
  TokenSteps: { usage: 'Pricing across versions', description: 'Raise columns for four successive model prices.', adaptation: 'Use one currency and standard prices per million input tokens. Exclude cache and batch discounts.', tags: ['API','AI','cost','price trend'] },
  ModelBoard: { usage: 'Compare model scores', description: 'Zoom in on a dot plot to show the gap between top scores.', adaptation: 'Compare five models on the same 100-point test. Higher scores win and ties are allowed.', tags: ['AI','leaderboard','benchmark','dot plot'] },
  CadenceGrid: { usage: 'Annual launch counts', description: 'Build a grid of launches for each of four years.', adaptation: 'Use 0 to 180 launches per year and distinguish attempts from successful launches.', tags: ['rocket','space','frequency'] },
  TokenPrice: { usage: 'Inference costs', description: 'Compare two unit prices and the volume a fixed budget buys.', adaptation: 'Use one currency and one flat rate per million tokens. Exclude discounts and price tiers.', tags: ['AI','API','budget','price cut'] },
  RankShift: { usage: 'Compare two rankings', description: 'Connect company ranks across two periods.', adaptation: 'Keep company order fixed in the input. Rank values from high to low without ties.', tags: ['slope chart','leaderboard','overtake'] },
  ChipFlyover: { usage: 'Locate a chip', description: 'Fly across a chip array and land on a single unit.', adaptation: 'Choose the entry direction. The array does not represent an actual count.', tags: ['chip','array','hardware'] },
  ChipExplode: { usage: 'Show internal structure', description: 'Separate stacked layers, highlight one and reassemble the stack.', adaptation: 'Use 3 to 9 layers. This diagram does not measure thickness or material use.', tags: ['chip','exploded view','3D'] },
  AreaLayers: { usage: 'Composition over time', description: 'Build three area layers and read the total for the final period.', adaptation: 'Use three additive series of 12 nonnegative values with matching dates and units.', tags: ['area chart','distribution','time series'] },
  DeltaMeasure: { usage: 'Relative change', description: 'Measure the percentage change between two points on a line.', adaptation: 'Use 12 nonnegative readings. The nonzero starting value is the denominator.', tags: ['growth','decline','delta'] },
  CrowdLedger: { usage: 'Per-person amounts', description: 'Divide ten figures into three groups and compare totals and averages.', adaptation: 'Keep all groups nonempty and enter totals, not averages.', tags: ['population','ledger','average'] },
  ColumnArc: { usage: 'Compare distant columns', description: 'Connect two cells in a table with a curved arrow.', adaptation: 'Enter three rows of three nonnegative values. The arc joins columns one and three in row two.', tags: ['finance','table','arrow'] },
  CardSpotlight: { usage: 'Focus on a sequence', description: 'Bring the middle three cards to the foreground in turn.', adaptation: 'Give all five cards distinct names. Positions two through four receive focus.', tags: ['deck','sequence','focus'] },
  FundingPartition: { usage: 'Ownership after funding', description: 'Show how new investments change ownership, valuation and cash.', adaptation: 'Assume primary shares issued at one price with no fees or transfers. Use the same unit for all three investments and valuation.', tags: ['equity','financing','shareholders'] },
  ReportZoom: { usage: 'Reveal the final column', description: 'Move closer to a report and reveal the last column.', adaptation: 'Use three periods of nonnegative values. Check dates and units for both rows.', tags: ['table','earnings','report'] },
  BillBridge: { usage: 'Trace a payment', description: 'Reroute a payment through an intermediary.', adaptation: 'Read left to right. Arrows indicate direction, not amounts.', tags: ['cash flow','transfer','money'] },
  OffsetColumns: { usage: 'Compare signed amounts', description: 'Place losses on the left and gains on the right.', adaptation: 'Enter absolute values in one unit and verify the closing claim.', tags: ['offset','profit','loss'] },
  ArticleSweep: { usage: 'Highlight a passage', description: 'Sweep a marker across two lines while keeping the paragraph in view.', adaptation: 'Lines two and four of six are highlighted. Reflowed text is not an original source.', tags: ['text','highlighter','article'] },
  MarketStack: { usage: 'Market share over time', description: 'Stack two complementary shares for each period.', adaptation: 'Use two exclusive categories covering the whole. Enter 4 to 36 integer percentages and update the date range.', tags: ['bar chart','percent','market'] },
  TierPyramid: { usage: 'Explain a hierarchy', description: 'Reveal five levels and their captions in order.', adaptation: 'Use distinct levels. The order is categorical, not quantitative.', tags: ['pyramid','hierarchy','classification'] },
  TrendBand: { usage: 'Highlight part of a trend', description: 'Mark an interval on a line chart.', adaptation: 'Choose a range based on six evenly spaced observations.', tags: ['line chart','band','range'] },
  LimitLine: { usage: 'Locate a crossing', description: 'Mark where a series crosses a threshold.', adaptation: 'Use six evenly spaced samples and a threshold in the same unit.', tags: ['limit','alert','line chart'] },
  ShareRing: { usage: 'Highlight one share', description: 'Pull a slice out of a ring and show its percentage.', adaptation: 'Use exactly three nonoverlapping categories that cover the whole.', tags: ['donut','pie chart','percentage'] },
  AllocationShift: { usage: 'Redistribute a fixed total', description: 'Divide a fixed area into three colored regions.', adaptation: 'Enter integer percentages for the first two shares. Keep the total fixed.', tags: ['allocation','shares','split'] },
  CashSplit: { usage: 'Split a payment', description: 'Divide one payment into two proportional streams.', adaptation: 'Enter the total and second payment as positive integers in the same unit.', tags: ['revenue','fee','cash flow'] },
  EquityIssue: { usage: 'New share issuance', description: 'Expand the share count while keeping one holding fixed.', adaptation: 'Assume no new purchases by the existing holder. Use whole shares with at most 120 after issuance.', tags: ['equity','dilution','ownership'] },
  LedgerReveal: { usage: 'Read a report', description: 'Reveal a table column by column and pause on one row.', adaptation: 'Use consistent units and do not mix quarterly and cumulative totals.', tags: ['ledger','report','row'] },
  LedgerRelay: { usage: 'Trace a share to its source', description: 'Follow a row from the final column into a ring chart.', adaptation: 'Choose a row. The three final values must be additive, mutually exclusive and in one unit.', tags: ['budget','ring','table','breakdown'] },
  RouteDetour: { usage: 'Explain an indirect route', description: 'Replace a direct connection with a path through a third node.', adaptation: 'Verify direction and the reason a direct link is unavailable.', tags: ['intermediary','flow','routing'] },
  SplitRejoin: { usage: 'Parallel effects', description: 'Split a path in two and bring the branches back together.', adaptation: 'Use verified or explicitly hypothetical links. Line widths do not imply weights.', tags: ['branches','parallel','merge'] },
  FactorDeck: { usage: 'Explain three factors', description: 'Flip three cards to reveal one factor at a time.', adaptation: 'Give each short label a separate explanation.', tags: ['cards','causes','reasons'] },
  EvidenceBoundary: { usage: 'Separate fact from inference', description: 'Mark what a chart shows and leave the untested claim as a question.', adaptation: 'Check the crop and preserve relevant context.', tags: ['correlation','causation','observation'] },
  EvidenceDates: { usage: 'Compare publication dates', description: 'Place two dated events alongside the original text.', tags: ['report','year','timeline'] },
  BottleneckFlow: { usage: 'Locate a constraint', description: 'Show work queuing up at a slower stage in a process.', tags: ['queue','backlog','capacity'] },
  BranchElimination: { usage: 'Rule out a hypothesis', description: 'Cross out a failed path and leave an unresolved branch open.', tags: ['trial and error','decision tree','alternatives'] },
  GalleryRelay: { usage: 'Preview multiple works', description: 'Cycle through three pieces of media in sequence.', adaptation: 'Check the order. Do not count repeated images as distinct results.', tags: ['carousel','slideshow','essentials'] },
  RegionLift: { usage: 'Explain a screenshot', description: 'Raise a selected region above the surrounding screen.', adaptation: 'Check the crop against the source dimensions and keep text intact.', tags: ['screenshot','zoom','essentials'] },
  ChatExchange: { usage: 'Demonstrate a conversation', description: 'Type a prompt and reveal three replies in order.', adaptation: 'Label simulated messages appropriately when presenting evidence.', tags: ['chat bubbles','messages','essentials'] },
  SubjectRelay: { usage: 'Change the main subject', description: 'Move one subject aside as the next takes over.', adaptation: 'Choose frames with clear focal points and check the handoff.', tags: ['transition','subject','essentials'] },
  BeforeAfter: { usage: 'Compare two versions', description: 'Slide a divider across two versions of the same shot.', adaptation: 'Align both images and compare the same region.', tags: ['slider','comparison','essentials'] },
  WindowStack: { usage: 'Build a layered interface', description: 'Bring successive windows forward while keeping the previous ones visible.', adaptation: 'Use windows from the same task or a clearly labeled mockup.', tags: ['terminal','multitasking','essentials'] },
  WordRelay: { usage: 'Connect three keywords', description: 'Replace each word with the next, then resolve the sequence into a sentence.', adaptation: 'Match the words to the narration and verify the closing claim.', tags: ['kinetic type','keyword morph','essentials'] },
  ScaleGrid: { usage: 'Make a count visible', description: 'Expand one cell into a grid as the count follows the lit cells.', adaptation: 'Set the total, unit and value per cell.', tags: ['dot matrix','quantity','essentials'] },
  RateCalendar: { usage: 'Estimate a duration', description: 'Rearrange a fixed count into a timeline based on a daily rate.', adaptation: 'Use a stated daily rate and 365.25 days per year, not a business calendar.', tags: ['daily rate','conversion','timeline'] },
  SelectionWall: { usage: 'Choose from a collection', description: 'Expand a question into candidates, group the shortlist and open one result.', tags: ['filter','selection','details'] },
  ChapterMarker: { usage: 'Introduce a chapter', description: 'Fill a number, press a key or advance a ring before revealing the title.', adaptation: 'Set the title, chapter number and total. The number cannot exceed the total.', tags: ['number fill','keycap','progress ring','chapter navigation'] },
  AgentReroute: { usage: 'Reassign parallel work', description: 'Split a task three ways and redirect a blocked group to help another.', tags: ['agents','collaboration','reroute'] },
  AgentGrid: { usage: 'Show a group working together', description: 'Visualize a group as dots and shift attention to their shared goal.', tags: ['agents','scale','collaboration'] },
  SiliconStory: { usage: 'Compare two designs', description: 'Place two chip generations side by side to explore design changes.', tags: ['chip','performance','hardware'] },
  HorizonRuler: { usage: 'Compare time spans', description: 'Keep the ruler fixed while two time spans shrink in sequence.', tags: ['timeline','forecast','ruler'] },
  HorizonSteps: { usage: 'Explain a forecast horizon', description: 'Show three spans and leave the last outcome open.', tags: ['year','forecast','timeline'] },
  FeedbackLoop: { usage: 'Explain iteration', description: 'Route the output back to the start as the next input.', tags: ['iteration','feedback','cycle'] },
  TimeFold: { usage: 'Compare durations', description: 'Unfold calendar pages to total the workload, then collapse them into a target span.', tags: ['compress time','efficiency','schedule'] },
  ParallelClock: { usage: 'Measure elapsed time', description: 'Expand one task into parallel groups, then follow the clock for just one group.', tags: ['elapsed time','parallel tasks','clock','wait'] },
  KeywordReveal: { usage: 'Lead with a claim', description: 'Show a sentence, then bring its key phrase forward.', tags: ['opener','emphasis','text'] },
  CompareBars: { usage: 'Compare two values', description: 'Draw two bars on the same scale to show their difference.', tags: ['bar chart','data','comparison'] },
  MediaWall: { usage: 'Focus on one example', description: 'Show several frames together and zoom in on the main one.', tags: ['gallery','focus','collection'] },
  DockTitle: { usage: 'Anchor a section title', description: 'Shrink a numbered title into the corner of the frame.', tags: ['chapter','number','title'] },
  StarGain: { usage: 'Show a single metric', description: 'Count from zero to a target value.', tags: ['counter','stars','growth','percentage','accuracy','price','decimals','negative'] },
  TerminalRun: { usage: 'Demonstrate a command', description: 'Type a command, display its output and zoom in on the result.', tags: ['shell','CLI','code'] },
  RankReveal: { usage: 'Reveal the winner last', description: 'Flip the entries in reverse order and highlight the winner.', tags: ['leaderboard','rank','countdown'] },
  StepChain: { usage: 'Explain a workflow', description: 'Connect steps in the order a viewer should follow.', tags: ['tutorial','process','workflow'] },
  PhoneApproval: { usage: 'Confirm a request', description: 'Show the notification, approval and result in one interaction.', tags: ['permission','confirmation','phone'] },
  KeywordCaption: { usage: 'Emphasize spoken words', description: 'Underline a keyword in sync with the narration.', tags: ['subtitles','voiceover','emphasis'] },
  ChapterWindow: { usage: 'Transition into an explanation', description: 'Open a new section inside the current frame.', tags: ['chapter','transition','window'] },
  EvidenceChecklist: { usage: 'Verify multiple points', description: 'Check off supporting items one by one.', tags: ['proof','verification','checklist'] },
  LogoGroups: { usage: 'Compare groups of names', description: 'Reveal groups of brands or projects and highlight one group.', tags: ['logo','brand','collection'] },
  Focus: { usage: 'Inspect a detail', description: 'Show the entire frame before pushing in on a selected area.', adaptation: 'Replace the source image, confirm its origin and check the focus region.', tags: ['archive reading','photo','detail','zoom'] },
  ScreenshotSpot: { usage: 'Identify an interface element', description: 'Frame a key region on a screenshot and lift it into view.', tags: ['selection','screenshot','annotation'] },
  Pointer: { usage: 'Demonstrate an interaction', description: 'Move the pointer to a control and show what happens after a click.', tags: ['cursor','button','click'] },
  CardMerge: { usage: 'Summarize several points', description: 'Gather several cards and bring the chosen one to the center.', tags: ['cards','summary','merge'] },
  ScreenExpand: { usage: 'Introduce a product screen', description: 'Push through a display into a full-screen view.', tags: ['monitor','product','screen'] },
  MorphWindow: { usage: 'Change framing', description: 'Move the same content between a window and full screen.', tags: ['window','transition','resize'] },
  SubjectBridge: { usage: 'Connect two shots', description: 'Carry the same subject across a change of footage.', tags: ['continuity','match cut','subject'] },
  Handoff: { usage: 'Change sections', description: 'Use a brief entrance and exit to connect two chapters.', tags: ['transition','timing','handoff'] },
  ...Object.fromEntries(
    Object.entries(caseSceneMeta).map(([id, meta]) => [id, {
      description: meta.description,
      usage: meta.usage,
      tags: ['Example', 'Visualization', ...meta.tags],
    }]),
  ),
};

function Footage({
  input,
  index = 0,
  label,
}: {
  input: Input;
  index?: number;
  label?: string | number;
}) {
  const file = input.media[index];
  const src = (input.mediaBase ?? '/motion-media/') + file;
  const poster = src.replace(/\.mp4$/, '.jpg');
  const ref = React.useRef<HTMLVideoElement>(null);
  const time = useT();
  // Let each muted clip decode continuously. Only resync on seek, loop or drift.
  React.useLayoutEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (video.playbackRate !== input.speed) video.playbackRate = input.speed;
    if (!input.playing) video.pause();
    if (Math.abs(video.currentTime - time) > (input.playing ? 0.14 : 0.001))
      video.currentTime = time;
    if (input.playing && video.paused) void video.play().catch(() => {});
  }, [time, input.playing, input.speed, src]);
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  };
  return (
    <AbsoluteFill style={{ containerType: 'inline-size' }}>
      {input.render && !input.still ? (
        poster===src ? <Img src={src} style={style}/> : <OffthreadVideo muted src={src} style={style}/>
      ) : input.still || poster === src ? (
        <img alt="" style={style} src={poster} />
      ) : (
        <video ref={ref} muted playsInline src={src} poster={poster} style={style} />
      )}
      {label && (
        <div
          style={{
            position: 'absolute',
            left: '4%',
            top: '6%',
            background: '#101310eb',
            color: '#fff',
            fontWeight: 750,
            fontSize: '3.5cqw',
            padding: '.4em .8em',
            borderLeft: `.14em solid ${S.accent}`,
            borderRadius: '.14em',
          }}
        >
          {label}
        </div>
      )}
    </AbsoluteFill>
  );
}
function Note({ label }: { label: string | number }) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 60,
        width: 1920,
        textAlign: 'center',
        fontWeight: 700,
        color: S.accent,
        fontSize: 52,
      }}
    >
      <span style={{ background: S.dark, padding: '12px 30px', borderRadius: 14 }}>{label}</span>
    </div>
  );
}

// Procedural inputs keep the window and camera components independent of project media.
function Signal({ name, index = 0 }: { name: string; index?: number }) {
  const t = useT();
  return (
    <AbsoluteFill
      style={{
        ...center,
        background: ['#152325', '#1d2233', '#242d1b', '#29241e'][index % 4],
        containerType: 'inline-size',
      }}
    >
      <svg
        viewBox="0 0 960 540"
        style={{ position: 'absolute', width: '100%', height: '100%', stroke: 'none' }}
      >
        {Array.from({ length: 20 }, (_, j) => (
          <path
            key={j}
            fill="none"
            stroke={
              j % 4 === 0 ? S.accent : ['#75D9FF', '#9faaff', '#b8db9a', '#ffbe52'][index % 4]
            }
            strokeWidth={2}
            opacity={0.35 + j / 34}
            d={Array.from({ length: 81 }, (_, i) => {
              const x = i * 12,
                y =
                  350 +
                  j * 5 +
                  Math.sin(i * 0.109 + j * 0.13 + t * 2 + index) * Math.sin(i * 0.042) * 112;
              return `${i ? 'L' : 'M'}${x},${y.toFixed(1)}`;
            }).join(' ')}
          />
        ))}
      </svg>
      <div
        style={{ fontSize: '8cqw', fontWeight: 800, zIndex: 1, position: 'absolute', top: '24%' }}
      >
        {name}
      </div>
    </AbsoluteFill>
  );
}
function Dashboard({ title }: { title: string }) {
  return (
    <AbsoluteFill style={{ background: S.windowBody, padding: 150, fontSize: 76 }}>
      <div style={{ fontWeight: 800, color: S.accent }}>Auteur Studio</div>
      {['Codec', 'Resolution', 'Sample rate', 'Aspect ratio'].map((k, i) => (
        <div
          key={k}
          style={{
            position: 'absolute',
            top: 495 + i * 228,
            left: 360,
            width: 2110,
            height: 180,
            padding: '0 45px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: `3px solid ${S.line}`,
          }}
        >
          <span style={{ color: S.muted }}>{k}</span>
          <span>{['H.264', title, '48 kHz', '16 : 9'][i]}</span>
        </div>
      ))}
    </AbsoluteFill>
  );
}
function Action({ title, result, input }: { title: string; result: string; input?: Input }) {
  const on = q(useT(), 1.2, 1.42);
  if (input?.point)
    return (
      <>
        <Footage input={input} />
        <Note label={on > 0.5 ? result : title} />
        <Pointer from={[430, 420]} to={input.point} start={0.32} click={1.2} />
      </>
    );
  return (
    <>
      <AbsoluteFill style={center}>
        <div
          style={{
            ...center,
            background: on > 0.5 ? S.dark : S.accent,
            color: on > 0.5 ? S.accent : S.bg,
            fontSize: 88,
            fontWeight: 800,
            width: 860,
            height: 230,
            borderRadius: 32,
            transform: `scale(${1 - 0.07 * Math.sin(on * Math.PI)})`,
          }}
        >
          {on > 0.5 ? result : title}
        </div>
      </AbsoluteFill>
      <Pointer from={[390, 930]} to={[1250, 595]} start={0.32} click={1.2} />
    </>
  );
}

function panel(m:Input|undefined,index:number,name:string) {
  return m ? <Footage input={m} index={index}/> : <Signal name={name} index={index}/>;
}

const seriesFields={unit:text('Unit','ms',3),period:text('X-axis unit','mo',2),series:text('Six values, comma-separated','120,185,164,240,310,275',52)};
const shareFields={one:text('Item 1','Inference',9),two:text('Item 2','Training',8),three:text('Item 3','Testing',7),a:num('Item 1 (%)',52,98,1),b:num('Item 2 (%)',32,98,1)};
const layer = (label:string,...fields:string[]):Field => ({label,value:0,min:0,max:1,overlay:fields});
const compareLayers = {
  showTitle:layer('Title','title'), showNotes:layer('Notes','test','note'),
  showResult:layer('Takeaway'), showSource:layer('Source','source'),
};
const {showTitle,showResult,showSource}=compareLayers;
const showNotes=layer('Notes');
export const catalog: Spec[] = [
  {id:'OneChange',name:'Change One Variable',group:'Processes and Relationships',seconds:8.5,poster:7.2,
    fields:{context:layer('Setup and question','fixed','question'),explain:layer('Evidence','why'),
      fixed:text('Constant','30 min for all three',24),question:text('Prediction prompt','Earliest start?',22),before:text('Original condition','Sam free at 3',14),after:text('New condition','Sam busy at 3',14),original:text('Original outcome','15:00',14),result:text('New outcome','15:30',14),why:text('Evidence or limitation','All three are free at 3:30.',30)},draw:(data,m)=><OneChange data={data} marks={m?.marks}/>},
  {id:'BootRace',name:'Dual Clock Test',group:'Data and Time',seconds:14.5,poster:13.9,
    fields:{spatial:num('Stage: 0 flat, 1 3D, 2 rack focus',0,2),task:text('Test name','PC build',12),left:text('Left version (timeout)','Version A',12),right:text('Right version (completed)','Version B',12),desktop:text('Target desktop','Desktop',12),
      short:num('Initial limit (min)',15,1439,1),long:num('Extended limit (min)',180,1440,2),hits:num('Right successes',4,999,1),tries:num('Right attempts',6,999,1),
      secondsA:num('Left boot time (s)',90,3600,1),secondsB:num('Right boot time (s)',45,3600,1),lag:num('Reveal delay (ms)',1100,1600,700)},draw:(data,m)=><BootRace data={data} marks={m?.marks}/>},
  {id:'MoveToGrid',name:'Column Transfer',group:'Data and Time',seconds:9,poster:2.9,
    fields:{title:text('Document title','Quarterly plan',15),left:text('From column','This Q'),right:text('To column','Next Q'),item:text('Moved item','Update KPIs',12),
      scope:text('Scope of edits','Draft edits',15),total:num('Total edits',120,1600,4),a:text('Group 1','Review 1',12),errorsA:num('Group 1 errors',12,1600),b:text('Group 2','Review 2',12),errorsB:num('Group 2 errors',0,1600)},draw:(data,m)=><MoveToGrid data={data} marks={m?.marks}/>},
  {id:'RequestFork',name:'Request Routing',group:'Processes and Relationships',seconds:8,poster:6.9,
    fields:{title:text('Routing rule','Manual review',16),normal:text('Default destination','Self-serve',10),alt:text('Alternate destination','Support',10),special:text('Exception','Dispute',10),common:text('Standard request','Tracking',10),notice:text('Notification','Notify user',16),caution:text('Qualifier','Routing can fail',22)},draw:(data,m)=><RequestFork data={data} marks={m?.marks}/>},
  {id:'DocumentOpen',name:'Open Document',group:'Media and Results',seconds:3.2,poster:2.4,
    fields:{file:text('File name','model.pdf',22),title:text('Document title','Model report',16)},draw:(data,m)=><DocumentOpen data={data} marks={m?.marks}/>},
  {id:'PageTurn',name:'Selected Pages',group:'Media and Results',seconds:4.2,poster:1.8,
    fields:{title:text('Document title','Model report',16),pages:text('Pages, comma-separated','1,2,5,9,14,21,26,32',119)},draw:(data,m)=><PageTurn data={data} marks={m?.marks}/>},
  {id:'PaperStack',name:'Paper Stack',group:'Media and Results',seconds:3.8,poster:3.1,
    fields:{title:text('Cover','Model report',12)},draw:(data,m)=><PaperStack data={data} marks={m?.marks}/>},
  {id:'ListExpand',name:'Expand Two Rows',group:'Data and Time',seconds:3.6,poster:2.8,
    fields:{rows:text('Row labels, comma-separated','NVIDIA,OpenAI,Anthropic,Meta,AMD',134),row:num('First expanded row',2,4,1)},draw:(data,m)=><ListExpand data={data} marks={m?.marks}/>},
  {id:'CurveTrace',name:'Trace a Curve',group:'Data and Time',seconds:4,poster:3.2,
    fields:{title:text('Metric','Response time',18),unit:text('Unit','ms',6),values:text('Evenly spaced readings','94,86,92,78,74,46,54,51,44',239),point:num('Reading index',6,24,1)},draw:(data,m)=><CurveTrace data={data} marks={m?.marks}/>},
  {id:'DocumentPair',name:'Compare Documents',group:'Data and Time',seconds:7.2,poster:6.45,
    fields:{first:text('Source 1','Model overview',18),left:text('Excerpt 1','Input context',36),second:text('Source 2','API reference',18),right:text('Excerpt 2','Maximum output length',36),showNotes,note:text('Additional notes','Separate limits',16)},draw:(data,m)=><DocumentPair data={data} marks={m?.marks}/>},
  {id:'RecordFocus',name:'Row Check',group:'Data and Time',seconds:8.6,poster:4.4,
    fields:{title:text('Record name','Model tests',18),stamp:text('Record ID','RUN 01',28),rows:text('Row labels, comma-separated','Text,Code,Vision',134),row:num('Target row',2,5,1),result:text('Result','Pass',12),showNotes,subject:text('Scope','One test',18),question:text('Open question','Overall quality?',18),note:text('Additional notes','Test other tasks',18)},draw:(data,m)=><RecordFocus data={data} marks={m?.marks}/>},
  {id:'StockWindow',name:'Stock and Benchmark',group:'Data and Time',seconds:7,poster:6.45,
    fields:{title:text('Title','NVIDIA earnings',22),stock:text('Stock','NVIDIA',12),index:text('Benchmark index','S&P 500',12),event:text('After-hours event','Feb 21 earnings',16),day:num('Close before event',5,38,2),
      prices:text('Closing prices','73.57,72.33,72.29,69.14,67.17,78.19,78.46,78.74,78.35,77.32',540),benchmark:text('Matching index closes','5000.62,5029.73,5005.57,4975.51,4981.80,5087.03,5088.80,5069.53,5078.18,5069.76',540),source:text('Source and date','StatMuse / FRED · Feb 14–28, 2024',44),...compareLayers},draw:(data,m)=><StockWindow data={data} marks={m?.marks}/>},
  {id:'CapRace',name:'Market Cap Race',group:'Data and Time',seconds:7.6,poster:7,
    fields:{title:text('Title','Year-end market cap',22),unit:text('Market cap unit','USD bn',8),companies:text('Company order','NVIDIA,Meta,Tesla,AMD',64),periods:text('Four periods','2021,2022,2023,2024',54),
      a:text('Period 1 in company order','735.27,921.93,1061,173.77',60),b:text('Period 2','364.18,319.88,388.97,104.43',60),c:text('Period 3','1223,909.62,789.89,238.14',60),d:text('Period 4','3288,1514,1385,203.15',60),source:text('Source and date','CompaniesMarketCap · Year-end 2021–2024',44),...compareLayers},draw:(data,m)=><CapRace data={data} marks={m?.marks}/>},
  {id:'TokenSteps',name:'Token Price History',group:'Data and Time',seconds:6.4,poster:5.9,
    fields:{title:text('Title','OpenAI input prices',22),unit:text('Currency','USD',6),models:text('Four versions','GPT-4 8K,GPT-4 Turbo,GPT-4o May,GPT-4o Aug',80),prices:text('Price per million input tokens','30,10,5,2.5',60),source:text('Source and date','OpenAI · API rates, 2023–2024',44),...compareLayers},draw:(data,m)=><TokenSteps data={data} marks={m?.marks}/>},
  {id:'ModelBoard',name:'Benchmark Zoom',group:'Data and Time',seconds:6.6,poster:6,
    fields:{title:text('Title','Coding benchmarks',22),test:text('Benchmark and conditions','HumanEval · Zero-shot · June 2024',40),models:text('Five models','Claude 3.5 Sonnet,Claude 3 Opus,GPT-4o,Gemini 1.5 Pro,Llama 400B Early',120),scores:text('Scores (%)','92,84.9,90.2,84.1,84.1',60),source:text('Source and date','Anthropic · Claude 3.5 Sonnet launch',44),...compareLayers},draw:(data,m)=><ModelBoard data={data} marks={m?.marks}/>},
  {id:'CadenceGrid',name:'Launch Grid',group:'Data and Time',seconds:6.4,poster:5.9,
    fields:{title:text('Title','Falcon launches',22),note:text('Scope of edits','Falcon 9 & Heavy, including failures',40),periods:text('Four periods','2021,2022,2023,2024',54),counts:text('Counts by period','31,61,96,134',36),source:text('Source and date','Spaceflight Now / SpaceX · 2021–2024',44),...compareLayers},draw:(data,m)=><CadenceGrid data={data} marks={m?.marks}/>},
  {id:'StockEvent',name:'Stock Event',group:'Data and Time',seconds:6,poster:5.4,
    fields:{showTitle,showNotes,showResult,showSource,title:text('Asset','Nova Chips',14),event:text('After-hours event','Earnings',10),unit:text('Currency','USD',4),prices:text('Closing prices','94,97,95,102,99,98,101,100,118,114,121,125,120,124',360),day:num('Close before event',8,39,1),source:text('Source and date','Sample data',24)},draw:(data,m)=><StockEvent data={data} marks={m?.marks}/>},
  {id:'TokenPrice',name:'Token Cost Comparison',group:'Data and Time',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,showResult,showSource,title:text('Model and billing basis','Nova AI · Input',18),unit:text('Currency','CNY',4),before:text('Old price','8',12),after:text('New price','2',12),budget:num('Fixed budget',100,1000000,1),source:text('Source and date','Sample data',24)},draw:(data,m)=><TokenPrice data={data} marks={m?.marks}/>},
  {id:'RankShift',name:'Rank Changes',group:'Data and Time',seconds:6,poster:5.5,
    fields:{showTitle,showNotes,showResult,showSource,title:text('Metric','Cloud revenue',16),unit:text('Unit','CNY 100M',8),start:text('Previous period','Q1'),end:text('Current period','Q2'),one:text('Company 1','Nova',12),two:text('Company 2','Peak',12),three:text('Company 3','Matrix',12),four:text('Company 4','Polar',12),before:text('Four previous values','84,71,58,39',60),after:text('Four current values','96,80,112,62',60),source:text('Source and date','Sample data',24)},draw:(data,m)=><RankShift data={data} marks={m?.marks}/>},
  {id:'ChipFlyover',name:'Array Flyover',group:'Openers and Emphasis',seconds:6,poster:3.2,
    fields:{showNotes:layer('Secondary label','detail'),label:text('Chip label','HBM',6),detail:text('Secondary label','MEMORY',12),direction:num('Start: 0 left, 1 right',0,1)},draw:(data,m)=><ChipFlyover data={data} marks={m?.marks}/>},
  {id:'ChipExplode',name:'Exploded Layers',group:'Processes and Relationships',seconds:6.4,poster:2.6,
    fields:{showNotes:layer('Secondary label','detail'),label:text('Chip label','HBM',6),detail:text('Secondary label','MEMORY',12),layers:num('Layer count',7,9,3)},draw:(data,m)=><ChipExplode data={data} marks={m?.marks}/>},
  {id:'AreaLayers',name:'Stacked Area',group:'Data and Time',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,showResult,title:text('Title','API calls',10),unit:text('Unit','× 10,000'),start:text('First period','Jan'),end:text('Last period','Dec'),one:text('Bottom layer','Text'),two:text('Middle layer','Image'),three:text('Top layer','Video'),a:text('Bottom: 12 values','23,26,25,32,59,61,57,75,55,62,73,70',110),b:text('Middle: 12 values','0,0,7,26,56,73,67,63,66,69,65,64',110),c:text('Top: 12 values','0,0,0,10,56,42,38,47,52,30,35,20',110)},
    draw:(data,m)=><AreaLayers data={data} marks={m?.marks}/>},
  {id:'DeltaMeasure',name:'Measure Change',group:'Data and Time',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,title:text('Title','Latency',10),unit:text('Unit','ms'),start:text('First period','Jan'),end:text('Last period','Dec'),series:text('12 values','90,100,65,59,50,55,48,39,41,34,35,30',110),from:num('Start index',2,11,1),to:num('End index',12,12,2)},
    draw:(data,m)=><DeltaMeasure data={data} marks={m?.marks}/>},
  {id:'CrowdLedger',name:'Group Breakdown',group:'Data and Time',seconds:6,poster:5.4,
    fields:{showTitle,showNotes:layer('Details'),title:text('Title','Compute costs',18),one:text('Group 1','Apps',7),two:text('Group 2','Tuning',7),three:text('Group 3','Training',8),a:num('Group 1 size',5,8,1),b:num('Group 2 size',4,8,1),unit:text('Unit','CNY',3),x:num('Group 1 total',59,99999,1),y:num('Group 2 total',295,99999,1),z:num('Group 3 total',646,99999,1)},draw:(data,m)=><CrowdLedger data={data} marks={m?.marks}/>},
  {id:'ColumnArc',name:'Column Arc',group:'Data and Time',seconds:6,poster:5.3,
    fields:{showTitle,showNotes:layer('Reference row','one','three','a','c'),title:text('Title','Operating profit',16),unit:text('Unit','10k CNY'),one:text('Top row','Storage',7),two:text('Target row','Compute',7),three:text('Bottom row','Network',7),q0:text('First period','Q1'),q1:text('Period 2','Q2'),q2:text('Period 3','Q3'),a:text('Top: three values','4.3,10.6,0.2',26),b:text('Middle: three values','1.1,16.4,53.7',26),c:text('Bottom: three values','0.5,2.0,0.4',26)},draw:(data,m)=><ColumnArc data={data} marks={m?.marks}/>},
  {id:'CardSpotlight',name:'Card Spotlight',group:'Processes and Relationships',seconds:7.2,poster:3.45,
    fields:{showTitle,showNotes:layer('Number'),title:text('Title','Model rollout',18),one:text('Left card','Data'),two:text('Focus 1','Training'),three:text('Focus 2','Testing'),four:text('Focus 3','Deploy'),five:text('Right card','Monitor')},draw:(data,m)=><CardSpotlight data={data} marks={m?.marks}/>},
  {id:'FundingPartition',name:'Funding Breakdown',group:'Data and Time',seconds:6,poster:5.5,
    fields:{showTitle:layer('Company','company'),showNotes:layer('Valuation and cash','reserve'),showResult,company:text('Company','Nova AI'),owner:text('Existing holders','Team',4),one:text('Investor 1','Chip',4),two:text('Investor 2','Cloud',5),three:text('Investor 3','Fund',4),unit:text('Unit','USD',3),pre:num('Pre-money valuation',100,9999,1),reserve:num('Opening cash',5,9999),a:num('Investment 1',30,9999,1),b:num('Investment 2',50,9999,1),c:num('Investment 3',20,9999,1)},
    draw:(data,m)=><FundingPartition data={data} marks={m?.marks}/>},
  {id:'ReportZoom',name:'Report Zoom',group:'Data and Time',seconds:6,poster:5.3,
    fields:{showTitle,showNotes:layer('Reference row','base','b0','b1','b2'),title:text('Title','Cloud operating profit',30),unit:text('Unit','10k CNY',9),row:text('Target row','Cloud',5),base:text('Reference row','Prior',6),q0:text('Period 1','Q1'),q1:text('Period 2','Q2'),q2:text('Period 3','Q3'),a0:text('Target 1','6.7'),a1:text('Target 2','20.1'),a2:text('Target 3','57.2'),b0:text('Reference 1','4.3'),b1:text('Reference 2','10.6'),b2:text('Reference 3','19.8')},
    draw:(data,m)=><ReportZoom data={data} marks={m?.marks}/>},
  {id:'BillBridge',name:'Payment Detour',group:'Processes and Relationships',seconds:6,poster:5.4,
    fields:{showNotes:layer('Notes','before','after'),left:text('Sender','Lab',5),right:text('Recipient','Hub',5),via:text('Intermediary','Cloud',5),before:text('Direct route','No direct payment',23),after:text('Alternate route','Cloud bills for usage',23)},
    draw:(data,m)=><BillBridge data={data} marks={m?.marks}/>},
  {id:'OffsetColumns',name:'Gains and Losses',group:'Data and Time',seconds:6,poster:5.6,
    fields:{showResult:layer('Takeaway','title'),title:text('Closing line','Hedges cover FX losses',23),minus:text('Negative column','FX loss',7),plus:text('Positive column','Hedges',6),one:text('Item 1','Nova',5),two:text('Item 2','Matrix',6),unit:text('Unit','USD',3),a:text('Row 1 loss','15.11',6),b:text('Row 2 loss','18.36',6),c:text('Row 1 gain','21.38',6),e:text('Row 2 gain','20.46',6)},
    draw:(data,m)=><OffsetColumns data={data} marks={m?.marks}/>},
  {id:'ArticleSweep',name:'Passage Highlight',group:'Openers and Emphasis',seconds:5.4,poster:4.8,
    fields:{showTitle,showNotes:layer('Context','line0','line2','line4','line5'),title:text('Title','API updates',22),line0:text('Row 1','Rollout starts in stages.',28),line1:text('Highlight 1','Context expands to 128K.',28),line2:text('Row 3','The endpoint stays the same.',28),line3:text('Highlight 2','Input prices drop by 50%.',28),line4:text('Row 5','Output prices stay flat.',28),line5:text('Row 6','Older versions still work.',28)},
    draw:(data,m)=><ArticleSweep data={data} marks={m?.marks}/>},
  {id:'MarketStack',name:'Stacked Shares',group:'Data and Time',seconds:5.4,poster:4.9,
    fields:{showTitle,showNotes:layer('Scale'),title:text('Title','GPU usage',10),one:text('Lower layer','Inference',9),two:text('Upper layer','Training'),start:text('Start','Month 1'),end:text('End','Month 24'),series:text('Lower shares (%), comma-separated','55,57,60,58,63,62,59,60,62,76,79,77,73,72,71,68,67,71,69,65,70,79,78,74',145)},
    draw:(data,m)=><MarketStack data={data} marks={m?.marks}/>},
  {id:'TierPyramid',name:'Five Tiers',group:'Processes and Relationships',seconds:6,poster:5.6,
    fields:{showNotes:layer('Notes','note0','note1','note2','note3','note4'),tier0:text('Top layer','App',3),tier1:text('Level 2','Agent',5),tier2:text('Level 3','Model',5),tier3:text('Level 4','Engine',6),tier4:text('Level 5','Chips',6),note0:text('Note 1','User interface',15),note1:text('Note 2','Tool selection',15),note2:text('Note 3','Text generation',15),note3:text('Note 4','Task scheduling',15),note4:text('Note 5','Compute power',15)},
    draw:(data,m)=><TierPyramid data={data} marks={m?.marks}/>},
  {id: 'CashSplit',name:'Payment Split',group:'Processes and Relationships',seconds:6.4,poster:5.6,
    fields:{showTitle,showResult:layer('Equation'),title:text('Title','Who gets paid?',17),payer:text('Payer','Rent',6),main:text('Recipient 1','Host',6),other:text('Recipient 2','Cloud',6),amount:num('Total amount',100,99999,2),fee:num('Second payment',15,99998,1),unit:text('Unit','USD',3)},
    draw:(data,m)=><CashSplit data={data} marks={m?.marks}/>},
  {id: 'EquityIssue',name:'Share Dilution',group:'Data and Time',seconds:7.2,poster:6.3,
    fields:{showTitle,showNotes,showResult,title:text('Title','Equity dilution',18),owner:text('Existing holders','R&D',5),old:num('Original shares',80,119,1),held:num('Shares held',48,119,1),extra:num('New shares',20,119,1)},
    draw:(data,m)=><EquityIssue data={data} marks={m?.marks}/>},
  {id: 'LedgerRelay',name:'Table to Ring',group:'Data and Time',seconds:14.4,poster:13.4,
    fields:{showTitle:layer('Title','opening','title'),showNotes:layer('Notes','note1','note2','note3'),showResult:layer('Equation'),opening:text('Opening','Where does it go?',17),title:text('Table title','Lab budget',16),unit:text('Unit','USD',3),row:num('Row to follow',2,3,1),
      carry:{label:'Transition',value:0,min:0,max:1,options:['Keep table','Follow value']},
      c1:text('Column 1','Draft',5),c2:text('Column 2','Rev 2',5),c3:text('Final column (shares)','Final',5),
      one:text('Item 1','Racks',6),note1:text('Note 1','Hardware',9),x:text('Row 1 values','125,125,125',26),
      two:text('Item 2','GPUs',6),note2:text('Note 2','Compute',9),y:text('Row 2 values','120,180,300',26),
      three:text('Item 3','Power',6),note3:text('Note 3','Backup',9),z:text('Row 3 values','45,60,75',26)},
    draw:(data,m)=><LedgerRelay data={data} marks={m?.marks}/>},
  {id: 'TrendBand',name:'Trend Highlight',group:'Data and Time',seconds:5,poster:4.4,
    fields:{showTitle,showNotes,showResult,title:text('Title','Latency trend',16),...seriesFields,start:num('Start index',3,5,1),end:num('End index',5,6,2)},
    draw:(data,m)=><TrendBand data={data} marks={m?.marks}/>},
  {id: 'LimitLine',name:'Threshold Crossing',group:'Data and Time',seconds:5,poster:4.4,
    fields:{showTitle,showNotes,showResult,title:text('Title','Latency limit',16),...seriesFields,limit:num('Threshold',260,9999)},
    draw:(data,m)=><LimitLine data={data} marks={m?.marks}/>},
  {id: 'ShareRing',name:'Ring Breakdown',group:'Data and Time',seconds:4.8,poster:4.1,
    fields:{showTitle,showNotes:layer('Legend'),title:text('Title','GPU allocation',16),...shareFields,pick:num('Highlighted item',1,3,1)},
    draw:(data,m)=><ShareRing data={data} marks={m?.marks}/>},
  {id: 'AllocationShift',name:'Reallocation',group:'Data and Time',seconds:4.8,poster:4.1,
    fields:{showTitle,showNotes:layer('Legend'),title:text('Title','Cloud budget',16),whole:text('Whole','Budget',8),...shareFields,one:text('Item 1','Compute',7),two:text('Item 2','Storage',7),three:text('Item 3','Network',7)},
    draw:(data,m)=><AllocationShift data={data} marks={m?.marks}/>},
  {id: 'LedgerReveal',name:'Table Reveal',group:'Data and Time',seconds:5,poster:4.3,
    fields:{showTitle,showNotes:layer('Reference row'),title:text('Title','Server counts',16),unit:text('Unit','pcs',3),row:num('Target row',2,3,1),
      c1:text('Column 1','Apr',5),c2:text('Column 2','May',5),c3:text('Column 3','Jun',5),
      one:text('Row 1','Train',6),x:text('Row 1 values','85,90,82',26),two:text('Row 2','Serve',6),y:text('Row 2 values','75,120,132',26),three:text('Row 3','Test',6),z:text('Row 3 values','80,100,61',26)},
    draw:(data,m)=><LedgerReveal data={data} marks={m?.marks}/>},
  {id: 'RouteDetour',name:'Route Detour',group:'Processes and Relationships',seconds:5.2,poster:4.5,
    fields:{showTitle,showNotes:layer('Notes','block'),title:text('Title','Request path',16),one:text('Start','Client',6),two:text('Intermediate node','Proxy',6),three:text('End','Model',6),block:text('Direct route restriction','No access',10)},
    draw:(data,m)=><RouteDetour data={data} marks={m?.marks}/>},
  {id: 'SplitRejoin',name:'Split and Rejoin',group:'Processes and Relationships',seconds:5,poster:4.4,
    fields:{showTitle,title:text('Title','Lab expansion',16),one:text('Start','Expand',6),two:text('Path 1','GPUs',6),three:text('Path 2','Power',6),result:text('End','Budget',6)},
    draw:(data,m)=><SplitRejoin data={data} marks={m?.marks}/>},
  {id: 'FactorDeck',name:'Factor Reveal',group:'Openers and Emphasis',seconds:5.4,poster:4.65,
    fields:{showTitle,showNotes:layer('Notes','x','y','z'),title:text('Title','Lab equipment',16),one:text('First item','GPUs',5),two:text('Second item','Racks',5),three:text('Last item','Power',5),x:text('Explanation 1','Parallel',9),y:text('Explanation 2','Hosting',9),z:text('Explanation 3','Uptime',9)},
    draw:(data,m)=><FactorDeck data={data} marks={m?.marks}/>},
  {
    id: 'EvidenceBoundary',name:'Evidence and Claims',group:'Data and Time',seconds:3.3,poster:2.85,
    fields:{observed:text('Observation','Higher score',12),question:text('Open question','Faster too?',12),
      x:num('Left (%)',21,95),y:num('Top (%)',16,95),w:num('Region width (%)',41,100,5),h:num('Region height (%)',61,100,5)},
    draw:(p,m)=><EvidenceBoundary box={[+p.x/100,+p.y/100,+p.w/100,+p.h/100]} marks={m?.marks}
      boundary={{observed:String(p.observed),question:String(p.question)}}>{panel(m,0,'')}</EvidenceBoundary>,
  },
  {
    id: 'EvidenceDates',name:'Source Timeline',group:'Data and Time',seconds:3.03,poster:2.16,
    fields:{first:num('Earlier year',2020,9999,1000),before:text('Earlier event','Announced',9),second:num('Later year',2024,9999,1000),after:text('Later event','Released',9)},
    draw:(p,m)=><EvidenceDates dates={{first:+p.first,before:String(p.before),second:+p.second,after:String(p.after)}}>{panel(m,0,'')}</EvidenceDates>,
  },
  {
    id:'MotionWall',name:'Motion Wall',group:'Media and Results',seconds:8,poster:2.95,
    fields:{label:text('Topic','FIGURE  /  THE LOOP',24),key:text('Emphasis','400',8),subject:text('Subject','robots',8),
      lead:text('Second line, top','One learns',10),question:text('Second line, bottom','Do all?',10),
      angle:num('Tilt (degrees)',12,18),drift:num('Drift',74,110),titles:num('Show title',1,1)},
    draw:(data,m)=><MotionWall data={data} marks={m?.marks} media={Array.from({length:13},(_,i)=>panel(m,i,`Shot ${i+1}`))}/>,
  },
  {
    id: 'GalleryRelay', name:'Gallery Carousel', group:'Media and Results',seconds:4.1,poster:.47,
    fields:{a:text('Work 1','Ink'),b:text('Work 2','Paint'),c:text('Work 3','Neon')},
    draw:(p,m)=><GalleryRelay labels={[p.a,p.b,p.c].map(String)} media={Array.from({length:6},(_,i)=>panel(m,i,`0${i+1}`))}/>,
  },
  {
    id: 'RegionLift', name:'Region Lift',group:'Interfaces and Actions',seconds:4.5,poster:2,
    fields:{label:text('Focus title','Runs and pass rate',20),x:num('Left (%)',18,95),y:num('Top (%)',13,95),w:num('Region width (%)',30,100,5),h:num('Region height (%)',15,100,5)},
    draw:(p,m)=><RegionLift media={m?<Footage input={m}/>:<AbsoluteFill style={{background:S.windowBody}}>
      <div style={{position:'absolute',left:'18%',top:'13%',width:'30%',height:'15%',...center,fontSize:32,background:S.dark}}>942 runs · 98.2%</div>
      <div style={{position:'absolute',inset:'32% 12% 12% 18%'}}><Signal name={String(p.label)}/></div>
    </AbsoluteFill>} label={String(p.label)} aspect={m?1.6:16/9}
      region={{x:+p.x,y:+p.y,w:+p.w,h:+p.h}}/>,
  },
  {
    id: 'ChatExchange', name:'Chat Replies',group:'Interfaces and Actions',seconds:5.5,poster:4.8,
    fields:{sender:text('Conversation','Trail planner',20),question:text('Prompt','Plan a four-day hike?',24),
      a:text('Reply 1','Split by elevation gain.',26),b:text('Reply 2','Day 2 is steep. Go easy.',26),c:text('Reply 3','See the map and itinerary.',26)},
    draw:p=><ChatExchange sender={String(p.sender)} question={String(p.question)} replies={[p.a,p.b,p.c].map(String)}/>,
  },
  {
    id: 'SubjectRelay', name:'Subject Handoff',group:'Chapters and Transitions',seconds:3.4,poster:1.67,
    fields:{left:text('Previous scene','Invite'),right:text('Next shot','Route')},
    draw:(p,m)=><SubjectRelay before={panel(m,0,'01')} after={panel(m,1,'02')} left={String(p.left)} right={String(p.right)}/>,
  },
  {
    id: 'BeforeAfter', name:'Before and After',group:'Media and Results',seconds:3.7,poster:3.2,
    fields:{left:text('Left label','Grayscale',9),right:text('Right label','Original'),split:num('Stop position (%)',50,70,30)},
    draw:(p,m)=><BeforeAfter before={panel(m,0,'A')} after={panel(m,1,'B')} left={String(p.left)} right={String(p.right)} split={+p.split}/>,
  },
  {
    id: 'WindowStack', name:'Window Stack',group:'Interfaces and Actions',seconds:3.5,poster:1.87,
    fields:{a:text('Window 1','Inbox',18),b:text('Window 2','Route',18),c:text('Main window','Reply draft',18)},
    draw:(p,m)=><WindowStack media={[0,1,2].map(i=>panel(m,i,`0${i+1}`))} labels={[p.a,p.b,p.c].map(String)}/>,
  },
  {
    id: 'BranchElimination',name:'Eliminate a Branch',group:'Processes and Relationships',seconds:4.27,poster:3.6,
    fields:{a:text('Next owner','Next',8),b:text('Rejected label','Ruled out',9),c:text('Pending label','Untested',8),conclusion:text('Hypothesis','What if AI is wrong?',20)},
    draw:(p,m)=><BranchElimination words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} marks={m?.marks}/>,
  },
  {
    id: 'BottleneckFlow',name:'Process Bottleneck',group:'Processes and Relationships',seconds:3.85,poster:3.18,
    fields:{a:text('Input','Idea',8),b:text('Constrained stage','Test',8),c:text('Output','Result',8),conclusion:text('Claim','Can testing keep up?',20)},
    draw:(p,m)=><BottleneckFlow words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} marks={m?.marks}/>,
  },
  {
    id: 'WordRelay', name:'Word Relay',group:'Openers and Emphasis',seconds:3.6,poster:3,
    fields:{index:layer('Keyword index'),a:text('Keyword 1','Read'),b:text('Keyword 2','Plan'),c:text('Keyword 3','Act'),conclusion:text('Closing line','From idea to action',20)},
    draw:p=><WordRelay words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} index={!!p.index}/>,
  },
  {
    id: 'RateCalendar',name:'Rate to Time',group:'Data and Time',seconds:5.3,poster:4.4,
    fields:{total:num('Total',10000,9999999,2),daily:num('Daily count',1,9999999,1),unit:text('Unit','items',6)},
    draw:(p,m)=><RateCalendar total={+p.total} daily={+p.daily} unit={String(p.unit)} marks={m?.marks}/>,
  },
  {
    id: 'SelectionWall',name:'Filter and Expand',group:'Media and Results',seconds:7,poster:4.95,
    fields:{many:text('Candidates','User feedback',18),few:text('Selected','Top 9 issues',18),detail:text('Detail title','Slow exports',12),summary:{label:'Detail text',value:'Export just the selected clip?',max:32,optional:true}},
    draw:(p,m)=><SelectionWall many={String(p.many)} few={String(p.few)} detail={String(p.detail)} summary={String(p.summary)} marks={m?.marks}/>,
  },
  {
    id: 'ScaleGrid', name:'Scale Grid',group:'Data and Time',seconds:4.2,poster:2.33,
    fields:{title:text('Title','Parallel tasks',18),total:num('Total',10000,9999999,2),perCell:num('Units per cell',100,999999,1),unit:text('Unit','agents',6)},
    draw:p=><ScaleGrid title={String(p.title)} total={+p.total} perCell={+p.perCell} unit={String(p.unit)}/>,
  },
  {
    id: 'ChapterMarker', name: 'Chapter Marker', group: 'Chapters and Transitions', seconds: 3, poster: 2,
    fields: { title:text('Chapter title','Workflow',18), rank:num('Chapter number',3,12,1), total:num('Total chapters',5,12,1),
      variant:num('Style: 1 fill, 2 keycap, 3 ring',1,3,1) },
    draw: p => <ChapterMarker variant={+p.variant} title={String(p.title)} rank={+p.rank} total={+p.total}/>,
  },
  {
    id: 'KeywordReveal',
    name: 'Keyword Reveal',
    group: 'Openers and Emphasis',
    seconds: 2.6,
    poster: 1.75,
    fields: {lead:text('Lead-in','One take, ',16),keyword:text('Keyword','three edits',16)},
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <KeywordReveal lead={String(p.lead)} keyword={String(p.keyword)} />
      </>
    ),
  },
  {
    id: 'CompareBars',
    name: 'Bar Comparison',
    group: 'Data and Time',
    seconds: 3,
    poster: 2,
    fields: {
      title: text('Title', 'Render time',18),
      first: text('Item 1', 'Fast'),
      a: num('Value A', 48, 999999),
      second: text('Item 2', 'Standard'),
      b: num('Value B', 90, 999999),
      unit: text('Unit', 's',3),
    },
    draw: (p) => (
      <CompareBars
        title={String(p.title)}
        rows={[
          { rank: 1, name: String(p.first), value: +p.a, highlight: true },
          { rank: 2, name: String(p.second), value: +p.b },
        ]}
        max={Math.ceil(Math.max(+p.a, +p.b, 1) * (Math.max(+p.a, +p.b) > 9999 ? 1.28 : 1.1))}
        unit={String(p.unit)}
      />
    ),
  },
  {
    id: 'MediaWall',
    name: 'Media Wall',
    group: 'Media and Results',
    seconds: 3.7,
    poster: 1.17,
    fields: {
      a: text('Frame 1', 'Audio'),
      b: text('Frame 2', 'Image'),
      c: text('Frame 3', 'Video'),
      d: text('Frame 4', 'Text'),
      n: num('Frame to enlarge', 2, 4, 1),
    },
    draw: (p, m) => (
      <MediaWall
        tiles={
          m
            ? m.media.map((_, i) => <Footage key={i} input={m} index={i} label={p['abcdef'[i]]} />)
            : [p.a, p.b, p.c, p.d].map((s, i) => <Signal key={i} name={String(s)} index={i} />)
        }
        selected={+p.n - 1}
        at={m ? 1.248 : 1.6}
        duration={m?.media.length === 6 ? 0.936 : undefined}
      />
    ),
  },
  {
    id: 'DockTitle',
    name: 'Docked Title',
    group: 'Chapters and Transitions',
    seconds: 3.2,
    poster: 0.86,
    fields: { label: text('Title', 'MotionBook', 18), rank: num('Number', 1, 99, 1) },
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <DockTitle label={String(p.label)} number={+p.rank} out={2.8} />
      </>
    ),
  },
  {
    id: 'StarGain',
    name: 'Number Roll',
    group: 'Data and Time', seconds: 2.7,
    poster: 1.55,
    fields: {
      label: {label:'Label',value:'This week',max:12,optional:true},
      value: {label:'Value',value:21197,min:-999999999,max:999999999,decimals:4},
      prefix: {label:'Prefix',value:'',max:4,optional:true},
      unit: {label:'Unit',value:'',max:8,optional:true},
      star: {label:'Icon',value:0,min:0,max:1,options:['None','Star']},
      roll: num('Roll time (ms)', 900, 1800, 150),
    },
    draw: (p) => (
      <StarGain
        label={String(p.label)}
        prefix={String(p.prefix)} suffix={String(p.unit)} icon={p.star ? undefined : null}
        value={+p.value}
        roll={+p.roll / 1000}
        size={130}
        out={2.35}
      />
    ),
  },
  {
    id: 'TerminalRun',
    name: 'Terminal Output',
    group: 'Interfaces and Actions',
    seconds: 4.5,
    poster: 2.95,
    fields: {
      cmd: text('Command', 'npm run render', 38),
      log: text('Output log', 'Rendering frames...', 32),
      result: text('Result', 'Done · export.mp4', 32),
    },
    draw: (p, m) => (
      <TerminalRun
        command={String(p.cmd)}
        lines={[
          { at: 1.35, text: String(p.log) },
          { at: 1.87, text: m?.copy?.line ?? '1920 × 1080   30 fps' },
        ]}
        result={{ at: 2.36, text: String(p.result) }}
      />
    ),
  },
  {
    id: 'RankReveal',
    name: 'Ranking Countdown',
    group: 'Data and Time',
    seconds: 4,
    poster: 3.3,
    fields: {
      a: text('Item A', 'Echo', 12),
      x: num('Value A', 4832, 999999),
      b: text('Item B', 'Prism', 12),
      y: num('Value B', 3792, 999999),
      c: text('Item C', 'Orbit', 12),
      z: num('Value C', 2635, 999999),
    },
    draw: (p) => (
      <RankReveal
        rows={[
          { name: String(p.a), value: +p.x },
          { name: String(p.b), value: +p.y },
          { name: String(p.c), value: +p.z },
        ]}
      />
    ),
  },
  {
    id: 'StepChain',
    name: 'Step Sequence',
    group: 'Processes and Relationships',
    seconds: 3,
    poster: 2.4,
    fields: { title: text('Window title', 'Video workflow',16), ...steps },
    draw: (p) => <StepChain steps={[p.one, p.two, p.three].map(String)} title={String(p.title)} />,
  },
  {
    id: 'PhoneApproval',
    name: 'Phone Approval',
    group: 'Interfaces and Actions',
    seconds: 5,
    poster: 1.93,
    fields: {
      brand: text('App', 'MotionBook', 10),
      question: text('Question', 'Send preview?',13),
      reply: text('Reply', 'Send'),
      result: text('Result', 'Preview sent',14),
    },
    draw: (p, m) => (
      <PhoneApproval
        content={{
          brand: String(p.brand),
          project: m?.copy?.project ?? 'Notification',
          title: m?.copy?.title ?? String(p.brand),
          pending: 'Pending',
          now: 'Now',
          loading: m?.copy?.loading ?? 'Sending…',
          workers: m?.copy ? [
            { name: m?.copy?.workerA ?? 'master.mp4', status: m?.copy?.stateA ?? 'Exported' },
            { name: m?.copy?.workerB ?? 'captions.srt', status: m?.copy?.stateB ?? 'Reviewed' },
          ] : [],
          summary: m?.copy?.summary ?? '',
          question: String(p.question),
          reply: String(p.reply),
          result: String(p.result),
          status: m?.copy?.status ?? '',
        }}
      />
    ),
  },
  {
    id: 'KeywordCaption',
    name: 'Caption Underline',
    group: 'Openers and Emphasis',
    seconds: 2.7,
    poster: 1.65,
    fields: {
      lead: text('Lead-in', 'Spot the ',9),
      keyword: text('Emphasis', 'details'),
      time: num('Emphasis time (ms)', 950, 2100),
    },
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <KeywordCaption
          text={`${p.lead}${p.keyword}`}
          marks={[{ word: String(p.keyword), at: +p.time / 1000 }]}
          y={m ? 889 : 468}
          size={m ? 68 : 94}
        />
      </>
    ),
  },
  {
    id: 'ChapterWindow',
    name: 'Chapter Window',
    group: 'Chapters and Transitions',
    seconds: 3.4,
    poster: 2.5,
    fields: { ...phrase, content: text('Window text', 'MotionBook', 10) },
    draw: (p, m) => (
      <ChapterWindow lead={String(p.lead)} keyword={String(p.keyword)}>
        {m ? <Footage input={m} label={p.content} /> : <Signal name={String(p.content)} />}
      </ChapterWindow>
    ),
  },
  {
    id: 'EvidenceChecklist',
    name: 'Checklist',
    group: 'Processes and Relationships',
    seconds: 3.5,
    poster: 3.16,
    fields: {
      one: text('Check 1', 'Check source',12),
      two: text('Check 2', 'Review text',12),
      three: text('Check 3', 'Check audio',12),
    },
    draw: (p, m) => (
      <>
        {m && (
          <div
            style={{
              position: 'absolute',
              left: 836,
              top: 240,
              width: 1030,
              height: 580,
              borderRadius: 26,
              overflow: 'hidden',
            }}
          >
            <Footage input={m} />
          </div>
        )}
        <EvidenceChecklist
          items={[p.one, p.two, p.three].map((s, i) => ({
            label: String(s),
            at: m?.marks?.[i] ?? 0.4 + i * 0.78,
            outcome: 'pass',
            evidence: m?.media[0] ?? 'Demo',
          }))}
          size={
            m
              ? Math.min(
                  71,
                  720 / (Math.max(...[p.one, p.two, p.three].map((v) => String(v).length)) + 2),
                )
              : 82
          }
          box={m ? { x: 80, y: 260, w: 740, h: 540 } : { x: 520, y: 226, w: 1340, h: 600 }}
        />
      </>
    ),
  },
  {
    id: 'LogoGroups',
    name: 'Group Highlight',
    group: 'Processes and Relationships',
    seconds: 4.8,
    poster: 3.85,
    fields: {
      a: text('Group 1', 'Input'),
      b: text('Group 2', 'Output'),
      first:text('Group 1 / 1','Script',8),second:text('Group 1 / 2','Assets',8),
      third:text('Group 2 / 1','Video',8),fourth:text('Group 2 / 2','Voice',8),
      active: num('Highlighted group', 2, 2, 1),
    },
    draw: (p, m) => (
      <LogoGroups
        active={+p.active - 1}
        groups={[p.a, p.b].map((g, i) => ({
          label: String(g),
          items: (i ? [p.third,p.fourth] : [p.first,p.second]).map(String).map((name, j) => ({
            name: m?.copy?.['abcd'[i * 2 + j]] ?? name,
            logo: m ? (
              <div
                style={{
                  position: 'relative',
                  width: 186,
                  height: 186,
                  borderRadius: 22,
                  overflow: 'hidden',
                }}
              >
                <Footage input={m} index={i * 2 + j} />
              </div>
            ) : null,
          })),
        }))}
      />
    ),
  },
  {
    id: 'Focus',
    name: 'Detail Zoom',
    group: 'Interfaces and Actions',
    seconds: 2.6,
    poster: 1.6,
    fields: {
      label: text('Focus text', '1920 × 1080', 12),
      scale: num('Zoom (%)', 100, 125, 60),
    },
    draw: (p, m) => (
      <>
        <Focus
          source={m?.area?.source ?? source}
          target={m?.area?.target ?? target}
          scale={+p.scale / 100}
          offset={0}
        >
          {m ? <Footage input={m} /> : <Dashboard title={String(p.label)} />}
        </Focus>
        {m && <Note label={p.label} />}
      </>
    ),
  },
  {
    id: 'ScreenshotSpot',
    name: 'Screenshot Callout',
    group: 'Interfaces and Actions',
    seconds: 3.3,
    poster: 2.65,
    fields: { label: text('Selection', '3840 × 2160', 12) },
    draw: (p, m) => (
      <>
        <ScreenshotSpot source={m?.area?.source ?? source} target={m?.area?.target ?? target}>
          {m ? <Footage input={m} /> : <Dashboard title={String(p.label)} />}
        </ScreenshotSpot>
        {m && <Note label={p.label} />}
      </>
    ),
  },
  {
    id: 'Pointer',
    name: 'Pointer Click',
    group: 'Interfaces and Actions',
    seconds: 2.4,
    poster: 1.27,
    fields: { label: text('Button', 'Generate'), result: text('After click', 'Done') },
    draw: (p, m) => <Action input={m} title={String(p.label)} result={String(p.result)} />,
  },
  {
    id: 'CardMerge',
    name: 'Card Merge',
    group: 'Media and Results',
    seconds: 4.1,
    poster: 2.36,
    fields: {...steps, focus:num('Final card',2,3,1)},
    draw: (p, m) => (
      <CardMerge
        focusIndex={(+p.focus-1) as 0|1|2}
        cues={[0.15, 0.7, 1.25]}
        merge={2.6}
        cards={[
          { label: String(p.one), content: m ? <Footage input={m} /> : <Signal name="01" /> },
          {
            label: String(p.two),
            content: m ? <Footage input={m} index={1} /> : <Signal index={1} name="02" />,
          },
          {
            label: String(p.three),
            content: m ? <Footage input={m} index={2} /> : <Signal index={2} name="03" />,
          },
        ]}
      />
    ),
  },
  {
    id: 'ScreenExpand',
    name: 'Screen to Full Frame',
    group: 'Chapters and Transitions',
    seconds: 2.9,
    poster: 0.53,
    fields: { label: text('Screen title', 'Studio', 15) },
    draw: (p, m) => (
      <ScreenExpand at={0.7}>
        {m ? <Footage input={m} label={p.label} /> : <Signal index={1} name={String(p.label)} />}
      </ScreenExpand>
    ),
  },
  {
    id: 'MorphWindow',
    name: 'Window Resize',
    group: 'Chapters and Transitions',
    seconds: 3.4,
    poster: 1.26,
    fields: { label: text('Window title', 'WAVE') },
    draw: (p, m) => (
      <MorphWindow
        from={full}
        moves={[
          { at: 0.32, duration: 0.74, to: inset },
          { at: 1.94, duration: 0.82, to: full },
        ]}
      >
        {m ? <Footage input={m} label={p.label} /> : <Signal index={2} name={String(p.label)} />}
      </MorphWindow>
    ),
  },
  {
    id: 'SubjectBridge',
    name: 'Subject Match',
    group: 'Chapters and Transitions',
    seconds: 3.3,
    poster: 1.88,
    fields: { ...pair, hero: text('Subject', 'Studio') },
    draw: (p, m) => (
      <SubjectBridge
        from={inset}
        moves={[
          { at: 0.18, duration: 0.83, to: { x: 1160, y: 580, w: 640, h: 360, radius: 24 } },
          { at: 2.14, duration: 0.86, to: full },
        ]}
        previous={m ? <Footage input={m} label={p.left} /> : <Signal name={String(p.left)} />}
        next={
          m ? (
            <Footage input={m} index={1} label={p.right} />
          ) : (
            <Signal name={String(p.right)} index={1} />
          )
        }
        change={1.1}
      >
        {m ? (
          <Footage input={m} index={2} label={p.hero} />
        ) : (
          <Signal name={String(p.hero)} index={2} />
        )}
      </SubjectBridge>
    ),
  },
  {
    id: 'Handoff',
    name: 'Enter and Exit',
    group: 'Chapters and Transitions',
    seconds: 2.8,
    poster: 1.12,
    fields: { label: text('Title', 'Next up'), rank: num('Chapter number', 2, 99, 1) },
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <Handoff enter="grow" exit="recede" exitDur={0.7}>
          <DockTitle label={String(p.label)} number={+p.rank} fly={4} />
        </Handoff>
      </>
    ),
  },
  {
    id: 'GitHubTrendOpening',
    name: 'Ranking Opener',
    group: 'Data and Time', seconds: 5.2,
    poster: 3.25,
    fields: {
      title: text('Ranking title', 'GitHub trending',22),
      metric:text('Metric','New stars this week',20),
      rows:{label:'Names and values (2-5 rows)',value:'Orca\t19830\nStrata\t9653\nMagnitude\t8800\nHindsight\t7709',max:320,multiline:true},
      ascending:{label:'Sort order',value:0,min:0,max:1,options:['Descending','Ascending']},
      note:{label:'Closing note',value:'',max:16,optional:true},
    },
    draw: p => {
      const rows=rankingData(String(p.rows));
      return <GitHubTrendOpening title={String(p.title)} projects={rows.map(r=>r.name)} metric={String(p.metric)}
        values={rows.map(r=>r.value)} ascending={!!p.ascending} note={String(p.note)}/>;
    },
  },
  {
    id: 'GitHubStarDifference',
    name: 'Combined Comparison',
    group: 'Data and Time',
    seconds: 3.8,
    poster: 2.8,
    fields: {
      left:text('Reference item','Orca',16),right:text('Combined items','Strata + Magnitude',28),unit:text('Unit','stars',6),
      first: num('Reference value', 19830, 999999),
      second: num('Addend 1', 9653, 999999),
      third: num('Addend 2', 8800, 999999),
    },
    draw: (p) => <GitHubStarDifference first={+p.first} second={+p.second} third={+p.third} left={String(p.left)} right={String(p.right)} unit={String(p.unit)} />,
  },
  {
    id: 'GitHubRepoEvidence',
    name: 'Repository Zoom',
    group: 'Interfaces and Actions',
    seconds: 3.8,
    poster: 2.2,
    fields: {
      name: text('Project name', 'Archify', 18),
      description: text('Summary', 'Explore code and workflows',30),
    },
    draw: (p) => <GitHubRepoEvidence name={String(p.name)} description={String(p.description)} />,
  },
  {
    id: 'GitHubWorkflowHandoff',
    name: 'Workflow Handoff',
    group: 'Processes and Relationships', seconds: 4.8,
    poster: 3.1,
    fields: {
      one: text('Step 1', 'Rank',12),
      two: text('Step 2', 'Verify',12),
      three: text('Step 3', 'Script',12),
      four: text('Step 4', 'Export',12),
      heading:text('Introduction','Each step feeds the next',24),title:text('Workflow title','GitHub weekly recap',20),result:text('Takeaway','Data → Script → Video',24),
    },
    draw: (p) => <GitHubWorkflowHandoff heading={String(p.heading)} title={String(p.title)} result={String(p.result)} steps={[p.one, p.two, p.three, p.four].map(String)} />,
  },
  {
    id: 'SkydiveEmailQuestion',
    name: 'Inbox Question',
    group: 'Openers and Emphasis', seconds: 3.2,
    poster: 1.8,
    fields: {
      subject: text('Email subject', 'Can you plan this hike?', 28),
      from:text('Sender 1','Leah',16),body:text('Email 1','Oregon Coast Trail in June?',48),
      sender:text('Sender 2','Kate',16),topic:text('Second subject','Re: can you help?',28),message:text('Email 2','Can you map four days of climbing?',48),
      question: text('Key question', 'Which route? How much climb?',28),
    },
    draw: (p) => <SkydiveEmailQuestion subject={String(p.subject)} question={String(p.question)} from={String(p.from)} body={String(p.body)} sender={String(p.sender)} topic={String(p.topic)} message={String(p.message)} />,
  },
  {
    id: 'SkydiveTaskFlow',
    name: 'Task Steps',
    group: 'Processes and Relationships', seconds: 4.4,
    poster: 2.9,
    fields: {
      one: text('Step 1', 'Read',12),
      two: text('Step 2', 'Map',12),
      three: text('Step 3', 'Elevation',12),
      four: text('Step 4', 'Reply',12),
      title:text('Workflow title','Skydive tasks',20),heading:text('Premise','Beyond a reply',18),result:text('Takeaway','A complete plan',18),
    },
    draw: (p) => <SkydiveTaskFlow heading={String(p.heading)} title={String(p.title)} result={String(p.result)} steps={[p.one, p.two, p.three, p.four].map(String)} />,
  },
  {
    id: 'SkydiveInterfaceDemo',
    name: 'Task Window',
    group: 'Interfaces and Actions', seconds: 3.6,
    poster: 2.3,
    fields: {
      label: text('Task name', 'Oregon Coast Trail', 26),
      product:text('Product name','Skydive',20),task:text('Task input','Plan a hike and draft a reply.',48),
      detail: text('Processing details', 'Map / Elevation / Days',28),
    },
    draw: (p) => <SkydiveInterfaceDemo label={String(p.label)} detail={String(p.detail)} product={String(p.product)} task={String(p.task)} />,
  },
  {
    id: 'SkydiveReplyReveal',
    name: 'Reply Summary',
    group: 'Media and Results', seconds: 4.1,
    poster: 2.85,
    fields: {
      title: text('Reply subject', 'Re: hiking plan', 24),
      sender:text('Sender','Skydive',16),first:text('Result 1','Route'),a:text('Summary 1','Oregon Coast Trail',30),
      second:text('Result 2','Climb'),b:text('Summary 2','Daily elevation gain',30),
      reply: text('Reply takeaway', 'Here is the route and ascent.',32),
    },
    draw: (p) => <SkydiveReplyReveal title={String(p.title)} reply={String(p.reply)} sender={String(p.sender)} first={String(p.first)} second={String(p.second)} a={String(p.a)} b={String(p.b)} />,
  },
  {
    id: 'InterviewHook',
    name: 'Quote Opener',
    group: 'Openers and Emphasis', seconds: 4.8,
    poster: 2.8,
    fields: {
      title: text('Main point', 'Forecasting is harder',26),
      speaker: text('Source', 'Sam Altman · a16z interview',28),
    },
    draw: (p, m) => <InterviewHook title={String(p.title)} speaker={String(p.speaker)} marks={m?.marks} />,
  },
  {
    id: 'PredictionGap',
    name: 'Forecast Window',
    group: 'Data and Time',
    seconds: 4.6,
    poster: 2.7,
    fields: {
      left: text('Past', '2000 → 2020', 18),
      right: text('Future', '2029', 10),
      question:text('Question','How far ahead?',20),
    },
    draw: (p, m) => <PredictionGap left={String(p.left)} right={String(p.right)} question={String(p.question)} marks={m?.marks} dialFrom={m?.dialFrom} />,
  },
  {
    id: 'AgentReroute', name:'Agent Rerouting',group:'Processes and Relationships',seconds:7,poster:6.3,
    fields:{unit:text('Unit','agents'),task:text('Shared task','One puzzle',10),perGroup:num('Units per cell (100 cells)',100,9999,1)},
    draw:(p,m)=><AgentReroute unit={String(p.unit)} task={String(p.task)} perGroup={+p.perGroup} marks={m?.marks}/>,
  },
  {
    id: 'SiliconStory',name:'Chip Generations',group:'Processes and Relationships',seconds:5,poster:4.6,
    fields:{title:text('Premise','Same workload',16),result:text('Result','Half the power?',16),phase:num('Section',2,4)},
    draw:(p,m)=><SiliconStory title={String(p.title)} result={String(p.result)} phase={+p.phase} marks={m?.marks}/>,
  },
  {
    id: 'TimeFold', name: 'Calendar Compression', group: 'Data and Time', seconds: 160 / 30, poster: 4.9,
    fields: {
      title: text('Title', 'Time compression',24), unit: text('Unit', 'yr',3),
      block: num('Time per page', 100, 9999, 1), copies: num('Calendar pages', 10, 10, 2), target: num('Target duration', 1, 9999, 1),
    },
    draw: (p, m) => <TimeFold title={String(p.title)} unit={String(p.unit)} block={+p.block}
      copies={+p.copies} target={+p.target} marks={m?.marks} />,
  },
  {
    id: 'ParallelClock', name: 'Parallel Wait', group: 'Data and Time', seconds: 242 / 30, poster: 7.3,
    fields: {
      title: text('Title', 'Cell study',16), action: text('Action', 'Wait',6), subject: text('Subject or task', 'Cells',5),
      groups: num('Parallel groups', 10000, 9999999, 2), duration: num('Full duration', 30, 120, 2),
      elapsed: num('Elapsed time', 1, 119, 1), unit: text('Unit', 'days',5),
    },
    draw: (p, m) => <ParallelClock title={String(p.title)} action={String(p.action)} subject={String(p.subject)}
      groups={+p.groups} duration={+p.duration} elapsed={+p.elapsed} unit={String(p.unit)} marks={m?.marks} />,
  },
  {
    id: 'HorizonRuler', name:'Shrinking Horizon',group:'Data and Time',seconds:6,poster:5,
    fields:{title:text('Title','How far can he see?',22),first:num('Start',2000,9999),second:num('Second year',2020,9999),third:num('Third year',2025,9999)},
    draw:(p,m)=><HorizonRuler title={String(p.title)} first={+p.first} second={+p.second} third={+p.third} marks={m?.marks}/>,
  },
  {
    id: 'HorizonSteps', name: 'Forecast Steps', group: 'Data and Time', seconds: 5, poster: 4,
    fields: { title:text('Title','How far ahead?',18), first:num('Start',2000,9999),second:num('Second year',2020,9999),third:num('Third year',2025,9999),now:text('Forecast start','Now',6),target:num('Forecast target',2029,9999) },
    draw:(p,m)=><HorizonSteps title={String(p.title)} first={+p.first} second={+p.second} third={+p.third} now={String(p.now)} target={+p.target} marks={m?.marks}/>,
  },
  {
    id: 'AgentGrid', name:'Agent Grid',group:'Processes and Relationships',seconds:6,poster:4.6,
    fields:{unit:text('Unit','agents'),goal:text('Shared goal','One task',10),question:text('Question','Teamwork or overlap?',22),side:num('Dots per row',100,100,2)},
    draw:(p,m)=><AgentGrid unit={String(p.unit)} goal={String(p.goal)} question={String(p.question)} side={+p.side} marks={m?.marks}/>,
  },
  {
    id: 'FeedbackLoop',
    name: 'Feedback Loop',
    group: 'Processes and Relationships',
    seconds: 7.5,
    poster: 4.8,
    fields: {
      closing:layer('Closing slide','takeaway'),title: text('Example', 'Coding tools',20), input: text('Input', 'Write'),
      output: text('Output', 'Check'), revision: text('Change', 'Revise'),
      result: text('Feedback', 'New tools',10), takeaway: text('Takeaway', 'Faster iteration',18),
    },
    draw: (p, m) => <FeedbackLoop title={String(p.title)} input={String(p.input)} output={String(p.output)}
      revision={String(p.revision)} result={String(p.result)} takeaway={p.closing?String(p.takeaway):''} marks={m?.marks} />,
  },
  {
    id: 'GovernanceBridge',
    name: 'Governance Path',
    group: 'Processes and Relationships',
    seconds: 4.8,
    poster: 2.9,
    fields: {
      title: text('Title', 'Rules before rollout',28),
    },
    draw: (p) => <GovernanceBridge title={String(p.title)} />,
  },
  {
    id: 'RenaissanceTurn',
    name: 'Change of Perspective',
    group: 'Openers and Emphasis', seconds: 4.8,
    poster: 3.1,
    fields: {
      question: text('Question', 'Will AI take our jobs?',24),
      answer: text('Alternative', 'More people could create',28),
    },
    draw: (p) => <RenaissanceTurn question={String(p.question)} answer={String(p.answer)} />,
  },
];

export type Preset = {
  schema: 1;
  example?: string;
  replacements?: (string|null)[];
  component: string;
  params: Params;
  accent: string;
  speed: number;
};
const legacyFields:Record<string,string> = {
  LogoGroups:'a b active',PredictionGap:'left right',HorizonSteps:'title first second third target',
  SkydiveEmailQuestion:'subject question',SkydiveReplyReveal:'title reply',SkydiveInterfaceDemo:'label detail',
  GitHubStarDifference:'first second third difference',
  SkydiveTaskFlow:'one two three four', GitHubWorkflowHandoff:'one two three four',
  AgentReroute:'unit task', HorizonRuler:'first second third',
};
export function upgradeParams(spec:Spec, params:Params):Params {
  if(spec.id==='SelectionWall' && params && !Object.hasOwn(params,'summary')) return {...params,summary:''};
  if(spec.id==='CardMerge' && params && !Object.hasOwn(params,'focus')) return {...params,focus:2};
  if(params && spec.id==='StarGain' && Object.keys(params).sort().join(' ')==='label roll value')
    return {...params,prefix:'+',unit:'',star:1};
  if(params && spec.id==='GitHubTrendOpening') {
    const keys=Object.keys(params).sort().join(' ');
    const early=keys==='a b c d title';
    if(early || keys==='a b c d metric title v1 v2 v3 v4') {
      const defaults=rankingData(String(spec.fields.rows.value));
      const rows=['a','b','c','d'].map((key,i)=>{
        const name=params[key], value=early?defaults[i].value:params[`v${i+1}`];
        if(typeof name!=='string'||/[\t\r\n]/.test(name)||!Number.isSafeInteger(value)) throw Error('Check the legacy ranking data.');
        return `${name}\t${value}`;
      }).join('\n');
      return {title:params.title,metric:early?'Weekly stars':params.metric,rows,ascending:0,note:'Start at No. 1'};
    }
  }
  if(spec.id==='BootRace'&&params&&!Object.hasOwn(params,'spatial'))params={...params,spatial:0};
  if(spec.id==='LedgerRelay'&&params&&!Object.hasOwn(params,'carry'))params={...params,carry:1};
  // Older projects had all annotations baked in. Reject partially missing switches.
  if(params){
    const overlays=Object.keys(spec.fields).filter(key=>'overlay' in spec.fields[key]);
    if(overlays.length && overlays.every(key=>!Object.hasOwn(params,key)))
      return {...params,...Object.fromEntries(overlays.map(key=>[key,1]))};
  }
  const keys=legacyFields[spec.id]?.split(' ');
  if (!keys || !params || keys.length!==Object.keys(params).length || !keys.every(k=>Object.hasOwn(params,k))) return params;
  const fallback:Record<string,Params>={
    PredictionGap:{question:'How far ahead?'},HorizonSteps:{now:'Now'},
    LogoGroups:{first:'Script',second:'Media',third:'Visuals',fourth:'Voice'},
  };
  return Object.fromEntries(Object.entries(spec.fields).map(([k,f])=>[k,Object.hasOwn(params,k)?params[k]:fallback[spec.id]?.[k]??f.value]));
}
export function initial(spec: Spec, example?: Example): Preset {
  return {
    schema: 1,
    component: spec.id,
    example: example?.id,
    params:
      example ? upgradeParams(spec,example.params) :
      Object.fromEntries(Object.entries(spec.fields).map(([k, f]) => [k, f.value])),
    accent: colors[0].accent,
    speed: 1,
  };
}
export function validate(input: Preset, example?: Example) {
  let spec = catalog.find((c) => c.id === input?.component);
  const params = spec && upgradeParams(spec,input.params);
  if (input?.example !== example?.id || (example && example.component !== spec?.id))
    throw Error('The current workspace lacks the media required by this preset.');
  const files=input?.replacements;
  if(files!==undefined && (!example?.media.length || !Array.isArray(files) || files.length!==example.media.length ||
    !files.every(name=>name===null || (typeof name==='string' && /^mb-[a-f0-9]{64}\.(png|jpg|mp4)$/.test(name)))))
    throw Error('Replacement media do not match the preset.');
  if (spec?.id === 'MediaWall' && example?.media.length === 6) {
    const { a, b, c, d } = spec.fields;
    spec = {
      ...spec,
      fields: {
        a,
        b,
        c,
        d,
        e: text('Frame 5', ''),
        f: text('Frame 6', ''),
        n: num('Frame to enlarge', 2, 6, 1),
      },
    };
  }
  if (
    !spec ||
    input.schema !== 1 ||
    !colors.some((c) => c.accent === input.accent) ||
    ![0.5, 0.75, 1, 1.25, 1.5, 2].includes(input.speed) ||
    !params || Object.keys(params).length !== Object.keys(spec.fields).length
  )
    throw Error('Invalid preset format.');
  for (const [key, f] of Object.entries(spec.fields)) {
    const v = params[key];
    if (
      'min' in f
        ? typeof v !== 'number' || !Number.isFinite(v) || v < f.min || v > f.max ||
          (f.decimals ? Number(v.toFixed(f.decimals))!==v : !Number.isSafeInteger(v))
        : typeof v !== 'string' || (!f.optional && !v.trim()) || v.length > f.max || (!f.multiline && /[\r\n]/.test(v))
    )
      throw Error(`Check the field: ${f.label}.`);
  }
  validateExplanation(spec.id,params);
  if(spec.id==='KeywordReveal' && textWidth(String(params.lead)+params.keyword,1)>20)
    throw Error('The combined width of the lead-in and keyword cannot exceed 20 full-width characters.');
  if(spec.id==='GitHubTrendOpening') rankingData(String(params.rows));
  if(spec.id==='OneChange' && String(params.before).trim()===String(params.after).trim())throw Error('The conditions must differ. The outcome can stay the same.');
  if(spec.id==='BootRace')checkRace(params);
  if(spec.id==='MoveToGrid' && (params.errorsA>params.total||params.errorsB>params.total||
    String(params.a).trim()===String(params.b).trim()||String(params.left).trim()===String(params.right).trim()))
    throw Error('Use distinct column and group names. Errors cannot exceed the number of edits.');
  if(spec.id==='RequestFork' && (String(params.normal).trim()===String(params.alt).trim()||String(params.common).trim()===String(params.special).trim()))
    throw Error('Use different requests and distinct destinations.');
  if(spec.id==='RecordFocus') rowsOf(params);
  if(spec.id==='ListExpand' && +params.row>=rowsOf(params).length)throw Error('Keep two adjacent rows in view.');
  if(spec.id==='PageTurn') samples(params);
  if(spec.id==='CurveTrace') valuesOf(params);
  validateCrossEpisode(spec.id,params);
  validateDiagrams(spec.id,params);
  validateTech(spec.id,params);
  validateCompare(spec.id,params);
  if(spec.id==='EquityIssue')issuance(params);
  if(spec.id==='CashSplit')settlement(params);
  if (spec.id === 'ChapterMarker' && +input.params.rank > +input.params.total)
    throw Error('The current chapter cannot exceed the chapter count.');
  if (['RegionLift','EvidenceBoundary'].includes(spec.id) && (+params.x + +params.w>100 || +params.y + +params.h>100))
    throw Error('Keep the selected region within the screenshot bounds.');
  if(spec.id==='EvidenceBoundary' && !/\S\?$/.test(String(params.question).normalize('NFKC'))) throw Error('End the open question with a question mark.');
  if (spec.id==='ScaleGrid') {
    const n=+params.total / +params.perCell;
    if (!Number.isInteger(n) || n<2 || n>400) throw Error('The total must be divisible by the units per cell and produce 2 to 400 cells.');
  }
  if(spec.id==='RateCalendar' && +params.daily>+params.total) throw Error('The daily count cannot exceed the total.');
  if(spec.id==='EvidenceDates' && +params.first>=+params.second) throw Error('The years must be in ascending order.');
  if (spec.id === 'TimeFold' && +input.params.target >= +input.params.block * +input.params.copies)
    throw Error('The target duration must be shorter than the original duration.');
  if (spec.id === 'ParallelClock' && +input.params.elapsed >= +input.params.duration)
    throw Error('Elapsed time must be shorter than the full duration.');
  return spec;
}
export function Composition({
  preset,
  example,
  still = false,
  playing = true,
}: {
  preset: Preset;
  example?: Example;
  still?: boolean;
  playing?: boolean;
}) {
  const spec = validate(preset, example);
  return (
    <Frame palette={{ accent: preset.accent }}>
      {spec.draw(
        upgradeParams(spec,preset.params),
        example && {
          ...example,
          media: example.media.map((name,i)=>preset.replacements?.[i] ?? name),
          mediaBase: example.mediaBase ?? '/motion-media/',
          still,
          playing,
          speed: preset.speed,
          render: example.render ?? false,
        },
      )}
    </Frame>
  );
}
