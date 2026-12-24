# MotionBook

The executable motion layer for Auteur. This repository contains the Remotion
components, presets, palettes and motion runtime helpers. It does not
contain project-specific footage or the Auteur Studio UI.

## Local setup

Clone MotionBook beside `Auteur` using the checkout name `motion-packs`:

```text
workspace/
├── Auteur/
└── motion-packs/
```

Auteur discovers the sibling directory automatically. Use
`AUTEUR_MOTION_PACK` to point to a different checkout.

Project-specific examples remain in the workspace's `.motion` directory. The
pack supplies the executable components; the workspace supplies the media used
by those components.

## 数据动效与按名选型

- 短句接力只在词落稳后显示下划线，换词中间帧也要验；`WordRelay.index` 只在确实需要回顾三个词时打开。`OneChange.context`、`explain` 和 `FeedbackLoop.closing` 用于补前提、依据和结论；口播没交代关键条件时不能为了简洁省略它们。旧预设沿用信息层。
- 数量换算保留总量、每日速率假设和结果，`RateCalendar` 按 365.25 天折一年，不适用于工作日排期。`ParallelClock` 的环表示单组已过时间占总周期的比例，不能按组数乘算。排队图和候选墙表达过程，不用图形个数代替真实统计。

- 数字滚动 `StarGain`：`label`、`prefix`、`unit` 可留空，`star` 为 0 或 1，`value` 支持正负数和最多四位小数，`roll` 为 150–1800 毫秒。百分数按展示值填写，例如 `98.6` 和 `%`。涨星旧预设保留星标及加号。升降幅与升降多少个百分点不能混用。
- 排行榜开场 `GitHubTrendOpening`：`rows` 为 2–5 行无表头的「名称、数值」两列文本，可直接粘贴表格，也可每行写 `名称,数值`。带千分位的数字请用制表符分列。名称不重复，数值非负，同一单位；`ascending` 为 0 降序、1 升序，横条表示数值而非名次，并列同名次。`note` 留空隐藏结尾提示。耗时等越小越好的指标用升序，不按示例默认判断。旧四行预设在读取时转换，不改原件。
- `suggestMotion` 优先匹配卡片名。序号填充、键帽切章、环形进度共用 `ChapterMarker`，后两者也可按示例标题「语音输入」「图片放大」找回样式；这些是章节标识，不是录屏或图片缩放的证据。只点名时不自动代填示例内容。只有明确的单项百分率、涨星数等受支持句式才生成对应数字预设，范围、否定和多值比较留给人核对。
- `componentCards` 只决定工作台入口；同一任务的不同表现通过 `familyStyles` 选择，使用各自的组件 ID 和参数，不能把一套字段直接套到另一种样式。内容强绑定的专题保留注册和显式调用，不参与通用浏览。换题回归要查看实际收尾，不能只查海报。`CardMerge.focus` 按 1 至 3 选择结论卡，旧预设默认第 2 张。
- 素材预设可选 `replacements`，按登记素材的原有顺序逐项存储工作区文件标识，`null` 保留该位原素材。预设 JSON 不含文件本身；迁移工作区时还需迁移引用的 `.motion/uploads` 文件和视频海报。截图浮起和证据边界的百分比坐标以镜头内铺满裁切后的画面为准；原件边缘有证据时先补边，不能裁掉限定条件。换素材后重新核对标题、数据和框选位置。

## 动态素材墙 MotionWall

横屏 16:9。Studio → 素材与结果 → 搜索「动态素材墙」。示例可以预览、改文案和颜色、加入时间线。用于同一主体从近景退进群像、再原位接回全屏，不替代多镜轮播 `GalleryRelay` 或一次性展开 `MediaWall`。

按[项目示例](../Auteur-Workspace/motion-wall-v1/timeline.motion.json)填写 `motion` 段的 `wallMedia`：首项是与段长相符、起点为零的 MP4 或静图，其后是 12 张不同的 JPG/PNG。文件放在时间线同目录，使用英文文件名，扩展名小写。主片按 16:9 铺满，非等比录屏先补边。背景重复平铺，不能充当数量证据。替换素材时显式传全部 `params`，不改 Studio 示例。项目素材替换由 `motion timeline` 读取，Studio 预设使用登记素材；语义建议不代选素材。

`label` 为主题，`key`、`subject` 为第一组词，`lead`、`question` 为第二组；`titles:0` 隐去文字。`angle` 0–18 度，`drift` 0–110 控制横向漂移幅度。`beatMarks` 是段内秒数，依次为开始收回、落入墙面、开始抽出、全屏。默认与最短间隔见 [wall-timing.json](wall-timing.json)。首帧检查强调词完整，放大前确认问句已退，切回原片前核对帧位和屏幕边界。音效按项目另配。

The explainer and technology scenes use the same `preset.accent` as the
original components. Use `S.accent` in SVG and the frame-local highlight passed
to `flat` and `Build` for canvas and 3D. Use its `onWhite` tone for text on
light backgrounds and `tint` for a highlighted row. Never cache an accent
globally: adjacent Studio previews can use different presets.

## Included library

Studio 搜 `科普模板` 或 `只改一个条件`。`OneChange`（横屏，默认 8.5 秒）保留原条件与结果，换一项后先显示问号，再揭晓新结果与依据。`fixed/question/before/after/original/result/why` 均需替换，`before` 与 `after` 必须不同，结果允许相同。两个 `beatMarks` 是改动与揭晓秒数，至少相隔一秒，并预留揭晓后阅读时间。只用于其他条件和口径相同的对照；不能借示意表证明因果。见[跨题材样例](../Auteur-Workspace/agent-harness-01/template.motion.json)。

`BootRace`（双时钟测试，横屏）仅用于两版限时搭建虚拟电脑，短时左版超时、右版有成功，延长后都完成，再按同一尺度比较开机秒数。`short/long` 是搭建分钟，`hits/tries` 仅右侧，`secondsA/B` 是启动秒数。`beatMarks` 十个递增秒数依次为分屏、限时、展开、目标、左结果、右结果、延时、桌面、切指标、左耗时，间隔至少 0.7 秒。右耗时由 `lag` 毫秒偏移，最后一项需留落定与阅读时间。桌面为插画，不是实录。搜索只推荐，不代填测试数字。

`spatial:1` 可选三维工作台，沿用同组参数和口播点。机身铭牌标识版本，屏幕切换任务与结果，收尾回到正面再绘制等尺度时间条。适合有时间交代两次测试条件的示意镜头；需要展示实际电脑、操作界面或短时间读数时不要套用。默认及旧工程 `spatial:0` 为双窗口，无法建立 WebGL2 上下文时也用双窗口。用首帧交接时须按实际输出模式重取无字幕底图。

`spatial:2` 移焦工作台只用于先后讲解两侧的长镜头。建议左右结果间隔至少 1.5 秒，右结果到延时至少 2.5 秒。比例环表示汇总成功率，翻牌表示更换时限，并非实际经过的时间。两侧须始终同样清晰时用 0 或 1。

Studio 搜索 `对象连续`。横屏 `MoveToGrid`（跨栏归集）只适合移动示意后比较两组同总数修改，4–1600 格，`errorsA/B` 为未改对数；格子不代表真实位置。`beatMarks` 依次是圈选、移动、收成一格、展开、第一组、第二组。`RequestFork`（请求分流）适合有通知的例外转交与常规请求，时点为触发、通知、改道、常规请求、限定。单位秒，默认示例为 9 秒和 8 秒，换时钟后给最后一项留阅读时间。不要用作录屏或推定真实流程。

Studio 搜索 `资料阅读`。`DocumentOpen` 用文件名打开题名；`PageTurn` 只翻指定的 2 至 20 张选页，Studio 默认是示意，项目调用 `<PageTurn data={params} images={urls}/>` 可按页码顺序传入同数目的页图；`ListExpand` 从 2 至 5 行中展开相邻两行，`row` 从 1 开始；档案聚焦复用 `Focus`，替换示例图和选区；`CurveTrace` 用 3 至 24 个等间隔、非负读数定位第 `point` 项；`PaperStack` 回扣封面，厚度不编码数量。前五个新组件各接受两个递增的秒数 `marks`（分别控制打开和划亮、翻页起止、定位和展开、描线起止、落定和运镜）。示意不当证据，不能直接把横屏组件塞进竖屏时间线。

Search Studio for `原件对读` (`DocumentPair`, 7.2 s) or `逐行核对` (`RecordFocus`, 8.6 s). Replace the short extracts and attributions, or 2–5 unique comma-separated rows, a one-based row number and its result. `showNotes` is off by default. These are editorial reconstructions, not independent verification. Accent comes from the active preset. Optional cue times in seconds are highlight / compare / second highlight, or scroll / isolate / reveal / scope / question / note. Use the defaults unless the narration has been timed. The portrait episode uses the same views with local original crops as silent inserts, not a new portrait timeline type.

## Component catalog

Register each editable action once in `catalog.tsx`. Keep usage, search tags and
input limits in its motion metadata. Chapter variants share one component and
have distinct presets in `discovery.ts`. Components derived from finished work
use the same catalog and preview path. Keep project footage outside this repository.

Auteur owns multi-shot sequences, timing and narration choices. Use a sequence
only when the material supports that order, not as a default for a new episode.

## Case components

The 33 explanatory and technology graphics, including `LedgerRelay`, start with the core action and essential labels. In Studio, `叠加信息` exposes only the relevant optional layers: `showTitle`, `showNotes` (such as legend or comparison rows), `showResult`, `showSource`. Each starts at `0`. A saved preset without any of its component's switches restores the original annotated presentation. Turning off a layer does not remove the underlying data. Update the date, scope and attribution before publishing, even when those appear elsewhere in the edit.

For editable explanatory graphics, search `数据解读` in Studio. The eight footage-free examples are: FactorDeck,
TrendBand, LimitLine, LedgerReveal, ShareRing, AllocationShift, RouteDetour
and SplitRejoin. The compute and inference data are simulated. Name effects by their visual action, keeping industry terms and company names in searchable tags and examples. Use technology scenarios for new examples, including optional copy and fallback illustrations. Trend inputs are six
equally spaced, nonnegative observations (comma separated); the table uses
three rows of three. Share inputs are two whole percentages; the third is the
remainder. The threshold uses strict `>` at observed points. Replace all demo
values and verify the direction of arrows before use.

Both examples in [MarketStories.tsx](MarketStories.tsx) can be edited independently:

| Component | Inputs and limits |
| --- | --- |
| `CashSplit` 流带分叉 | `amount` and `fee` are positive integers in one `unit`. The first recipient gets `amount - fee`, the second `fee`. Use distinct names and avoid subpixel flows for very small shares. |
| `EquityIssue` 扩容对照 | The named `owner` keeps `held` of the `old` shares. Others subscribe for all `extra` shares. Use positive integers with `held ≤ old` and `old + extra ≤ 120`. Percentages round to one decimal place. For a fixed total, use `AllocationShift`. |

Search `结构图解` for seven independent examples in [CrossEpisode.tsx](CrossEpisode.tsx).
These are stand-alone teaching examples,
not program footage. Replace sample content before publishing.

- `FundingPartition`: three cash investments at one price, no fees or transfers. Original owner 24–70%, each investor at least 8%; percentages round independently.
- `ReportZoom`: reveal three nonnegative observations and push in on the third. The comparison row is optional.
- `BillBridge`: arrows trace two legs via an intermediary. They show direction, not volume.
- `OffsetColumns`: enter unsigned amounts in one unit, left negative and right positive. Verify the editable conclusion when changing data.
- `ArticleSweep`: highlight lines 2 and 4. Enable context to show all six lines. Reflowed text is not a source screenshot.
- `MarketStack`: 4–36 whole percentages for the bottom series. The top is the complement. Update both endpoint labels.
- `TierPyramid`: five distinct ordered labels with optional explanations, not an area chart.

Search `图表换焦` for five independent examples in [DiagramShots.tsx](DiagramShots.tsx).
The sample figures are illustrative.
Use comma-separated nonnegative series with up to two decimal places. Replace the unit and time labels too.

- `AreaLayers`: three additive series of 12 aligned values. Each layer must have at least one positive value. The last column lists the three components and their total, not a sum over time. Do not stack overlapping populations or independently normalized rates.
- `DeltaMeasure`: one 12-point series; `from` and `to` are one-based, in order, with different values and a positive starting value. Keep the two observed readings beside their relative change.
- `CrowdLedger`: `a`, `b` and `10-a-b` are positive headcounts. `x`, `y`, `z` are group totals, not per-person amounts. The bars represent fractions of the sum of amounts, never headcount.
- `ColumnArc`: three rows of three values each; the arc compares the first and third entries of the middle row.
- `CardSpotlight`: five text keys; the highlight moves across keys 2–4.

Search `科技财经` for [TechCompare.tsx](TechCompare.tsx). These examples are fixed historical snapshots, not live feeds. The Studio accent controls all five.

- `StockWindow`: 4–40 positive closes per series, aligned trading days, at least two on each side of an after-hours event. `day` is the one-based last close before the event. The final percentage-point spread uses unrounded returns. Example: February 2024 NVDA (StatMuse) vs. S&P 500 (FRED).
- `CapRace`: supply four period rows `a` through `d` in fixed company order, positive values and no ties. Tracks the final leader. Example: CompaniesMarketCap year-end values for NVIDIA, Meta, Tesla and AMD, 2021–24, USD billions.
- `TokenSteps`: four positive prices per million input tokens in one currency. The first price divided by the last gives the fixed-budget multiplier. Example: OpenAI DevDay 2023 and August 2024 API announcements.
- `ModelBoard`: five percentages from one test. Keep the scale visible as it zooms. Compare the top two scores in percentage points; ties share a rank and do not draw a gap. Example: Anthropic's June 2024 Claude 3.5 Sonnet comparison, zero-shot HumanEval only.
- `CadenceGrid`: four integer counts from 0 to 180; one dot per unit. Example: 2021–24 Falcon launches, including unsuccessful attempts, excluding Starship (Spaceflight Now and SpaceX).

Search `科技数据` for [TechNumbers.tsx](TechNumbers.tsx). All three editable examples use fictional data. Replace `source` with the source and period when using real data. Input series accept comma-separated values with up to four decimal places.

- `StockEvent`: 4–40 consecutive positive closing prices. `day` is the one-based close before an after-hours event. The comparison uses the next close, not the last sample, and does not establish causation.
- `TokenPrice`: two distinct positive prices per million tokens in the same currency, for the same billing item. A fixed positive budget buys `before / after` times as many tokens at the new rate. No tiered pricing.
- `RankShift`: two parallel rankings linked by company color. Supply four distinct companies and four nonnegative values per period in the same company order. Both columns share the same scale. Higher values rank first; ties are not supported.

Search `立体运镜` for [LayerStack.tsx](LayerStack.tsx).
These two independent 3D shots use procedural geometry and textures, not source footage.

- `ChipFlyover`: set `label`, `detail`, and starting side `direction` (0 left, 1 right). The array illustrates scale, not quantity.
- `ChipExplode`: set `layers` from 3 to 9. The separated planes illustrate structure, not a product specification.

For explanatory graphics, start with the value, phrase or relationship being
spoken. Keep the reference in place, use light type on a dark ground and move
one accent to the current focus. Use [StudyPalette.ts](StudyPalette.ts) for
colors and [ChartMarks.ts](ChartMarks.ts) for shared numbers, rows, nodes and
arrows. Keep units and comparison baselines visible. Preserve the original
colors of source documents, screenshots and footage.

Reserve depth for a spatial question or a continuous handoff. The two chip
shots, PaperStack, spatial BootRace and LedgerRelay with carry enabled use
[DepthStage.tsx](DepthStage.tsx). Studio shares a WebGL2 renderer and uses a
flat view when unavailable. Recheck the focus at each narration cue, not just
the poster frame. These defaults are not a requirement to flatten real media.

Studio accepts a whole spreadsheet block (tabs or simple unquoted commas) in any editable grid cell, optionally including the header. `CapRace` takes four periods × (period name + four companies), `ModelBoard` five name/score pairs, `AreaLayers` twelve periods × three values without the period index, and `LedgerRelay` three rows × (item name + three amounts). Without headers, the existing column names are retained. Recheck units, period labels, test conditions and optional text after replacing data. The grid writes the existing preset fields; no extra spreadsheet is required for export.

For a table and share comparison, search `图表接力` (`LedgerRelay`, 14.4s).
Set
`one`/`two`/`three`, `note1`/`note2`/`note3`, the three columns `c1`–`c3`,
and three comma-separated rows `x`/`y`/`z`. `row` (1–3) selects the focus.
The default (`carry: 0`) keeps all three rows visible beside a
two-part ring (selected row vs. remainder). The final-column total and division stay visible even without the expanded equation. Use `carry: 1` only when following the object
itself matters. Presets saved before this option retain that earlier mode.
Use three distinct labels and mutually exclusive, exhaustive values in one
unit. The ring uses the last column, not the sum across time. Each slice
must be at least 0.1%. Labels round independently to one decimal place and
may not sum to exactly 100%. The formula uses `≈` for rounded results.
Without WebGL2 both modes use the side-by-side comparison.
The 12 marks in [LedgerRelay.ts](LedgerRelay.ts) control three flips, table entry,
row emphasis, three columns, value transfer, ring, percentage and division.

Case components are the middle layer between a generic primitive and a complete project:

1. Review a real project timeline and name the repeated visual logic.
2. Turn that logic into a parameterized component with a stable input contract.
3. Check the component with new project data and validate its timeline timing.

The first case layer covers:

- GitHub: weekly ranking opening, star-growth difference, repository evidence entry and workflow handoff.
- Skydive: email question, task decomposition, interface demo and reply result.
- Time explanations: `TimeFold` unfolds `copies` calendars of `block` units, then collapses them to `target`. Cue marks: expand, collapse. `ParallelClock` separates `groups` from elapsed time. Cue marks: period, fan out, refocus, takeaway. Use `培养皿` for the dish illustration or any short task label for a generic marker. Both work without footage.

Large footage remains in `Auteur-Workspace` or a project folder. The pack only receives a React media node or a text parameter, so new episodes do not grow this repository with duplicate video assets.

The package keeps third-party attribution in
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md); it is not part of the
runtime UI or the component names.
