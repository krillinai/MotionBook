# Featured motion review

A featured motion must still tell the same kind of story when an editor replaces the example. Judge a rendered sequence at playback speed, then pause at its weakest frame. A gallery count is never an admission target.

## Decision rules

| Check | Pass condition | What to try |
| --- | --- | --- |
| Purpose | A viewer can name the change and read the result without the card caption. | Mute playback and inspect the small gallery preview first. |
| Timing | The opening establishes context, one event leads the eye, and the result can be read before the cut. | Scrub frame zero, the fastest change, the settle, poster and last frame. For a data reveal or chapter, aim for at least 0.6 s of stable reading time at 1×. For loops, compare the last and first frames instead. |
| Integrity | Labels, markers, units, values and selected items agree at every visible step. | Exercise zero, a fractional value, the smallest segment and a different focus. A partial reveal must not present a false total. |
| Replacement | The same controls work for a second real use case. No sample-specific copy or fixed media remains. | Test short and maximum-length English and Chinese, wide glyphs and optional fields. For media, try portrait and landscape sources and check the subject throughout the crop. |
| Composition | Labels stay in bounds and remain distinct from moving artwork. Composition follows the available space. | Render 1920×1080, 1080×1920 and 1080×1080. Inspect at thumbnail and export scale. Check live text boxes, then visually inspect the painted shapes too. |
| Compatibility | Existing presets, links, field limits, durations and family membership still work. | Compare the old and new render on one clock with identical input. Verify round trips and update only the corresponding previews. |

Reject clipped content, misrepresented data or a failed preset round trip. If the mechanism duplicates a stronger choice, record a curation recommendation separately. Never delete or merge an entry as a side effect of a visual pass.

## Evidence to keep

Record the baseline revision, rendered component, input values, format, rate, review method and any limits. Preserve a synchronized before/after replay with pause and frame seek. Report measured failures separately from visual judgments. For an isolated checkout with a current gallery manifest, run `npm run check`, `npm run check:studies` and `npx --no-install tsx scripts/check-admission.ts`. Run gallery regeneration only in an isolated copy if needed.

## First row review · 2026-12-26

Baseline `7413484`. The [live gallery](https://krillinai.github.io/MotionBook/) and local family keys agreed in order: 70 families. Local admission also reported 96 styles, 85 core IDs and 8 featured entries. These count different things.

| Motion | Observed problem | Change and reading time at 1× |
| --- | --- | --- |
| [Growth Counter](previews/growth-counter.gif) | The ruler filled even at zero. Portrait labels and values sat far apart. | Keep the reading and unit together; wrap the scale around them in tall and square formats. A percentage up to 100 uses its actual position. The longest roll leaves about 0.7 s. |
| [Chapter Fan](previews/chapter-fan.gif) | The pages kept rotating through the cut and long titles shrank to one line. | Offset the page openings, balance long titles over two lines and stop at 70% of the shot, leaving about 1.1 s. |
| [Chart Focus](previews/chart-focus.gif) | The opening headline contradicted the legend. Small segments were hard to match. | Draw the shares, then reveal the selected value inside the ring. Match each swatch to its arc and retain about 1.3 s of stillness. |

The browser rendered the same React SVG artwork used by the gallery and study scene. At 30 fps, 7 inputs × 3 formats × (90 + 108 + 120) frames gave **6,678 frames**. No SVG text box left the viewport or intersected another text box by more than one CSS pixel on both axes. This check measures browser geometry, not glyph outlines or every possible font. Visual review used synchronized playback and contact sheets spanning the full sequences.

Inputs: defaults, short and long Chinese, short and long English, wide-character limits and measured catalog data. Cases included 0, 123456.78, 999998.99, an empty unit, 300/2200 ms, chapters 1/1 and 99/99, all three focus positions and 1/98/1 shares. The catalog case used 70 families and the 96-style split of 8 featured, 62 other primary styles and 26 variants (8/65/27% rounded). Other replacements are illustrative. None of these three studies accepts media.

The isolated type check, study round trips and admission checks passed. Preview GIFs are 512×288 at 15 fps; their durations are 3.0, 3.6 and 4.0 s respectively. Browser geometry results apply to these samples and the local font stack, not every platform.
