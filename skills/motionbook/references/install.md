# Install and run

Use Node.js 24 and npm. Start in the MotionBook checkout containing this skill and `packages/remotion/audit.mjs`. The published v0.2.0 tag and older project archives only support six motions. Use the current main branch or a matching project archive.

```sh
CHECKOUT="$PWD"
SKILL="$CHECKOUT/skills/motionbook"
node "$SKILL/scripts/prepare.mjs" ../motionbook-host
cd ../motionbook-host
node "$SKILL/scripts/shot.mjs" list "Completion reached 87.5%"
node "$SKILL/scripts/shot.mjs" describe ChapterMarker-2
node "$SKILL/scripts/shot.mjs" Rise --patch "$SKILL/assets/completion-en.patch.json" --save presets/completion.json --tsx src/completion.tsx
```

The new host contains a local `motionbook.tgz`, pinned React/Remotion dependencies, CLI, TypeScript, manifest and lockfile. Keep them together. The source build runs npm ci and npm pack in a temporary copy, preserving the checkout. Use a new host directory under an existing parent. npm needs network or a populated cache. On a cache permission error, set `npm_config_cache="$(mktemp -d)"` as a prefix to the prepare command with a **new** host name. To retry just the host install, run `npm install --include=dev` inside the host if it already has the archive and manifest.

## Install for an agent

From this checkout, copy the skill to a project for Codex discovery. Use a project with no existing motionbook skill. Restart the agent session and invoke `$motionbook`. Another agent can use its own skills directory. A detached skill needs either this checkout or a matching local archive.

```sh
CHECKOUT="$PWD"
PROJECT="$CHECKOUT/../my-project"
mkdir -p "$PROJECT/.agents/skills"
cp -R "$CHECKOUT/skills/motionbook" "$PROJECT/.agents/skills/"
SKILL="$PROJECT/.agents/skills/motionbook"
node "$SKILL/scripts/prepare.mjs" "$PROJECT/host" "$CHECKOUT"
cd "$PROJECT/host"
node "$SKILL/scripts/shot.mjs" list
```

For archive installation, substitute an absolute path to the matching `motionbook.tgz` for the **last** argument to prepare. A matching extracted Remotion project ZIP after `npm install` can serve as a host. Verify the installed version by running `list` (99 keys, 97 component IDs). Do not request MotionBook from the npm registry.

## Preview and render

From the first host, run `npx --no-install remotion studio src/completion.tsx` or:

```sh
node "$SKILL/scripts/shot.mjs" presets/completion.json --tsx src/render.tsx --render out/completion.mp4
```

Rendering may download a browser. To use installed Chrome, append `--browser "/path/to/chrome"`. Fonts are supplied by the host. The helper requests ANGLE for WebGL shots. For a frame audit, run `node "$CHECKOUT/packages/remotion/audit.mjs" audit` from the host after `npm ci` in the checkout. [Remotion licensing](https://www.remotion.dev/docs/license) is separate from MotionBook's MIT license.
