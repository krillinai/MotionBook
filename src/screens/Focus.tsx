import React from 'react';
import {useVideoConfig} from 'remotion';
import { abs, type Box, useT } from '../core/ui';
import { mix, p, q } from '../../motion';
import { S } from '../core/theme';

export function projectFocus(target:Box,zoom:number,dx:number,dy:number):Box {
  return {x:dx+target.x*zoom,y:dy+target.y*zoom,w:target.w*zoom,h:target.h*zoom};
}

type FocusProps = React.PropsWithChildren<{
  source: Pick<Box,'w'|'h'>;
  target: Box;
  box?: Box;
  at?: number;
  offset?: number;
  scale?: number;
}>;

export function Focus({source, target, children, at=0, offset=120, scale=.95,
  box={x:240,y:160,w:1440,h:707}}: FocusProps) {
  const time = useT() - at;
  const {width,height}=useVideoConfig();
  if(width<=height){
    box={x:60,y:height*.18,w:width-120,h:height*.64};
    offset=0;
    scale=Math.min(scale,(box.w-90)/target.w,(box.h-90)/target.h);
  }
  const show = p(time,0,.36);
  const move = q(time,.38,1.1);
  const mark = q(time,.8,1.2);
  const fit = Math.min(box.w/source.w,box.h/source.h);
  const zoom = mix(fit,scale,move);
  const dx = box.w/2 - zoom * mix(source.w/2,target.x+target.w/2+offset,move);
  const dy = box.h/2 - zoom * mix(source.h/2,target.y+target.h/2,move);
  // Project the focus rectangle into viewport pixels so its stroke stays constant.
  const rect=projectFocus(target,zoom,dx,dy);
  const selection = {x:rect.x-14,y:rect.y-10,w:rect.w+28,h:rect.h+20};
  return <div style={{...abs(box),overflow:'hidden',background:S.windowBody,borderRadius:S.radius,
    boxShadow:S.shadow,opacity:show,transform:`translateY(${(1-show)*54}px)`}}>
    <div style={{...abs({x:dx,y:dy,...source}),transformOrigin:'top left',transform:`scale(${zoom})`}}>{children}</div>
    <div style={{...abs(selection),pointerEvents:'none',borderRadius:12,opacity:mark,
      outline:`3px solid ${S.accent}`,boxShadow:`0 0 0 ${box.w+box.h}px #0006`}}/>
  </div>;
}
