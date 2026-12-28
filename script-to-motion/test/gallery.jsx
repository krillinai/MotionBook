import React from 'react';
import {Composition, Freeze, getInputProps, registerRoot, useCurrentFrame} from 'remotion';
import {Composition as Motion} from '../.build/library.mjs';
function Sample({items}) {
  const i = useCurrentFrame();
  const {preset,frame} = items[i];
  return <Freeze key={i} frame={frame}><Motion preset={preset}/></Freeze>;
}
function Root() {
  return <Composition id="Samples" fps={30} width={1920} height={1080}
    durationInFrames={getInputProps().items.length} component={Sample}/>;
}
registerRoot(Root);
