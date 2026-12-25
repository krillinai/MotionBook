# MotionBook guide

[Gallery](../README.md#gallery) · [Compare settings](../README.md#compare-settings) · [Component index](catalog.md) · [Definitions](../src/registry/catalog.tsx) · [Chapter styles](../src/registry/discovery.ts)

## Start with a preset

Look up a component by ID in `catalog`. Call `initial(spec)` to get an editable preset. `spec.fields` lists the defaults and limits, and `motionMeta[spec.id]` describes when to use the effect. Check edits with `validate(preset)`. `Composition` also validates the preset when rendering.

```ts
import {catalog, colors, initial, validate} from './catalog';

const spec = catalog.find(item => item.id === 'ChapterMarker')!;
const preset = initial(spec);
preset.accent = colors[1].accent;
Object.assign(preset.params, {variant: 2, title: 'Voice Input', rank: 3, total: 5});
validate(preset);
```

The import assumes a file at the repository root. Chapter numbers start at 1 and cannot exceed `total`. Set `title` to your own chapter name. The examples introduce sections rather than demonstrating the actions in their titles.

| `variant` | Style | Example title | Motion |
| --- | --- | --- | --- |
| 1 | Number Fill | Task Breakdown | The number fills from the bottom up. |
| 2 | Keycap Press | Voice Input | A key drops to reveal the title. |
| 3 | Progress Ring | Image Zoom | A ring advances to the current chapter. |

For optional annotations, enable `showTitle`, `showNotes`, `showResult` or `showSource` only when present in `spec.fields`.

## Accent colors

<img src="brand/accents.png" width="100%" alt="A ring chart in Terminal Lime, Glacier, Amber, Mint, Iris and Rose">

Pick a swatch in the editor or set `preset.accent` to a hex value from the [palette](../src/core/palettes.json). Terminal Lime is the default. Each shot owns its accent. The setting does not modify your images or videos.

| Color | ID | `preset.accent` |
| --- | --- | --- |
| Terminal Lime | `lime` | `#BCFC35` |
| Glacier | `ice` | `#75D9FF` |
| Amber | `amber` | `#FFBE52` |
| Mint | `mint` | `#52EAC1` |
| Iris | `iris` | `#BEA4FF` |
| Rose | `rose` | `#FF92C4` |

Keep one accent while following a metric across shots. To distinguish chapters, change colors at the transition. When a chart already uses red for losses, Glacier or Mint is easier to distinguish than Rose.

## Choose a data animation

| Goal | Component | Inputs and limits |
| --- | --- | --- |
| Display a reading | `StarGain` | `value` accepts up to four decimal places. For a percentage, use `98.6` and `unit: '%'`. Preset `roll` takes 150 to 1800 milliseconds. The underlying React component takes seconds. |
| Rank entries | `GitHubTrendOpening` | Supply 2 to 5 rows without a header. Each row needs a unique name and a nonnegative value. Separate them with a tab or comma. Use tabs for values with thousands separators. Set `ascending: 1` when smaller is better. |
| Compare composition over time | `AreaLayers` | Give `a`, `b` and `c` 12 nonnegative values each. Use evenly spaced dates, identical units and additive series. The final period is not a yearly total. |
| Highlight a share | `ShareRing` | Use three mutually exclusive categories covering the whole. Set the first two percentages and let the third take the remainder. Select a slice with `pick`. |
| Trace a share to its source | `LedgerRelay` | Set `x`, `y` and `z` to three values each. Select row 1 to 3 with `row`. Each entry must contribute at least 0.1% of the final column total. `carry: 0` keeps the table visible; `1` follows a value into the chart. Without WebGL2, the shot falls back to a flat comparison. |
| Split a payment | `CashSplit` | `amount` and `fee` are positive integers in the same unit. The streams represent the fee and the remainder, not the number of people paid. |
| Explain a structure | `ChipExplode` | Set `layers` to 3 through 9. The drawing illustrates structure, not measured thickness or material use. |

`RateCalendar` uses 365.25 days per year, not a business calendar. `ParallelClock` shows elapsed time; do not multiply it by the number of groups. `OneChange` requires all other conditions to stay fixed. Arrows in `RequestFork` show routes, not traffic volume.

## Search and recommendations

Use `findComponents` from `./discovery` to match names, IDs and tags. Pass `All` for every group. Use `suggestMotion` from `./recommend` for a line of narration. An exact name takes priority over a general cue. With `specificOnly` set to `true`, broad topic matches are disabled.

```ts
import {suggestMotion} from './recommend';

const suggestion = suggestMotion('Accuracy reached 98.6%');
if ('preset' in suggestion) console.log(suggestion.preset.params);
```

A suggestion may identify only a component. Check `reason` and supply any missing values before rendering. Recommendations do not verify the underlying claim.

## Media and timing

Text and chart shots can run from presets alone. For registered media, call `initial(spec, example)` and pass both `preset` and `example` to `Composition`. Preset JSON does not embed the media. Entries in `replacements` follow the original file order; `null` keeps the corresponding original. Move the files along with the project.

- `MotionWall` takes a main clip and 12 background images. It pulls back, settles into the wall, moves forward and returns to full screen. See [default timing](../wall-timing.json). Tiles repeat, so their count cannot demonstrate quantity.
- `RegionLift` and `EvidenceBoundary` use percentage coordinates after cropping to fill the frame. Recheck the selection, edges and qualifiers after replacing the image.
- `PageTurn` takes 2 to 20 selected pages in order. Rearranged text in `DocumentPair` and `RecordFocus` helps viewers read, but the original is still needed to verify a quote.

Each component defines its own sequence of `marks` in seconds from the start of the shot. Review the entrance, focus changes and ending after replacing content. Historical figures are examples and do not update automatically.

## Integration

In an Auteur workspace, place `motion-packs/` beside `Auteur/` or set `AUTEUR_MOTION_PACK` to the repository root. The host detects the library through `catalog.tsx` and supplies the editor and project media.

Use [index.ts](../index.ts) for public components and [catalog.tsx](../catalog.tsx) for presets. When copying source files into an older project, include `src/` as well as the root entry points. Browser builds retain selected path aliases. Update direct Node file references using the [source map](../README.md#source-map).
