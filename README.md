<div align="center">

<h1><img src="docs/brand/motionbook.svg" width="374" alt="MotionBook"></h1>

**English** | [简体中文](README.zh-CN.md)

**Beautiful motion graphics for humans and AI agents.**

[**Open the playground**](https://krillinai.github.io/MotionBook/) · [Quick start](#quick-start) · [Gallery](#gallery) · [Component index](docs/catalog.md)

<p>
  <a href="https://krillinai.github.io/MotionBook/#Rise"><img src="docs/previews/growth-counter.gif" width="32%" alt="Growth Counter rolls up to 98.6% as the scale fills"></a>
  <a href="https://krillinai.github.io/MotionBook/#Folio"><img src="docs/previews/chapter-fan.gif" width="32%" alt="Chapter Fan unfolds blue pages beside chapter 03"></a>
  <a href="https://krillinai.github.io/MotionBook/#Orbit"><img src="docs/previews/chart-focus.gif" width="32%" alt="Chart Focus pulls the 52% inference segment out of a purple ring"></a>
</p>

[Growth Counter](https://krillinai.github.io/MotionBook/#Rise) · [Chapter Fan](https://krillinai.github.io/MotionBook/#Folio) · [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit)

</div>

Click a preview to edit the text, numbers, colors and timing. Export an MP4 in your browser without signing in, installing software or uploading your images. You can also share a preset or use it in React and Remotion.

## Quick start

**Creators:** Open [Growth Counter](https://krillinai.github.io/MotionBook/#Rise). Set **Label** to `Retention` and **Target** to `87.5`. Leave **Unit** at `%`. Choose **9:16**, keep **MP4** selected and click **Export**. At 1× you get a three-second vertical video. See [export formats and browser support](website/README.md#export-a-file).

**Want an editable Remotion project?** All five Featured motions and [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit) include a **Remotion project** button next to **Settings**. Download the ZIP with your edits and [render it locally or use the CLI](docs/developer-quickstart.md). No repository checkout is required.

**Developers:** Run the playground locally with Git, Node.js 24 and npm. No separate Remotion project is needed for the preview.

```sh
git clone https://github.com/krillinai/MotionBook.git
cd MotionBook
npm ci
npm run dev
```

Open the URL ending in `/MotionBook/` printed by Vite. Choose **Copy code** for a [Remotion scene](website/README.md#use-a-scene-in-remotion), or [build a counter in TypeScript](#your-first-shot).

**Working with an AI agent?** Give it the JSON from **Copy preset** and a specific edit: “Set the target to 92, keep the timing and colors, and validate the preset with `validate` from `./catalog`.” See the [preset guide](docs/guide.md#start-with-a-preset).

## Gallery

[Featured motions](https://krillinai.github.io/MotionBook/?view=featured) · [Compare settings](#compare-settings) · [Playground guide](website/README.md)

<a href="#compare-settings"><img src="docs/brand/previews.svg" height="22" alt="24 animated previews"></a>

Click an animation to edit it or a name below to read the source. The figures and interfaces are examples.

### Titles and transitions

[Line Break](src/StudyArt.tsx) · [Shutter Wipe](src/StudyArt.tsx) · [Contour Field](src/StudyArt.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#Typeset"><img src="docs/previews/line-break.gif" width="32%" alt="Line Break reveals Make it move in two lines"></a>
  <a href="https://krillinai.github.io/MotionBook/#Traverse"><img src="docs/previews/shutter-wipe.gif" width="32%" alt="Shutter Wipe changes Day to Night in staggered mint panels"></a>
  <a href="https://krillinai.github.io/MotionBook/#Relief"><img src="docs/previews/contour-field.gif" width="32%" alt="Contour Field shifts amber ridgelines below the title Altitude"></a>
</p>

### Titles and Captions

[Docked Title](src/titles/Titles.tsx) · [Keycap Press](src/titles/ChapterMarker.tsx) · [Caption Underline](src/titles/Cues.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#DockTitle"><img src="docs/previews/dock.gif" width="32%" alt="The numbered MotionBook title shrinks into the upper left corner"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChapterMarker-2"><img src="docs/previews/keys.gif" width="32%" alt="The third key drops to reveal Voice Input"></a>
  <a href="https://krillinai.github.io/MotionBook/#KeywordCaption"><img src="docs/previews/keyword-caption.gif" width="32%" alt="An underline highlights details in Spot the details"></a>
</p>

### Data and Scale

[Stacked Area](src/charts/DiagramShots.tsx) · [Market Cap Race](src/charts/TechCompare.tsx) · [Scale Grid](src/editorial/NarrativeBeats.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#AreaLayers"><img src="docs/previews/area.gif" width="32%" alt="Three monthly series stack to show the final monthly total"></a>
  <a href="https://krillinai.github.io/MotionBook/#CapRace"><img src="docs/previews/cap-race.gif" width="32%" alt="Nova takes first place as four companies trade ranks"></a>
  <a href="https://krillinai.github.io/MotionBook/#ScaleGrid"><img src="docs/previews/grid.gif" width="32%" alt="71 cells light up to represent 7,100 agents at 100 per cell"></a>
</p>

### Processes and Interfaces

[Process Bottleneck](src/editorial/NarrativeBeats.tsx) · [Chat Replies](src/editorial/NarrativeBeats.tsx) · [Factor Reveal](src/diagrams/Explain.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#BottleneckFlow"><img src="docs/previews/bottleneck-flow.gif" width="32%" alt="Work queues at a bottleneck and clears"></a>
  <a href="https://krillinai.github.io/MotionBook/#ChatExchange"><img src="docs/previews/chat-exchange.gif" width="32%" alt="A question is followed by three replies"></a>
  <a href="https://krillinai.github.io/MotionBook/#FactorDeck"><img src="docs/previews/factor-deck.gif" width="32%" alt="Three cards flip to reveal GPUs, Racks and Power"></a>
</p>

### Documents, Time and Media

[Passage Highlight](src/diagrams/CrossEpisode.tsx) · [Calendar Compression](src/charts/TimeStories.tsx) · [Before and After](src/screens/Showcase.tsx)

<p>
  <a href="https://krillinai.github.io/MotionBook/#ArticleSweep"><img src="docs/previews/highlight.gif" width="32%" alt="A sentence about a 50% input price cut stands out in its paragraph"></a>
  <a href="https://krillinai.github.io/MotionBook/#TimeFold"><img src="docs/previews/calendar.gif" width="32%" alt="Ten century-long pages collapse into one year"></a>
  <a href="https://krillinai.github.io/MotionBook/#BeforeAfter"><img src="docs/previews/before-after.gif" width="32%" alt="A slider compares Take A and Take B"></a>
</p>

[Full component index](docs/catalog.md) · [Six accent colors](docs/guide.md#accent-colors) · [Back to gallery](#gallery)

## Choose a component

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

## Your first shot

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

## Customize a shot

### Compare settings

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

## FAQ

**Can I change the copy?** Yes. Set `label` to your metric or `title` to a chapter name. Voice Input and Image Zoom are example titles, not screen recordings. [Chapter settings](docs/guide.md#start-with-a-preset)

**Why do some shots show placeholders?** Screen, gallery and screenshot effects need your media. Presets store parameters, not files. Check the crop and focal point after replacing an asset. [Media and timing](docs/guide.md#media-and-timing)

**Why are there fewer cards than IDs?** Related components share a card. One ID, `ChapterMarker`, has three styles. [See the index](docs/catalog.md)

**How do I render a video?** Choose **Export** for MP4, GIF or, on supported motions, transparent WebM. For a larger edit, choose **Copy code** and [register the scene in your Remotion project](website/README.md#use-a-scene-in-remotion). **Download JSON** saves an editable preset.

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
