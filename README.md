<div align="center">

<h1><img src="docs/brand/motionbook.svg" width="374" alt="MotionBook"></h1>

**解说视频动效库 · React + Remotion**

让数字跟着口播滚动，让关键词从原文里跳出来。<br>
默认英文，可自由替换文案、数据和强调色。

<p>
  <a href="docs/catalog.md"><img src="docs/brand/components.svg" height="22" alt="101 个组件"></a>
  <a href="#动效预览"><img src="docs/brand/previews.svg" height="22" alt="39 个动图预览"></a>
  <a href="docs/guide.md"><img src="docs/brand/format.svg" height="22" alt="16:9 横屏"></a>
</p>

[**快速开始**](#快速开始) · [预览](#动效预览) · [组件索引](docs/catalog.md) · [使用指南](docs/guide.md)

</div>

## 动效预览

[开场](#开场与强调) · [章节](#章节与转场) · [数字](#数字与图表) · [结构](#结构与流程) · [界面](#界面与操作) · [趋势](#趋势与规模) · [文档](#文档与表格) · [时间](#时间与进度) · [榜单](#榜单与评测) · [字幕](#字幕与观点) · [卡片](#卡片与清单) · [素材](#素材与转场)

点击动图放大，点击名称看源码。[更多动效按名称预览](docs/catalog.md)。数据、界面和命令均为示例。

### 开场与强调

[排行榜开场](src/editorial/case-scenes.tsx) · [关键词展开](src/titles/Titles.tsx) · [编号标题归位](src/titles/Titles.tsx)

<p>
  <a href="docs/previews/ranking.gif"><img src="docs/previews/ranking.gif" width="32%" alt="排行榜开场：四条横柱按下载量从高到低依次展开"></a>
  <a href="docs/previews/keyword.gif"><img src="docs/previews/keyword.gif" width="32%" alt="Data in Motion 展开，突出 Motion"></a>
  <a href="docs/previews/dock.gif"><img src="docs/previews/dock.gif" width="32%" alt="编号标题归位：MotionBook 标题缩小并移到左上角"></a>
</p>

### 章节与转场

[序号填充](src/titles/ChapterMarker.tsx) · [键帽切章](src/titles/ChapterMarker.tsx) · [环形进度](src/titles/ChapterMarker.tsx)

<p>
  <a href="docs/previews/fill.gif"><img src="docs/previews/fill.gif" width="32%" alt="序号填充：02 从下向上填色，带出任务拆解"></a>
  <a href="docs/previews/keys.gif"><img src="docs/previews/keys.gif" width="32%" alt="键帽切章：第三个按键下压，带出语音输入"></a>
  <a href="docs/previews/progress.gif"><img src="docs/previews/progress.gif" width="32%" alt="环形进度：圆环填至五分之三，带出图片放大"></a>
</p>

### 数字与图表

[数字滚动](src/charts/Data.tsx) · [面积堆叠](src/charts/DiagramShots.tsx) · [扇区抽离](src/diagrams/Explain.tsx)

<p>
  <a href="docs/previews/counter.gif"><img src="docs/previews/counter.gif" width="32%" alt="数字滚动：完成率滚动到 98.6%"></a>
  <a href="docs/previews/area.gif"><img src="docs/previews/area.gif" width="32%" alt="面积堆叠：叠加三组月度数据，列出末月合计"></a>
  <a href="docs/previews/ring.gif"><img src="docs/previews/ring.gif" width="32%" alt="扇区抽离：移出推理所占的扇区，显示 52%"></a>
</p>

### 结构与流程

[分层拆解](src/diagrams/LayerStack.tsx) · [流带分叉](src/diagrams/MarketStories.tsx) · [分叉汇合](src/diagrams/Explain.tsx)

<p>
  <a href="docs/previews/layers.gif"><img src="docs/previews/layers.gif" width="32%" alt="分层拆解：七层板展开，突出中间层后合拢"></a>
  <a href="docs/previews/flow.gif"><img src="docs/previews/flow.gif" width="32%" alt="100 美元的租金分成 85 美元和 15 美元两路"></a>
  <a href="docs/previews/fork.gif"><img src="docs/previews/fork.gif" width="32%" alt="分叉汇合：增购芯片和电力扩容两条路径汇入追加预算"></a>
</p>

### 界面与操作

[终端回显](src/titles/Titles.tsx) · [手机确认](src/screens/PhoneApproval.tsx) · [卡片汇聚](src/screens/Screens.tsx)

<p>
  <a href="docs/previews/terminal.gif"><img src="docs/previews/terminal.gif" width="32%" alt="终端输入与回显：逐字输入命令，放大导出结果"></a>
  <a href="docs/previews/phone.gif"><img src="docs/previews/phone.gif" width="32%" alt="手机通知与确认：收到请求，确认发送预览"></a>
  <a href="docs/previews/merge.gif"><img src="docs/previews/merge.gif" width="32%" alt="Script、Review 和 Export 依次出现，Review 放大居中"></a>
</p>

### 趋势与规模

[曲线读数](src/editorial/ArchiveReading.tsx) · [名次变化](src/charts/TechNumbers.tsx) · [规模点阵](src/editorial/NarrativeBeats.tsx)

<p>
  <a href="docs/previews/curve.gif"><img src="docs/previews/curve.gif" width="32%" alt="沿响应时间曲线定位到 46 毫秒"></a>
  <a href="docs/previews/rank-shift.gif"><img src="docs/previews/rank-shift.gif" width="32%" alt="连接两季度的排名，Matrix 从第三升到第一"></a>
  <a href="docs/previews/grid.gif"><img src="docs/previews/grid.gif" width="32%" alt="每格代表 100 个智能体，点亮 71 格表示 7100 个"></a>
</p>

### 文档与表格

[打开文档](src/editorial/ArchiveReading.tsx) · [原文划亮](src/diagrams/CrossEpisode.tsx) · [逐行揭晓](src/diagrams/Explain.tsx)

<p>
  <a href="docs/previews/open.gif"><img src="docs/previews/open.gif" width="32%" alt="打开文件，推近并划亮 Model report"></a>
  <a href="docs/previews/highlight.gif"><img src="docs/previews/highlight.gif" width="32%" alt="保留上下文，突出输入价格下降 50% 的句子"></a>
  <a href="docs/previews/table.gif"><img src="docs/previews/table.gif" width="32%" alt="在三个月的数据中定位 Serve 行，揭晓六月的 132"></a>
</p>

### 时间与进度

[日历压缩](src/charts/TimeStories.tsx) · [并行等待](src/charts/TimeStories.tsx) · [预测距离](src/diagrams/InterviewDiagrams.tsx)

<p>
  <a href="docs/previews/calendar.gif"><img src="docs/previews/calendar.gif" width="32%" alt="十张百年日历展开再收合，展示从一千年到一年的压缩"></a>
  <a href="docs/previews/clock.gif"><img src="docs/previews/clock.gif" width="32%" alt="一万组并行任务等待三十天，实际经过一天"></a>
  <a href="docs/previews/timeline.gif"><img src="docs/previews/timeline.gif" width="32%" alt="比较两段已知时间跨度，末行展开未确定的预测"></a>
</p>

### 榜单与评测

[榜单竞速](src/charts/TechCompare.tsx) · [点图放大](src/charts/TechCompare.tsx) · [倒序翻牌](src/titles/Lists.tsx)

<p>
  <a href="docs/previews/cap-race.gif"><img src="docs/previews/cap-race.gif" width="32%" alt="四家公司逐年换位，追踪 Nova 升至第一名"></a>
  <a href="docs/previews/model-board.gif"><img src="docs/previews/model-board.gif" width="32%" alt="放大评分区间，比较前两名相差的 1.8 个百分点"></a>
  <a href="docs/previews/rank-reveal.gif"><img src="docs/previews/rank-reveal.gif" width="32%" alt="从第三名开始揭晓，最终点亮 Echo 的 4832 分"></a>
</p>

### 字幕与观点

[文字接力](src/editorial/NarrativeBeats.tsx) · [关键词划线](src/titles/Cues.tsx) · [引语开场](src/editorial/case-scenes.tsx)

<p>
  <a href="docs/previews/word-relay.gif"><img src="docs/previews/word-relay.gif" width="32%" alt="Read、Plan、Act 依次让位，最后带出 From idea to action"></a>
  <a href="docs/previews/keyword-caption.gif"><img src="docs/previews/keyword-caption.gif" width="32%" alt="字幕 Spot the details 中的 details 随节奏划亮"></a>
  <a href="docs/previews/interview-hook.gif"><img src="docs/previews/interview-hook.gif" width="32%" alt="时钟转动，展开引语 Start with the question"></a>
</p>

### 卡片与清单

[翻牌揭晓](src/diagrams/Explain.tsx) · [卡片换焦](src/charts/DiagramShots.tsx) · [核对清单](src/titles/Cues.tsx)

<p>
  <a href="docs/previews/factor-deck.gif"><img src="docs/previews/factor-deck.gif" width="32%" alt="三张卡片依次翻开，揭晓 GPUs、Racks、Power"></a>
  <a href="docs/previews/card-spotlight.gif"><img src="docs/previews/card-spotlight.gif" width="32%" alt="五个阶段并排，焦点从训练移到测试和部署"></a>
  <a href="docs/previews/evidence-checklist.gif"><img src="docs/previews/evidence-checklist.gif" width="32%" alt="依次勾选核对来源、检查文字与检查声音"></a>
</p>

### 素材与转场

[全屏展开](src/screens/Screens.tsx) · [前后对比](src/screens/Showcase.tsx) · [动态素材墙](src/screens/MotionWall.tsx)

<p>
  <a href="docs/previews/screen-expand.gif"><img src="docs/previews/screen-expand.gif" width="32%" alt="从显示器画面推入全屏 Studio 窗口"></a>
  <a href="docs/previews/before-after.gif"><img src="docs/previews/before-after.gif" width="32%" alt="分割线滑过画面，并排对照 Take A 和 Take B"></a>
  <a href="docs/previews/motion-wall.gif"><img src="docs/previews/motion-wall.gif" width="32%" alt="主画面退入倾斜的素材墙，再从原位回到全屏"></a>
</p>

[查看完整动效索引](docs/catalog.md) · [看同一组件的三种配色](#同一个数字组件的三种用法) · [返回预览顶部](#动效预览)

## 怎么选

先写下观众看完这一镜应该能回答的问题。以一份产品性能报告为例：

| 要回答的问题 | 用哪个组件 | 需要准备什么 |
| --- | --- | --- |
| 完成率是多少？ | `StarGain` | 最终读数 `98.6` 和单位 `%` |
| 哪个版本最快？ | `GitHubTrendOpening` | 2–5 组同条件延迟，设 `ascending: 1`，越短越好 |
| 何时降到 46 ms？ | `CurveTrace` | 等间隔采样值和要停留的点 |
| 推理占多少？ | `ShareRing` | 同一分母下的三项占比，互斥且合计 100% |
| 优化后名次怎么变？ | `RankShift` | 四个对象按同一顺序输入两期得分，每期无并列，分数越高越好 |
| 这个结论写在哪里？ | `ArticleSweep` | 关键句和上下文。需要核验时配上原件 |

比如「延迟降到 46 ms」只说结果，用数字滚动就够了。要解释「哪次更新后降下来」，再用曲线展示更新前后的采样点。时间相邻本身不能证明因果。

[按六个分类查全部组件](docs/catalog.md) · [查看数据格式和素材要求](docs/guide.md)

## 快速开始

你需要 Node.js、npm 和一个能预览的 Remotion 工程。先安装依赖并检查组件库：

```bash
git clone https://github.com/krillinai/MotionBook.git motion-packs
cd motion-packs
npm install
npm run check:all
```

### 做出第一个镜头

把下面的 `CounterScene.tsx` 放在 `motion-packs/` 根目录，在现有 Remotion 根组件中导入并挂载 `<CounterScene />`。打开工程的预览，选择 `Counter`。你会看到一个 1920 × 1080、30 fps 的镜头，`Completion` 旁的数字滚到 **98.6%**。

```tsx
import React from 'react';
import {Composition} from 'remotion';
import {catalog, Composition as Motion, fps, initial, validate} from './catalog';

const spec = catalog.find(item => item.id === 'StarGain')!;
const preset = initial(spec);
Object.assign(preset.params, {label: 'Completion', value: 98.6, unit: '%', roll: 1450});
validate(preset);

export function CounterScene() {
  return <Composition id="Counter" component={Motion} defaultProps={{preset}}
    width={1920} height={1080} fps={fps}
    durationInFrames={Math.round(spec.seconds * fps)} />;
}
```

`initial(spec)` 生成一份独立预设，`validate` 检查字段和取值范围。`roll` 控制滚动时间，单位是毫秒；整个镜头仍有 81 帧，数字停稳后留给观众读。切换组件时，用新 ID 重新取预设，不要沿用旧字段。

## 改造示例

### 同一个数字组件的三种用法

<p>
  <a href="docs/previews/lime.gif"><img src="docs/previews/lime.gif" width="32%" alt="荧光绿，浏览量 24,860"></a>
  <a href="docs/previews/ice.gif"><img src="docs/previews/ice.gif" width="32%" alt="冰蓝，延迟 42 毫秒"></a>
  <a href="docs/previews/amber.gif"><img src="docs/previews/amber.gif" width="32%" alt="琥珀色，增长率 +18.5%"></a>
</p>

| 画面 | `accent` | `label` | `prefix` | `value` | `unit` | `roll` |
| --- | --- | --- | --- | ---: | --- | ---: |
| 浏览量 | `#BCFC35` | Views | 空 | 24860 | 空 | 1250 |
| 延迟 | `#75D9FF` | Latency | 空 | 42 | ms | 800 |
| 增长率 | `#FFBE52` | Growth | + | 18.5 | % | 1600 |

要复现中间的延迟读数，把上例的 `Object.assign` 那一行替换为下面两行。颜色属于预设，读数和单位属于组件参数。

```ts
preset.accent = '#75D9FF';
Object.assign(preset.params, {label: 'Latency', value: 42, unit: 'ms', roll: 800});
```

### 把下载榜改成延迟榜

在第一个示例里，把从 `const spec` 到 `validate(preset)` 的部分换成下面这段。每行是一组名称和数值，组件会重新排序。此时排在第一位的是 42 ms 的 Echo。

```ts
const spec = catalog.find(item => item.id === 'GitHubTrendOpening')!;
const preset = initial(spec);
Object.assign(preset.params, {
  title: 'Response time', metric: 'Latency (ms)', ascending: 1,
  rows: 'Atlas,75\nEcho,42\nVista,61',
});
validate(preset);
```

## 常见问题

**可以用中文吗？** 可以。比如把 `label` 设为 `完成率`。`Voice Input` 和 `Image Zoom` 是章节示例的标题，分别对应键帽和环形进度；改成自己的标题，动作不变。[章节参数](docs/guide.md#从一个预设开始)

**为什么有些镜头只显示占位画面？** 界面、作品墙和截图类镜头需要接入自己的图片或视频。预设只保存参数，不打包原始媒体。换图后需要重新检查裁切和焦点。[素材和时点](docs/guide.md#素材和时点)

**为什么预览卡片比组件 ID 少？** 相近的动作共用一张卡片，部分旧组件只保留工程兼容入口。反过来，`ChapterMarker` 一个 ID 有三种章节样式。[查看对应关系](docs/catalog.md)

**怎么导出视频？** 在接入的 Remotion 工程中选择已注册的合成，使用该工程的渲染命令。MotionBook 提供组件和预设，不附带独立编辑器。`npm run check:all` 只执行检查，终端动图里的命令是画面文案。

## 源码导航

| 想做什么 | 从这里开始 |
| --- | --- |
| 修改标题、章节、字幕 | [titles](src/titles/) |
| 制作数字、趋势图、时间轴 | [charts](src/charts/) |
| 解释结构、流程和因果假设 | [diagrams](src/diagrams/) |
| 展示界面、截图和素材 | [screens](src/screens/) |
| 编排榜单、文档阅读和多层镜头 | [editorial](src/editorial/) |
| 调整配色、排版和渲染 | [core](src/core/) |
| 注册组件、维护搜索和推荐 | [registry](src/registry/) |

[组件导出](index.ts) · [预设与素材](docs/guide.md) · [第三方声明](THIRD-PARTY-NOTICES.md)
