import React, {type ReactNode} from 'react';
import {AbsoluteFill,useVideoConfig} from 'remotion';
import {clamp, mix, p, q, quintic, springAt, textWidth, wipe} from '../../motion';
import {S} from '../core/theme';
import {abs, between, center, useT, type Box} from '../core/ui';

const shadow = '0 8px 18px #0004, 0 38px 72px -18px #000b, 0 0 0 2px #ffffff21';
const frame = {position:'absolute', overflow:'hidden', borderRadius:22, background:S.dark} as const;
const fit = (text:string, max:number, width:number) => Math.min(max, width/Math.max(1,textWidth(text,1)));

function IndexLabel({text, index, show=1}: {text:string;index:number;show?:number}) {
  return <div style={{position:'absolute',bottom:0,left:0,right:0,height:'40%',opacity:show,
    background:'linear-gradient(transparent, #060906d9)',display:'flex',alignItems:'flex-end',padding:'0 0 3% 4%',gap:21}}>
    <span style={{color:S.accent,fontFamily:S.mono,fontSize:34,lineHeight:'52px'}}>0{index+1}</span>
    <span style={{fontSize:fit(text,46,560),color:'white',fontWeight:750,lineHeight:'58px',
      transform:`translateY(${32*(1-show)}px)`}}>{text}</span>
  </div>;
}

export function GalleryRelay({media,labels}: {media:ReactNode[];labels:string[]}) {
  const t=useT();
  const phase=wipe(t,1.56,2.19)+wipe(t,2.67,3.3);
  const {width,height}=useVideoConfig(),compact=width<=height;
  const zoom=wipe(t,.61,1.25);
  const motion=Math.sin(Math.PI*phase)**2;
  return <AbsoluteFill>
    {media.map((clip,i)=>{
      const at=(i%3)*.055+Math.floor(i/3)*.09;
      const enter=p(t,at-.07,at+.42);
      const slot=compact?{x:56+i%2*496,y:height/2-417+Math.floor(i/2)*288,w:472,h:266}:
        {x:72+(i%3)*600,y:207+Math.floor(i/3)*342,w:576,h:324};
      const distance=i-phase;
      const strength=i<3 ? zoom*(1-q(Math.abs(distance),0,1)) : 0;
      const side=zoom-strength;
      const w=compact?944-120*side:1544-236*side, h=w*9/16;
      const target=i<3 ? compact?{x:(width-w)/2,y:(height-h)/2+distance*572,w,h}:
        {x:960-w/2+distance*1508,y:510-h/2,w,h} : {...slot,y:slot.y+440};
      const box=between(slot,target,zoom);
      return <div key={i} style={{...frame,...abs(box),zIndex:i<3?2:0,opacity:enter*(1-(i<3?.64:1)*side),
        transform:`perspective(2500px) translateY(${110*(1-enter)}px) rotateX(${14*(1-enter)}deg) rotateY(${-9*side*clamp(distance,-1,1)}deg)`,boxShadow:shadow}}>
        <AbsoluteFill style={{transform:`scale(${1+.055*zoom+.04*motion}) translateX(${-2.7*zoom*clamp(distance,-1,1)}%)`}}>{clip}</AbsoluteFill>
        {i<3 && <IndexLabel text={labels[i]} index={i} show={q(strength,.42,1)}/>}
      </div>;
    })}
    <div style={{position:'absolute',bottom:64,left:765,width:390,display:'flex',gap:12,opacity:zoom}}>
      {labels.map((_,i)=><div key={i} style={{height:7,flex:1,background:S.line}}/>)}
      <div style={{position:'absolute',height:7,width:122,left:134*phase,background:S.accent}}/>
    </div>
  </AbsoluteFill>;
}

export function regionPixels(full:Pick<Box,'w'|'h'>,region:Box):Box {
  return {x:full.w*region.x/100,y:full.h*region.y/100,w:full.w*region.w/100,h:full.h*region.h/100};
}

export function RegionLift({media,region,label,aspect}: {media:ReactNode;region:Box;label:string;aspect:number}) {
  const t=useT();
  const {width,height}=useVideoConfig(),compact=width<=height,tall=height>width;
  const lift=wipe(t,.65,1.46)-quintic(t,3.25,4.02);
  const focus=q(t,.19,.61)-q(t,4,4.33);
  const caption=p(t,1.42,1.73)-q(t,2.98,3.24);
  // Use the source image's own aspect so edge selections refer to the entire screenshot.
  const [measured,setMeasured]=React.useState<number>();
  const source=React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(()=>{
    const img=source.current?.querySelector('img');
    setMeasured(img?.naturalHeight ? img.naturalWidth/img.naturalHeight : undefined);
  },[aspect,media]);
  const sourceAspect=measured??aspect;
  const readImage=(el:EventTarget|null)=>{
    if(el instanceof HTMLImageElement&&el.naturalHeight)setMeasured(el.naturalWidth/el.naturalHeight);
  };
  const separate=compact&&region.w*region.h<7500;
  const fh=Math.min((width-120)/sourceAspect,compact?height*.62:900);
  const full={w:fh*sourceAspect,h:fh,x:(width-fh*sourceAspect)/2,y:(height-fh)/2};
  const crop=regionPixels(full,region);
  const contextScale=separate?Math.min(1,height*.345/fh):1;
  const contextY=height*(tall?.25:.222);
  const maxWidth=compact?width-152:1380,maxHeight=separate?height*.34:height*.61;
  const ratio=mix(1,Math.min(maxWidth/crop.w,maxHeight/crop.h,compact?16:6),lift);
  const w=crop.w*ratio,h=crop.h*ratio;
  const x=mix(full.x+crop.x+crop.w/2,width/2,lift)-w/2;
  const y=mix(full.y+crop.y+crop.h/2,separate?height*.706:height*.55,lift)-h/2;
  const inset=8+7*lift;
  const labelUnits=Array.from(label).reduce((n,c)=>n+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.72),0);
  const labelSize=Math.min(tall?58:49,(width-148)/Math.max(1,labelUnits));
  return <AbsoluteFill>
    <div ref={source} onLoadCapture={e=>readImage(e.target)} style={{...frame,...abs(full),transform:`translateY(${separate?(contextY-height/2)*lift:0}px) scale(${mix(1,contextScale,lift)})`}}>
      {media}
      {separate&&<div style={{position:'absolute',...abs(crop),outline:`5px solid ${S.accent}`,opacity:lift,
        boxShadow:'0 0 0 2000px #080b0966'}}/>}
    </div>
    {!separate&&<AbsoluteFill style={{background:'#080b09',opacity:.69*focus}}/>}
    <div style={{position:'absolute',left:x,top:y,width:w,height:h,opacity:focus}}>
      <div style={{...frame,inset:0,borderRadius:Math.min(12,h*.04,w*.04),boxShadow:shadow}}>
        <div style={{position:'absolute',width:full.w,height:full.h,transformOrigin:'0 0',
          transform:`scale(${ratio}) translate(${-crop.x}px,${-crop.y}px)`}}>{media}</div>
      </div>
      {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',[i%2?'right':'left']:-inset,[i>=2?'bottom':'top']:-inset,
        width:Math.min(42,w*.23),height:Math.min(42,h*.32),border:`5px solid ${S.accent}`,borderWidth:'5px 0 0 5px',borderTopLeftRadius:12,
        transform:`scale(${i%2?-1:1},${i>=2?-1:1})`}}/>)}
    </div>
    <div style={{position:'absolute',left:0,right:0,top:separate?height*.47:height*.13,opacity:caption,
      transform:'translateY(-50%)',whiteSpace:'nowrap',textAlign:'center',fontSize:labelSize,fontWeight:800,color:'white'}}>{label}</div>
  </AbsoluteFill>;
}

export function SubjectRelay({before,after,left,right}: {before:ReactNode;after:ReactNode;left:string;right:string}) {
  const t=useT();
  const shrink=wipe(t,.42,1.18), arrive=wipe(t,.76,1.47), take=wipe(t,1.91,2.72);
  const pass=q(t,1.34,1.94), bridge=springAt(t,1.1,.65)*(1-q(t,1.91,2.16));
  const {height,width}=useVideoConfig(),compact=width<=height;
  const hero=compact?{x:60,y:height/2-270,w:960,h:540}:{x:160,y:90,w:1600,h:900};
  const h=Math.min(492,height*.38),x=540-h*8/9;
  const a=between(hero,compact?{x,y:height/2-h-72,w:h*16/9,h}:{x:52,y:306,w:832,h:468},shrink);
  const b=between({x:1980,y:306,w:832,h:468},compact?{x,y:height/2+72,w:h*16/9,h}:{x:1036,y:306,w:832,h:468},arrive);
  return <AbsoluteFill>
    <div style={{...frame,...abs(a),transform:`translateX(${-860*take}px) scale(${1-.055*pass})`,opacity:(1-take)*(1-.42*pass),boxShadow:shadow}}>
      {before}<IndexLabel text={left} index={0} show={p(t,-.06,.36)}/>
    </div>
    <div style={{...frame,...abs(between(b,hero,take)),opacity:.68+.32*pass,boxShadow:shadow}}>
      {after}<IndexLabel text={right} index={1} show={p(t,1.34,1.8)}/>
    </div>
    <svg width="128" height="80" style={{position:'absolute',left:width/2-64,top:height/2-40,transform:`rotate(${compact?90:0}deg) translateX(${(pass-.5)*22}px) scale(${bridge})`}}>
      <path d="M14 40H111 M81 10L111 40L81 70" stroke={S.accent} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  </AbsoluteFill>;
}

export function BeforeAfter({before,after,left,right,split}: {before:ReactNode;after:ReactNode;left:string;right:string;split:number}) {
  const t=useT();
  const {width,height}=useVideoConfig();
  const compact=width<=height;
  const divider=94-88*quintic(t,.42,1.58)+(split-6)*quintic(t,1.94,2.93);
  const grip=p(t,0,.34)-.24*q(t,2.7,3.06);
  const margin=compact?36:64;
  return <AbsoluteFill>
    <AbsoluteFill style={{isolation:'isolate'}}>{before}</AbsoluteFill>
    <AbsoluteFill style={{clipPath:`inset(0 0 0 ${divider}%)`}}>{after}</AbsoluteFill>
    {[left,right].map((text,i)=>{
      // Size to the resting split. Fade before the moving divider reaches the caption.
      const room=width*(i?100-split:split)/100-margin*2;
      const units=Array.from(text).reduce((n,c)=>n+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.72),0);
      const size=Math.min(compact?46:52,(room-40)/Math.max(1,units));
      const available=width*(i?100-divider:divider)/100-margin*2;
      const show=q(available,units*size+22,units*size+40);
      return <div key={i} style={{position:'absolute',top:height*.065,[i?'right':'left']:margin,
        color:i?S.onAccent:S.ink,background:i?S.accent:'var(--mb-canvas, #101310ed)',padding:'11px 20px',borderRadius:8,
        fontSize:size,fontWeight:750,lineHeight:1.25,whiteSpace:'nowrap',opacity:show}}>{text}</div>;
    })}
    <div style={{position:'absolute',left:`${divider}%`,marginLeft:-2,top:0,bottom:0,width:4,background:S.accent,boxShadow:'0 0 0 1px #10131066'}}>
      <div style={{position:'absolute',left:-41,top:'calc(50% - 43px)',width:86,height:86,borderRadius:'50%',
        background:'#101310',color:S.accent,...center,transform:`scale(${grip})`,outline:`4px solid ${S.accent}`}}>
        <svg width="64" height="46" viewBox="0 0 74 46"><path d="M20 10L7 23L20 36 M54 10L67 23L54 36" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
    </div>
  </AbsoluteFill>;
}

export function WindowStack({media,labels}: {media:ReactNode[];labels:string[]}) {
  const t=useT(), finish=wipe(t,2.04,2.89);
  const {width,height}=useVideoConfig(),compact=width<=height;
  return <AbsoluteFill>
    {media.map((content,i)=>{
      const at=-.08+i*.56, enter=p(t,at,at+.57);
      const depth=(i===0?wipe(t,.48,.98):0)+(i<2?wipe(t,1.04,1.54):0);
      const retreat=i<2?q(t,2.01+i*.13,2.59+i*.13):0;
      const x=compact?mix(62+48*i,50,finish):mix(365+72*i-82*depth,176,finish)-110*retreat;
      const w=compact?mix(860,980,finish):mix(1190,1568,finish);
      const top=compact?mix(height*(.15+i*.12),height/2-305,finish):mix(178+38*i-34*depth,70,finish);
      return <div key={i} style={{...frame,top:top+(1-enter)*118,left:x,width:w,height:w*9/16+58,
        transform:`scale(${.94+.06*enter-.042*depth-.05*retreat})`,transformOrigin:'left top',
        boxShadow:shadow,opacity:q(t,at,at+.19)*(1-retreat),background:S.windowBody,outline:`2px solid ${S.line}`}}>
        <div style={{...center,height:58,gap:17,justifyContent:'flex-start',paddingLeft:24,fontWeight:750,fontSize:30,color:S.ink,background:S.windowBar}}>
          <span style={{color:S.accent,fontFamily:S.mono}}>0{i+1}</span>{labels[i]}
        </div>
        <div style={{position:'absolute',inset:'58px 0 0'}}>{content}</div>
        <AbsoluteFill style={{background:S.bg,opacity:Math.min(.76,.5*depth)}}/>
      </div>;
    })}
  </AbsoluteFill>;
}
