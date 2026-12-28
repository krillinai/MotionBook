# Preset contract

Use schema 1, the exact component ID, a complete `params` object, `accent` and numeric `speed`. Optional `format` and `curve` default to 16:9 and Natural. Run `node "$SKILL/scripts/shot.mjs" describe KEY` for live defaults, limits, options, overlay switches and usage. Numbers are integers unless decimals are specified. Text is nonblank and single-line unless optional or multiline; limits count UTF-16 code units. The shared gallery validator also checks relationships such as chart totals, time order, table shapes and screenshot bounds.

A patch is a JSON object with any subset of `params`, `accent`, `stylebook`, `speed`, `format`, `curve`. Omitted values come from the chosen key or input preset. Set hidden fields too when providing a full preset. Unknown keys, invalid values and external `example` or `replacements` are rejected. A gallery URL must agree with its embedded component and chapter style. Use ChapterMarker-1 (number fill), -2 (keycap) or -3 (progress ring) as the key; the stored component is ChapterMarker and params.variant is 1, 2 or 3. The unsuffixed component starts at variant 1.

Use a StyleBook ID such as `{"stylebook":"ember"}` or a link ending in `#Rise?style=ember`. The 32 IDs are in [the registry](https://github.com/krillinai/MotionBook/blob/main/src/core/stylebook.json). To use the original accent, remove `stylebook` from the full preset.

## Original six IDs

| ID | Parameters |
| --- | --- |
| Rise | `label` ≤16, `value` 0–999999 with at most two decimals, `unit` ≤4 (empty string for no unit), `roll` 300–2200 ms at 1x. Roll time is not clip duration. |
| Folio | `title` ≤20, 1 ≤ `rank` ≤ `total` ≤ 99. The built-in “Chapter … of …” stays in English. |
| Orbit | `one`, `two`, `three` ≤12 each; `a` and `b` are percentage points 1–98 each, sum ≤99. Verify the supplied third share equals 100 − a − b. `pick` is 0, 1 or 2 in label order. |
| Traverse | `from`, `to` ≤10 each, `blades` 6–20. Text only, no clip inputs. |
| Relief | `title` ≤16, `density` 12–60 contours, `height` 10–100 percent. |
| ChipExplode | `label` ≤6, `layers` 3–9, `showNotes` 0 or 1, `detail` ≤12 required even when hidden. |

- Format: `16:9` 1920×1080, `9:16` 1080×1920, `1:1` 1080×1080.
- Speed: 0.5, 0.75, 1, 1.25, 1.5 or 2. At 30 fps, frame count is ceil(base frames / speed). Curve: Natural, Linear, Glide or Snap.
- Accent: lime `#BCFC35`, ice `#75D9FF`, amber `#FFBE52`, mint `#52EAC1`, iris `#BEA4FF`, rose `#FF92C4`. Use uppercase.

## Bilingual acceptance examples

“&#x5b8c;&#x6210;&#x7387;&#x8fbe;&#x5230;87.5%” / “Completion reached 87.5%” → Rise, value 87.5, unit %. Use the original language for the label. “&#x4e03;&#x5c42; HBM” / “Seven HBM layers” → ChipExplode, label HBM, layers 7. The built-in layer count uses English. These examples assume the gallery styling except for the Chinese portrait example. Use fresh paths:

```sh
node "$SKILL/scripts/shot.mjs" list "Seven HBM layers"
node "$SKILL/scripts/shot.mjs" Rise --patch "$SKILL/assets/completion-en.patch.json" --save presets/en.json --tsx src/en.tsx
node "$SKILL/scripts/shot.mjs" ChipExplode --patch "$SKILL/assets/hbm.patch.json" --save presets/hbm.json --tsx src/hbm.tsx --render out/hbm.mp4
```

## Additional briefs

“Make an editable mint portrait counter with a Chinese label for completion rate. Roll to 87.5% in 1.5 seconds and hold for the rest of the three-second clip.” One metric → [Rise](../assets/rise-zh.json), 90 frames. The preset uses standard JSON Unicode escapes for the label. Check that the rendered frame shows three Chinese characters above the percentage.

“Render a landscape donut showing Design 25%, Build 55%, Test 20%. Highlight Build in amber.” Three shares → [Orbit](../assets/orbit-en.json), focus index 1, 120 frames.

```sh
node "$SKILL/scripts/shot.mjs" "$SKILL/assets/rise-zh.json" --save presets/rise-zh.json --tsx src/rise-zh.tsx --render out/rise-zh.mp4
node "$SKILL/scripts/shot.mjs" "$SKILL/assets/orbit-en.json" --save presets/orbit-en.json --tsx src/orbit-en.tsx --render out/orbit-en.mp4
```

“Chart four shares” cannot fit Orbit. Explain the three-category limit and ask for a different format or an explicit regrouping. For “chapter 8 of 5”, ask which number needs correction. Do not render either request as written.
