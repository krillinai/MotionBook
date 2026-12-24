# MotionBook 使用指南

[返回预览](../README.md) · [完整索引](catalog.md) · [组件定义](../src/registry/catalog.tsx) · [章节样式](../src/registry/discovery.ts)

## 从一个预设开始

从 `catalog` 按 ID 找到组件定义，`initial(spec)` 返回一份可修改的预设。`spec.fields` 给出字段、默认值和范围，`motionMeta[spec.id]` 说明适用条件。修改后用 `validate(preset)` 检查。渲染时 `Composition` 也会校验。

```ts
import {catalog, colors, initial, validate} from './catalog';

const spec = catalog.find(item => item.id === 'ChapterMarker')!;
const preset = initial(spec);
preset.accent = colors[1].accent;
Object.assign(preset.params, {variant: 2, title: 'Voice Input', rank: 3, total: 5});
validate(preset);
```

以上代码按从仓库根目录导入编写。`rank` 从 1 开始，不能大于 `total`。动效示例默认使用英文，中文标题可以直接写进 `title`。工作台也可以按中文别名查找。这些是章节标题，不演示实际操作。

| `variant` | 动作 | 画廊标题 | 中文别名 |
| --- | --- | --- | --- |
| 1 | 序号填充 | Task Breakdown | 任务拆解 |
| 2 | 键帽切章 | Voice Input | 语音输入 |
| 3 | 环形进度 | Image Zoom | 图片放大 |

`accent` 从[调色板](../src/core/palettes.json)中选取。支持叠加信息的组件可以按需打开 `showTitle`、`showNotes`、`showResult` 或 `showSource`，只设置该组件已有的字段。相邻镜头可使用不同的强调色，避免在全局缓存当前颜色。

## 选数据动效

| 场景 | ID | 输入与边界 |
| --- | --- | --- |
| 展示一个数 | `StarGain` | `value` 最多四位小数。百分数填 `98.6` 和 `unit: '%'`；`roll` 为 150–1800 毫秒。直接调用底层 React 组件时 `roll` 的单位是秒。 |
| 从大到小或从小到大排名 | `GitHubTrendOpening` | `rows` 每行一个不重名的项目和非负值，共 2–5 行，不含表头。按制表符或逗号分隔；数值含千分位时用制表符。越小越好的指标设 `ascending: 1`。 |
| 比较各期构成 | `AreaLayers` | `a`、`b`、`c` 各填 12 个等间隔的非负数，单位一致、时间对齐且可相加。末期合计不等于全年累计。 |
| 突出一项占比 | `ShareRing` | 三项互斥且覆盖整体。输入前两项百分数，第三项为余数；`pick` 选择突出项。 |
| 从表格追到占比 | `LedgerRelay` | `x`、`y`、`z` 各填三列数，`row` 选第 1–3 行。分母是末列合计，各项至少占 0.1%。`carry: 0` 并排对读，`1` 跟随数字牌；没有 WebGL2 时回退到平面对读。 |
| 展示一笔钱怎么分 | `CashSplit` | `amount` 和 `fee` 是同单位的正整数；两路分别为差额和费用。不要把金额比例当作人数比例。 |
| 拆解空间结构 | `ChipExplode` | `layers` 为 3–9。层板是结构示意，不代表产品实测厚度或用量。 |

时间轴和操作类动效也有各自的限制。`RateCalendar` 按 365.25 天折一年，不适合工作日排期；`ParallelClock` 表示经过时间，不能乘以并行组数。`OneChange` 只改一个条件，其余口径必须不变。`RequestFork` 的箭头表示路径，不表示流量。

## 素材和时点

纯文字和图表可以直接用预设。使用登记素材时，按 `initial(spec, example)` 创建预设，并向 `Composition` 同时传入 `preset` 和 `example`。预设 JSON 不包含图片或视频；`replacements` 按原顺序逐项替换，`null` 沿用对应原件。迁移工程时需要同时迁移媒体文件。

- `MotionWall`：一个主画面加 12 张背景图。运动依次是收回、落入墙面、抽出、回到全屏，时间见[默认时点](../wall-timing.json)。背景会平铺，不能用画面中的格子数证明实际数量。
- `RegionLift`、`EvidenceBoundary`：百分比坐标以铺满裁切后的画面为准。换图后复核框选区、边缘和关键限定语。
- `PageTurn`：按页码顺序提供 2–20 张选页。`DocumentPair`、`RecordFocus` 等重排文字只能辅助阅读，核验原文时仍要展示原件。

组件的 `marks` 是镜头内的秒数，具体顺序由各组件定义。换内容后检查入场、换焦和收尾，不能只看预览首帧。历史数据均为示例，不会自动更新。

## 接入已有工程

在 Auteur 工作区中，把仓库放在与 `Auteur/` 同级的 `motion-packs/`，或用 `AUTEUR_MOTION_PACK` 指向仓库根目录。宿主按根目录的 `catalog.tsx` 识别组件库；`discovery.ts` 和 `recommend.ts` 负责检索与推荐。工作台及项目素材由宿主提供。

新工程优先从 [index.ts](../index.ts) 导入公开组件，从 [catalog.tsx](../catalog.tsx) 读取预设。旧工程若按文件复制库源码，需同时复制 `src/`；只复制根目录文件将无法解析实现。浏览器构建保留了部分旧路径映射，Node 脚本直接读文件时请按[源码导航](../README.md#源码导航)更新路径。
