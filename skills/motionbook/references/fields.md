# Preset contract

Use schema 1, the exact component ID, a complete `params` object, `accent` and numeric `speed`. Optional `format` and `curve` default to 16:9 and Natural. Get the live defaults with `node "$SKILL/scripts/shot.mjs" ID`. Values are integers unless stated otherwise. Text must be nonblank and single-line, with limits in UTF-16 code units.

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

## Reproduce two briefs

“Make an editable mint portrait counter with a Chinese label for completion rate. Roll to 87.5% in 1.5 seconds and hold for the rest of the three-second clip.” One metric → [Rise](../assets/rise-zh.json), 90 frames. The preset uses standard JSON Unicode escapes for the label. Check that the rendered frame shows three Chinese characters above the percentage.

“Render a landscape donut showing Design 25%, Build 55%, Test 20%. Highlight Build in amber.” Three shares → [Orbit](../assets/orbit-en.json), focus index 1, 120 frames.

```sh
node "$SKILL/scripts/shot.mjs" "$SKILL/assets/rise-zh.json" --save presets/rise-zh.json --tsx src/rise-zh.tsx --render out/rise-zh.mp4
node "$SKILL/scripts/shot.mjs" "$SKILL/assets/orbit-en.json" --save presets/orbit-en.json --tsx src/orbit-en.tsx --render out/orbit-en.mp4
```

“Chart four shares” cannot fit Orbit. Explain the three-category limit and ask for a different format or an explicit regrouping. For “chapter 8 of 5”, ask which number needs correction. Do not render either request as written.
