# Install and run

Use Node.js 24 and npm. From the [MotionBook source](https://github.com/krillinai/MotionBook) root, use the skill in place:

```sh
SKILL="$PWD/skills/motionbook"
node "$SKILL/scripts/prepare.mjs" ../motionbook-host
cd ../motionbook-host
node "$SKILL/scripts/shot.mjs" Rise
```

For project discovery in Codex, copy the whole `skills/motionbook` folder into the target project's `.agents/skills/` directory, then start a new session and invoke `$motionbook`. In another agent, use its skill directory. Set `SKILL` to the absolute path of that copy before changing directories. For a detached skill, pass the checkout or a local archive explicitly, **choosing one**:

```sh
node "$SKILL/scripts/prepare.mjs" my-host ../MotionBook
node "$SKILL/scripts/prepare.mjs" my-host ./extracted-project/motionbook.tgz
```

Use a new directory under an existing parent. The second command accepts the archive from an extracted **Remotion project** ZIP in the [playground](https://krillinai.github.io/MotionBook/). An extracted project with `npm install` already completed also works directly as the host. Run `shot.mjs` from its root.

The source path builds in a temporary copy with `npm ci` and `npm pack`. Both paths install MotionBook from `file:./motionbook.tgz`. Keep that archive with the host and its lockfile; never request MotionBook from the npm registry. The host uses React and React DOM 19.2.4, Remotion and its CLI 4.0.515, Three.js 0.180.0, TypeScript and React types. npm needs network or a populated cache. On a cache permissions error, set `npm_config_cache` to a writable temporary directory for that invocation. If the host manifest and archive were already created, retry `npm install --include=dev` inside that host.

Rendering may download a browser. To use installed Chrome, append `--browser "/path/to/chrome"` to the render command. Use a host with fonts for the chosen language; fonts are not embedded. ChipExplode falls back to a flat view without WebGL 2. [Remotion licensing](https://www.remotion.dev/docs/license) is separate from MotionBook's MIT license.
