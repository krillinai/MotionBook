<div align="center">

<h1><img src="docs/brand/motionbook.svg" width="374" alt="MotionBook"></h1>

**English** | [简体中文](README.zh-CN.md)

**Edit motion graphics in your browser. Export a video or keep working in Remotion.**

[**Browse 99 motions**](https://krillinai.github.io/MotionBook/) · [Try a vertical counter](https://krillinai.github.io/MotionBook/#Rise?%7B%22component%22%3A%22Rise%22%2C%22params%22%3A%7B%22label%22%3A%22Retention%22%2C%22value%22%3A87.5%2C%22unit%22%3A%22%25%22%2C%22roll%22%3A1500%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%2C%22format%22%3A%229%3A16%22%2C%22curve%22%3A%22Natural%22%7D) · [Remotion projects](#remotion-projects) · [Component index](docs/catalog.md)

<p>
  <a href="https://krillinai.github.io/MotionBook/#Folio"><img src="docs/previews/chapter-fan.gif" width="32%" alt="Blue pages unfold beside the chapter number"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChipExplode"><img src="docs/previews/exploded-layers.gif" width="32%" alt="Seven layers of a chip separate in 3D"></a>
  <a href="https://krillinai.github.io/MotionBook/#Traverse"><img src="docs/previews/shutter-wipe.gif" width="32%" alt="Rose pink panels sweep from Still to Motion"></a>
</p>

[Chapter Fan](https://krillinai.github.io/MotionBook/#Folio) · [Exploded Layers](https://krillinai.github.io/MotionBook/#ChipExplode) · [Shutter Wipe](https://krillinai.github.io/MotionBook/#Traverse)

</div>

## Quick start

[Open the **87.5% retention counter**](https://krillinai.github.io/MotionBook/#Rise?%7B%22component%22%3A%22Rise%22%2C%22params%22%3A%7B%22label%22%3A%22Retention%22%2C%22value%22%3A87.5%2C%22unit%22%3A%22%25%22%2C%22roll%22%3A1500%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%2C%22format%22%3A%229%3A16%22%2C%22curve%22%3A%22Natural%22%7D). It’s already set to **9:16**. Change **Label** or **Target**, then choose **MP4 → Export**. At 1× you get a three-second, 1080 × 1920 clip. No account or installation required.

| What you need | In the editor |
| --- | --- |
| A video or looping GIF | Choose **16:9**, **9:16** or **1:1**, then export MP4 or GIF. Twelve motions also support transparent WebM. |
| All three sizes | Choose **Compare → Export all** for one ZIP with three renders and their JSON presets. |
| A screenshot detail | Open [Region Lift](https://krillinai.github.io/MotionBook/#RegionLift), choose an image, drag a box on the original and click **Done**. **Replace image** keeps the same percentages. [Supported motions and JSON](website/README.md#select-a-screenshot-region) |
| A version someone else can edit | **Copy link** shares the current settings. **Saved** bookmarks the motion in this browser. |
| A preset for an AI agent | **Copy preset** or **Download JSON**. Try: “Change `params.value` to 92. Keep the label, timing and colors. Return the updated JSON.” |

Exports are silent. Local images appear in your export but stay out of shared links, presets and code. [Browser support and export formats](website/README.md#export-a-file)

## StyleBook and documentary shots

Try [Glacier](https://krillinai.github.io/MotionBook/#Rise?style=glacier) or [Porcelain](https://krillinai.github.io/MotionBook/#Rise?style=porcelain). The editor shows eight dark and eight light palettes. **Original** restores the underlying accent. Preview and export use the same preset. All [32 palette IDs](src/core/stylebook.json) work in JSON (`"stylebook":"ember"`) and links, including the 16 outside the picker, such as [Ember](https://krillinai.github.io/MotionBook/#Rise?style=ember).

Choose a local video in [Speaker Profile](https://krillinai.github.io/MotionBook/#SpeakerProfile), [Distance Scale](https://krillinai.github.io/MotionBook/#DistanceScale) or [Journey Path](https://krillinai.github.io/MotionBook/#JourneyPath). Silent MP4 and GIF include the picture. Alpha WebM, links, presets and projects exclude it. [Documentary guide](docs/documentary.md)

Import English or Chinese TXT or SRT on the homepage to preview a shot plan and download JSON. Local rules can leave cues pending for missing data or media. Review the matches before rendering with the [script CLI](script-to-motion/README.md).

## Remotion projects

Open any of the 99 gallery motions (97 components including three variants of ChapterMarker), make your edits and click **Remotion project** beside **Settings**. The ZIP contains your settings and an editable React project. You don’t need to clone MotionBook.

[Chapter Fan](https://krillinai.github.io/MotionBook/#Folio) · [Contour Field](https://krillinai.github.io/MotionBook/#Relief) · [Shutter Wipe](https://krillinai.github.io/MotionBook/#Traverse) · [Growth Counter](https://krillinai.github.io/MotionBook/#Rise) · [Exploded Layers](https://krillinai.github.io/MotionBook/#ChipExplode) · [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit)

Unzip the project and run these commands in its folder with Node.js 24 and npm:

```sh
npm install
npm run check
npm run render
```

Open `out/video.mp4`. To change the shot, edit `src/preset.json` and render again. Run `npm start` to preview it in Remotion Studio.

[Use the CLI with an ID, link or JSON](docs/developer-quickstart.md#build-once) · [Use Copy code with the full catalog](website/README.md#use-a-scene-in-remotion)

## MotionBook Skill

Ask an agent to turn an English or Chinese brief into a preset, a typed Remotion entry or a silent MP4 from the gallery. Local media must be supplied separately. [Install the Skill](skills/motionbook/references/install.md), then try: “$motionbook, make a vertical retention counter that rolls to 87.5% in 1.5 seconds. Keep the editable preset.” [Skill instructions](skills/motionbook/SKILL.md) · [Examples and field limits](skills/motionbook/references/fields.md)

## Gallery

[All motions](https://krillinai.github.io/MotionBook/) · [Compare settings](#compare-settings) · [Playground guide](website/README.md)

<a href="#compare-settings"><img src="docs/brand/previews.svg" height="22" alt="24 animated previews"></a>

Click a preview or its name to edit the shot. The figures and interfaces are examples.

### Set a title and emphasize a word

<p>
  <a href="https://krillinai.github.io/MotionBook/#Relief"><img src="docs/previews/contour-field.gif" width="32%" alt="Amber contour lines move in waves"></a>
  <a href="https://krillinai.github.io/MotionBook/#Typeset"><img src="docs/previews/line-break.gif" width="32%" alt="Make your point appears on two lines"></a>
  <a href="https://krillinai.github.io/MotionBook/#KeywordCaption"><img src="docs/previews/hold-the-frame.gif" width="32%" alt="An underline lands on frame in Hold the frame"></a>
</p>

[Contour Field](https://krillinai.github.io/MotionBook/#Relief) · [Line Break](https://krillinai.github.io/MotionBook/#Typeset) · [Caption Underline](https://krillinai.github.io/MotionBook/#KeywordCaption)

### Show a product in action

<p>
  <a href="https://krillinai.github.io/MotionBook/#PhoneApproval"><img src="docs/previews/send-preview.gif" width="32%" alt="A phone notification opens into a preview approval"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChatExchange"><img src="docs/previews/edit-review.gif" width="32%" alt="Three editing notes arrive in a chat"></a>
  <a href="https://krillinai.github.io/MotionBook/#TerminalRun"><img src="docs/previews/render-output.gif" width="32%" alt="The terminal renders a video and reports completion"></a>
</p>

[Phone Approval](https://krillinai.github.io/MotionBook/#PhoneApproval) · [Chat Replies](https://krillinai.github.io/MotionBook/#ChatExchange) · [Terminal Output](https://krillinai.github.io/MotionBook/#TerminalRun)

### Track progress and changes in rank

<p>
  <a href="https://krillinai.github.io/MotionBook/#Rise"><img src="docs/previews/growth-counter.gif" width="32%" alt="Rendering progress climbs to 98.6%"></a>
  <a href="https://krillinai.github.io/MotionBook/#RankShift"><img src="docs/previews/quarterly-ranks.gif" width="32%" alt="Matrix moves from third to first between quarters"></a>
  <a href="https://krillinai.github.io/MotionBook/#Orbit"><img src="docs/previews/chart-focus.gif" width="32%" alt="A ring highlights the 52% share spent editing"></a>
</p>

[Growth Counter](https://krillinai.github.io/MotionBook/#Rise) · [Rank Changes](https://krillinai.github.io/MotionBook/#RankShift) · [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit)

### Explain a bottleneck or a workload

<p>
  <a href="https://krillinai.github.io/MotionBook/#BottleneckFlow"><img src="docs/previews/review-queue.gif" width="32%" alt="Work backs up at the review stage"></a>
  <a href="https://krillinai.github.io/MotionBook/#ScaleGrid"><img src="docs/previews/render-queue.gif" width="32%" alt="Each filled cell stands for 100 frames"></a>
  <a href="https://krillinai.github.io/MotionBook/#TimeFold"><img src="docs/previews/production-time.gif" width="32%" alt="Production time shrinks from 40 hours to 2"></a>
</p>

[Process Bottleneck](https://krillinai.github.io/MotionBook/#BottleneckFlow) · [Scale Grid](https://krillinai.github.io/MotionBook/#ScaleGrid) · [Calendar Compression](https://krillinai.github.io/MotionBook/#TimeFold)

### Guide the viewer through a task

<p>
  <a href="https://krillinai.github.io/MotionBook/#CardSpotlight"><img src="docs/previews/edit-stages.gif" width="32%" alt="The focus moves through five steps from brief to export"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChapterMarker-2"><img src="docs/previews/first-cut.gif" width="32%" alt="Key three drops to introduce The first cut"></a>
  <a href="https://krillinai.github.io/MotionBook/#ArticleSweep"><img src="docs/previews/release-notes.gif" width="32%" alt="The instruction Switch to portrait stands out in the release notes"></a>
</p>

[Card Spotlight](https://krillinai.github.io/MotionBook/#CardSpotlight) · [Keycap Press](https://krillinai.github.io/MotionBook/#ChapterMarker-2) · [Passage Highlight](https://krillinai.github.io/MotionBook/#ArticleSweep)

[Full component index](docs/catalog.md) · [Six accent colors](docs/guide.md#accent-colors) · [Back to gallery](#gallery)

## Compare settings

[Compare in the playground](https://krillinai.github.io/MotionBook/?view=compare) or watch each row play three versions of a shot in sync. Only the parameter under the preview changes.

**Timing · `StarGain`**

Set `preset.params.roll` to `300`, `900` or `1800` milliseconds. Half a second in, the counters read 98.6%, 83.6% and 54.2%. All finish at 98.6%. A shorter roll gives viewers more time to read the result within the same shot.

<a href="https://krillinai.github.io/MotionBook/#StarGain"><img src="docs/previews/compare-roll.gif" width="100%" alt="The same completion counter reaches 98.6% in 300, 900 or 1800 milliseconds"></a>

**Chapter style · `ChapterMarker`**

Keep the title **Workflow** and chapter **3 of 5**. Set `preset.params.variant` to `1` for a number fill, `2` for a keypress or `3` for a progress ring.

<a href="https://krillinai.github.io/MotionBook/#ChapterMarker-2?%7B%22params%22%3A%7B%22title%22%3A%22Workflow%22%2C%22rank%22%3A3%2C%22total%22%3A5%2C%22variant%22%3A2%7D%2C%22accent%22%3A%22%23BCFC35%22%2C%22speed%22%3A1%7D"><img src="docs/previews/compare-variant.gif" width="100%" alt="Chapter three appears as a filled number, a pressed key and a progress ring"></a>

**Chart focus · `ShareRing`**

Set `preset.params.pick` to `1`, `2` or `3` to highlight Inference (52%), Training (32%) or Testing (16%). The slices stay the same size, so you can follow the narration without changing the data.

<a href="https://krillinai.github.io/MotionBook/#ShareRing?%7B%22params%22%3A%7B%22showTitle%22%3A0%2C%22showNotes%22%3A0%2C%22title%22%3A%22GPU%20allocation%22%2C%22one%22%3A%22Inference%22%2C%22two%22%3A%22Training%22%2C%22three%22%3A%22Testing%22%2C%22a%22%3A52%2C%22b%22%3A32%2C%22pick%22%3A2%7D%2C%22accent%22%3A%22%23BEA4FF%22%2C%22speed%22%3A1%7D"><img src="docs/previews/compare-pick.gif" width="100%" alt="One allocation chart highlights Inference, Training or Testing with identical underlying data"></a>

## Local development

To run the full playground, use Git, Node.js 24 and npm.

```sh
git clone https://github.com/krillinai/MotionBook.git
cd MotionBook
npm ci
npm run dev
```

Open the URL ending in `/MotionBook/` printed by Vite. See the [playground guide](website/README.md#development) for build and test commands.

<details>
<summary>Choose a component for a data story</summary>

Start with the question the viewer should be able to answer. For a product performance report, the choice might look like this:

| Question | Component | Inputs |
| --- | --- | --- |
| What was the completion rate? | `StarGain` | The reading `98.6` and unit `%` |
| Which version was fastest? | `GitHubTrendOpening` | Two to five comparable latency readings, with `ascending: 1` for lower-is-better metrics |
| When did latency reach 46 ms? | `CurveTrace` | Evenly spaced samples and a point to pause on |
| What share went to inference? | `ShareRing` | Three nonoverlapping shares that total 100% |
| How did the rankings change? | `RankShift` | Two sets of scores for the same four entries in the same order, with no ties |
| Where does the report say that? | `ArticleSweep` | The sentence and its context, alongside the original when verification matters |

Use a counter for the result: “Latency fell to 46 ms.” To show when it fell, plot the samples before and after the release. The timing alone cannot establish what caused the change.

[Browse six categories](docs/catalog.md) · [Check data and media requirements](docs/guide.md)

</details>

## Your first shot

The code examples below use a source checkout. The [Number Roll](https://krillinai.github.io/MotionBook/#StarGain) component (`StarGain`) has different controls from the Growth Counter (`Rise`) in Quick start.

<details>
<summary>Register a counter in an existing Remotion project</summary>

In a Remotion project that contains this checkout, put `CounterScene.tsx` beside `catalog.tsx`. Mount `<CounterScene />` in your Remotion root and select `Counter`. This example uses [Number Roll](https://krillinai.github.io/MotionBook/#StarGain) to count up to **98.6%** at 30 fps.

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

`initial(spec)` creates an independent preset. `validate` checks the fields and ranges. The `roll` parameter sets the counter duration in milliseconds. The shot still lasts 81 frames, leaving time to read the result. Start with a fresh preset when switching components.

</details>

<details>
<summary>Compare timing, chapter styles and chart highlights in code</summary>

In [Your first shot](#your-first-shot), replace the lines from `const spec` through `validate(preset)` with this block. Each array follows the previews from left to right. Change `counters[0]` to `chapters[1]` for the keypress or `charts[2]` for Testing.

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
<summary>Customize the counter and rank by latency</summary>

### One counter, three readings

<p>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Views%22%2C%22value%22%3A24860%2C%22prefix%22%3A%22%22%2C%22unit%22%3A%22%22%2C%22star%22%3A0%2C%22roll%22%3A1250%7D%2C%22accent%22%3A%22%23BCFC35%22%2C%22speed%22%3A1%7D"><img src="docs/previews/lime.gif" width="32%" alt="24,860 views in Terminal Lime"></a>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Latency%22%2C%22value%22%3A42%2C%22prefix%22%3A%22%22%2C%22unit%22%3A%22ms%22%2C%22star%22%3A0%2C%22roll%22%3A800%7D%2C%22accent%22%3A%22%2375D9FF%22%2C%22speed%22%3A1%7D"><img src="docs/previews/ice.gif" width="32%" alt="42 milliseconds of latency in Glacier"></a>
  <a href="https://krillinai.github.io/MotionBook/#StarGain?%7B%22params%22%3A%7B%22label%22%3A%22Growth%22%2C%22value%22%3A18.5%2C%22prefix%22%3A%22%2B%22%2C%22unit%22%3A%22%25%22%2C%22star%22%3A0%2C%22roll%22%3A1600%7D%2C%22accent%22%3A%22%23FFBE52%22%2C%22speed%22%3A1%7D"><img src="docs/previews/amber.gif" width="32%" alt="Growth of 18.5% in Amber"></a>
</p>

| Metric | `accent` | `label` | `prefix` | `value` | `unit` | `roll` |
| --- | --- | --- | --- | ---: | --- | ---: |
| Views | `#BCFC35` | Views | empty | 24860 | empty | 1250 |
| Latency | `#75D9FF` | Latency | empty | 42 | ms | 800 |
| Growth | `#FFBE52` | Growth | + | 18.5 | % | 1600 |

The palette also includes [Mint, Iris and Rose](docs/guide.md#accent-colors). To reproduce the middle shot, replace the `Object.assign` line above with these two lines. The color belongs to the preset. The value and unit belong to the component.

```ts
preset.accent = '#75D9FF';
Object.assign(preset.params, {label: 'Latency', value: 42, unit: 'ms', roll: 800});
```

### Rank by latency instead of downloads

In the first example, replace the lines from `const spec` through `validate(preset)` with the following. Each row pairs a name with a value. The component sorts the data so Echo comes first at 42 ms.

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

## Source map

| Task | Directory |
| --- | --- |
| Edit titles, chapters and captions | [titles](src/titles/) |
| Build counters, charts and timelines | [charts](src/charts/) |
| Explain structures, processes and hypotheses | [diagrams](src/diagrams/) |
| Present interfaces, screenshots and media | [screens](src/screens/) |
| Arrange rankings, documents and layered shots | [editorial](src/editorial/) |
| Adjust colors, typography and rendering | [core](src/core/) |
| Register components, search and suggest effects | [registry](src/registry/) |

[Public exports](index.ts) · [Presets and media](docs/guide.md) · [Featured motion review](docs/featured-quality.md) · [Third-party notices](THIRD-PARTY-NOTICES.md)

## License

MotionBook's original source code, components, presets, example code and documentation are available under the [MIT License](LICENSE). You can use, modify and distribute them commercially. Include the copyright and permission notices in all copies or substantial portions of the software.

**Remotion and @remotion/player are licensed separately.** Depending on your organization and use case, you may need a [Remotion Company License](https://www.remotion.dev/docs/license).

Third-party dependencies, fonts and media retain their own terms. See [third-party notices](THIRD-PARTY-NOTICES.md). The MIT license does not grant trademark rights to the MotionBook name or logo.
