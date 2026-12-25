import React, {type CSSProperties, type PropsWithChildren} from 'react';
import {Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {type Palette, S, themeVars} from './theme';
import {mix,p,q,requireTimes,quintic} from '../../motion';

export function useT() {
  const frame = useCurrentFrame();
  const config = useVideoConfig();
  return frame / config.fps;
}

export type Box = {x:number; y:number; w:number; h:number};
export function abs(rect: Box): CSSProperties {
  return {position:'absolute', width:rect.w, height:rect.h, left:rect.x, top:rect.y};
}
export function between(from: Box, to: Box, t: number): Box {
  const coord = (key:keyof Box) => mix(from[key],to[key],t);
  return {x:coord('x'), y:coord('y'), w:coord('w'), h:coord('h')};
}
export const center: CSSProperties = {display:'flex',justifyContent:'center',alignItems:'center'};
const fill: CSSProperties = {position:'absolute',inset:0};
const stage = {x:0,y:0,w:1920,h:1080};

export function Frame({palette={},children,fit=false}:PropsWithChildren<{palette?:Palette;fit?:boolean}>) {
  const {height,width} = useVideoConfig();
  const ratio = width / stage.w;
  if (fit && width * stage.h < height * stage.w) {
    return <div style={{...fill,...themeVars(palette),background:S.bg,overflow:'hidden'}}>
      <div style={{...abs(stage),top:(height-stage.h*ratio)/2,color:S.ink,fontFamily:S.body,fontWeight:500,
        transformOrigin:'top left',transform:`scale(${ratio})`,overflow:'hidden'}}>{children}</div>
    </div>;
  }
  if (width * stage.h !== height * stage.w) throw new RangeError('Frame requires a 16:9 composition');
  return <div style={{...abs(stage),...themeVars(palette),color:S.ink,fontFamily:S.body,fontWeight:500,
    transformOrigin:'top left',transform:`scale(${ratio})`,backgroundColor:S.bg,overflow:'hidden'}}>{children}</div>;
}

type Panel = PropsWithChildren<{box:Box; shadow?:string; style?:CSSProperties; radius?:number}>;
export function Surface({box,children,dark,style,shadow=S.shadow,radius=S.radius}:Panel & {dark?:boolean}) {
  const tones = dark ? {color:S.ink,background:S.dark} : {color:S.onPaper,background:'white'};
  return <div style={{...abs(box),...tones,overflow:'hidden',boxShadow:shadow,borderRadius:radius,...style}}>{children}</div>;
}

export function Pill({style,...props}:Omit<Panel,'radius'> & {dark?:boolean}) {
  return <Surface dark shadow={S.capsuleShadow} {...props} radius={Math.max(props.box.h,props.box.w)} style={{...center,...style}}/>;
}

type WindowProps = Panel & {light?:boolean; bar?:number; title?:string};
export function MacWindow({children,light=false,bar=90,title,style,shadow,radius=36,box}:WindowProps) {
  const buttonSize = Math.round(bar/4);
  return <Surface box={box} dark={!light} radius={radius} shadow={shadow ?? (light ? S.shadow : S.windowShadow)}
    style={{background:light?'white':S.windowBody,...style}}>
    <div style={{...center,height:bar,backgroundColor:light?'#eff1f3':S.windowBar,position:'relative'}}>
      <div style={{display:'flex',position:'absolute',gap:buttonSize*.75,left:bar*.55}}>
        {[1,.56,.28].map((opacity,i)=><span key={i} style={{width:buttonSize,height:buttonSize,borderRadius:'50%',
          background:i===0?S.accent:light?S.onPaper:S.ink,opacity}}/>)}
      </div>
      <div style={{maxWidth:'60%',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',
        fontSize:bar*.36,color:light?S.onPaper:S.muted}}>{title}</div>
    </div>
    <div style={{...fill,top:bar}}>{children}</div>
  </Surface>;
}

type MediaProps = Omit<Panel,'children'|'shadow'> & {
  src:string; fit?:'cover'|'contain'; objectPosition?:string; start?:number; muted?:boolean;
};
const images = new Set(['png','jpg','jpeg','webp','svg','avif']);
export function Media({src,start=0,muted=true,objectPosition,fit='contain',box,radius=S.radius,style}:MediaProps) {
  const {fps} = useVideoConfig();
  const ext = src.split(/[?#]/)[0].split('.').pop()?.toLowerCase() ?? '';
  const pixelStyle:CSSProperties = {...fill,objectPosition,objectFit:fit,width:'100%',height:'100%'};
  const url = staticFile(src);
  return <div style={{...abs(box),overflow:'hidden',borderRadius:radius,...style}}>
    {images.has(ext) ? <Img style={pixelStyle} src={url}/> :
      <OffthreadVideo src={url} style={pixelStyle} trimBefore={Math.round(fps*start)} muted={muted}/>}
  </div>;
}

type Position = Pick<Box,'x'|'y'>;
export function Cursor({x,y,press=0,scale=1,style}:Position & {scale?:number;press?:number;style?:CSSProperties}) {
  const size = scale * (1-.16*press);
  return <svg viewBox="0 0 40 48" style={{...abs({x,y,w:60*size,h:72*size}),zIndex:800,
    overflow:'visible',filter:'drop-shadow(1px 3px 4px #0005)',...style}}>
    <polygon points="4,3 35,26 21,27 28,41 21,44 14,30 4,39" fill="#101619" stroke="white" strokeWidth={2.5} strokeLinejoin="round"/>
  </svg>;
}

export function ClickRing({x,y,t,at,dark=true}:Position & {t:number;at:number;dark?:boolean}) {
  const phase = p(t,at,at+.46);
  if (phase===0 || phase===1) return null;
  return <svg style={{...abs({x:x-80,y:y-80,w:160,h:160}),zIndex:790,opacity:1-phase}}>
    <circle cx={80} cy={80} r={mix(10,72,phase)} fill="none" stroke={dark?S.accent:S.paperAccent} strokeWidth={mix(7,2,phase)}/>
  </svg>;
}

type PointerProps = {start:number; click:number; from:[number,number]; to:[number,number]; dark?:boolean};
export function Pointer({start,click,from,to,dark}:PointerProps) {
  const time = useT();
  requireTimes(start,click);
  const move = quintic(time,start,click);
  const lift = Math.min(85,Math.abs(to[0]-from[0])*.12);
  const press = 1-q(Math.abs(time-click),0,.12);
  const fade = p(time,start,start+.12)*(1-q(time,click+.21,click+.48));
  return <>
    <ClickRing t={time} at={click} x={to[0]} y={to[1]} dark={dark}/>
    <Cursor x={mix(from[0],to[0],move)-6} y={mix(from[1],to[1],move)-4.5-4*lift*move*(1-move)}
      press={press} style={{opacity:fade}}/>
  </>;
}

export function Sfx({at,src,volume=.5,duration=2}:{at:number;src:string;volume?:number;duration?:number}) {
  const {fps}=useVideoConfig();
  const frames = (seconds:number) => Math.round(fps*seconds);
  return <Sequence layout="none" durationInFrames={frames(duration)} from={frames(at)}>
    <Audio volume={volume} src={staticFile(src)}/>
  </Sequence>;
}

export function textBase(fontSize:number,fontWeight=900,fontFamily:string=S.body):CSSProperties {
  return {fontSize,fontWeight,fontFamily,whiteSpace:'nowrap',lineHeight:1.16,fontSynthesis:'none'};
}

export function Sink({children,at}:PropsWithChildren<{at:number}>) {
  const phase = q(useT(),at,at+.4);
  if (phase===1) return null;
  return <div style={{...fill,opacity:1-phase**3,transform:`translateY(${100*phase**2}%) scale(${1-.07*phase})`}}>{children}</div>;
}

export type Enter = 'cut'|'fade'|'rise'|'grow';
export type Exit = 'none'|'recede'|'fade'|'cut'|'slide-left'|'slide-up';
export type HandoffProps = {enter?:Enter;exit?:Exit;exitAt?:number};
type Transition = PropsWithChildren<HandoffProps & {enterDur?:number;exitDur?:number;enterAt?:number}>;

export function Handoff({children,enter='cut',exit='none',enterAt=0,exitAt,enterDur=.45,exitDur=.5}:Transition) {
  const now = useT();
  const {fps,durationInFrames} = useVideoConfig();
  const leave = exitAt ?? durationInFrames/fps-exitDur;
  const visible = p(now,enterAt,enterAt+(enter==='cut'?0:enterDur));
  const gone = exit==='none' ? 0 : q(now,leave,leave+(exit==='cut'?0:exitDur));
  const dx = exit==='slide-left' ? -100*gone : 0;
  const dy = (enter==='rise' ? 5*(1-visible) : 0) - (exit==='slide-up' ? 100*gone : 0);
  const scale = (enter==='grow'?mix(.91,1,visible):1) * (exit==='recede'?1-.1*gone:1);
  return <div style={{...fill,opacity:visible*(1-gone),transform:`translate(${dx}%,${dy}%) scale(${scale})`,
    filter:exit==='recede' && gone>0?`blur(${12*gone}px)`:undefined}}>{children}</div>;
}
