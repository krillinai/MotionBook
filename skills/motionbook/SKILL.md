---
name: motionbook
description: Turn English or Chinese briefs into editable MotionBook presets, Remotion TSX entries or silent MP4 shots. Use for a rolling metric, numbered chapter, three-share chart, shutter transition, contour field or exploded chip, or to validate an existing MotionBook preset.
---

# MotionBook

Interpret English and Chinese briefs in the user's language. Keep on-screen labels in their original language unless asked to translate them. Choose by what the viewer should understand. The agent interprets language; the local tools take **IDs or JSON**, not prose.

| Intent | ID | Required content | Frames at 1x |
| --- | --- | --- | ---: |
| One metric counts up | Rise | label, target and unit | 90 |
| Numbered chapter fan | Folio | title, chapter number and total | 108 |
| Emphasize one of three shares | Orbit | labeled split and focus | 120 |
| Wipe between words | Traverse | opening and closing text | 96 |
| Topographic title | Relief | title | 135 |
| Explode a chip stack | ChipExplode | chip label and layer count | 192 |

Preserve supplied text, values and order. Ask for missing facts that change the claim; use example data only for a demo. Use defaults for unspecified styling. If the request needs another chart, footage, audio, arbitrary timing or a different gallery motion, explain the gap before rendering. Offer a fitting alternative only if it preserves the meaning. Never collapse categories or silently change a number.

1. For setup, missing dependencies or a new host, follow [install.md](references/install.md). Run commands from the host with `SKILL` set to this skill's absolute directory. Keep outputs inside the host.
2. Read [fields.md](references/fields.md) for parameter constraints and bilingual examples. Start from `node "$SKILL/scripts/shot.mjs" Rise` (substitute the chosen ID). Write the complete edited object to a new JSON file, or validate the user's existing JSON directly. Treat copy as JSON data, never shell arguments.
3. Run only through the requested output stage. For validation or preset delivery, run the first command. For a typed entry, use the second; append `--render out/shot.mp4` to that command for video. Use fresh paths for each run.

```sh
node "$SKILL/scripts/shot.mjs" shot.json
node "$SKILL/scripts/shot.mjs" shot.json --tsx src/shot.tsx
```

The helper uses the package's `readPreset`, `motionbook add`, TypeScript and local Remotion CLI. TSX embeds a snapshot and registers its own root. After editing JSON, regenerate with new paths. If validation fails, report the field and permitted values. For video, confirm the output dimensions, duration and a legible frame with the requested text and numbers. Report the ID, delivered files, any assumptions and which checks passed. Distinguish a validated preset or compiled entry from a finished render.
