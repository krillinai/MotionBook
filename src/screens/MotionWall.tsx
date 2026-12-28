import React, {type ReactNode} from 'react';
import {AbsoluteFill,useVideoConfig} from 'remotion';
import {mix,p,q,textWidth,wipe} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';
import type {Params} from '../registry/catalog';
import timing from '../../wall-timing.json';

const defaults=timing.marks;
const tile=544, pitch=tile+22, row=tile*9/16+22;

// One moving coordinate system for both the empty slot and the live foreground.
export function wallPose(t:number,angle:number,drift:number,marks=defaults) {
  const [a,b,c,d]=marks;
  const back=wipe(t,a,b),front=wipe(t,c,d);
  const turn=-angle*(1-.24*q(t,a,b)+.24*q(t,c,d));
  const phi=turn*Math.PI/180;
  const x=368+drift*Math.tanh(((b+c)/2-t)*.81), y=46;
  const anchor=[960+x*Math.cos(phi)-y*Math.sin(phi),540+x*Math.sin(phi)+y*Math.cos(phi)];
  const follow=(first:number,slot:number,last:number)=>mix(mix(first,slot,back),last,front);
  const w=follow(1060+28*q(t,0,a),tile,1920);
  return {x,y,turn,back,front,anchor,w,cx:follow(1300,anchor[0],960),cy:follow(524,anchor[1],540),
    roll:follow(0,turn,0),radius:follow(24,14,0)};
}

function Line({value,max,width,t,start,accent=false}:{value:string;max:number;width:number;t:number;start:number;accent?:boolean}) {
  const size=Math.min(max,width/Math.max(1,textWidth(value,1)));
  return <div style={{fontSize:size,whiteSpace:'pre',lineHeight:1.12,fontWeight:900,
    color:accent?S.overlayAccent:'#fbfcfa',WebkitTextStroke:`${size*.023}px currentColor`}}>
    {Array.from(value).map((ch,i)=>{
      const at=start+i*.032,enter=p(t,at,at+.38);
      return <span key={i} style={{display:'inline-block',opacity:q(t,at,at+.14),
        transform:`translateY(${(1-enter)*-.43}em) rotate(${(1-enter)*-6}deg)`}}>{ch}</span>;
    })}
  </div>;
}

export function MotionWall({data,media,marks=defaults}:{data:Params;media:ReactNode[];marks?:number[]}) {
  const t=useT(),[a,b,c,d]=marks;
  const {width,height}=useVideoConfig(),compact=width<=height;
  const pose=wallPose(t,+data.angle,+data.drift,marks);
  const {turn,back,front,roll,radius}=pose;
  const x=compact?pose.x-368:pose.x,y=compact?height*.15:pose.y,angle=turn*Math.PI/180;
  const w=compact?mix(mix(904,tile,back),width,front):pose.w;
  const cx=compact?540+(x*Math.cos(angle)-y*Math.sin(angle))*back*(1-front):pose.cx;
  const cy=compact?mix(mix(height*.67,height/2+x*Math.sin(angle)+y*Math.cos(angle),back),height/2,front):pose.cy;
  const focus=1-back+front;
  const titleOut=q(t,a,a+.38),questionOut=q(t,c-.23,c+.06);
  const tracking=q(t,a+.12,b)*(1-q(t,c,c+.49));
  const tiles:ReactNode[]=[];
  const extent=compact?5:3;
  for(let r=-extent;r<=extent;r++) {
    const stagger=r%2*.45;
    const base=Math.round(-x/pitch-stagger);
    for(let col=base-3;col<=base+3;col++) {
      if(!r&&!col) continue;
      const u=x+(col+stagger)*pitch,v=y+r*row;
      if(Math.abs(u)>1460||Math.abs(v)>(compact?1440:980))continue;
      const index=((r*5+col+120)%12)+1;
      tiles.push(<div key={`${r}/${col}`} style={{position:'absolute',left:width/2+u-tile/2,top:height/2+v-(row-22)/2,
        width:tile,height:row-22,overflow:'hidden',borderRadius:14}}>{media[index]}</div>);
    }
  }
  return <AbsoluteFill style={{background:'#080a0c'}}>
    <AbsoluteFill style={{transform:`rotate(${turn}deg)`,filter:`blur(${focus*2.8}px)`,opacity:.79-.25*focus}}>{tiles}</AbsoluteFill>
    <AbsoluteFill style={{background:`linear-gradient(90deg,#040608ed 0%,#040608ba 29%,transparent 68%),linear-gradient(0deg,#06090988,transparent 32%,transparent 75%,#06090955)`,
      opacity:1-.65*titleOut*(1-q(t,b-.28,b+.12))}}/>
    <div style={{position:'absolute',left:cx-w/2,top:cy-w*9/32,width:w,height:w*9/16,transform:`rotate(${roll}deg)`,
      boxShadow:`0 25px 80px #0009,0 0 0 ${tracking*5}px ${S.accent}`,borderRadius:radius}}>
      <AbsoluteFill style={{overflow:'hidden',borderRadius:radius}}>{media[0]}</AbsoluteFill>
      {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',[i%2?'right':'left']:-16,[i>=2?'bottom':'top']:-16,
        width:40,height:40,border:`7px solid ${S.accent}`,borderWidth:'7px 0 0 7px',opacity:tracking,
        transform:`scale(${i%2?-1:1},${i>=2?-1:1})`}}/>)}
    </div>
    {data.titles===1&&front<1&&<div style={{position:'absolute',left:compact?72:112,top:compact?height*.08:516,transformOrigin:'left top',transform:compact?height===width?'scale(.7)':'none':'translateY(-50%)',
      opacity:1-questionOut,textShadow:'0 8px 30px #0006'}}>
      <div style={{display:'flex',alignItems:'center',gap:20,fontFamily:S.mono,fontWeight:700,color:'white',
        fontSize:Math.min(37,590/textWidth(String(data.label),1)),marginBottom:24}}>
        <span style={{width:49,height:8,background:S.accent}}/>{data.label}</div>
      <div style={{position:'relative',height:425,width:630}}>
        <div style={{position:'absolute',opacity:1-titleOut,transform:`translateX(${-105*titleOut}px)`}}>
          <Line value={String(data.key)} max={210} width={590} t={t} start={-.65} accent/>
          <Line value={String(data.subject)} max={175} width={590} t={t} start={.09}/>
        </div>
        <div style={{position:'absolute',top:26}}>
          <Line value={String(data.lead)} max={163} width={750} t={t} start={b-.21}/>
          <Line value={String(data.question)} max={146} width={750} t={t} start={b+.01} accent/>
        </div>
      </div>
    </div>}
  </AbsoluteFill>;
}
