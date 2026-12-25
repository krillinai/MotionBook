# MotionBook Playground

[Open the gallery](https://krillinai.github.io/MotionBook/) · [Edit a counter](https://krillinai.github.io/MotionBook/#StarGain) · [Edit a ranking](https://krillinai.github.io/MotionBook/#GitHubTrendOpening)

Choose a motion, then edit its copy, data, accent and speed. The preview keeps the last valid frame sequence while you correct a field. Saved motions stay in the current browser. A shared URL contains the preset, including any text or data you enter. Files stay local. Legacy image replacements are preview-only.

## Editing and export

**Copy preset** copies the editable JSON. **Copy code** produces TSX for a checkout of MotionBook inside a Remotion project. Put it next to `catalog.tsx`, then mount `<MotionBookScene />` in your Remotion root. The scene uses the selected dimensions at 30 fps. **Download JSON** saves the editable preset, not a video. See the [project guide](../docs/guide.md) for parameter conventions.

Choose **16:9**, **9:16** or **1:1** to preview the export layout. In Compare, all three variants follow the same playhead. Use the timeline to scrub, or focus it and press Home or End to inspect the first or last frame. Reduced motion disables automatic playback and hover starts; explicit play is always available.

## Development

From the repository root with Node.js 24 and npm:

```sh
npm ci
npm run dev
```

Open the `/MotionBook/` path printed by Vite. Run `npm run check:all` and `npm run build` for a production build, then `npm run preview` to serve it locally. Only `website/dist` is published by GitHub Actions.

The gallery generator reads the [component index](../docs/catalog.md) and the registry. Each active library style needs an indexed GIF. Posters use the longest held frame. Keep featured examples in `preset.ts` in sync with the artwork. Live studies use `src/studies.ts` and `src/StudyArt.tsx` for both gallery and export. Rebuild after changing the index or previews.
