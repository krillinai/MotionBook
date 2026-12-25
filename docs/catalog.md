# MotionBook 组件索引

[返回动效预览](../README.md#动效预览) · [使用指南](guide.md) · [参数定义](../src/registry/catalog.tsx)

[开场与强调](#开场与强调) · [流程与关系](#流程与关系) · [数据与时间](#数据与时间) · [界面与操作](#界面与操作) · [素材与结果](#素材与结果) · [章节与转场](#章节与转场)

点击组件名称查看动图。首页精选 12 组，这里可以逐个查看 97 个在用组件，包括同一张卡片下的不同变体。时长按默认速度计，取近似秒数。

按组件 ID 统计，共 101 个。工作台默认画廊有 80 张卡片：19 个变体合并到同族入口，4 个旧组件只保留兼容入口，`ChapterMarker` 的三个样式分别展示。

查找时可用中文名或 ID。标有「归入」的变体可以从对应卡片切换，代码中仍使用变体自己的 ID。章节样式用 `variant` 选择：[1 序号填充、2 键帽切章、3 环形进度](guide.md#从一个预设开始)。

## 开场与强调

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [关键词展开](previews/keyword.gif) | `KeywordReveal` | 2.6 | 观点开场 · 结论先行 |
| [关键词变形与文字接力](previews/word-relay.gif) | `WordRelay` | 3.6 | 开场与收尾 · 文字接力 |
| [消息提炼问题](previews/skydive-email-question.gif) | `SkydiveEmailQuestion` | 3.2 | 产品开场 · 问题建立 |
| [观点反转](previews/renaissance-turn.gif) | `RenaissanceTurn` | 4.8 | 观点反转 · 结尾升华 |
| [逐句划亮](previews/highlight.gif) | `ArticleSweep` | 5.4 | 段落 · 荧光笔 |
| [翻牌揭晓](previews/factor-deck.gif) | `FactorDeck` | 5.4 | 分论点 · 悬念揭晓 |
| [口播关键词划线](previews/keyword-caption.gif) | `KeywordCaption` | 2.7 | 口播强调 · 金句字幕 |
| [引语开场](previews/interview-hook.gif) | `InterviewHook` | 4.8 | 播客开场 · 观点解读 |
| 阵列定位 | `ChipFlyover` | 6 | 开场 · 定位（仅兼容） |

## 流程与关系

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [流程瓶颈与排队](previews/bottleneck-flow.gif) | `BottleneckFlow` | 3.85 | 机制解释 · 流程瓶颈 |
| [只改一个条件](previews/one-change.gif) | `OneChange` | 8.5 | 概念科普 · 预测与验证 |
| [单向流程变反馈循环](previews/feedback-loop.gif) | `FeedbackLoop` | 7.5 | 机制讲解 · 循环迭代 |
| [分组与高亮](previews/logo-groups.gif) | `LogoGroups` | 4.8 | 品牌合集 · 项目盘点 |
| [请求分流](previews/request-fork.gif) | `RequestFork` | 8 | 机制示意 · 例外条件 |
| [分层拆解](previews/layers.gif) | `ChipExplode` | 6.4 | 拆解 · 结构 |
| [卡片换焦](previews/card-spotlight.gif) | `CardSpotlight` | 7.2 | 列举 · 逐张换焦 |
| [逐层展开](previews/tier-pyramid.gif) | `TierPyramid` | 6 | 层级 · 分类 |
| [流带分叉](previews/flow.gif) | `CashSplit` | 6.4 | 资金流 · 比例分账 |
| [路径改道](previews/route-detour.gif) | `RouteDetour` | 5.2 | 机制解释 · 路由 |
| [中转接力](previews/bill-bridge.gif) | `BillBridge` | 6 | 资金路径 · 改道（归入「路径改道」） |
| [分叉汇合](previews/fork.gif) | `SplitRejoin` | 5 | 机制解释 · 并行传导 |
| [分支与排除](previews/branch-elimination.gif) | `BranchElimination` | 4.27 | 假设推演 · 排除法 |
| [群体协作点阵](previews/agent-grid.gif) | `AgentGrid` | 6 | 数量级 · 群体协作（归入「数字规模具象化」） |
| [流程逐步连线](previews/step-chain.gif) | `StepChain` | 3 | 教程解释 · 工作流 |
| [工作流交接](previews/github-workflow-handoff.gif) | `GitHubWorkflowHandoff` | 4.8 | 流程解释 · 方法总结（归入「流程逐步连线」） |
| [任务拆解](previews/skydive-task-flow.gif) | `SkydiveTaskFlow` | 4.4 | Agent 工作流 · 步骤说明（归入「流程逐步连线」） |
| [核对清单](previews/evidence-checklist.gif) | `EvidenceChecklist` | 3.5 | 功能验证 · 卖点证明 |
| [智能体分流与改道](previews/agent-reroute.gif) | `AgentReroute` | 7 | 并行协作 · 资源调度 |
| 芯片推演 | `SiliconStory` | 5 | 硬件推演 · 代际比较（仅兼容） |
| 能力与治理交接 | `GovernanceBridge` | 4.8 | 风险解释 · 机制拆解（仅兼容） |

## 数据与时间

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [排行榜开场](previews/ranking.gif) | `GitHubTrendOpening` | 5.2 | 排名盘点 · 数据开场 |
| [榜单倒序翻牌](previews/rank-reveal.gif) | `RankReveal` | 4 | 榜单盘点 · 热门排行（归入「排行榜开场」） |
| [数字滚动](previews/counter.gif) | `StarGain` | 2.7 | 指标 · 价格 · 增长 |
| [榜单竞速](previews/cap-race.gif) | `CapRace` | 7.6 | 科技公司 · 排名 |
| [点图放大](previews/model-board.gif) | `ModelBoard` | 6.6 | AI · 编程评测 |
| [面积堆叠](previews/area.gif) | `AreaLayers` | 6 | 时序 · 构成 |
| [图表接力](previews/ledger-relay.gif) | `LedgerRelay` | 14.4 | 报表与占比 · 构成分析 |
| [数量换算时间尺](previews/rate-calendar.gif) | `RateCalendar` | 5.3 | 假设换算 · 数量与时间 |
| [并行等待](previews/clock.gif) | `ParallelClock` | 8.07 | 并行任务 · 验证周期 |
| [预测距离对照](previews/timeline.gif) | `HorizonSteps` | 5 | 趋势判断 · 时间阶段 |
| [预测窗口拉开](previews/prediction-gap.gif) | `PredictionGap` | 4.6 | 趋势判断 · 时间线解释（归入「预测距离对照」） |
| [多项合计对比](previews/github-star-difference.gif) | `GitHubStarDifference` | 3.8 | 涨星对比 · 数字结论 |
| [证据与结论的边界](previews/evidence-boundary.gif) | `EvidenceBoundary` | 3.3 | 数据解读 · 证据边界 |
| [跨栏归集](previews/move-to-grid.gif) | `MoveToGrid` | 9 | 操作示意 · 修改规模 |
| [名单展开](previews/list-expand.gif) | `ListExpand` | 3.6 | 名单 · 成对强调 |
| [曲线描绘](previews/curve.gif) | `CurveTrace` | 4 | 数据 · 读点 |
| [事件标记](previews/stock-event.gif) | `StockEvent` | 6 | 科技股 · 事件（归入「曲线描绘」） |
| [原件对读](previews/document-pair.gif) | `DocumentPair` | 7.2 | 文档 · 双源对照 |
| [逐行核对](previews/record-focus.gif) | `RecordFocus` | 8.6 | 表格 · 核查范围 |
| [双线对照](previews/stock-window.gif) | `StockWindow` | 7 | 科技股 · 对照 |
| [立柱升起](previews/token-steps.gif) | `TokenSteps` | 6.4 | AI · 价格演变 |
| [点阵累积](previews/cadence-grid.gif) | `CadenceGrid` | 6.4 | 商业航天 · 规模 |
| [横条对照](previews/token-price.gif) | `TokenPrice` | 6 | AI · 推理费用 |
| [连线换位](previews/rank-shift.gif) | `RankShift` | 6 | 科技行业 · 榜单 |
| [人群分组](previews/crowd-ledger.gif) | `CrowdLedger` | 6 | 分组 · 人均比较 |
| [分区展开](previews/funding-partition.gif) | `FundingPartition` | 6 | 融资 · 股权分区 |
| [正负对照](previews/offset-columns.gif) | `OffsetColumns` | 6 | 收支 · 正负对照 |
| [堆叠柱列](previews/market-stack.gif) | `MarketStack` | 5.4 | 组成 · 历期份额 |
| [扩容对照](previews/equity-issue.gif) | `EquityIssue` | 7.2 | 股权变化 · 增发 |
| [折线聚焦](previews/trend-band.gif) | `TrendBand` | 5 | 趋势解读 · 等间隔 |
| [区间量差](previews/delta-measure.gif) | `DeltaMeasure` | 6 | 时序 · 相对变化（归入「折线聚焦」） |
| [越线标记](previews/limit-line.gif) | `LimitLine` | 5 | 阈值判断 · 等间隔 |
| [扇区抽离](previews/ring.gif) | `ShareRing` | 4.8 | 结构解释 · 百分比 |
| [色块分割](previews/allocation-shift.gif) | `AllocationShift` | 4.8 | 结构变化 · 固定总量 |
| [逐列揭晓](previews/table.gif) | `LedgerReveal` | 5 | 数据悬念 · 报表 |
| [跨列连线](previews/column-arc.gif) | `ColumnArc` | 6 | 财报 · 跨列对照（归入「逐列揭晓」） |
| [表格推近](previews/report-zoom.gif) | `ReportZoom` | 6 | 财报 · 末列强调（归入「逐列揭晓」） |
| [时间错位与原文对照](previews/evidence-dates.gif) | `EvidenceDates` | 3.03 | 事件回顾 · 报道与时间线 |
| [数字规模具象化](previews/grid.gif) | `ScaleGrid` | 4.2 | 数量级 · 规模具象化 |
| [双条数据对比](previews/compare-bars.gif) | `CompareBars` | 3 | 数据对比 · 效率证明 |
| [日历压缩](previews/calendar.gif) | `TimeFold` | 5.33 | 周期压缩 · 效率变化 |
| [收缩预测尺](previews/horizon-ruler.gif) | `HorizonRuler` | 6 | 周期变化 · 时间对比 |
| 双时钟测试 | `BootRace` | 14.5 | 测试示意 · 两种时间（仅兼容） |

## 界面与操作

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [多层窗口递进](previews/window-stack.gif) | `WindowStack` | 3.5 | 操作演示 · 多层递进 |
| [产品截图局部浮起](previews/region-lift.gif) | `RegionLift` | 4.5 | 产品解读 · 局部证据 |
| [局部框选抬起](previews/screenshot-spot.gif) | `ScreenshotSpot` | 3.3 | 产品截图 · 页面讲解（归入「产品截图局部浮起」） |
| [手机通知与确认](previews/phone.gif) | `PhoneApproval` | 5 | 授权操作 · 权限确认 |
| [聊天输入与逐条回复](previews/chat-exchange.gif) | `ChatExchange` | 5.5 | 聊天演示 · 逐条回复 |
| [终端输入与回显](previews/terminal.gif) | `TerminalRun` | 4.5 | 代码演示 · 工具运行 |
| [界面局部推近](previews/focus.gif) | `Focus` | 2.6 | 重点放大 · 细节说明 |
| [仓库证据聚焦](previews/github-repo-evidence.gif) | `GitHubRepoEvidence` | 3.8 | 项目介绍 · 页面演示（归入「界面局部推近」） |
| [指针移动与点击](previews/pointer.gif) | `Pointer` | 2.4 | 操作演示 · 功能入口 |
| [任务窗口展开](previews/skydive-interface-demo.gif) | `SkydiveInterfaceDemo` | 3.6 | 产品演示 · 界面进入（归入「窗口收放」） |

## 素材与结果

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [候选墙筛选与展开](previews/selection-wall.gif) | `SelectionWall` | 7 | 筛选 · 进入详情 |
| [前后效果对比](previews/before-after.gif) | `BeforeAfter` | 3.7 | 前后对比 · 效果验证 |
| [成果汇聚与回复](previews/skydive-reply-reveal.gif) | `SkydiveReplyReveal` | 4.1 | 结果揭晓 · 产品价值 |
| [卡片汇聚](previews/merge.gif) | `CardMerge` | 4.1 | 信息归纳 · 多点合一 |
| [文件打开](previews/open.gif) | `DocumentOpen` | 3.2 | 文档 · 引入出处 |
| [纸叠落定](previews/paper-stack.gif) | `PaperStack` | 3.8 | 文档 · 回扣（归入「文件打开」） |
| [抽样翻页](previews/page-turn.gif) | `PageTurn` | 4.2 | 文档 · 抽样翻阅 |
| [动态素材墙](previews/motion-wall.gif) | `MotionWall` | 8 | 群像与个体 · 前景往返 |
| [多屏聚焦](previews/media-wall.gif) | `MediaWall` | 3.7 | 素材合集 · 功能总览 |
| [多图作品墙与连续切换](previews/gallery-relay.gif) | `GalleryRelay` | 4.1 | 作品展示 · 多图轮播（归入「多屏聚焦」） |

## 章节与转场

| 名称 | 组件 ID | 秒 | 用途 |
| --- | --- | ---: | --- |
| [序号填充](previews/fill.gif) · [键帽](previews/keys.gif) · [环形](previews/progress.gif) | `ChapterMarker` | 3 | 章节切换 · 序号定位 |
| [章节标题开窗](previews/chapter-window.gif) | `ChapterWindow` | 3.4 | 章节过渡 · 场景切换（归入「关键词展开」） |
| [编号标题归位](previews/dock.gif) | `DockTitle` | 3.2 | 章节切换 · 内容分段 |
| [入场与退场](previews/handoff.gif) | `Handoff` | 2.8 | 章节交接 · 节奏整理（归入「编号标题归位」） |
| [对象让位与新主体接力](previews/subject-relay.gif) | `SubjectRelay` | 3.4 | 主体接力 · 案例交接 |
| [主体跨镜衔接](previews/subject-bridge.gif) | `SubjectBridge` | 3.3 | 素材衔接 · 叙事过渡（归入「对象让位与新主体接力」） |
| [窗口收放](previews/morph-window.gif) | `MorphWindow` | 3.4 | 界面转场 · 画面延展 |
| [显示器进入全屏](previews/screen-expand.gif) | `ScreenExpand` | 2.9 | 产品展示 · 页面进入（归入「窗口收放」） |
