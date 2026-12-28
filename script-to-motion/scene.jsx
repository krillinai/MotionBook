import React from 'react';
import {Composition, Freeze, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {Composition as Motion, fps} from './.build/library.mjs';

function Clip({preset, frames, native}) {
  const frame = useCurrentFrame();
  const rate = Math.max(preset.speed, (native - 1) / Math.max(1, frames - 1));
  const sample = frames === 1 ? native - 1 : Math.min(native - 1, Math.floor(frame * rate + 1e-7));
  return <Freeze frame={sample}><Motion preset={preset}/></Freeze>;
}

function Root() {
  const {frames} = getInputProps();
  return <Composition id="ScriptShot" component={Clip} durationInFrames={frames}
    width={1920} height={1080} fps={fps}/>;
}
registerRoot(Root);
