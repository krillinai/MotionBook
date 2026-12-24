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
const phrase = { lead: text('前半句', 'One take, ',10), keyword: text('关键词', 'three edits',11) };
const steps = {
  one: text('第一步', 'Script'),
  two: text('第二步', 'Visuals'),
  three: text('第三步', 'Export'),
};
const full = { ...stageBox, radius: 0 },
  inset = { x: 320, y: 180, w: 1280, h: 720, radius: 35 };
const pair = { left: text('前一幕', 'Audio'), right: text('后一幕', 'Video') };
const source = { w: 2880, h: 1620 };
const target = { x: 1430, y: 722, w: 1030, h: 180 };

export type MotionMeta = {
  description: string;
  usage: string;
  adaptation?: string;
  tags: string[];
};

export const motionMeta: Record<string, MotionMeta> = {
  MotionWall:{description:'主片连续播放，退入移动的斜墙，再从原位铺满屏幕。',usage:'群像与个体 · 前景往返',adaptation:'连续播放同一主体，周围图可重复，不用格数作统计。',tags:['动态素材墙','倾斜作品墙','退回墙面','抽出','主体回归','影像','空间连续']},
  DocumentOpen:{description:'从文件名打开第一页，推近题名并划亮。示意版式，不代表原件。',usage:'文档 · 引入出处',adaptation:'文件名与题名分开，示意不可用作原文。',tags:['资料阅读','文件','打开','封面']},
  PageTurn:{description:'仅翻到选定页码，停在末张。模板为示意，原件需另接页图。',usage:'文档 · 抽样翻阅',adaptation:'选页必须递增；用作证据时另配逐张对应的原图。',tags:['资料阅读','翻页','选页','页码']},
  PaperStack:{description:'纸张依次落定，镜头抬起回到封面。厚度不代表页数。',usage:'文档 · 回扣',adaptation:'只示意文件，不用厚度展示数量。',tags:['资料阅读','纸叠','3D','文件']},
  ListExpand:{description:'从名单中展开相邻两行，保留原顺序。',usage:'名单 · 成对强调',adaptation:'只取真实相邻的两项，不添加名次。',tags:['资料阅读','名单','相邻','榜单','对照']},
  CurveTrace:{description:'沿读数描线，停在要解释的采样点。',usage:'数据 · 读点',adaptation:'用等间隔的非负数据，勿将示意当作实测。',tags:['资料阅读','曲线','折线','读数']},
  OneChange:{description:'保留基线，只替换一个条件，留出预测时间再解释结果。',usage:'概念科普 · 预测与验证',adaptation:'需核对同一对象与判据，结果允许不变；不能从多个变量同时改变的材料推因果。',tags:['单变量','科普模板','改一个条件','先猜再验','AI 拆开看','对照表']},
  BootRace:{description:'两版同题，放宽搭建时限后都能启动，再比开机秒数。',usage:'测试示意 · 两种时间',adaptation:'只示意左版短时超时、右版有成功、延时后两版都完成的情况。',tags:['双时钟','虚拟电脑','开机速度','搭建时限','桌面示意','三维工作台','移焦工作台']},
  MoveToGrid:{description:'圈出一行，移往另一栏，再拉远比较两组修改的错误数。',usage:'操作示意 · 修改规模',adaptation:'不是复制。两组修改须同分母，示意不代表原始错误位置。',tags:['对象连续','跨栏移动','批注','修改点阵','移到另一栏','核验']},
  RequestFork:{description:'触发例外并通知后转交请求，普通请求走原路。',usage:'机制示意 · 例外条件',adaptation:'只用于有明确条件、通知及两种去向的场景。',tags:['对象连续','请求转交','改由','触发限制','条件分支']},
  DocumentPair:{description:'先读第一份摘录，缩小保留，再引入第二份，按口播划亮。',usage:'文档 · 双源对照',adaptation:'替换两份出处和短摘录，先核对是否可比，不能以标题证明结论。',tags:['原件','对读','证据','公告','论文','规格','公告对读','接口变动']},
  RecordFocus:{description:'滚动定位目标行，再揭晓末列；可补充这项结果的适用范围。',usage:'表格 · 核查范围',adaptation:'选取两至五行，保留次序，按原件填结果。不把单项结果推广为全部。',tags:['复核','逐行','表格','证据','定位','核对','复核记录','测试报告','证据边界']},
  StockEvent:{description:'走势停在事件前，揭示下一收盘价和涨跌幅。',usage:'科技股 · 事件',adaptation:'4 至 40 个连续交易日同口径收盘价，事件位于两次收盘之间，不推断因果',tags:['科技数据','股价','财报','发布会','折线']},
  StockWindow:{description:'财报前收盘归零，双线展开到第五个交易日，标出涨幅差。',usage:'科技股 · 对照',adaptation:'4 至 40 个相同交易日，事件前后各至少两次收盘，差值以百分点计',tags:['科技财经','英伟达','NVIDIA','NVDA','标普500','财报','折线','股价','标普 500','相对涨幅']},
  CapRace:{description:'追踪末期第一名，看四家公司的年末市值如何换位。',usage:'科技公司 · 排名',adaptation:'四家四期，币种与公司顺序不变，单期不并列；只在快照显示数值',tags:['科技财经','英伟达','NVIDIA','Meta','特斯拉','Tesla','AMD','榜单','超越']},
  TokenSteps:{description:'四个版本的输入单价依次升起，换算同预算用量。',usage:'AI · 价格演变',adaptation:'四个版本，每百万输入 Token 标准价；同币种，不含批处理和缓存折扣',tags:['科技财经','OpenAI','GPT-4o','Token','API','降价','柱图','模型']},
  ModelBoard:{description:'放大五个模型的分数区间，标出前两名差距，保留并列。',usage:'AI · 编程评测',adaptation:'五款模型，同一项百分制测试，高分优先，支持并列',tags:['科技财经','Anthropic','Claude','OpenAI','GPT-4o','Gemini','Meta','Llama','HumanEval','榜单','跑分']},
  CadenceGrid:{description:'每次发射点亮一个位置，比较四年的发射频率。',usage:'商业航天 · 规模',adaptation:'四年，单年 0 至 180 次；统一发射次数与成功次数的统计口径',tags:['科技财经','SpaceX','Falcon','猎鹰','火箭','点阵','发射次数']},
  TokenPrice:{description:'对照模型新旧单价，再换算同一预算的用量。',usage:'AI · 推理费用',adaptation:'同一币种、同一计费项，按每百万 Token 固定费率计算，不含阶梯价和折扣',tags:['科技数据','模型','Token','API','降价']},
  RankShift:{description:'两期排名并排，同色曲线追踪四家公司的名次变化。',usage:'科技行业 · 榜单',adaptation:'按同一公司顺序输入两期数值，从高到低排名；每期不并列',tags:['科技数据','科技公司','排名','榜单','营收','排名变化']},
  ChipFlyover:{description:'阵列横移至中心，抬起选中的单元。',usage:'开场 · 定位',adaptation:'可选进入方向；阵列不表示实际数量',tags:['立体运镜','内存','芯片','阵列','3D','定位']},
  ChipExplode:{description:'层板展开，标出中间层后合拢。',usage:'拆解 · 结构',adaptation:'3 至 9 层；只表示结构，不代表厚度或用量',tags:['立体运镜','内存','芯片','爆炸图','3D','分层拆解']},
  AreaLayers:{description:'三条序列从底向上累加，揭示末期合计。',usage:'时序 · 构成',adaptation:'三条十二期非负序列，时间对齐、单位一致且可相加',tags:['图表换焦','面积图','堆叠','图例','时间序列']},
  DeltaMeasure:{description:'标出两期读数，按起点计算涨跌幅。',usage:'时序 · 相对变化',adaptation:'十二期非负数，起点非零；变化以起点为分母',tags:['图表换焦','涨跌幅','起止读数','折线']},
  CrowdLedger:{description:'分列展示三组人数、金额和金额占比。',usage:'分组 · 人均比较',adaptation:'十人分三组，均非空；输入各组总额而非人均金额',tags:['图表换焦','人群','分组表格','明细表','人群分组']},
  ColumnArc:{description:'保留三行三列，在同一行从首期画弧至末期。',usage:'财报 · 跨列对照',adaptation:'三行三期非负数，固定比较第二行第一、三列',tags:['图表换焦','首末对比','跨列圈注','弧线','表格','弧形箭头']},
  CardSpotlight:{description:'五个文字键块并排，依次点亮中间三项。',usage:'列举 · 逐张换焦',adaptation:'五个不同名称，第二至第四项为重点',tags:['图表换焦','列举','卡片','文字键块','依次点亮']},
  FundingPartition:{description:'对照投前与投后估值，用一条分区带显示四方份额。',usage:'融资 · 股权分区',adaptation:'同价纯增资，无费用和老股转让；三方出资与原估值同单位',tags:['结构图解','融资','股权分区','投后估值','出资']},
  ReportZoom:{description:'逐期揭晓，突出最后一期，可保留对照行。',usage:'财报 · 末列强调',adaptation:'三期非负数，复核两行单位与时间口径',tags:['结构图解','财报','末列','利润表','读数列','高亮']},
  BillBridge:{description:'直连受阻，箭头分两段经过第三方。',usage:'资金路径 · 改道',adaptation:'仅示意从左至右的资金流，箭头不代表金额',tags:['结构图解','改道','资金流','中介','箭头','交易方']},
  OffsetColumns:{description:'先看两项负数，再扩展正数列，轮换强调。',usage:'收支 · 正负对照',adaptation:'只填同单位绝对值，左负右正；核对并替换结尾结论',tags:['结构图解','收支','对冲','收支表','正负号','正负数']},
  ArticleSweep:{description:'依次点亮两句，读到后一句时前一句退暗。',usage:'段落 · 荧光笔',adaptation:'六行文字，强调第二、四行。重排文本不是原始凭证',tags:['结构图解','荧光笔','原文','划亮','逐句']},
  MarketStack:{description:'逐期堆叠至百分之百，最后标明末期两项占比。',usage:'组成 · 历期份额',adaptation:'两类互斥且完整；输入 4 至 36 期整数百分比，更新起止时间',tags:['结构图解','百分比','堆叠柱','市场份额','时间序列']},
  TierPyramid:{description:'五级标签按顺序展开，可以补充每一级的含义。',usage:'层级 · 分类',adaptation:'五个不同层级；顺序不代表数量',tags:['结构图解','层级','说明条','分级']},
  TrendBand:{description:'先画完整折线，再圈定时间段，标注两端和净变化。',usage:'趋势解读 · 等间隔',adaptation:'六个等距观测值，区间由实际数据确定。',tags:['数据解读','走势','折线','区间','色带','变化量']},
  LimitLine:{description:'叠加上限，定位第一个严格超限的观测点。',usage:'阈值判断 · 等间隔',adaptation:'六个等间隔样本，阈值与数据同单位',tags:['数据解读','警戒线','阈值','突破','上限','产能','柱状图']},
  ShareRing:{description:'三块按占比展开，选中扇区移出，百分比落在圆心。',usage:'结构解释 · 百分比',adaptation:'只在三项互斥且合计为整体时使用。',tags:['数据解读','构成','饼图','占比环','环形图']},
  AllocationShift:{description:'同一块面积从一个整体分成三份，右侧同步列出份额。',usage:'结构变化 · 固定总量',adaptation:'总量固定，填前两项整数百分比',tags:['数据解读','股权','份额','预算','重分配','矩形','图例']},
  CashSplit:{description:'一笔付款分给两方，流带宽度表示金额占比。',usage:'资金流 · 比例分账',adaptation:'两项同单位的正整数，填写总额和第二方所得',tags:['财经机制','分账','资金流','算力租金','结算','付款方','收款方','云平台']},
  EquityIssue:{description:'老股东持股数不变，新增股份扩充分母，对照增发前后占比。',usage:'股权变化 · 增发',adaptation:'原股东不认购新股；按正整数股数填，总股数不超过 120',tags:['财经机制','股权','稀释','增发','增资','持股比例','融资','股块','股本','股权稀释']},
  LedgerReveal:{description:'保留表头与对照行，目标行从问号逐列揭晓，最后一格落色。',usage:'数据悬念 · 报表',adaptation:'沿用同一单位和口径，不混合累计数和单季数。',tags:['数据解读','表格','行聚焦','账单','逐列揭晓']},
  LedgerRelay:{description:'翻牌后切到报表，保留标出的数值，旁边展开占比环。可切换物件接力。',usage:'报表与占比 · 构成分析',adaptation:'末列三项须同单位、互斥且可相加，选择要跟随的行',tags:['数据解读','报表接力','翻牌','占比环','图表同屏','连续转场','芯片','连续镜头']},
  RouteDetour:{description:'固定两端，阻断直连，经过中间节点重新接通。',usage:'机制解释 · 路由',adaptation:'确认方向及不能直连的理由',tags:['数据解读','网关','中转','中介','改道','直连','请求','客户端','模型']},
  SplitRejoin:{description:'一个起点分成两条并行路径，再汇入同一结果。',usage:'机制解释 · 并行传导',adaptation:'仅表达已核实或明确假设的关系，不按线宽分配权重',tags:['数据解读','分叉','合流','汇合','因果','传导','箭头','终点']},
  FactorDeck:{description:'三个问号按口播翻开，保留前面的答案。',usage:'分论点 · 悬念揭晓',adaptation:'三个短标签，各附一条解释',tags:['数据解读','翻牌','原因','问号','因素','揭晓']},
  EvidenceBoundary:{description:'从原图提起已核对的区域，先写可见事实，再提出尚待验证的问题。',usage:'数据解读 · 证据边界',tags:['证据','结论','观察','待验证','相关性','因果']},
  EvidenceDates:{description:'沿一条时间线依次标注两件事，原始画面始终可见。',usage:'事件回顾 · 报道与时间线',tags:['时间错位','年份','时间对照','时间差','报道']},
  BottleneckFlow:{description:'多路任务在耗时环节前排队，计时后陆续输出。只表示关系，不表示实测比例。',usage:'机制解释 · 流程瓶颈',tags:['瓶颈','积压','排队','验证时间','供需失衡']},
  BranchElimination:{description:'一条路径被排除，后来者从同一起点尝试另一条路。新方向仍待验证。',usage:'假设推演 · 排除法',tags:['分支','排除','证伪','弯路','试错']},
  GalleryRelay:{description:'六格作品墙展开，三段视频依次接管主画面。',usage:'作品展示 · 多图轮播',adaptation:'确认三份主素材顺序，不能用重复画面表示不同成果。',tags:['作品墙','连续切换','多图','首批八项','作品集','影像']},
  RegionLift:{description:'从完整截图提起指定区域，停留后归位。',usage:'产品解读 · 局部证据',adaptation:'核对原图尺寸与选区边界，文字不可裁断。',tags:['截图','局部浮起','放大','首批八项','细节']},
  ChatExchange:{description:'输入问题并发送，三条回复依次呈现。',usage:'聊天演示 · 逐条回复',adaptation:'模拟对话不能当作真实聊天记录。',tags:['聊天输入','对话','提问','首批八项','问答','消息']},
  SubjectRelay:{description:'旧画面缩到左侧，新主体入场并接管画面。',usage:'主体接力 · 案例交接',adaptation:'新旧对象需要有关联，不用于暗示因果。',tags:['对象让位','新主体','交接','首批八项','主角切换','影像']},
  BeforeAfter:{description:'滑杆扫过同一构图，停在指定分割位置。',usage:'前后对比 · 效果验证',adaptation:'前后取景与缩放比例须一致。',tags:['前后效果','滑杆','对照','首批八项','影像']},
  WindowStack:{description:'三层窗口依次叠起，最后只留下主窗口。',usage:'操作演示 · 多层递进',adaptation:'突出最后一项，不用于同时阅读三份内容。',tags:['多层窗口','窗口连弹','层级','首批八项','多任务']},
  WordRelay:{description:'三个关键词依次变形、让位，最后合成一句。',usage:'开场与收尾 · 文字接力',adaptation:'词组必须对应口播，结论另做核验。',tags:['关键词变形','换词','文字接力','首批八项']},
  ScaleGrid:{description:'一格展开为方阵，计数随亮格同步累加。',usage:'数量级 · 规模具象化',adaptation:'替换数量和单位',tags:['数字规模','点阵','方格','首批八项','讲解段落','数值与图表']},
  RateCalendar:{description:'同一批方块从总量重排为时间尺，按假设的每日进度换算天数或年数。',usage:'假设换算 · 数量与时间',tags:['时间尺','每日','点阵','换算']},
  SelectionWall:{description:'单个问题展开成候选墙，筛选归组，再展开一条详情。',usage:'筛选 · 进入详情',tags:['提问','候选','筛选','归类','目录']},
  ChapterMarker: {description:'章节序号填充、键帽按下或进度环推进，再揭晓章节标题。',usage:'章节切换 · 序号定位',adaptation:'替换标题、序号和总章数，序号不得超过总数。',tags:['键帽','数字键','灌满','进度环','序号','章节定位','章节导航']},
  AgentReroute: {description:'任务分成三路，碰到阻碍的一组转去支援另一组。',usage:'并行协作 · 资源调度',tags:['分头','分流','改道','支援','协作']},
  AgentGrid: {description:'用点阵呈现群体规模，再把注意力集中到共同目标。',usage:'数量级 · 群体协作',tags:['规模','点阵','数量']},
  SiliconStory: {description:'让两代芯片同框，展示设计和性能如何迭代。',usage:'硬件推演 · 代际比较',tags:['芯片','迭代','算力']},
  HorizonRuler: {description:'刻度尺保持不动，前后两个时间跨度依次缩短。',usage:'周期变化 · 时间对比',tags:['时间轴','收缩','跨度']},
  HorizonSteps: {description:'三段年份依次展开，最后一段留给未知结果。',usage:'趋势判断 · 时间阶段',tags:['阶段','年份','预测']},
  FeedbackLoop: {description:'让上一次的结果回到起点，成为新一轮的输入。',usage:'机制讲解 · 循环迭代',tags:['反馈','循环','迭代']},
  TimeFold: { description: '日历逐张展开，累计工作量，再合成一张目标日历。', usage: '周期压缩 · 效率变化', tags: ['时间压缩', '压缩周期', '缩短工期', '数字', '效率','数值与图表','讲解段落'] },
  ParallelClock: { description: '同一任务扩成多组，再聚焦一组，看清实际走过的时间。', usage: '并行任务 · 验证周期', tags: ['时间', '进度', '并行','数值与图表','讲解段落','培养皿','时钟','等待'] },
  KeywordReveal: { description: '先给出一句判断，再把核心关键词推到前景。', usage: '观点开场 · 结论先行', tags: ['开场', '强调'] },
  CompareBars: { description: '把两个数字放进同一尺度，快速建立差异感。', usage: '数据对比 · 效率证明', tags: ['数据', '对比'] },
  MediaWall: { description: '多组素材同时出现，再把观众视线收束到重点画面。', usage: '素材合集 · 功能总览', tags: ['素材', '聚焦'] },
  DockTitle: { description: '用编号和标题建立章节感，让信息有明确落点。', usage: '章节切换 · 内容分段', tags: ['章节', '标题'] },
  StarGain: { description: '数字从零滚到目标值。', usage: '指标 · 价格 · 增长', tags: ['涨星','增长','百分比','准确率','数字','金额','小数','负数'] },
  TerminalRun: { description: '用终端执行感表现工具正在工作，适合技术过程和结果。', usage: '代码演示 · 工具运行', tags: ['终端', '过程'] },
  RankReveal: { description: '按排名逐项揭示信息，把榜单内容变成观看节奏。', usage: '榜单盘点 · 热门排行', tags: ['榜单', '排名'] },
  StepChain: { description: '将复杂流程拆成连续步骤，帮助观众跟上操作路径。', usage: '教程解释 · 工作流', tags: ['步骤', '流程'] },
  PhoneApproval: { description: '把授权、确认和结果压缩成一段清晰的界面动作。', usage: '授权操作 · 权限确认', tags: ['授权', '界面'] },
  KeywordCaption: { description: '用大字和节拍同步口播，让一句话更像短视频标题。', usage: '口播强调 · 金句字幕', tags: ['字幕', '口播'] },
  ChapterWindow: { description: '在画面窗口中切出新的章节，适合从叙事转入解释。', usage: '章节过渡 · 场景切换', tags: ['章节', '转场'] },
  EvidenceChecklist: { description: '将多个证据依次打勾，形成清晰的验证和结论路径。', usage: '功能验证 · 卖点证明', tags: ['清单', '证据'] },
  LogoGroups: { description: '让品牌或项目名称按组出现，适合展示生态和合作对象。', usage: '品牌合集 · 项目盘点', tags: ['品牌', '合集'] },
  Focus: { description: '先保留完整画面，再把镜头压到真正需要解释的局部。', usage: '重点放大 · 细节说明', adaptation:'复用界面局部推近，更换档案原图并确认区域和出处。',tags: ['重点', '细节','资料阅读','档案聚焦','档案照片'] },
  ScreenshotSpot: { description: '在真实截图中框出关键区域，避免观众找不到重点。', usage: '产品截图 · 页面讲解', tags: ['截图', '标注'] },
  Pointer: { description: '用指针移动和点击把用户操作演出来，适合产品演示。', usage: '操作演示 · 功能入口', tags: ['操作', '指针'] },
  CardMerge: { description: '多张信息卡片连续汇聚，最后合成一个清晰结论。', usage: '信息归纳 · 多点合一', tags: ['卡片', '汇总'] },
  ScreenExpand: { description: '从设备或窗口进入全屏，让产品画面成为这一幕的主角。', usage: '产品展示 · 页面进入', tags: ['产品', '全屏'] },
  MorphWindow: { description: '让同一块画面在窗口和全屏之间自然变形，保持观看连续性。', usage: '界面转场 · 画面延展', tags: ['窗口', '转场'] },
  SubjectBridge: { description: '用同一个主体连接前后两幕，让素材切换看起来有理由。', usage: '素材衔接 · 叙事过渡', tags: ['衔接', '主体'] },
  Handoff: { description: '用轻量的入场和退场完成章节交接，不抢内容本身的注意力。', usage: '章节交接 · 节奏整理', tags: ['交接', '节奏'] },
  ...Object.fromEntries(
    Object.entries(caseSceneMeta).map(([id, meta]) => [id, {
      description: meta.description,
      usage: meta.usage,
      tags: ['案例', '具像化', ...meta.tags],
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

const seriesFields={unit:text('单位','ms',3),period:text('横轴单位','mo',2),series:text('六期数值，逗号分隔','120,185,164,240,310,275',52)};
const shareFields={one:text('第一项','Inference',9),two:text('第二项','Training',8),three:text('第三项','Testing',7),a:num('第一项 %',52,98,1),b:num('第二项 %',32,98,1)};
const layer = (label:string,...fields:string[]):Field => ({label,value:0,min:0,max:1,overlay:fields});
const compareLayers = {
  showTitle:layer('标题','title'), showNotes:layer('说明','test','note'),
  showResult:layer('结论'), showSource:layer('来源','source'),
};
const {showTitle,showResult,showSource}=compareLayers;
const showNotes=layer('说明');
export const catalog: Spec[] = [
  {id:'OneChange',name:'只改一个条件',group:'流程与关系',seconds:8.5,poster:7.2,
    fields:{context:layer('前提与问题','fixed','question'),explain:layer('依据','why'),
      fixed:text('保持不变','30 min for all three',24),question:text('请观众预测','Earliest start?',22),before:text('原条件','Sam free at 3',14),after:text('新条件','Sam busy at 3',14),original:text('原结果','15:00',14),result:text('新结果','15:30',14),why:text('依据或边界','All three are free at 3:30.',30)},draw:(data,m)=><OneChange data={data} marks={m?.marks}/>},
  {id:'BootRace',name:'双时钟测试',group:'数据与时间',seconds:14.5,poster:13.9,
    fields:{spatial:num('工作台：0 平面、1 三维、2 移焦',0,2),task:text('测试名','PC build',12),left:text('左侧超时版','Version A',12),right:text('右侧完成版','Version B',12),desktop:text('目标桌面','Desktop',12),
      short:num('初始限时（分钟）',15,1439,1),long:num('延长限时（分钟）',180,1440,2),hits:num('右侧成功数',4,999,1),tries:num('右侧尝试数',6,999,1),
      secondsA:num('左侧开机秒数',90,3600,1),secondsB:num('右侧开机秒数',45,3600,1),lag:num('第二次揭晓间隔（毫秒）',1100,1600,700)},draw:(data,m)=><BootRace data={data} marks={m?.marks}/>},
  {id:'MoveToGrid',name:'跨栏归集',group:'数据与时间',seconds:9,poster:2.9,
    fields:{title:text('文稿标题','Quarterly plan',15),left:text('原栏目','This Q'),right:text('目标栏目','Next Q'),item:text('移动项','Update KPIs',12),
      scope:text('统计范围','Draft edits',15),total:num('修改总数',120,1600,4),a:text('第一组','Review 1',12),errorsA:num('第一组未改对',12,1600),b:text('第二组','Review 2',12),errorsB:num('第二组未改对',0,1600)},draw:(data,m)=><MoveToGrid data={data} marks={m?.marks}/>},
  {id:'RequestFork',name:'请求分流',group:'流程与关系',seconds:8,poster:6.9,
    fields:{title:text('分流条件','Manual review',16),normal:text('常规去向','Self-serve',10),alt:text('例外去向','Support',10),special:text('例外请求','Dispute',10),common:text('普通请求','Tracking',10),notice:text('通知','Notify user',16),caution:text('限定','Routing can fail',22)},draw:(data,m)=><RequestFork data={data} marks={m?.marks}/>},
  {id:'DocumentOpen',name:'文件打开',group:'素材与结果',seconds:3.2,poster:2.4,
    fields:{file:text('文件名','model.pdf',22),title:text('题名','Model report',16)},draw:(data,m)=><DocumentOpen data={data} marks={m?.marks}/>},
  {id:'PageTurn',name:'抽样翻页',group:'素材与结果',seconds:4.2,poster:1.8,
    fields:{title:text('题名','Model report',16),pages:text('选页，逗号分隔','1,2,5,9,14,21,26,32',119)},draw:(data,m)=><PageTurn data={data} marks={m?.marks}/>},
  {id:'PaperStack',name:'纸叠落定',group:'素材与结果',seconds:3.8,poster:3.1,
    fields:{title:text('封面','Model report',12)},draw:(data,m)=><PaperStack data={data} marks={m?.marks}/>},
  {id:'ListExpand',name:'名单展开',group:'数据与时间',seconds:3.6,poster:2.8,
    fields:{rows:text('行名，逗号分隔','NVIDIA,OpenAI,Anthropic,Meta,AMD',134),row:num('展开起始行',2,4,1)},draw:(data,m)=><ListExpand data={data} marks={m?.marks}/>},
  {id:'CurveTrace',name:'曲线描绘',group:'数据与时间',seconds:4,poster:3.2,
    fields:{title:text('指标','Response time',18),unit:text('单位','ms',6),values:text('等间隔读数','94,86,92,78,74,46,54,51,44',239),point:num('读数位置',6,24,1)},draw:(data,m)=><CurveTrace data={data} marks={m?.marks}/>},
  {id:'DocumentPair',name:'原件对读',group:'数据与时间',seconds:7.2,poster:6.45,
    fields:{first:text('出处一','Model overview',18),left:text('摘录一','Input context',36),second:text('出处二','API reference',18),right:text('摘录二','Maximum output length',36),showNotes,note:text('补充说明','Separate limits',16)},draw:(data,m)=><DocumentPair data={data} marks={m?.marks}/>},
  {id:'RecordFocus',name:'逐行核对',group:'数据与时间',seconds:8.6,poster:4.4,
    fields:{title:text('记录名','Model tests',18),stamp:text('记录标识','RUN 01',28),rows:text('行名，逗号分隔','Text,Code,Vision',134),row:num('目标行',2,5,1),result:text('结果','Pass',12),showNotes,subject:text('范围','One test',18),question:text('未覆盖的问题','Overall quality?',18),note:text('补充说明','Test other tasks',18)},draw:(data,m)=><RecordFocus data={data} marks={m?.marks}/>},
  {id:'StockWindow',name:'双线对照',group:'数据与时间',seconds:7,poster:6.45,
    fields:{title:text('标题','NVIDIA earnings',22),stock:text('股票','NVIDIA',12),index:text('对照指数','S&P 500',12),event:text('盘后事件','Feb 21 earnings',16),day:num('事件发生于第几次收盘后',5,38,2),
      prices:text('连续收盘价','73.57,72.33,72.29,69.14,67.17,78.19,78.46,78.74,78.35,77.32',540),benchmark:text('同期指数收盘点位','5000.62,5029.73,5005.57,4975.51,4981.80,5087.03,5088.80,5069.53,5078.18,5069.76',540),source:text('来源与时间','StatMuse / FRED · Feb 14–28, 2024',44),...compareLayers},draw:(data,m)=><StockWindow data={data} marks={m?.marks}/>},
  {id:'CapRace',name:'榜单竞速',group:'数据与时间',seconds:7.6,poster:7,
    fields:{title:text('标题','Year-end market cap',22),unit:text('市值单位','USD bn',8),companies:text('公司顺序','NVIDIA,Meta,Tesla,AMD',64),periods:text('四个时期','2021,2022,2023,2024',54),
      a:text('第一期 · 按公司顺序','735.27,921.93,1061,173.77',60),b:text('第二期','364.18,319.88,388.97,104.43',60),c:text('第三期','1223,909.62,789.89,238.14',60),d:text('第四期','3288,1514,1385,203.15',60),source:text('来源与时间','CompaniesMarketCap · Year-end 2021–2024',44),...compareLayers},draw:(data,m)=><CapRace data={data} marks={m?.marks}/>},
  {id:'TokenSteps',name:'立柱升起',group:'数据与时间',seconds:6.4,poster:5.9,
    fields:{title:text('标题','OpenAI input prices',22),unit:text('币种','USD',6),models:text('四个版本','GPT-4 8K,GPT-4 Turbo,GPT-4o May,GPT-4o Aug',80),prices:text('每百万输入 Token 单价','30,10,5,2.5',60),source:text('来源与时间','OpenAI · API rates, 2023–2024',44),...compareLayers},draw:(data,m)=><TokenSteps data={data} marks={m?.marks}/>},
  {id:'ModelBoard',name:'点图放大',group:'数据与时间',seconds:6.6,poster:6,
    fields:{title:text('标题','Coding benchmarks',22),test:text('评测名称与条件','HumanEval · Zero-shot · June 2024',40),models:text('五个模型','Claude 3.5 Sonnet,Claude 3 Opus,GPT-4o,Gemini 1.5 Pro,Llama 400B Early',120),scores:text('成绩（%）','92,84.9,90.2,84.1,84.1',60),source:text('来源与时间','Anthropic · Claude 3.5 Sonnet launch',44),...compareLayers},draw:(data,m)=><ModelBoard data={data} marks={m?.marks}/>},
  {id:'CadenceGrid',name:'点阵累积',group:'数据与时间',seconds:6.4,poster:5.9,
    fields:{title:text('标题','Falcon launches',22),note:text('统计范围','Falcon 9 & Heavy, including failures',40),periods:text('四个时期','2021,2022,2023,2024',54),counts:text('各期次数','31,61,96,134',36),source:text('来源与时间','Spaceflight Now / SpaceX · 2021–2024',44),...compareLayers},draw:(data,m)=><CadenceGrid data={data} marks={m?.marks}/>},
  {id:'StockEvent',name:'事件标记',group:'数据与时间',seconds:6,poster:5.4,
    fields:{showTitle,showNotes,showResult,showSource,title:text('标的','Nova Chips',14),event:text('盘后事件','Earnings',10),unit:text('币种','USD',4),prices:text('连续收盘价','94,97,95,102,99,98,101,100,118,114,121,125,120,124',360),day:num('事件发生于第几次收盘后',8,39,1),source:text('来源与时间','Sample data',24)},draw:(data,m)=><StockEvent data={data} marks={m?.marks}/>},
  {id:'TokenPrice',name:'横条对照',group:'数据与时间',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,showResult,showSource,title:text('模型与计费项','Nova AI · Input',18),unit:text('币种','CNY',4),before:text('原单价','8',12),after:text('新单价','2',12),budget:num('固定预算',100,1000000,1),source:text('来源与时间','Sample data',24)},draw:(data,m)=><TokenPrice data={data} marks={m?.marks}/>},
  {id:'RankShift',name:'连线换位',group:'数据与时间',seconds:6,poster:5.5,
    fields:{showTitle,showNotes,showResult,showSource,title:text('指标','Cloud revenue',16),unit:text('单位','CNY 100M',8),start:text('上期','Q1'),end:text('本期','Q2'),one:text('公司一','Nova',12),two:text('公司二','Peak',12),three:text('公司三','Matrix',12),four:text('公司四','Polar',12),before:text('上期四个值','84,71,58,39',60),after:text('本期四个值','96,80,112,62',60),source:text('来源与时间','Sample data',24)},draw:(data,m)=><RankShift data={data} marks={m?.marks}/>},
  {id:'ChipFlyover',name:'阵列定位',group:'开场与强调',seconds:6,poster:3.2,
    fields:{showNotes:layer('副标记','detail'),label:text('芯片标记','HBM',6),detail:text('副标记','MEMORY',12),direction:num('起点 0 左 1 右',0,1)},draw:(data,m)=><ChipFlyover data={data} marks={m?.marks}/>},
  {id:'ChipExplode',name:'分层拆解',group:'流程与关系',seconds:6.4,poster:2.6,
    fields:{showNotes:layer('副标记','detail'),label:text('芯片标记','HBM',6),detail:text('副标记','MEMORY',12),layers:num('示意层数',7,9,3)},draw:(data,m)=><ChipExplode data={data} marks={m?.marks}/>},
  {id:'AreaLayers',name:'面积堆叠',group:'数据与时间',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,showResult,title:text('标题','API calls',10),unit:text('单位','× 10,000'),start:text('第一期','Jan'),end:text('末期','Dec'),one:text('底层','Text'),two:text('中层','Image'),three:text('顶层','Video'),a:text('底层十二期','23,26,25,32,59,61,57,75,55,62,73,70',110),b:text('中层十二期','0,0,7,26,56,73,67,63,66,69,65,64',110),c:text('顶层十二期','0,0,0,10,56,42,38,47,52,30,35,20',110)},
    draw:(data,m)=><AreaLayers data={data} marks={m?.marks}/>},
  {id:'DeltaMeasure',name:'区间量差',group:'数据与时间',seconds:6,poster:5.3,
    fields:{showTitle,showNotes,title:text('标题','Latency',10),unit:text('单位','ms'),start:text('第一期','Jan'),end:text('末期','Dec'),series:text('十二期数值','90,100,65,59,50,55,48,39,41,34,35,30',110),from:num('起点序号',2,11,1),to:num('终点序号',12,12,2)},
    draw:(data,m)=><DeltaMeasure data={data} marks={m?.marks}/>},
  {id:'CrowdLedger',name:'人群分组',group:'数据与时间',seconds:6,poster:5.4,
    fields:{showTitle,showNotes:layer('明细'),title:text('标题','Compute costs',18),one:text('第一组','Apps',7),two:text('第二组','Tuning',7),three:text('第三组','Training',8),a:num('第一组人数',5,8,1),b:num('第二组人数',4,8,1),unit:text('单位','CNY',3),x:num('第一组总额',59,99999,1),y:num('第二组总额',295,99999,1),z:num('第三组总额',646,99999,1)},draw:(data,m)=><CrowdLedger data={data} marks={m?.marks}/>},
  {id:'ColumnArc',name:'跨列连线',group:'数据与时间',seconds:6,poster:5.3,
    fields:{showTitle,showNotes:layer('对照行','one','three','a','c'),title:text('标题','Operating profit',16),unit:text('单位','10k CNY'),one:text('上行','Storage',7),two:text('目标行','Compute',7),three:text('下行','Network',7),q0:text('第一期','Q1'),q1:text('第二期','Q2'),q2:text('第三期','Q3'),a:text('上行三列','4.3,10.6,0.2',26),b:text('中行三列','1.1,16.4,53.7',26),c:text('下行三列','0.5,2.0,0.4',26)},draw:(data,m)=><ColumnArc data={data} marks={m?.marks}/>},
  {id:'CardSpotlight',name:'卡片换焦',group:'流程与关系',seconds:7.2,poster:3.45,
    fields:{showTitle,showNotes:layer('编号'),title:text('标题','Model rollout',18),one:text('左侧牌','Data'),two:text('聚焦一','Training'),three:text('聚焦二','Testing'),four:text('聚焦三','Deploy'),five:text('右侧牌','Monitor')},draw:(data,m)=><CardSpotlight data={data} marks={m?.marks}/>},
  {id:'FundingPartition',name:'分区展开',group:'数据与时间',seconds:6,poster:5.5,
    fields:{showTitle:layer('公司','company'),showNotes:layer('估值与现金','reserve'),showResult,company:text('公司','Nova AI'),owner:text('原股东','Team',4),one:text('投资人一','Chip',4),two:text('投资人二','Cloud',5),three:text('投资人三','Fund',4),unit:text('单位','USD',3),pre:num('投前估值',100,9999,1),reserve:num('原有现金',5,9999),a:num('出资一',30,9999,1),b:num('出资二',50,9999,1),c:num('出资三',20,9999,1)},
    draw:(data,m)=><FundingPartition data={data} marks={m?.marks}/>},
  {id:'ReportZoom',name:'表格推近',group:'数据与时间',seconds:6,poster:5.3,
    fields:{showTitle,showNotes:layer('对照行','base','b0','b1','b2'),title:text('标题','Cloud operating profit',30),unit:text('单位','10k CNY',9),row:text('目标行','Cloud',5),base:text('对照行','Prior',6),q0:text('时期一','Q1'),q1:text('时期二','Q2'),q2:text('时期三','Q3'),a0:text('目标一','6.7'),a1:text('目标二','20.1'),a2:text('目标三','57.2'),b0:text('对照一','4.3'),b1:text('对照二','10.6'),b2:text('对照三','19.8')},
    draw:(data,m)=><ReportZoom data={data} marks={m?.marks}/>},
  {id:'BillBridge',name:'中转接力',group:'流程与关系',seconds:6,poster:5.4,
    fields:{showNotes:layer('说明','before','after'),left:text('发起方','Lab',5),right:text('接收方','Hub',5),via:text('中间方','Cloud',5),before:text('直连说明','No direct payment',23),after:text('改道说明','Cloud bills for usage',23)},
    draw:(data,m)=><BillBridge data={data} marks={m?.marks}/>},
  {id:'OffsetColumns',name:'正负对照',group:'数据与时间',seconds:6,poster:5.6,
    fields:{showResult:layer('结论','title'),title:text('结尾','Hedges cover FX losses',23),minus:text('负数列','FX loss',7),plus:text('正数列','Hedges',6),one:text('对象一','Nova',5),two:text('对象二','Matrix',6),unit:text('单位','USD',3),a:text('第一行损失','15.11',6),b:text('第二行损失','18.36',6),c:text('第一行收益','21.38',6),e:text('第二行收益','20.46',6)},
    draw:(data,m)=><OffsetColumns data={data} marks={m?.marks}/>},
  {id:'ArticleSweep',name:'逐句划亮',group:'开场与强调',seconds:5.4,poster:4.8,
    fields:{showTitle,showNotes:layer('上下文','line0','line2','line4','line5'),title:text('标题','API updates',22),line0:text('第一行','Rollout starts in stages.',28),line1:text('划亮一','Context expands to 128K.',28),line2:text('第三行','The endpoint stays the same.',28),line3:text('划亮二','Input prices drop by 50%.',28),line4:text('第五行','Output prices stay flat.',28),line5:text('第六行','Older versions still work.',28)},
    draw:(data,m)=><ArticleSweep data={data} marks={m?.marks}/>},
  {id:'MarketStack',name:'堆叠柱列',group:'数据与时间',seconds:5.4,poster:4.9,
    fields:{showTitle,showNotes:layer('刻度'),title:text('标题','GPU usage',10),one:text('下层','Inference',9),two:text('上层','Training'),start:text('起点','Month 1'),end:text('终点','Month 24'),series:text('下层百分比，逗号分隔','55,57,60,58,63,62,59,60,62,76,79,77,73,72,71,68,67,71,69,65,70,79,78,74',145)},
    draw:(data,m)=><MarketStack data={data} marks={m?.marks}/>},
  {id:'TierPyramid',name:'逐层展开',group:'流程与关系',seconds:6,poster:5.6,
    fields:{showNotes:layer('说明','note0','note1','note2','note3','note4'),tier0:text('顶层','App',3),tier1:text('第二层','Agent',5),tier2:text('第三层','Model',5),tier3:text('第四层','Engine',6),tier4:text('第五层','Chips',6),note0:text('说明一','User interface',15),note1:text('说明二','Tool selection',15),note2:text('说明三','Text generation',15),note3:text('说明四','Task scheduling',15),note4:text('说明五','Compute power',15)},
    draw:(data,m)=><TierPyramid data={data} marks={m?.marks}/>},
  {id: 'CashSplit',name:'流带分叉',group:'流程与关系',seconds:6.4,poster:5.6,
    fields:{showTitle,showResult:layer('算式'),title:text('标题','Who gets paid?',17),payer:text('付款方','Rent',6),main:text('收款方一','Host',6),other:text('收款方二','Cloud',6),amount:num('总额',100,99999,2),fee:num('第二方所得',15,99998,1),unit:text('单位','USD',3)},
    draw:(data,m)=><CashSplit data={data} marks={m?.marks}/>},
  {id: 'EquityIssue',name:'扩容对照',group:'数据与时间',seconds:7.2,poster:6.3,
    fields:{showTitle,showNotes,showResult,title:text('标题','Equity dilution',18),owner:text('原股东','R&D',5),old:num('增发前总股数',80,119,1),held:num('原股东持股数',48,119,1),extra:num('新增股数',20,119,1)},
    draw:(data,m)=><EquityIssue data={data} marks={m?.marks}/>},
  {id: 'LedgerRelay',name:'图表接力',group:'数据与时间',seconds:14.4,poster:13.4,
    fields:{showTitle:layer('标题','opening','title'),showNotes:layer('说明','note1','note2','note3'),showResult:layer('算式'),opening:text('开场','Where does it go?',17),title:text('表题','Lab budget',16),unit:text('单位','USD',3),row:num('跟随第几行',2,3,1),
      carry:{label:'转场',value:0,min:0,max:1,options:['保留报表','物件接力']},
      c1:text('第一列','Draft',5),c2:text('第二列','Rev 2',5),c3:text('末列（用于占比）','Final',5),
      one:text('第一项','Racks',6),note1:text('说明一','Hardware',9),x:text('第一行数值','125,125,125',26),
      two:text('第二项','GPUs',6),note2:text('说明二','Compute',9),y:text('第二行数值','120,180,300',26),
      three:text('第三项','Power',6),note3:text('说明三','Backup',9),z:text('第三行数值','45,60,75',26)},
    draw:(data,m)=><LedgerRelay data={data} marks={m?.marks}/>},
  {id: 'TrendBand',name:'折线聚焦',group:'数据与时间',seconds:5,poster:4.4,
    fields:{showTitle,showNotes,showResult,title:text('标题','Latency trend',16),...seriesFields,start:num('起点序号',3,5,1),end:num('终点序号',5,6,2)},
    draw:(data,m)=><TrendBand data={data} marks={m?.marks}/>},
  {id: 'LimitLine',name:'越线标记',group:'数据与时间',seconds:5,poster:4.4,
    fields:{showTitle,showNotes,showResult,title:text('标题','Latency limit',16),...seriesFields,limit:num('上限',260,9999)},
    draw:(data,m)=><LimitLine data={data} marks={m?.marks}/>},
  {id: 'ShareRing',name:'扇区抽离',group:'数据与时间',seconds:4.8,poster:4.1,
    fields:{showTitle,showNotes:layer('图例'),title:text('标题','GPU allocation',16),...shareFields,pick:num('突出第几项',1,3,1)},
    draw:(data,m)=><ShareRing data={data} marks={m?.marks}/>},
  {id: 'AllocationShift',name:'色块分割',group:'数据与时间',seconds:4.8,poster:4.1,
    fields:{showTitle,showNotes:layer('图例'),title:text('标题','Cloud budget',16),whole:text('整体','Budget',8),...shareFields,one:text('第一项','Compute',7),two:text('第二项','Storage',7),three:text('第三项','Network',7)},
    draw:(data,m)=><AllocationShift data={data} marks={m?.marks}/>},
  {id: 'LedgerReveal',name:'逐列揭晓',group:'数据与时间',seconds:5,poster:4.3,
    fields:{showTitle,showNotes:layer('对照行'),title:text('标题','Server counts',16),unit:text('单位','pcs',3),row:num('目标行',2,3,1),
      c1:text('第一列','Apr',5),c2:text('第二列','May',5),c3:text('第三列','Jun',5),
      one:text('第一行','Train',6),x:text('第一行数值','85,90,82',26),two:text('第二行','Serve',6),y:text('第二行数值','75,120,132',26),three:text('第三行','Test',6),z:text('第三行数值','80,100,61',26)},
    draw:(data,m)=><LedgerReveal data={data} marks={m?.marks}/>},
  {id: 'RouteDetour',name:'路径改道',group:'流程与关系',seconds:5.2,poster:4.5,
    fields:{showTitle,showNotes:layer('说明','block'),title:text('标题','Request path',16),one:text('起点','Client',6),two:text('中间节点','Proxy',6),three:text('终点','Model',6),block:text('直连限制','No access',10)},
    draw:(data,m)=><RouteDetour data={data} marks={m?.marks}/>},
  {id: 'SplitRejoin',name:'分叉汇合',group:'流程与关系',seconds:5,poster:4.4,
    fields:{showTitle,title:text('标题','Lab expansion',16),one:text('起点','Expand',6),two:text('第一路','GPUs',6),three:text('第二路','Power',6),result:text('终点','Budget',6)},
    draw:(data,m)=><SplitRejoin data={data} marks={m?.marks}/>},
  {id: 'FactorDeck',name:'翻牌揭晓',group:'开场与强调',seconds:5.4,poster:4.65,
    fields:{showTitle,showNotes:layer('说明','x','y','z'),title:text('标题','Lab equipment',16),one:text('首项','GPUs',5),two:text('次项','Racks',5),three:text('末项','Power',5),x:text('解释一','Parallel',9),y:text('解释二','Hosting',9),z:text('解释三','Uptime',9)},
    draw:(data,m)=><FactorDeck data={data} marks={m?.marks}/>},
  {
    id: 'EvidenceBoundary',name:'证据与结论的边界',group:'数据与时间',seconds:3.3,poster:2.85,
    fields:{observed:text('已观察到','Higher score',12),question:text('待验证','Faster too?',12),
      x:num('左边距 %',21,95),y:num('上边距 %',16,95),w:num('区域宽度 %',41,100,5),h:num('区域高度 %',61,100,5)},
    draw:(p,m)=><EvidenceBoundary box={[+p.x/100,+p.y/100,+p.w/100,+p.h/100]} marks={m?.marks}
      boundary={{observed:String(p.observed),question:String(p.question)}}>{panel(m,0,'')}</EvidenceBoundary>,
  },
  {
    id: 'EvidenceDates',name:'时间错位与原文对照',group:'数据与时间',seconds:3.03,poster:2.16,
    fields:{first:num('较早年份',2020,9999,1000),before:text('较早事件','Announced',9),second:num('较晚年份',2024,9999,1000),after:text('较晚事件','Released',9)},
    draw:(p,m)=><EvidenceDates dates={{first:+p.first,before:String(p.before),second:+p.second,after:String(p.after)}}>{panel(m,0,'')}</EvidenceDates>,
  },
  {
    id:'MotionWall',name:'动态素材墙',group:'素材与结果',seconds:8,poster:2.95,
    fields:{label:text('主题','FIGURE  /  THE LOOP',24),key:text('强调词','400',8),subject:text('主体','robots',8),
      lead:text('第二句上行','One learns',10),question:text('第二句下行','Do all?',10),
      angle:num('倾角（度）',12,18),drift:num('漂移幅度',74,110),titles:num('显示标题',1,1)},
    draw:(data,m)=><MotionWall data={data} marks={m?.marks} media={Array.from({length:13},(_,i)=>panel(m,i,`Shot ${i+1}`))}/>,
  },
  {
    id: 'GalleryRelay', name:'多图作品墙与连续切换', group:'素材与结果',seconds:4.1,poster:.47,
    fields:{a:text('作品一','Ink'),b:text('作品二','Paint'),c:text('作品三','Neon')},
    draw:(p,m)=><GalleryRelay labels={[p.a,p.b,p.c].map(String)} media={Array.from({length:6},(_,i)=>panel(m,i,`0${i+1}`))}/>,
  },
  {
    id: 'RegionLift', name:'产品截图局部浮起',group:'界面与操作',seconds:4.5,poster:2,
    fields:{label:text('焦点标题','Runs and pass rate',20),x:num('左边距 %',18,95),y:num('上边距 %',13,95),w:num('区域宽度 %',30,100,5),h:num('区域高度 %',15,100,5)},
    draw:(p,m)=><RegionLift media={m?<Footage input={m}/>:<AbsoluteFill style={{background:S.windowBody}}>
      <div style={{position:'absolute',left:'18%',top:'13%',width:'30%',height:'15%',...center,fontSize:32,background:S.dark}}>942 runs · 98.2%</div>
      <div style={{position:'absolute',inset:'32% 12% 12% 18%'}}><Signal name={String(p.label)}/></div>
    </AbsoluteFill>} label={String(p.label)} aspect={m?1.6:16/9}
      region={{x:+p.x,y:+p.y,w:+p.w,h:+p.h}}/>,
  },
  {
    id: 'ChatExchange', name:'聊天输入与逐条回复',group:'界面与操作',seconds:5.5,poster:4.8,
    fields:{sender:text('对话名称','Trail planner',20),question:text('提问','Plan a four-day hike?',24),
      a:text('回复一','Split by elevation gain.',26),b:text('回复二','Day 2 is steep. Go easy.',26),c:text('回复三','See the map and itinerary.',26)},
    draw:p=><ChatExchange sender={String(p.sender)} question={String(p.question)} replies={[p.a,p.b,p.c].map(String)}/>,
  },
  {
    id: 'SubjectRelay', name:'对象让位与新主体接力',group:'章节与转场',seconds:3.4,poster:1.67,
    fields:{left:text('前一幕','Invite'),right:text('接力画面','Route')},
    draw:(p,m)=><SubjectRelay before={panel(m,0,'01')} after={panel(m,1,'02')} left={String(p.left)} right={String(p.right)}/>,
  },
  {
    id: 'BeforeAfter', name:'前后效果对比',group:'素材与结果',seconds:3.7,poster:3.2,
    fields:{left:text('左侧标签','Grayscale',9),right:text('右侧标签','Original'),split:num('停止位置 %',50,70,30)},
    draw:(p,m)=><BeforeAfter before={panel(m,0,'A')} after={panel(m,1,'B')} left={String(p.left)} right={String(p.right)} split={+p.split}/>,
  },
  {
    id: 'WindowStack', name:'多层窗口递进',group:'界面与操作',seconds:3.5,poster:1.87,
    fields:{a:text('窗口一','Inbox',18),b:text('窗口二','Route',18),c:text('主窗口','Reply draft',18)},
    draw:(p,m)=><WindowStack media={[0,1,2].map(i=>panel(m,i,`0${i+1}`))} labels={[p.a,p.b,p.c].map(String)}/>,
  },
  {
    id: 'BranchElimination',name:'分支与排除',group:'流程与关系',seconds:4.27,poster:3.6,
    fields:{a:text('接手者','Next',8),b:text('排除标记','Ruled out',9),c:text('未决标记','Untested',8),conclusion:text('假设','What if AI is wrong?',20)},
    draw:(p,m)=><BranchElimination words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} marks={m?.marks}/>,
  },
  {
    id: 'BottleneckFlow',name:'流程瓶颈与排队',group:'流程与关系',seconds:3.85,poster:3.18,
    fields:{a:text('输入','Idea',8),b:text('受限环节','Test',8),c:text('输出','Result',8),conclusion:text('主张','Can testing keep up?',20)},
    draw:(p,m)=><BottleneckFlow words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} marks={m?.marks}/>,
  },
  {
    id: 'WordRelay', name:'关键词变形与文字接力',group:'开场与强调',seconds:3.6,poster:3,
    fields:{index:layer('关键词索引'),a:text('关键词一','Read'),b:text('关键词二','Plan'),c:text('关键词三','Act'),conclusion:text('收束句','From idea to action',20)},
    draw:p=><WordRelay words={[p.a,p.b,p.c].map(String)} conclusion={String(p.conclusion)} index={!!p.index}/>,
  },
  {
    id: 'RateCalendar',name:'数量换算时间尺',group:'数据与时间',seconds:5.3,poster:4.4,
    fields:{total:num('总数',10000,9999999,2),daily:num('每日数量',1,9999999,1),unit:text('单位','items',6)},
    draw:(p,m)=><RateCalendar total={+p.total} daily={+p.daily} unit={String(p.unit)} marks={m?.marks}/>,
  },
  {
    id: 'SelectionWall',name:'候选墙筛选与展开',group:'素材与结果',seconds:7,poster:4.95,
    fields:{many:text('候选','User feedback',18),few:text('入选','Top 9 issues',18),detail:text('详情标题','Slow exports',12),summary:{label:'详情内容',value:'Export just the selected clip?',max:32,optional:true}},
    draw:(p,m)=><SelectionWall many={String(p.many)} few={String(p.few)} detail={String(p.detail)} summary={String(p.summary)} marks={m?.marks}/>,
  },
  {
    id: 'ScaleGrid', name:'数字规模具象化',group:'数据与时间',seconds:4.2,poster:2.33,
    fields:{title:text('标题','Parallel tasks',18),total:num('总数',10000,9999999,2),perCell:num('每格数量',100,999999,1),unit:text('单位','agents',6)},
    draw:p=><ScaleGrid title={String(p.title)} total={+p.total} perCell={+p.perCell} unit={String(p.unit)}/>,
  },
  {
    id: 'ChapterMarker', name: '章节序号变奏', group: '章节与转场', seconds: 3, poster: 2,
    fields: { title:text('章节标题','Workflow',18), rank:num('当前章节',3,12,1), total:num('章节总数',5,12,1),
      variant:num('样式：1 填充 · 2 键帽 · 3 进度环',1,3,1) },
    draw: p => <ChapterMarker variant={+p.variant} title={String(p.title)} rank={+p.rank} total={+p.total}/>,
  },
  {
    id: 'KeywordReveal',
    name: '关键词展开',
    group: '开场与强调',
    seconds: 2.6,
    poster: 1.75,
    fields: {lead:text('前半句','One take, ',16),keyword:text('关键词','three edits',16)},
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <KeywordReveal lead={String(p.lead)} keyword={String(p.keyword)} />
      </>
    ),
  },
  {
    id: 'CompareBars',
    name: '双条数据对比',
    group: '数据与时间',
    seconds: 3,
    poster: 2,
    fields: {
      title: text('标题', 'Render time',18),
      first: text('第一项', 'Fast'),
      a: num('数值 A', 48, 999999),
      second: text('第二项', 'Standard'),
      b: num('数值 B', 90, 999999),
      unit: text('单位', 's',3),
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
    name: '多屏聚焦',
    group: '素材与结果',
    seconds: 3.7,
    poster: 1.17,
    fields: {
      a: text('画面 1', 'Audio'),
      b: text('画面 2', 'Image'),
      c: text('画面 3', 'Video'),
      d: text('画面 4', 'Text'),
      n: num('放大画面', 2, 4, 1),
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
    name: '编号标题归位',
    group: '章节与转场',
    seconds: 3.2,
    poster: 0.86,
    fields: { label: text('标题', 'MotionBook', 18), rank: num('编号', 1, 99, 1) },
    draw: (p, m) => (
      <>
        {m && <Footage input={m} />}
        <DockTitle label={String(p.label)} number={+p.rank} out={2.8} />
      </>
    ),
  },
  {
    id: 'StarGain',
    name: '数字滚动',
    group: '数据与时间', seconds: 2.7,
    poster: 1.55,
    fields: {
      label: {label:'标签',value:'This week',max:12,optional:true},
      value: {label:'数值',value:21197,min:-999999999,max:999999999,decimals:4},
      prefix: {label:'前缀',value:'',max:4,optional:true},
      unit: {label:'单位',value:'',max:8,optional:true},
      star: {label:'图标',value:0,min:0,max:1,options:['无','星标']},
      roll: num('滚动时长（毫秒）', 900, 1800, 150),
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
    name: '终端输入与回显',
    group: '界面与操作',
    seconds: 4.5,
    poster: 2.95,
    fields: {
      cmd: text('命令', 'npm run render', 38),
      log: text('运行日志', 'Rendering frames...', 32),
      result: text('结果', 'Done · export.mp4', 32),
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
    name: '榜单倒序翻牌',
    group: '数据与时间',
    seconds: 4,
    poster: 3.3,
    fields: {
      a: text('项目 A', 'Echo', 12),
      x: num('数值 A', 4832, 999999),
      b: text('项目 B', 'Prism', 12),
      y: num('数值 B', 3792, 999999),
      c: text('项目 C', 'Orbit', 12),
      z: num('数值 C', 2635, 999999),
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
    name: '流程逐步连线',
    group: '流程与关系',
    seconds: 3,
    poster: 2.4,
    fields: { title: text('窗口标题', 'Video workflow',16), ...steps },
    draw: (p) => <StepChain steps={[p.one, p.two, p.three].map(String)} title={String(p.title)} />,
  },
  {
    id: 'PhoneApproval',
    name: '手机通知与确认',
    group: '界面与操作',
    seconds: 5,
    poster: 1.93,
    fields: {
      brand: text('应用', 'MotionBook', 10),
      question: text('问题', 'Send preview?',13),
      reply: text('回复', 'Send'),
      result: text('结果', 'Preview sent',14),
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
    name: '口播关键词划线',
    group: '开场与强调',
    seconds: 2.7,
    poster: 1.65,
    fields: {
      lead: text('前半句', 'Spot the ',9),
      keyword: text('强调词', 'details'),
      time: num('强调时间（毫秒）', 950, 2100),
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
    name: '章节标题开窗',
    group: '章节与转场',
    seconds: 3.4,
    poster: 2.5,
    fields: { ...phrase, content: text('窗口文字', 'MotionBook', 10) },
    draw: (p, m) => (
      <ChapterWindow lead={String(p.lead)} keyword={String(p.keyword)}>
        {m ? <Footage input={m} label={p.content} /> : <Signal name={String(p.content)} />}
      </ChapterWindow>
    ),
  },
  {
    id: 'EvidenceChecklist',
    name: '核对清单',
    group: '流程与关系',
    seconds: 3.5,
    poster: 3.16,
    fields: {
      one: text('检查项 1', 'Check source',12),
      two: text('检查项 2', 'Review text',12),
      three: text('检查项 3', 'Check audio',12),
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
    name: '分组与高亮',
    group: '流程与关系',
    seconds: 4.8,
    poster: 3.85,
    fields: {
      a: text('第一组', 'Input'),
      b: text('第二组', 'Output'),
      first:text('第一组 · 1','Script',8),second:text('第一组 · 2','Assets',8),
      third:text('第二组 · 1','Video',8),fourth:text('第二组 · 2','Voice',8),
      active: num('高亮组', 2, 2, 1),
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
    name: '界面局部推近',
    group: '界面与操作',
    seconds: 2.6,
    poster: 1.6,
    fields: {
      label: text('焦点内容', '1920 × 1080', 12),
      scale: num('放大比例（%）', 100, 125, 60),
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
    name: '局部框选抬起',
    group: '界面与操作',
    seconds: 3.3,
    poster: 2.65,
    fields: { label: text('框选内容', '3840 × 2160', 12) },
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
    name: '指针移动与点击',
    group: '界面与操作',
    seconds: 2.4,
    poster: 1.27,
    fields: { label: text('按钮', 'Generate'), result: text('点击后', 'Done') },
    draw: (p, m) => <Action input={m} title={String(p.label)} result={String(p.result)} />,
  },
  {
    id: 'CardMerge',
    name: '卡片汇聚',
    group: '素材与结果',
    seconds: 4.1,
    poster: 2.36,
    fields: {...steps, focus:num('收尾卡片',2,3,1)},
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
    name: '显示器进入全屏',
    group: '章节与转场',
    seconds: 2.9,
    poster: 0.53,
    fields: { label: text('屏幕标题', 'Studio', 15) },
    draw: (p, m) => (
      <ScreenExpand at={0.7}>
        {m ? <Footage input={m} label={p.label} /> : <Signal index={1} name={String(p.label)} />}
      </ScreenExpand>
    ),
  },
  {
    id: 'MorphWindow',
    name: '窗口收放',
    group: '章节与转场',
    seconds: 3.4,
    poster: 1.26,
    fields: { label: text('窗口标题', 'WAVE') },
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
    name: '主体跨镜衔接',
    group: '章节与转场',
    seconds: 3.3,
    poster: 1.88,
    fields: { ...pair, hero: text('主体', 'Studio') },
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
    name: '入场与退场',
    group: '章节与转场',
    seconds: 2.8,
    poster: 1.12,
    fields: { label: text('标题', 'Next up'), rank: num('章节号', 2, 99, 1) },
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
    name: '排行榜开场',
    group: '数据与时间', seconds: 5.2,
    poster: 3.25,
    fields: {
      title: text('榜单标题', 'GitHub trending',22),
      metric:text('指标','New stars this week',20),
      rows:{label:'名称与数值 · 2–5 行',value:'Orca\t19830\nStrata\t9653\nMagnitude\t8800\nHindsight\t7709',max:320,multiline:true},
      ascending:{label:'排序',value:0,min:0,max:1,options:['从高到低','从低到高']},
      note:{label:'结尾提示',value:'',max:16,optional:true},
    },
    draw: p => {
      const rows=rankingData(String(p.rows));
      return <GitHubTrendOpening title={String(p.title)} projects={rows.map(r=>r.name)} metric={String(p.metric)}
        values={rows.map(r=>r.value)} ascending={!!p.ascending} note={String(p.note)}/>;
    },
  },
  {
    id: 'GitHubStarDifference',
    name: '多项合计对比',
    group: '数据与时间',
    seconds: 3.8,
    poster: 2.8,
    fields: {
      left:text('对照项','Orca',16),right:text('合计项','Strata + Magnitude',28),unit:text('单位','stars',6),
      first: num('对照值', 19830, 999999),
      second: num('加数一', 9653, 999999),
      third: num('加数二', 8800, 999999),
    },
    draw: (p) => <GitHubStarDifference first={+p.first} second={+p.second} third={+p.third} left={String(p.left)} right={String(p.right)} unit={String(p.unit)} />,
  },
  {
    id: 'GitHubRepoEvidence',
    name: '仓库证据聚焦',
    group: '界面与操作',
    seconds: 3.8,
    poster: 2.2,
    fields: {
      name: text('项目名', 'Archify', 18),
      description: text('一句话', 'Explore code and workflows',30),
    },
    draw: (p) => <GitHubRepoEvidence name={String(p.name)} description={String(p.description)} />,
  },
  {
    id: 'GitHubWorkflowHandoff',
    name: '工作流交接',
    group: '流程与关系', seconds: 4.8,
    poster: 3.1,
    fields: {
      one: text('步骤 1', 'Rank',12),
      two: text('步骤 2', 'Verify',12),
      three: text('步骤 3', 'Script',12),
      four: text('步骤 4', 'Export',12),
      heading:text('引言','Each step feeds the next',24),title:text('流程标题','GitHub weekly recap',20),result:text('结论','Data → Script → Video',24),
    },
    draw: (p) => <GitHubWorkflowHandoff heading={String(p.heading)} title={String(p.title)} result={String(p.result)} steps={[p.one, p.two, p.three, p.four].map(String)} />,
  },
  {
    id: 'SkydiveEmailQuestion',
    name: '消息提炼问题',
    group: '开场与强调', seconds: 3.2,
    poster: 1.8,
    fields: {
      subject: text('邮件主题', 'Can you plan this hike?', 28),
      from:text('发件人一','Leah',16),body:text('邮件一','Oregon Coast Trail in June?',48),
      sender:text('发件人二','Kate',16),topic:text('第二封主题','Re: can you help?',28),message:text('邮件二','Can you map four days of climbing?',48),
      question: text('问题落点', 'Which route? How much climb?',28),
    },
    draw: (p) => <SkydiveEmailQuestion subject={String(p.subject)} question={String(p.question)} from={String(p.from)} body={String(p.body)} sender={String(p.sender)} topic={String(p.topic)} message={String(p.message)} />,
  },
  {
    id: 'SkydiveTaskFlow',
    name: '任务拆解',
    group: '流程与关系', seconds: 4.4,
    poster: 2.9,
    fields: {
      one: text('步骤 1', 'Read',12),
      two: text('步骤 2', 'Map',12),
      three: text('步骤 3', 'Elevation',12),
      four: text('步骤 4', 'Reply',12),
      title:text('流程标题','Skydive tasks',20),heading:text('前提','Beyond a reply',18),result:text('结论','A complete plan',18),
    },
    draw: (p) => <SkydiveTaskFlow heading={String(p.heading)} title={String(p.title)} result={String(p.result)} steps={[p.one, p.two, p.three, p.four].map(String)} />,
  },
  {
    id: 'SkydiveInterfaceDemo',
    name: '任务窗口展开',
    group: '界面与操作', seconds: 3.6,
    poster: 2.3,
    fields: {
      label: text('任务名', 'Oregon Coast Trail', 26),
      product:text('产品名','Skydive',20),task:text('任务输入','Plan a hike and draft a reply.',48),
      detail: text('处理内容', 'Map / Elevation / Days',28),
    },
    draw: (p) => <SkydiveInterfaceDemo label={String(p.label)} detail={String(p.detail)} product={String(p.product)} task={String(p.task)} />,
  },
  {
    id: 'SkydiveReplyReveal',
    name: '成果汇聚与回复',
    group: '素材与结果', seconds: 4.1,
    poster: 2.85,
    fields: {
      title: text('回信标题', 'Re: hiking plan', 24),
      sender:text('发件人','Skydive',16),first:text('成果一','Route'),a:text('摘要一','Oregon Coast Trail',30),
      second:text('成果二','Climb'),b:text('摘要二','Daily elevation gain',30),
      reply: text('回信结论', 'Here is the route and ascent.',32),
    },
    draw: (p) => <SkydiveReplyReveal title={String(p.title)} reply={String(p.reply)} sender={String(p.sender)} first={String(p.first)} second={String(p.second)} a={String(p.a)} b={String(p.b)} />,
  },
  {
    id: 'InterviewHook',
    name: '引语开场',
    group: '开场与强调', seconds: 4.8,
    poster: 2.8,
    fields: {
      title: text('核心判断', 'Forecasting is harder',26),
      speaker: text('来源', 'Sam Altman · a16z interview',28),
    },
    draw: (p, m) => <InterviewHook title={String(p.title)} speaker={String(p.speaker)} marks={m?.marks} />,
  },
  {
    id: 'PredictionGap',
    name: '预测窗口拉开',
    group: '数据与时间',
    seconds: 4.6,
    poster: 2.7,
    fields: {
      left: text('过去', '2000 → 2020', 18),
      right: text('未来', '2029', 10),
      question:text('问题','How far ahead?',20),
    },
    draw: (p, m) => <PredictionGap left={String(p.left)} right={String(p.right)} question={String(p.question)} marks={m?.marks} dialFrom={m?.dialFrom} />,
  },
  {
    id: 'AgentReroute', name:'智能体分流与改道',group:'流程与关系',seconds:7,poster:6.3,
    fields:{unit:text('单位','agents'),task:text('共同任务','One puzzle',10),perGroup:num('每格数量（共 100 格）',100,9999,1)},
    draw:(p,m)=><AgentReroute unit={String(p.unit)} task={String(p.task)} perGroup={+p.perGroup} marks={m?.marks}/>,
  },
  {
    id: 'SiliconStory',name:'芯片推演',group:'流程与关系',seconds:5,poster:4.6,
    fields:{title:text('前提','Same workload',16),result:text('结果','Half the power?',16),phase:num('段落',2,4)},
    draw:(p,m)=><SiliconStory title={String(p.title)} result={String(p.result)} phase={+p.phase} marks={m?.marks}/>,
  },
  {
    id: 'TimeFold', name: '日历压缩', group: '数据与时间', seconds: 160 / 30, poster: 4.9,
    fields: {
      title: text('标题', 'Time compression',24), unit: text('单位', 'yr',3),
      block: num('每张时长', 100, 9999, 1), copies: num('日历张数', 10, 10, 2), target: num('压缩后时长', 1, 9999, 1),
    },
    draw: (p, m) => <TimeFold title={String(p.title)} unit={String(p.unit)} block={+p.block}
      copies={+p.copies} target={+p.target} marks={m?.marks} />,
  },
  {
    id: 'ParallelClock', name: '并行等待', group: '数据与时间', seconds: 242 / 30, poster: 7.3,
    fields: {
      title: text('标题', 'Cell study',16), action: text('动作', 'Wait',6), subject: text('图示或任务名', 'Cells',5),
      groups: num('并行组数', 10000, 9999999, 2), duration: num('总周期', 30, 120, 2),
      elapsed: num('已过时长', 1, 119, 1), unit: text('单位', 'days',5),
    },
    draw: (p, m) => <ParallelClock title={String(p.title)} action={String(p.action)} subject={String(p.subject)}
      groups={+p.groups} duration={+p.duration} elapsed={+p.elapsed} unit={String(p.unit)} marks={m?.marks} />,
  },
  {
    id: 'HorizonRuler', name:'收缩预测尺',group:'数据与时间',seconds:6,poster:5,
    fields:{title:text('标题','How far can he see?',22),first:num('起点',2000,9999),second:num('第二年',2020,9999),third:num('第三年',2025,9999)},
    draw:(p,m)=><HorizonRuler title={String(p.title)} first={+p.first} second={+p.second} third={+p.third} marks={m?.marks}/>,
  },
  {
    id: 'HorizonSteps', name: '预测距离对照', group: '数据与时间', seconds: 5, poster: 4,
    fields: { title:text('标题','How far ahead?',18), first:num('起点',2000,9999),second:num('第二年',2020,9999),third:num('第三年',2025,9999),now:text('预测起点','Now',6),target:num('待预测',2029,9999) },
    draw:(p,m)=><HorizonSteps title={String(p.title)} first={+p.first} second={+p.second} third={+p.third} now={String(p.now)} target={+p.target} marks={m?.marks}/>,
  },
  {
    id: 'AgentGrid', name:'群体协作点阵',group:'流程与关系',seconds:6,poster:4.6,
    fields:{unit:text('单位','agents'),goal:text('共同目标','One task',10),question:text('问题','Teamwork or overlap?',22),side:num('每行点数',100,100,2)},
    draw:(p,m)=><AgentGrid unit={String(p.unit)} goal={String(p.goal)} question={String(p.question)} side={+p.side} marks={m?.marks}/>,
  },
  {
    id: 'FeedbackLoop',
    name: '单向流程变反馈循环',
    group: '流程与关系',
    seconds: 7.5,
    poster: 4.8,
    fields: {
      closing:layer('结论页','takeaway'),title: text('例子', 'Coding tools',20), input: text('输入', 'Write'),
      output: text('输出', 'Check'), revision: text('变化', 'Revise'),
      result: text('反馈', 'New tools',10), takeaway: text('结论', 'Faster iteration',18),
    },
    draw: (p, m) => <FeedbackLoop title={String(p.title)} input={String(p.input)} output={String(p.output)}
      revision={String(p.revision)} result={String(p.result)} takeaway={p.closing?String(p.takeaway):''} marks={m?.marks} />,
  },
  {
    id: 'GovernanceBridge',
    name: '能力与治理交接',
    group: '流程与关系',
    seconds: 4.8,
    poster: 2.9,
    fields: {
      title: text('标题', 'Rules before rollout',28),
    },
    draw: (p) => <GovernanceBridge title={String(p.title)} />,
  },
  {
    id: 'RenaissanceTurn',
    name: '观点反转',
    group: '开场与强调', seconds: 4.8,
    poster: 3.1,
    fields: {
      question: text('问题', 'Will AI take our jobs?',24),
      answer: text('转向', 'More people could create',28),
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
        if(typeof name!=='string'||/[\t\r\n]/.test(name)||!Number.isSafeInteger(value)) throw Error('请检查旧榜单数据');
        return `${name}\t${value}`;
      }).join('\n');
      return {title:params.title,metric:early?'本周新增星标':params.metric,rows,ascending:0,note:'从第 1 名开始'};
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
    PredictionGap:{question:'能看多远？'},HorizonSteps:{now:'现在'},
    LogoGroups:{first:'文案',second:'素材',third:'画面',fourth:'配音'},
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
    throw Error('当前工作区没有该预设需要的素材');
  const files=input?.replacements;
  if(files!==undefined && (!example?.media.length || !Array.isArray(files) || files.length!==example.media.length ||
    !files.every(name=>name===null || (typeof name==='string' && /^mb-[a-f0-9]{64}\.(png|jpg|mp4)$/.test(name)))))
    throw Error('替换素材与预设不匹配');
  if (spec?.id === 'MediaWall' && example?.media.length === 6) {
    const { a, b, c, d } = spec.fields;
    spec = {
      ...spec,
      fields: {
        a,
        b,
        c,
        d,
        e: text('画面 5', ''),
        f: text('画面 6', ''),
        n: num('放大画面', 2, 6, 1),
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
    throw Error('预设格式不正确');
  for (const [key, f] of Object.entries(spec.fields)) {
    const v = params[key];
    if (
      'min' in f
        ? typeof v !== 'number' || !Number.isFinite(v) || v < f.min || v > f.max ||
          (f.decimals ? Number(v.toFixed(f.decimals))!==v : !Number.isSafeInteger(v))
        : typeof v !== 'string' || (!f.optional && !v.trim()) || v.length > f.max || (!f.multiline && /[\r\n]/.test(v))
    )
      throw Error(`请检查${f.label}`);
  }
  validateExplanation(spec.id,params);
  if(spec.id==='KeywordReveal' && textWidth(String(params.lead)+params.keyword,1)>20)
    throw Error('前半句和关键词合计不超过 20 个汉字宽度');
  if(spec.id==='GitHubTrendOpening') rankingData(String(params.rows));
  if(spec.id==='OneChange' && String(params.before).trim()===String(params.after).trim())throw Error('前后条件不能相同，结果可以不变');
  if(spec.id==='BootRace')checkRace(params);
  if(spec.id==='MoveToGrid' && (params.errorsA>params.total||params.errorsB>params.total||
    String(params.a).trim()===String(params.b).trim()||String(params.left).trim()===String(params.right).trim()))
    throw Error('栏目和组名须分别不同，未改对数不能超过修改总数');
  if(spec.id==='RequestFork' && (String(params.normal).trim()===String(params.alt).trim()||String(params.common).trim()===String(params.special).trim()))
    throw Error('两种请求和两个去向须分别不同');
  if(spec.id==='RecordFocus') rowsOf(params);
  if(spec.id==='ListExpand' && +params.row>=rowsOf(params).length)throw Error('请保留相邻两行');
  if(spec.id==='PageTurn') samples(params);
  if(spec.id==='CurveTrace') valuesOf(params);
  validateCrossEpisode(spec.id,params);
  validateDiagrams(spec.id,params);
  validateTech(spec.id,params);
  validateCompare(spec.id,params);
  if(spec.id==='EquityIssue')issuance(params);
  if(spec.id==='CashSplit')settlement(params);
  if (spec.id === 'ChapterMarker' && +input.params.rank > +input.params.total)
    throw Error('当前章节不能超过总章节数');
  if (['RegionLift','EvidenceBoundary'].includes(spec.id) && (+params.x + +params.w>100 || +params.y + +params.h>100))
    throw Error('浮起区域不能超过截图边界');
  if(spec.id==='EvidenceBoundary' && !/\S[?？]$/.test(String(params.question))) throw Error('待验证内容须以问号结尾');
  if (spec.id==='ScaleGrid') {
    const n=+params.total / +params.perCell;
    if (!Number.isInteger(n) || n<2 || n>400) throw Error('总数需能被每格数量整除，且格数在 2 至 400 之间');
  }
  if(spec.id==='RateCalendar' && +params.daily>+params.total) throw Error('每日数量不能高于总数');
  if(spec.id==='EvidenceDates' && +params.first>=+params.second) throw Error('两个年份必须先后有序');
  if (spec.id === 'TimeFold' && +input.params.target >= +input.params.block * +input.params.copies)
    throw Error('压缩后时长应小于总时长');
  if (spec.id === 'ParallelClock' && +input.params.elapsed >= +input.params.duration)
    throw Error('已过时长应小于总周期');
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
