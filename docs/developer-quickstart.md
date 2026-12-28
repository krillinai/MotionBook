# From a MotionBook preset to a Remotion video

Choose any motion, such as [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit), in the [playground](https://krillinai.github.io/MotionBook/). Edit the shot and click **Remotion project** next to **Settings**. Extract the ZIP into an empty folder. With Node.js 24 and npm, run:

```sh
npm install
npm run check
npm run render
```

Open `out/video.mp4`, or run `npm start` for Remotion Studio. Change the settings in `src/preset.json` or edit `src/index.tsx`. The ZIP includes the local MotionBook package; leave `motionbook.tgz` beside `package.json`. npm downloads the host dependencies and Remotion may download Chrome on first render.

For an existing host, reuse the archive from the ZIP or build it from source below. The CLI accepts **Copy link**, a file from **Download JSON**, or a motion ID for the defaults.

## Build once

Use Node.js 24 and npm. From the root of a MotionBook checkout containing [packages/remotion](../packages/remotion/), run:

```sh
npm ci
npm pack ./packages/remotion
```

The only MotionBook file your host needs is `krillinai-motionbook-remotion-0.2.0.tgz`. Keep the archive with your project if you plan to reinstall from its lockfile. This is a local package; no npm registry release is required.

## Render in a new project

Start in an empty directory containing the archive. The versions below match this checkout. An existing host with the same React and Remotion versions only needs the local package and an installed Remotion CLI.

```sh
npm init -y
npm install --save-exact react@19.2.4 react-dom@19.2.4 remotion@4.0.515 @remotion/cli@4.0.515 ./krillinai-motionbook-remotion-0.2.0.tgz
npm install -D --save-exact typescript@5.9.3 @types/react@19.2.17 @types/react-dom@19.2.7
npx --no-install motionbook add Rise
npx --no-install tsc --noEmit --strict --skipLibCheck --jsx react-jsx --target es2022 --module esnext --moduleResolution bundler src/Rise.tsx
npx --no-install remotion render src/Rise.tsx Rise out/counter.mp4 --muted
```

The default shot ends at 98.6% and runs for 90 frames at 30 fps. Remotion may download a browser on first render. To use installed Chrome, append `--browser-executable="/absolute/path/to/chrome"` to the render command.

## Import your edits

Replace the quoted URL with the complete link from **Copy link**, including the fragment. For the file example, put the downloaded JSON or [example Orbit.json](../examples/remotion/Orbit.json) in the host directory.

```sh
npx --no-install motionbook add 'https://krillinai.github.io/MotionBook/#Folio' src/Chapter.tsx
npx --no-install remotion render src/Chapter.tsx Folio out/chapter.mp4 --muted
npx --no-install motionbook add Orbit.json
npx --no-install remotion render src/Orbit.tsx Orbit out/chart.mp4 --muted
```

The CLI reads the URL locally. It writes a standalone TSX entry containing the preset, without editing the host root or configuration. It refuses to replace an existing file. Pass a new output path to keep multiple versions. The motion ID remains the composition ID. A bare ID uses the current gallery example; a preset keeps your own settings.

Run `npx --no-install motionbook list` for all 99 keys. Here are six examples:

| Motion | ID | Frames at 1× | Editable fields |
| --- | --- | ---: | --- |
| [Chapter Fan](https://krillinai.github.io/MotionBook/#Folio) | Folio | 108 | Title, chapter number, total chapters |
| [Contour Field](https://krillinai.github.io/MotionBook/#Relief) | Relief | 135 | Title, contour count and height |
| [Shutter Wipe](https://krillinai.github.io/MotionBook/#Traverse) | Traverse | 96 | Opening and closing text, shutter count |
| [Growth Counter](https://krillinai.github.io/MotionBook/#Rise) | Rise | 90 | Label, target, unit, roll time in milliseconds |
| [Exploded Layers](https://krillinai.github.io/MotionBook/#ChipExplode) | ChipExplode | 192 | Chip label, 3–9 layers, optional secondary label |
| [Chart Focus](https://krillinai.github.io/MotionBook/#Orbit) | Orbit | 120 | Three labels, two percentages, focus index (0, 1 or 2). The third share is the remainder. |

The composition follows the preset's aspect ratio, StyleBook palette or accent, easing and speed. Duration is rounded up to the next whole frame. Supported sizes are 1920×1080, 1080×1920 and 1080×1080.

## Use an existing root

Mount the compositions inside your current Remotion root. Register the root only once. The [complete TSX example](../examples/remotion/index.tsx) includes a custom vertical counter.

```tsx
import React from 'react';
import {MotionBookScene} from '@krillinai/motionbook-remotion';

export function Shots() {
  return <>
    <MotionBookScene preset="Rise" />
    <MotionBookScene preset="Folio" />
    <MotionBookScene preset="Orbit" />
  </>;
}
```

Pass a different `id` for two instances of the same motion. For the full catalog, the playground's **Copy code** still uses the [source checkout workflow](../website/README.md#use-a-scene-in-remotion).

## Scope and licensing

The package includes MotionBook's [MIT-licensed code](../LICENSE) and its notice. It uses the host's React, React DOM and Remotion as peers. [Remotion has separate license terms](https://www.remotion.dev/docs/license). Three.js is installed from npm; its MIT notice is included in `THREE-LICENSE.txt`. Exploded Layers uses WebGL 2 for depth and falls back to a flat drawing without it. No fonts, images, recordings or videos are bundled. Text uses the renderer's installed fonts, so glyphs and spacing can differ across machines. These six shots do not take replacement media.

To rebuild and test the CLI from the MotionBook checkout after `npm ci`, run `npm --prefix packages/remotion test`.
