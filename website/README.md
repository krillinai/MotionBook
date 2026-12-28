# MotionBook playground

[Browse motions](https://krillinai.github.io/MotionBook/) · [Compare settings](https://krillinai.github.io/MotionBook/?view=compare) · [Component guide](../docs/guide.md)

## Make a vertical counter

1. Open [Growth Counter](https://krillinai.github.io/MotionBook/#Rise). Set **Label** to `Retention`, **Target** to `87.5` and **Unit** to `%`.
2. Select **9:16**. Play or scrub the timeline to check the final reading. If a field is invalid, the preview keeps the last valid settings.
3. Choose **MP4** and click **Export**. At 1× the file is 1080 × 1920 and runs for three seconds. To share editable settings instead, choose **Copy link**.

## Palette and footage

Choose one of 16 StyleBook swatches or **Original**. [All 32 IDs](../src/core/stylebook.json) work in links such as [Ember](https://krillinai.github.io/MotionBook/#Rise?style=ember) and in the `stylebook` preset field. The choice carries over within the tab. [Documentary overlays](../docs/documentary.md) accept local video in the editor. The homepage [script planner](../script-to-motion/README.md) can preview against a local video separately; that clip stays in the planner.

## Select a screenshot region

Open [Region Lift](https://krillinai.github.io/MotionBook/#RegionLift), [Focus](https://krillinai.github.io/MotionBook/#Focus), [ScreenshotSpot](https://krillinai.github.io/MotionBook/#ScreenshotSpot) or [EvidenceBoundary](https://krillinai.github.io/MotionBook/#EvidenceBoundary). Choose a PNG, JPEG or WebP. Draw on the original, drag the box or resize it, then click **Done**. Use **Select region** to adjust it again. **Replace image** keeps the coordinates relative to the new image.

**Copy region** gives percentages from the top left, for example `{"x":18,"y":13,"w":30,"h":15}`. **Import JSON** accepts a region or a full preset for the current motion. Width and height must each be at least 1% and the box must fit inside the image. Reattach your local image when reopening a preset.

## Export a file

Choose an aspect ratio and set **Speed** to adjust the duration. Export renders one pass without audio or playback controls. Images you choose stay on your device and appear in the file.

Choose **Compare** in the editor to preview all three aspect ratios at the same frame. Click a preview to return to one size, or choose **Export all** to render all three in sequence. The ZIP pairs each media file with a JSON preset. This is separate from the editable **Remotion project** ZIP.

| Format | Output |
| --- | --- |
| MP4 | H.264 at 30 fps, 1920 × 1080, 1080 × 1920 or 1080 × 1080. |
| WebM (alpha) | VP9 with a transparent background at the same sizes and frame rate. Available on twelve motions, including Growth Counter, Chapter Fan and Chart Focus. Use a player or editor that supports VP9 alpha. |
| GIF | Looping animation at half the width and height, about 15 fps, up to 256 colors per frame. |

Video export needs HTTPS or localhost and a browser with the corresponding WebCodecs encoder. Try a current desktop Chrome or Edge, or choose GIF if video encoding is unavailable. Keep the tab open while it renders. **Cancel** returns to editing; **Download again** saves another copy before you change the settings. Fonts depend on your device.

A link contains the text and numbers you enter. Local image replacements stay in your browser and are omitted from links, JSON and code. **Saved** bookmarks motions in this browser. Use **Copy preset** for editable JSON or **Download JSON** to keep a file. Neither creates a video.

## Use a scene in Remotion

For any of the 99 gallery motions, click **Remotion project** next to **Settings** to download an editable ZIP with your current settings. Follow the [project and CLI guide](../docs/developer-quickstart.md) to render it locally.

**Copy code** generates a TSX scene that imports MotionBook's `./catalog`. It needs the source tree and an existing Remotion project.

1. Place the MotionBook checkout inside the project, for example at `src/MotionBook/`. Match the [peer dependencies](../package.json) in the host and resolve React and Remotion to a single copy each.
2. Paste **Copy code** into `src/MotionBook/MotionBookScene.tsx`, beside `catalog.tsx`.
3. In `src/Root.tsx`, import `{MotionBookScene}` from `'./MotionBook/MotionBookScene'` and mount `<MotionBookScene />` alongside your other compositions. Select `Rise` for the example above. At 1x it runs for 90 frames at 30 fps, at 1080 × 1920. Render it with your project's normal Remotion workflow.

Use `studioCatalog` for playground IDs such as `Rise`. The [library index](../docs/catalog.md) covers `catalog` entries such as `StarGain`. They are different counters with different controls.

## Compare motions

In [Compare](https://krillinai.github.io/MotionBook/?view=compare), three variations share one playhead. Select a preview to edit it. Focus the timeline and press Home or End to inspect the first or last frame. With reduced motion enabled, start playback manually.

## Development

From the repository root with Node.js 24 and npm:

```sh
npm ci
npm run dev
```

Open the `/MotionBook/` path printed by Vite. Run `npm run check:all` and `npm run build` for a production build, then `npm run preview` to serve it locally. Only `website/dist` is published by GitHub Actions.

The gallery generator reads the [component index](../docs/catalog.md) and the registry. Each active library style needs an indexed GIF. Posters use the longest held frame. Keep featured examples in `preset.ts` in sync with the artwork. Live studies use `src/studies.ts` and `src/StudyArt.tsx` for the gallery and the generated scene. Rebuild after changing the index or previews.
