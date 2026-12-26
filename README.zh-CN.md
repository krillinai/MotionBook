<div align="center">

<h1><img src="docs/brand/motionbook.svg" width="374" alt="MotionBook"></h1>

[English](README.md) | **简体中文**

**在浏览器里编辑动效，直接导出视频，或下载工程在 Remotion 里继续创作。**

[**浏览 96 个动效**](https://krillinai.github.io/MotionBook/) · [试用竖屏计数器](https://krillinai.github.io/MotionBook/#Rise?%7B%22component%22%3A%22Rise%22%2C%22params%22%3A%7B%22label%22%3A%22Retention%22%2C%22value%22%3A87.5%2C%22unit%22%3A%22%25%22%2C%22roll%22%3A1500%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%2C%22format%22%3A%229%3A16%22%2C%22curve%22%3A%22Natural%22%7D) · [Remotion 工程](#remotion-工程) · [组件索引](docs/catalog.md)

<p>
  <a href="https://krillinai.github.io/MotionBook/#Rise"><img src="docs/previews/growth-counter.gif" width="32%" alt="Growth Counter 随刻度逐步点亮，数字滚动至 98.6%"></a>
  <a href="https://krillinai.github.io/MotionBook/#Folio"><img src="docs/previews/chapter-fan.gif" width="32%" alt="Chapter Fan 在章节编号 03 旁展开蓝色书页"></a>
  <a href="https://krillinai.github.io/MotionBook/#Orbit"><img src="docs/previews/chart-focus.gif" width="32%" alt="Chart Focus 从紫色圆环中分离出占比 52% 的推理扇区"></a>
</p>

[Growth Counter](https://krillinai.github.io/MotionBook/#Rise) · [Chapter Fan](https://krillinai.github.io/MotionBook/#Folio) · [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit)

</div>

## 快速上手

[打开 **87.5% 留存率计数器**](https://krillinai.github.io/MotionBook/#Rise?%7B%22component%22%3A%22Rise%22%2C%22params%22%3A%7B%22label%22%3A%22Retention%22%2C%22value%22%3A87.5%2C%22unit%22%3A%22%25%22%2C%22roll%22%3A1500%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%2C%22format%22%3A%229%3A16%22%2C%22curve%22%3A%22Natural%22%7D)，画幅已设为 **9:16**。点击右上角的 **中文** 切换界面。把 **标签** 改成「留存率」，填入自己的 **目标值**，选择 **MP4** 并点击 **导出**。默认 1× 速度下，你会得到一段 3 秒的 1080 × 1920 视频。无需注册或安装软件。

| 想做什么 | 在编辑器里怎么做 |
| --- | --- |
| 导出视频或循环动图 | 选择 **16:9**、**9:16** 或 **1:1**，再导出 MP4 或 GIF。另有 9 款动效支持透明背景 WebM。 |
| 把修改后的版本发给别人 | 点击 **复制链接** 分享当前设置。**收藏** 只在本机浏览器里记录这款动效。 |
| 让 AI 修改预设 | 点击 **复制预设** 或 **下载 JSON**。例如：“把 `params.value` 改成 92，保留标签、节奏和配色，返回修改后的 JSON。” |

导出的视频不含音频。你替换的本地图片会出现在成片里，但不会随链接、预设或代码分享。[导出格式与浏览器支持](website/README.md#export-a-file)

## Remotion 工程

以下六款动效都能下载独立工程。打开其中一款，调好参数，点击 **设置** 旁的 **Remotion 工程**。ZIP 里包含你的设置和可编辑的 React 工程，无需克隆 MotionBook。

[章节扇页](https://krillinai.github.io/MotionBook/#Folio) · [等高线](https://krillinai.github.io/MotionBook/#Relief) · [百叶窗转场](https://krillinai.github.io/MotionBook/#Traverse) · [增长计数器](https://krillinai.github.io/MotionBook/#Rise) · [芯片分层](https://krillinai.github.io/MotionBook/#ChipExplode) · [图表聚焦](https://krillinai.github.io/MotionBook/#Orbit)

准备好 Node.js 24 和 npm，解压后在工程目录中运行：

```sh
npm install
npm run check
npm run render
```

渲染结果在 `out/video.mp4`。修改 `src/preset.json` 后可重新渲染。运行 `npm start` 可在 Remotion Studio 中预览。

[用 CLI 导入动效 ID、链接或 JSON](docs/developer-quickstart.md#build-once) · [通过复制代码使用完整动效库](website/README.md#use-a-scene-in-remotion)

## 动效预览

[全部动效](https://krillinai.github.io/MotionBook/) · [对比不同设置](#对比不同设置) · [编辑器指南](website/README.md)

<a href="#对比不同设置"><img src="docs/brand/previews.svg" height="22" alt="24 张动效预览"></a>

从「全部」开始，按类型或场景筛选。试试「界面演示」里的[局部放大](https://krillinai.github.io/MotionBook/#RegionLift)、「数据」里的[排名变化](https://krillinai.github.io/MotionBook/#RankShift)，或「背景」里的[等高线](https://krillinai.github.io/MotionBook/#Relief)。

点击动图进入编辑器，点击组件名称查看源码。图中的数据和界面仅作示例。

### 开场与转场

[Line Break](src/StudyArt.tsx) · [Shutter Wipe](src/StudyArt.tsx) · [Contour Field](src/StudyArt.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#Typeset"><img src="docs/previews/line-break.gif" width="32%" alt="Line Break 分两行显示 Make it move"></a>
  <a href="https://krillinai.github.io/MotionBook/#Traverse"><img src="docs/previews/shutter-wipe.gif" width="32%" alt="Shutter Wipe 通过交错的薄荷绿色面板将 Day 切换为 Night"></a>
  <a href="https://krillinai.github.io/MotionBook/#Relief"><img src="docs/previews/contour-field.gif" width="32%" alt="Contour Field 在标题 Altitude 下方呈现起伏的琥珀色山脊"></a>
</p>

### 标记章节与强调关键词

[Docked Title](src/titles/Titles.tsx) · [Keycap Press](src/titles/ChapterMarker.tsx) · [Caption Underline](src/titles/Cues.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#DockTitle"><img src="docs/previews/dock.gif" width="32%" alt="带编号的 MotionBook 标题缩小并移至左上角"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChapterMarker-2"><img src="docs/previews/keys.gif" width="32%" alt="第三个按键落下，显示 Voice Input"></a>
  <a href="https://krillinai.github.io/MotionBook/#KeywordCaption"><img src="docs/previews/keyword-caption.gif" width="32%" alt="下划线突出显示 Spot the details 中的 details"></a>
</p>

### 展示趋势与规模

[Stacked Area](src/charts/DiagramShots.tsx) · [Market Cap Race](src/charts/TechCompare.tsx) · [Scale Grid](src/editorial/NarrativeBeats.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#AreaLayers"><img src="docs/previews/area.gif" width="32%" alt="三组月度数据逐层堆叠，显示最后一个月的总量"></a>
  <a href="https://krillinai.github.io/MotionBook/#CapRace"><img src="docs/previews/cap-race.gif" width="32%" alt="四家公司排名交替变化，Nova 最终位列第一"></a>
  <a href="https://krillinai.github.io/MotionBook/#ScaleGrid"><img src="docs/previews/grid.gif" width="32%" alt="点亮 71 个方格，每格代表 100 个智能体，共 7,100 个"></a>
</p>

### 讲解流程与界面操作

[Process Bottleneck](src/editorial/NarrativeBeats.tsx) · [Chat Replies](src/editorial/NarrativeBeats.tsx) · [Factor Reveal](src/diagrams/Explain.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#BottleneckFlow"><img src="docs/previews/bottleneck-flow.gif" width="32%" alt="任务在瓶颈处排队，随后逐渐处理完毕"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChatExchange"><img src="docs/previews/chat-exchange.gif" width="32%" alt="一个问题下方依次出现三条回复"></a>
  <a href="https://krillinai.github.io/MotionBook/#FactorDeck"><img src="docs/previews/factor-deck.gif" width="32%" alt="三张卡片翻转，显示 GPUs、Racks 和 Power"></a>
</p>

### 引用原文与对比版本

[Passage Highlight](src/diagrams/CrossEpisode.tsx) · [Calendar Compression](src/charts/TimeStories.tsx) · [Before and After](src/screens/Showcase.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#ArticleSweep"><img src="docs/previews/highlight.gif" width="32%" alt="段落中高亮显示输入价格下调 50% 的句子"></a>
  <a href="https://krillinai.github.io/MotionBook/#TimeFold"><img src="docs/previews/calendar.gif" width="32%" alt="十页日历各代表一个世纪，最终压缩到一年"></a>
  <a href="https://krillinai.github.io/MotionBook/#BeforeAfter"><img src="docs/previews/before-after.gif" width="32%" alt="滑块对比 Take A 和 Take B"></a>
</p>

[完整组件索引](docs/catalog.md) · [六种强调色](docs/guide.md#accent-colors) · [返回动效预览](#动效预览)

## 对比不同设置

在[在线编辑器里对比](https://krillinai.github.io/MotionBook/?view=compare)，或直接看下面的动图。每行同步播放同一镜头的三个版本，只有指定的参数不同。

**滚动时长 · `StarGain`**

将 `preset.params.roll` 分别设为 `300`、`900` 和 `1800` 毫秒。播放到第 0.5 秒时，三个计数器分别显示 98.6%、83.6% 和 54.2%，最终都停在 98.6%。镜头总时长不变，滚动越快，留给观众看清结果的时间就越长。

<a href="https://krillinai.github.io/MotionBook/#StarGain"><img src="docs/previews/compare-roll.gif" width="100%" alt="同一个完成率计数器分别用 300、900 和 1800 毫秒滚动至 98.6%"></a>

**章节样式 · `ChapterMarker`**

标题保持为 **Workflow**，章节保持为 **第 3 章，共 5 章**。将 `preset.params.variant` 设为 `1`、`2` 或 `3`，分别对应数字填充、按键按下和环形进度条。

<a href="https://krillinai.github.io/MotionBook/#ChapterMarker-2?%7B%22params%22%3A%7B%22title%22%3A%22Workflow%22%2C%22rank%22%3A3%2C%22total%22%3A5%2C%22variant%22%3A2%7D%2C%22accent%22%3A%22%23BCFC35%22%2C%22speed%22%3A1%7D"><img src="docs/previews/compare-variant.gif" width="100%" alt="第三章的三种呈现方式：数字填充、按键按下和环形进度条"></a>

**图表焦点 · `ShareRing`**

将 `preset.params.pick` 设为 `1`、`2` 或 `3`，分别突出显示 Inference（推理，52%）、Training（训练，32%）或 Testing（测试，16%）。扇区大小保持不变，方便你配合旁白切换重点，同时保留原始数据。

<a href="https://krillinai.github.io/MotionBook/#ShareRing?%7B%22params%22%3A%7B%22showTitle%22%3A0%2C%22showNotes%22%3A0%2C%22title%22%3A%22GPU%20allocation%22%2C%22one%22%3A%22Inference%22%2C%22two%22%3A%22Training%22%2C%22three%22%3A%22Testing%22%2C%22a%22%3A52%2C%22b%22%3A32%2C%22pick%22%3A2%7D%2C%22accent%22%3A%22%23BEA4FF%22%2C%22speed%22%3A1%7D"><img src="docs/previews/compare-pick.gif" width="100%" alt="同一张分配图依次突出显示 Inference、Training 和 Testing，数据保持不变"></a>

### 一个计数器，三种指标

<p>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Views%22%2C%22value%22%3A24860%2C%22prefix%22%3A%22%22%2C%22unit%22%3A%22%22%2C%22star%22%3A0%2C%22roll%22%3A1250%7D%2C%22accent%22%3A%22%23BCFC35%22%2C%22speed%22%3A1%7D"><img src="docs/previews/lime.gif" width="32%" alt="Terminal Lime 配色显示 24,860 次浏览"></a>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Latency%22%2C%22value%22%3A42%2C%22prefix%22%3A%22%22%2C%22unit%22%3A%22ms%22%2C%22star%22%3A0%2C%22roll%22%3A800%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%7D"><img src="docs/previews/ice.gif" width="32%" alt="Glacier 配色显示 42 毫秒延迟"></a>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Growth%22%2C%22value%22%3A18.5%2C%22prefix%22%3A%22%2B%22%2C%22unit%22%3A%22%25%22%2C%22star%22%3A0%2C%22roll%22%3A1600%7D%2C%22accent%22%3A%22%23FFBE52%22%2C%22speed%22%3A1%7D"><img src="docs/previews/amber.gif" width="32%" alt="Amber 配色显示 18.5% 的增幅"></a>
</p>

## 本地开发

要在本地运行完整编辑器，请准备 Git、Node.js 24 和 npm。

```sh
git clone https://github.com/krillinai/MotionBook.git
cd MotionBook
npm ci
npm run dev
```

打开 Vite 输出的以 `/MotionBook/` 结尾的网址。[查看构建与测试命令](website/README.md#development)。

<details>
<summary>如何为数据解说选择组件</summary>

先想一想，观众看完这个镜头后应该能回答什么问题。以产品性能报告为例：

| 想回答的问题 | 组件 | 需要提供的内容 |
| --- | --- | --- |
| 完成率是多少？ | `StarGain` | 数值 `98.6` 和单位 `%` |
| 哪个版本最快？ | `GitHubTrendOpening` | 2 至 5 个可比较的延迟值。对于越低越好的指标，设置 `ascending: 1` |
| 延迟何时降到了 46 毫秒？ | `CurveTrace` | 等时间间隔采集的样本，以及需要停留的采样点 |
| 推理占多少？ | `ShareRing` | 三项互不重叠、合计为 100% 的占比 |
| 排名发生了什么变化？ | `RankShift` | 同一组 4 个对象的两组分数。两次输入的对象顺序须一致，且不能有并列名次 |
| 报告在哪里提到了这一点？ | `ArticleSweep` | 相关语句及其上下文。需要核实时，在旁边附上原文 |

只想说明“延迟降到了 46 毫秒”，用计数器就够了。要展示延迟何时下降，可以把版本发布前后的采样值画成曲线。仅凭时间上的先后关系，无法断定变化的原因。

[浏览六大类别](docs/catalog.md) · [查看数据和素材要求](docs/guide.md)

</details>

## 制作第一个镜头

下面的示例基于仓库源码，使用[数字滚动](https://krillinai.github.io/MotionBook/#StarGain)（`StarGain`）。它和快速上手里的增长计数器（`Rise`）是两个不同的组件，参数也不同。

<details>
<summary>在现有 Remotion 工程中注册计数器</summary>

在包含 MotionBook 源码的 Remotion 项目中，把 `CounterScene.tsx` 和 `catalog.tsx` 放在同一目录。在 Remotion 根组件中挂载 `<CounterScene />`，然后选择 `Counter`。这个示例使用 [Number Roll](https://krillinai.github.io/MotionBook/#StarGain)，以 30 fps 将数字滚动到 **98.6%**。

```tsx
import React from 'react';
import {Composition} from 'remotion';
import {catalog, Composition as Motion, fps, initial, validate} from './catalog';

const spec = catalog.find(item => item.id === 'StarGain')!;
const preset = initial(spec);
preset.accent = '#BEA4FF';
Object.assign(preset.params, {label: 'Completion', value: 98.6, unit: '%', roll: 1450});
validate(preset);

export function CounterScene() {
  return <Composition id="Counter" component={Motion} defaultProps={{preset}}
    width={1920} height={1080} fps={fps}
    durationInFrames={Math.round(spec.seconds * fps)} />;
}
```

`initial(spec)` 会创建一份独立的预设，`validate` 用于校验字段和取值范围。`roll` 指定数字滚动所用的毫秒数。整个镜头仍长 81 帧，滚动结束后会留出时间让观众看清结果。切换组件时，请重新创建预设。

</details>

<details>
<summary>用代码对比速度、章节样式和图表焦点</summary>

在[制作第一个镜头](#制作第一个镜头)的示例中，将从 `const spec` 到 `validate(preset)` 的代码替换为以下内容。每个数组的元素与上方预览从左到右一一对应。想看按键效果，把 `counters[0]` 换成 `chapters[1]`；想突出显示 Testing，换成 `charts[2]`。

```ts
function compare(id: string, field: string, values: number[], base = {}) {
  const spec = catalog.find(item => item.id === id)!;
  return values.map(value => {
    const preset = initial(spec);
    if (id === 'StarGain' || id === 'ShareRing') preset.accent = '#BEA4FF';
    Object.assign(preset.params, base, {[field]: value});
    validate(preset);
    return preset;
  });
}

const counters = compare('StarGain', 'roll', [300, 900, 1800], {
  label: 'Completion', value: 98.6, unit: '%',
});
const chapters = compare('ChapterMarker', 'variant', [1, 2, 3]);
const charts = compare('ShareRing', 'pick', [1, 2, 3]);

const preset = counters[0];
const spec = catalog.find(item => item.id === preset.component)!;
```

</details>

<details>
<summary>自定义计数器，按延迟排名</summary>

| 指标 | `accent` | `label` | `prefix` | `value` | `unit` | `roll` |
| --- | --- | --- | --- | ---: | --- | ---: |
| 浏览量 | `#BCFC35` | Views | 空字符串 | 24860 | 空字符串 | 1250 |
| 延迟 | `#75D9FF` | Latency | 空字符串 | 42 | ms | 800 |
| 增幅 | `#FFBE52` | Growth | + | 18.5 | % | 1600 |

调色板还提供 [Mint、Iris 和 Rose](docs/guide.md#accent-colors)。要复现中间的镜头，请将第一个示例中的 `Object.assign` 那一行替换为以下两行。颜色在预设上设置，数值和单位则是组件参数。

```ts
preset.accent = '#75D9FF';
Object.assign(preset.params, {label: 'Latency', value: 42, unit: 'ms', roll: 800});
```

### 把下载量排行改成延迟排行

在第一个示例中，将从 `const spec` 到 `validate(preset)` 的代码替换为以下内容。每行数据由名称和数值组成。组件会按延迟从低到高排序，Echo 以 42 毫秒排在第一位。

```ts
const spec = catalog.find(item => item.id === 'GitHubTrendOpening')!;
const preset = initial(spec);
Object.assign(preset.params, {
  title: 'Response time', metric: 'Latency (ms)', ascending: 1,
  rows: 'Atlas,75\nEcho,42\nVista,61',
});
validate(preset);
```

</details>

## 源码导航

| 任务 | 目录 |
| --- | --- |
| 编辑标题、章节和字幕 | [titles](src/titles/) |
| 制作计数器、图表和时间轴 | [charts](src/charts/) |
| 讲解结构、流程和假设 | [diagrams](src/diagrams/) |
| 展示界面、截图和媒体素材 | [screens](src/screens/) |
| 编排排行榜、文档和多图层镜头 | [editorial](src/editorial/) |
| 调整配色、字体排版和渲染 | [core](src/core/) |
| 注册组件、搜索和推荐动效 | [registry](src/registry/) |

[公共接口](index.ts) · [预设与素材](docs/guide.md) · [精选动效评审](docs/featured-quality.md) · [第三方声明](THIRD-PARTY-NOTICES.md)

## 许可证

MotionBook 的原创源代码、组件、预设、示例代码和文档采用 [MIT 许可证](LICENSE)。你可以将它们用于商业用途，也可以修改和分发。在软件的所有副本或包含软件实质性部分的副本中，均须保留版权声明和许可声明。

**Remotion 和 @remotion/player 另有许可条款。** 根据你的组织情况和使用场景，你可能需要取得 [Remotion 企业许可证](https://www.remotion.dev/docs/license)。

第三方依赖、字体和媒体素材仍适用各自的条款。详见[第三方声明](THIRD-PARTY-NOTICES.md)。MIT 许可证不授予 MotionBook 名称或标志的商标权。
