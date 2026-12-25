# MotionBook component index

[Gallery](../README.md#gallery) · [Guide](guide.md) · [Parameters](../src/registry/catalog.tsx)

[Openers and Emphasis](#openers-and-emphasis) · [Processes and Relationships](#processes-and-relationships) · [Data and Time](#data-and-time) · [Interfaces and Actions](#interfaces-and-actions) · [Media and Results](#media-and-results) · [Chapters and Transitions](#chapters-and-transitions)

Select a name to open its animated preview. The gallery features 12 collections. This index lists all 101 component IDs with approximate durations at normal speed.

The 97 active components appear on 80 cards: 19 variants share a parent card and `ChapterMarker` has three styles. Use the variant's own ID in code. Four legacy components remain available for existing projects only. [Chapter styles](guide.md#start-with-a-preset) use `variant` 1, 2 and 3.

## Openers and Emphasis

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Keyword Reveal](previews/keyword.gif) | `KeywordReveal` | 2.6 | Lead with a claim |
| [Word Relay](previews/word-relay.gif) | `WordRelay` | 3.6 | Connect three keywords |
| [Inbox Question](previews/skydive-email-question.gif) | `SkydiveEmailQuestion` | 3.2 | Introduce a user problem |
| [Change of Perspective](previews/renaissance-turn.gif) | `RenaissanceTurn` | 4.8 | Offer an alternative view |
| [Passage Highlight](previews/highlight.gif) | `ArticleSweep` | 5.4 | Highlight a passage |
| [Factor Reveal](previews/factor-deck.gif) | `FactorDeck` | 5.4 | Explain three factors |
| [Caption Underline](previews/keyword-caption.gif) | `KeywordCaption` | 2.7 | Emphasize spoken words |
| [Quote Opener](previews/interview-hook.gif) | `InterviewHook` | 4.8 | Introduce an interview |
| Array Flyover | `ChipFlyover` | 6 | Locate a chip (legacy only) |

## Processes and Relationships

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Process Bottleneck](previews/bottleneck-flow.gif) | `BottleneckFlow` | 3.85 | Locate a constraint |
| [Change One Variable](previews/one-change.gif) | `OneChange` | 8.5 | Prediction and testing |
| [Feedback Loop](previews/feedback-loop.gif) | `FeedbackLoop` | 7.5 | Explain iteration |
| [Group Highlight](previews/logo-groups.gif) | `LogoGroups` | 4.8 | Compare groups of names |
| [Request Routing](previews/request-fork.gif) | `RequestFork` | 8 | Exceptions and notifications |
| [Exploded Layers](previews/layers.gif) | `ChipExplode` | 6.4 | Show internal structure |
| [Card Spotlight](previews/card-spotlight.gif) | `CardSpotlight` | 7.2 | Focus on a sequence |
| [Five Tiers](previews/tier-pyramid.gif) | `TierPyramid` | 6 | Explain a hierarchy |
| [Payment Split](previews/flow.gif) | `CashSplit` | 6.4 | Split a payment |
| [Route Detour](previews/route-detour.gif) | `RouteDetour` | 5.2 | Explain an indirect route |
| [Payment Detour](previews/bill-bridge.gif) | `BillBridge` | 6 | Trace a payment (under Route Detour) |
| [Split and Rejoin](previews/fork.gif) | `SplitRejoin` | 5 | Parallel effects |
| [Eliminate a Branch](previews/branch-elimination.gif) | `BranchElimination` | 4.27 | Rule out a hypothesis |
| [Agent Grid](previews/agent-grid.gif) | `AgentGrid` | 6 | Show a group working together (under Scale Grid) |
| [Step Sequence](previews/step-chain.gif) | `StepChain` | 3 | Explain a workflow |
| [Workflow Handoff](previews/github-workflow-handoff.gif) | `GitHubWorkflowHandoff` | 4.8 | Connect successive outputs (under Step Sequence) |
| [Task Steps](previews/skydive-task-flow.gif) | `SkydiveTaskFlow` | 4.4 | Break down a task (under Step Sequence) |
| [Checklist](previews/evidence-checklist.gif) | `EvidenceChecklist` | 3.5 | Verify multiple points |
| [Agent Rerouting](previews/agent-reroute.gif) | `AgentReroute` | 7 | Reassign parallel work |
| Chip Generations | `SiliconStory` | 5 | Compare two designs (legacy only) |
| Governance Path | `GovernanceBridge` | 4.8 | Explain oversight (legacy only) |

## Data and Time

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Ranking Opener](previews/ranking.gif) | `GitHubTrendOpening` | 5.2 | Open with a ranked list |
| [Ranking Countdown](previews/rank-reveal.gif) | `RankReveal` | 4 | Reveal the winner last (under Ranking Opener) |
| [Number Roll](previews/counter.gif) | `StarGain` | 2.7 | Show a single metric |
| [Market Cap Race](previews/cap-race.gif) | `CapRace` | 7.6 | Rank companies over time |
| [Benchmark Zoom](previews/model-board.gif) | `ModelBoard` | 6.6 | Compare model scores |
| [Stacked Area](previews/area.gif) | `AreaLayers` | 6 | Composition over time |
| [Table to Ring](previews/ledger-relay.gif) | `LedgerRelay` | 14.4 | Trace a share to its source |
| [Rate to Time](previews/rate-calendar.gif) | `RateCalendar` | 5.3 | Estimate a duration |
| [Parallel Wait](previews/clock.gif) | `ParallelClock` | 8.07 | Measure elapsed time |
| [Forecast Steps](previews/timeline.gif) | `HorizonSteps` | 5 | Explain a forecast horizon |
| [Forecast Window](previews/prediction-gap.gif) | `PredictionGap` | 4.6 | Contrast past and future (under Forecast Steps) |
| [Combined Comparison](previews/github-star-difference.gif) | `GitHubStarDifference` | 3.8 | Compare a leader with a sum |
| [Evidence and Claims](previews/evidence-boundary.gif) | `EvidenceBoundary` | 3.3 | Separate fact from inference |
| [Column Transfer](previews/move-to-grid.gif) | `MoveToGrid` | 9 | Edit accuracy |
| [Expand Two Rows](previews/list-expand.gif) | `ListExpand` | 3.6 | Adjacent list entries |
| [Trace a Curve](previews/curve.gif) | `CurveTrace` | 4 | Read a data point |
| [Stock Event](previews/stock-event.gif) | `StockEvent` | 6 | Price around an event (under Trace a Curve) |
| [Compare Documents](previews/document-pair.gif) | `DocumentPair` | 7.2 | Compare two sources |
| [Row Check](previews/record-focus.gif) | `RecordFocus` | 8.6 | Scope of a test |
| [Stock and Benchmark](previews/stock-window.gif) | `StockWindow` | 7 | Relative returns |
| [Token Price History](previews/token-steps.gif) | `TokenSteps` | 6.4 | Pricing across versions |
| [Launch Grid](previews/cadence-grid.gif) | `CadenceGrid` | 6.4 | Annual launch counts |
| [Token Cost Comparison](previews/token-price.gif) | `TokenPrice` | 6 | Inference costs |
| [Rank Changes](previews/rank-shift.gif) | `RankShift` | 6 | Compare two rankings |
| [Group Breakdown](previews/crowd-ledger.gif) | `CrowdLedger` | 6 | Per-person amounts |
| [Funding Breakdown](previews/funding-partition.gif) | `FundingPartition` | 6 | Ownership after funding |
| [Gains and Losses](previews/offset-columns.gif) | `OffsetColumns` | 6 | Compare signed amounts |
| [Stacked Shares](previews/market-stack.gif) | `MarketStack` | 5.4 | Market share over time |
| [Share Dilution](previews/equity-issue.gif) | `EquityIssue` | 7.2 | New share issuance |
| [Trend Highlight](previews/trend-band.gif) | `TrendBand` | 5 | Highlight part of a trend |
| [Measure Change](previews/delta-measure.gif) | `DeltaMeasure` | 6 | Relative change (under Trend Highlight) |
| [Threshold Crossing](previews/limit-line.gif) | `LimitLine` | 5 | Locate a crossing |
| [Ring Breakdown](previews/ring.gif) | `ShareRing` | 4.8 | Highlight one share |
| [Reallocation](previews/allocation-shift.gif) | `AllocationShift` | 4.8 | Redistribute a fixed total |
| [Table Reveal](previews/table.gif) | `LedgerReveal` | 5 | Read a report |
| [Column Arc](previews/column-arc.gif) | `ColumnArc` | 6 | Compare distant columns (under Table Reveal) |
| [Report Zoom](previews/report-zoom.gif) | `ReportZoom` | 6 | Reveal the final column (under Table Reveal) |
| [Source Timeline](previews/evidence-dates.gif) | `EvidenceDates` | 3.03 | Compare publication dates |
| [Scale Grid](previews/grid.gif) | `ScaleGrid` | 4.2 | Make a count visible |
| [Bar Comparison](previews/compare-bars.gif) | `CompareBars` | 3 | Compare two values |
| [Calendar Compression](previews/calendar.gif) | `TimeFold` | 5.33 | Compare durations |
| [Shrinking Horizon](previews/horizon-ruler.gif) | `HorizonRuler` | 6 | Compare time spans |
| Dual Clock Test | `BootRace` | 14.5 | Build limits and boot times (legacy only) |

## Interfaces and Actions

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Window Stack](previews/window-stack.gif) | `WindowStack` | 3.5 | Build a layered interface |
| [Region Lift](previews/region-lift.gif) | `RegionLift` | 4.5 | Explain a screenshot |
| [Screenshot Callout](previews/screenshot-spot.gif) | `ScreenshotSpot` | 3.3 | Identify an interface element (under Region Lift) |
| [Phone Approval](previews/phone.gif) | `PhoneApproval` | 5 | Confirm a request |
| [Chat Replies](previews/chat-exchange.gif) | `ChatExchange` | 5.5 | Demonstrate a conversation |
| [Terminal Output](previews/terminal.gif) | `TerminalRun` | 4.5 | Demonstrate a command |
| [Detail Zoom](previews/focus.gif) | `Focus` | 2.6 | Inspect a detail |
| [Repository Zoom](previews/github-repo-evidence.gif) | `GitHubRepoEvidence` | 3.8 | Introduce a repository (under Detail Zoom) |
| [Pointer Click](previews/pointer.gif) | `Pointer` | 2.4 | Demonstrate an interaction |
| [Task Window](previews/skydive-interface-demo.gif) | `SkydiveInterfaceDemo` | 3.6 | Show work in progress (under Window Resize) |

## Media and Results

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Filter and Expand](previews/selection-wall.gif) | `SelectionWall` | 7 | Choose from a collection |
| [Before and After](previews/before-after.gif) | `BeforeAfter` | 3.7 | Compare two versions |
| [Reply Summary](previews/skydive-reply-reveal.gif) | `SkydiveReplyReveal` | 4.1 | Present the results |
| [Card Merge](previews/merge.gif) | `CardMerge` | 4.1 | Summarize several points |
| [Open Document](previews/open.gif) | `DocumentOpen` | 3.2 | Introduce a source |
| [Paper Stack](previews/paper-stack.gif) | `PaperStack` | 3.8 | Return to a cover (under Open Document) |
| [Selected Pages](previews/page-turn.gif) | `PageTurn` | 4.2 | Review selected pages |
| [Motion Wall](previews/motion-wall.gif) | `MotionWall` | 8 | Move between a clip and a collection |
| [Media Wall](previews/media-wall.gif) | `MediaWall` | 3.7 | Focus on one example |
| [Gallery Carousel](previews/gallery-relay.gif) | `GalleryRelay` | 4.1 | Preview multiple works (under Media Wall) |

## Chapters and Transitions

| Preview | Component ID | Seconds | Use case |
| --- | --- | ---: | --- |
| [Number Fill](previews/fill.gif) · [Keycap Press](previews/keys.gif) · [Progress Ring](previews/progress.gif) | `ChapterMarker` | 3 | Introduce a chapter |
| [Chapter Window](previews/chapter-window.gif) | `ChapterWindow` | 3.4 | Transition into an explanation (under Keyword Reveal) |
| [Docked Title](previews/dock.gif) | `DockTitle` | 3.2 | Anchor a section title |
| [Enter and Exit](previews/handoff.gif) | `Handoff` | 2.8 | Change sections (under Docked Title) |
| [Subject Handoff](previews/subject-relay.gif) | `SubjectRelay` | 3.4 | Change the main subject |
| [Subject Match](previews/subject-bridge.gif) | `SubjectBridge` | 3.3 | Connect two shots (under Subject Handoff) |
| [Window Resize](previews/morph-window.gif) | `MorphWindow` | 3.4 | Change framing |
| [Screen to Full Frame](previews/screen-expand.gif) | `ScreenExpand` | 2.9 | Introduce a product screen (under Window Resize) |
