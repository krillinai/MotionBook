# Script to Motion

Convert UTF-8 Chinese or English text and SRT into editable shot plans, individual H.264 clips and silent demos. Run commands here with Node 20.11+, npm, FFmpeg with libx264, ffprobe, Chinese fonts and Chrome. On macOS Chrome is detected automatically. Elsewhere set CHROME_PATH or Remotion may download a browser. Rendering uses a local port.

Install with `npm ci`. After checkout changes run `npm run build`. This bundles readPreset, studioCatalog and Composition locally under .build/ without writing to the shared dist. Dependencies, cache and outputs are ignored by Git.

## Bilingual coverage

[198 inputs](test/briefs.txt). Generate the coverage matrix and local previews with the commands below.

```sh
npm test
node test/coverage.mjs
node test/stills.mjs
node test/journeys.mjs out/journeys
node test/verify.mjs out/journeys journeys
```

The 99 keys cover 97 components and three chapter variants. Each key runs in two languages as TXT and timed SRT (396 plans). Of 198 distinct inputs, 166 render and 32 require original media. The stills check samples 960x540 poster frames for renderable presets. For 16 media-dependent keys validate proposals only, without substituting demo assets.

The original rule authors wrote the fixtures. This is regression coverage, not a blind benchmark. Of 48 paraphrases and 32 holdouts, initial key/rejection counts were 43 and 31, or 34 and 30 including status. Both suites now pass. Earlier journey demos ran 453 frames each (15.1 s), 14 clips in total, with maximum frame mean absolute error 2.01/255. The edit replaced the progress ring with a numeral, skipped shot four and reused three clips.

## Writing briefs

Local rules match actions and data shapes. Follow the [bilingual examples](test/briefs.txt). Quote on-screen labels, periods, categories and units. Keep readings outside quotes and in the intended order. For example:

- “&#x6e29;&#x5ea6;”&#x6309;“&#x5ea6;”“&#x5929;”&#x8bb0;&#x5f55;&#xff0c;&#x8b66;&#x6212;&#x503c;35&#xff0c;&#x8bfb;&#x6570;29,31,33,37,38,34
- Compare delays: East 45 ms versus West 28 ms
- &#x7ed9;“&#x75be;&#x98ce;”&#x52a0;&#x4e00;&#x70b9;&#x62d6;&#x5f71;

Bundled subtitle and test fixtures use numeric character references for Chinese text. The planner reads them as Unicode. Enter normal UTF-8 in your own files.

Numbers in quoted labels are not readings. Check required and draft for missing fields, or proposal, alternatives and reason for missing media or ambiguity. Split multiple claims into separate shots and verify unlabeled numbers and mixed units. No sources are inferred. The source field denotes input type and is hidden by default.

Validation, cue length, evidence and the previous shot inform selection. Recognized shots below 250 ms stay pending. A follow-up like "then rose to" inherits a label and unit only within one second. Repeated adjacent lines separated by at most 250 ms keep their timing but skip the repeat. shot.key preserves ChapterMarker-1/2/3; the preset uses ChapterMarker and params.variant.

## Reproduce

Use new output files and directories inside this project. Run `npm run verify` on existing demos or reproduce in a fresh directory:

```sh
npm test
node cli.mjs plan examples/zh.srt out/run/zh.json
node cli.mjs render out/run/zh.json out/run/zh
node cli.mjs edit out/run/zh.json out/run/revised.json --skip 005 --replace 003=examples/replace.json
node cli.mjs render out/run/revised.json out/run/revised
node cli.mjs plan examples/en.txt out/run/en.json
node cli.mjs render out/run/en.json out/run/en
node cli.mjs plan examples/rank.srt out/run/rank.json
node cli.mjs render out/run/rank.json out/run/rank
node cli.mjs edit out/run/rank.json out/run/rank-edit.json --replace 001=examples/rank-edit.json
node cli.mjs render out/run/rank-edit.json out/run/rank-edit
npm run verify -- out/run
```

Negative case: `node cli.mjs plan examples/bad.srt out/bad.json` must exit 1 on block one's invalid 60 seconds without writing a plan.

## Editing

Original compatibility cases: [Chinese SRT](examples/zh.srt), [English TXT](examples/en.txt), [rank SRT](examples/rank.srt).

| ID | Example | Fields |
|---|---|---|
| Rise | &#x5b8c;&#x6210;&#x7387;&#x8fbe;&#x5230;87.5% / Completion reached 87.5% | Original label, 87.5 and % |
| ChipExplode | &#x4e03;&#x5c42; HBM / Seven HBM layers | HBM and seven layers (3-9) |
| Folio | &#x7b2c;&#x4e8c;&#x7ae0;&#xff0c;&#x5171;&#x516d;&#x7ae0;&#xff1a;&#x5185;&#x5b58;&#x6d4b;&#x8bd5; / Chapter 2 of 6: Memory tests | Chapter, total and title |
| Orbit | Design 25%, Build 55%, Test 20%, highlight Build | Three integer shares totaling 100 and a named focus |
| Traverse | &#x4ece;&#x539f;&#x578b;&#x5207;&#x6362;&#x5230;&#x91cf;&#x4ea7; / From Prototype to Production | Opening and closing text |
| Relief | &#x7b49;&#x9ad8;&#x7ebf;&#x6807;&#x9898;&#xff1a;&#x4e0b;&#x4e00;&#x5ea7;&#x9ad8;&#x5cf0; / Contour title: Next summit | Title |
| RankShift | &#x6392;&#x540d;&#x53d8;&#x5316;&#xff1a;&#x8054;&#x8d5b;&#x79ef;&#x5206;&#xff08;&#x5206;&#xff09;&#x6625;&#x5b63;&#x81f3;&#x79cb;&#x5b63;&#xff1b;&#x9752;&#x5c71; 32&#x81f3;46&#xff0c;&#x6d77;&#x6e2f; 41&#x81f3;31&#xff0c;&#x767d;&#x4e91; 29&#x81f3;38&#xff0c;&#x661f;&#x6cb3; 25&#x81f3;27 | Metric, unit, two periods and four ordered pairs without ties |

The plan retains text and a reason. Edit startMs, endMs, action and the complete preset. Changing text alone does not update numbers. Repeat --skip or --replace using plan IDs, not SRT indices. Rendering revalidates enabled shots. Supply a complete 16:9 preset to replace a pending shot. Unknown or incomplete instructions and missing footage stay pending. External media ingestion and dubbing are not included.

SRT uses blank-line separators, optional indices, multiline cues and comma or dot milliseconds. Sort by start time. Invalid, reversed, unordered or sub-frame cues fail. Each timestamp rounds separately to 30 fps. Intervals include the start but exclude the end. Demos run from zero to the last end frame. Gaps are black; pending and skipped shots do not overlay. Later active shots cover earlier ones without trimming the individual clips. TXT splits on lines or sentence endings and uses native lengths or three seconds for pending shots. Short shots accelerate and longer ones hold the last frame. Check legibility after retiming.

Each version has plan.json, presets/, clips/, demo.mp4 and manifest.json with timing, gaps, overlaps and reuse. Cache keys account for presets, lengths, artwork and graphics backend. Output is silent 1920x1080, 30 fps, yuv420p. FFmpeg opens all enabled clips together, so favor short sequences.

## Previous render checks

| Version | Clips | Frames | Notes |
|---|---:|---:|---|
| `zh` | 6 | 504 (16.8 s) | 6 lead, 9 gap, 9 overlap, 24 pending |
| `revised` | 5 | 504 | Replace 003 with Relief, skip 005, reuse four |
| `en` | 6 | 831 (27.7 s) | Six English shots and 3 s pending |
| `rank` | 2 | 273 (9.1 s) | [12,147), [153,273), lengths 135 and 120 |
| `rank-edit` | 2 | 273 | Mint and hidden movement indicator on 001, reuse 002 |

Tests cover bilingual parameters, invalid inputs, pending shots and rejected edits. Verification inspects ffprobe metadata, validates each preset, checks HBM labels and compares every thumbnail with the timed source clips. Across 21 clips in five versions, maximum frame RGB mean absolute error was 2.00/255 (threshold 4).
