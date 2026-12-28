---
name: motionbook
description: Select and edit MotionBook motions from English or Chinese briefs. Search 99 gallery motions, validate JSON or share links, generate typed Remotion scenes and render silent MP4 shots for titles, charts, diagrams, UI, media demos, chapters and transitions.
---

# MotionBook

Work in the user's language. Preserve on-screen copy, units, numbers, order and sources unless asked to translate or adapt them. The agent interprets the brief. The local search returns candidates; it does not extract facts or populate fields.

1. For setup, detached installation or an old six-motion host, follow [install.md](references/install.md). Run from the prepared host with `SKILL` set to the skill's absolute directory.
2. Search with `node "$SKILL/scripts/shot.mjs" list "Seven HBM layers"` or a short keyword. Use plain `list` for all bilingual names if the result is empty or ambiguous. Select by the viewer's takeaway. Use the returned **key**, including the suffix for ChapterMarker-1, -2 or -3. For an existing JSON or gallery link, validate that input directly.
3. Run `node "$SKILL/scripts/shot.mjs" describe ChipExplode` with the selected key. Check usage, field bounds, defaults, adaptation and media. For patches, constraint examples or the original six interfaces, see [fields.md](references/fields.md). Ask for missing facts that change the claim. Use sample values only for a demo.
4. Write user copy as JSON data. Use a full preset or a partial patch against a known base. Validate before generating files. Stop on errors, report the field or conflicting claim, and correct the input. Never silently substitute another motion or restore defaults.

```sh
node "$SKILL/scripts/shot.mjs" ChipExplode --patch "$SKILL/assets/hbm.patch.json" --save presets/hbm.json
node "$SKILL/scripts/shot.mjs" presets/hbm.json --tsx src/hbm.tsx --render out/hbm.mp4
```

Stop at the requested stage. Omit `--render` for a typed entry. Each TSX registers a root and embeds a snapshot; regenerate into new paths after editing JSON. For multiple scenes in one project, import `MotionBookScene` and supply unique composition IDs.

For `media: demo`, the gallery draws stand-ins. For `optional`, the text or overlay can play alone. Neither imports user footage. If the brief needs actual media, identify the missing assets and original workspace before promising a final shot. For `webgl: true`, verify the 3D view, since the renderer has a flat alternative. Use `describe` to check each key before rendering.

Report the key, actual files, assumptions and checks performed. Distinguish discovery, validated JSON, compiled TSX, sampled frames and an encoded video. For video, verify dimensions, duration and a legible frame with the requested content.
