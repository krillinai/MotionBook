import React from 'react';
import {useCurrentFrame,useVideoConfig} from 'remotion';
import {p,q,quintic,textWidth} from '../../motion';
import type {Params,Preset} from '../registry/catalog';
import {ease} from '../studies';

const serif='Baskerville, Georgia, "Songti SC", "Noto Serif CJK SC", serif';
const sans='"Helvetica Neue", Arial, "PingFang SC", sans-serif';
const full:React.CSSProperties={position:'absolute',inset:0,overflow:'hidden'};
const at=(left:number,top:number):React.CSSProperties=>({position:'absolute',left,top});
const enter=(t:number,start:number,size:number)=>({
  opacity:q(t,start,start+.36),transform:'translateY('+((1-p(t,start,start+.55))*size*.29)+'px)',
});

let context:CanvasRenderingContext2D|null;
function measure(text:string,font:string) {
  if(typeof document==='undefined')return textWidth(text,100);
  context??=document.createElement('canvas').getContext('2d');
  if(!context)return textWidth(text,100);
  context.font=font;
  return context.measureText(text).width;
}

function Line({text,x=0,y,size,width,t,start,color='#fff',italic=false,display=false,right=false,bold=false}:{
  text:string;x?:number;y:number;size:number;width:number;t:number;start:number;color?:string;
  italic?:boolean;display?:boolean;right?:boolean;bold?:boolean;
}){
  const fontFamily=display?serif:sans;
  const fontWeight=bold?600:400,fontStyle=italic?'italic':'normal';
  const fontSize=Math.min(size,width*98/Math.max(1,measure(text,fontStyle+' '+fontWeight+' 100px '+fontFamily)));
  return <div style={{...at(x,y+(size-fontSize)*.65),...enter(t,start,fontSize),width,fontFamily,fontWeight,fontStyle,
    fontSize,color,lineHeight:1.14,textAlign:right?'right':'left',whiteSpace:'pre'}}>{text}</div>;
}

function Emblem({t,color,motif,size}:{t:number;color:string;motif:number;size:number}){
  const a=quintic(t,.12,1.42);
  return <svg width={size} height={size/2} viewBox="0 0 180 90" style={{...at(0,0),opacity:q(t,.12,.48)}}
    fill="none" stroke={color} strokeWidth={2.2}>
    {motif===1?Array.from({length:31},(_,i)=>{
      const h=(4+Math.sin(i*.41)**2*33)*p(t,.14+i*.023,.64+i*.023);
      return <path key={i} d={'M'+(5+i*5.5)+' '+(45-h)+'v'+2*h}/>;
    }):motif===2?<g transform={'translate(47 45) rotate('+(-35+60*a)+')'}>
      <circle r="37" pathLength="1" strokeDasharray={a+' 1'}/>
      <path d="M0 -42L9 0L0 42L-9 0Z M-27 0H27" opacity={a}/><path d="M0 -42L9 0H-9Z" fill={color}/>
    </g>:<g transform="rotate(-18 84 45)">
      <circle cx="84" cy="45" r="32" strokeWidth="1.6" opacity={a*.82}/>
      <ellipse cx="84" cy="45" rx="79" ry="21" pathLength="1" strokeDasharray={a+' 1'}/>
      <circle cx={84+79*Math.cos(Math.PI*2*a)} cy={45+21*Math.sin(Math.PI*2*a)} r="5" fill={color}/>
    </g>}
  </svg>;
}

function nameLines(name:string,stack:boolean){
  const manual=name.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  if(manual.length>1)return manual;
  const words=name.trim().split(/\s+/);
  if(!stack&&name.length<=18)return [name.trim()];
  if(words.length===1){
    const glyphs=Array.from(name.trim());
    if(glyphs.length<=6||!/[\u3400-\u9fff]/.test(name))return [name.trim()];
    return [glyphs.slice(0,Math.ceil(glyphs.length/2)).join(''),glyphs.slice(Math.ceil(glyphs.length/2)).join('')];
  }
  const splits=words.slice(1).map((_,i)=>[words.slice(0,i+1).join(' '),words.slice(i+1).join(' ')]);
  const longest=(lines:string[])=>Math.max(...lines.map(s=>measure(s,'100px '+serif)));
  return splits.sort((a,b)=>longest(a)-longest(b))[0];
}

type Layout={data:Params;t:number;color:string;w:number;side:boolean;tall:boolean};
function Profile({data,t,color,w,side,tall}:Layout){
  const name=String(data.name).trim();
  const lines=nameLines(name,side||tall);
  const two=lines.length===2;
  const size=side?154:tall?160:two?86:108;
  const emblem=side?180:tall?168:132;
  const rule=side?458:tall?445:two?256:204;
  const gap=side?54:tall?42:26;
  const start=rule-gap-size*(two?1.96:1);
  const split=!side&&!!data.role&&!!data.note;
  const roleWidth=split?w*.54:w;
  const a=q(t,1.46,2.31);
  const pair=!two&&name.match(/^(\S+)\s+(.+)$/);
  const first=pair?measure(pair[1],'italic 100px '+serif):0;
  const second=pair?measure(pair[2],'100px '+serif):0;
  const pairSize=Math.min(size,w*97/(first+second+48));
  const surnameX=(first+48)*pairSize/100;
  return <>
    <div style={at(0,start-emblem*.53)}><Emblem t={t} color={color} motif={+data.motif} size={emblem}/></div>
    {pair?<>
      <Line text={pair[1]} y={start+size-pairSize} width={surnameX} display italic color="#fff6e8" size={pairSize} t={t} start={.24}/>
      <Line text={pair[2]} x={surnameX} y={start+size-pairSize} width={w-surnameX} display size={pairSize} t={t} start={.73}/>
    </>:lines.map((text,i)=><Line key={i} text={text} y={start+i*size*.96} width={w} display italic={!i}
      color={i?'white':'#fff6e8'} size={size} t={t} start={.24+i*.49}/>)}
    <div style={{...at(0,rule),height:2,width:w*a,background:color,opacity:.86}}/>
    <Line text={String(data.role)} y={rule+22} width={roleWidth} size={side?46:42} t={t} start={2.03} bold color={color}/>
    <Line text={String(data.note)} y={rule+(side&&data.role?99:28)} x={split?w*.57:0} width={split?w*.43:w}
      size={side?36:33} t={t} start={4.91} right={split} color="#edf0f4"/>
  </>;
}

function Distance({data,t,color,w,side,tall}:Layout){
  const span=w-84,low=span*(+data.low/+data.limit),high=span*(+data.high/+data.limit);
  const a=q(t,.35,1.23),b=quintic(t,4.38,5.16),c=quintic(t,7,7.83);
  const head=b*((low+high)/2*(1-c)+span*c);
  const y=side?194:tall?200:152;
  const size=side?98:tall?120:90;
  const titleWidth=data.note?Math.min(w*.49,measure(String(data.title),'italic 100px '+serif)*size/98+8):w;
  return <>
    <Line text={String(data.title)} y={0} width={titleWidth} size={size} display italic t={t} start={.12} color="#fff6e8"/>
    <Line text={String(data.note)} x={titleWidth+26} y={size*.39} width={Math.max(1,w-titleWidth-26)} size={side?37:46} t={t} start={.44} bold color={color}/>
    <svg width={w} height="104" style={at(0,y-48)} fill="none" stroke={color} strokeWidth="2.4">
      <g transform="translate(12 48)" opacity={a}>
        <path d={'M0 0H'+span*a}/>
        {Array.from({length:21},(_,i)=><path key={i} opacity={q(t,.25+i*.04,.53+i*.04)} d={'M'+span*i/20+' 0v'+(i%5?14:29)}/>)}
        <path d={'M0 0H'+head} strokeWidth="5"/>
        <path d={'M'+low+' 0H'+high} stroke="white" strokeWidth="14" opacity={b}/>
        <g transform={'translate('+head+' 0)'} fill={color} opacity={b}>
          {data.marker?<path d="M-32 -3L-16 -4L-24 -32L-14 -32L6 -5L25 -4Q38 0 25 4L6 5L-14 32L-24 32L-16 4L-32 3L-39 11L-43 11L-39 0L-43 -11L-39 -11Z"/>:
            <path d="M-10 -12L10 0L-10 12L-4 0Z"/>}
        </g>
      </g>
    </svg>
    <Line text={data.low+'–'+data.high+' '+data.unit} y={y+53} size={side?67:78} width={w*.53} display t={t} start={4.38}/>
    <Line text={data.caption+' '+data.limit+' '+data.unit} x={w*.55} y={y+53} size={side?65:78} width={w*.45} display t={t} start={7} color={color} right/>
  </>;
}

function Endpoint({kind,end}:{kind:number;end:boolean}){
  if(kind===1)return end?<g>
    <circle r="49"/><path d="M-46 -14L-31 -16L-21 -32L-11 -31L-4 -19L-17 -7L-9 3L10 6L13 19L-7 42L-16 23L-22 10L-33 0Z M16 -42L36 -30L44 -16L26 -19L23 -6L34 6L20 22L9 -4Z" fill="currentColor" opacity=".8"/>
    <path d="M-55 -5A56 56 0 0 1 47 -31"/>
  </g>:<g transform="rotate(-16)">
    <path d="M-51 -5L-37 -29L-7 -46L26 -34L54 2L39 26L6 44L-31 30Z M-51 -5Q4 16 54 2 M-39 -25Q-9 4 37 -19 M-32 26Q8 35 39 21"/>
    {Array.from({length:32},(_,i)=><circle key={i} r={.6+i%3} cx={34*Math.sin(i*27)} cy={26*Math.cos(i*11)} fill="currentColor" stroke="none"/>)}
  </g>;
  if(kind===2)return end?<g>{[-18,0,18].map(y=><path key={y} d={'M-47 '+y+'q12 -11 24 0t24 0t24 0t24 0'}/>)}</g>:
    <path d="M-50 27L-7 -38L30 27ZM-27 -6L-13 -11L-2 -3L8 -12M18 5L31 -13L50 27H30"/>;
  return <g><circle r="44"/><circle r="27" strokeDasharray="2 6"/><circle r="8" fill={end?'currentColor':'none'}/>
    <path d="M-53 0H-35M35 0H53M0 -53V-35M0 35V53"/></g>;
}

function Journey({data,t,color,w,side,tall}:Layout){
  const a=p(t,3.04,3.82),b=quintic(t,3.67,6.3),c=q(t,5.96,6.46);
  const h=+data.arc,span=w-248;
  const path='M124 125q'+span/2+' -'+h*2+' '+span+' 0';
  const top=side?105:tall?138:77;
  return <>
    <Line text={String(data.title)} y={0} width={w} size={side?100:tall?116:87} display italic t={t} start={.12} color="#fff6e8"/>
    <svg width={w} height="188" style={at(0,top)} fill="none" stroke={color} color={color} strokeWidth="2.5">
      <g transform="translate(58 125)" opacity={a}><Endpoint kind={+data.symbols} end={false}/></g>
      <path d={path} strokeDasharray="3 8" opacity={a*.6}/>
      <path d={path} pathLength="1" strokeDasharray={b+' 1'} opacity={a}/>
      <g transform={'translate('+(124+span*b)+' '+(125-4*h*b*(1-b))+') rotate('+Math.atan(4*h*(2*b-1)/span)*180/Math.PI+')'} opacity={a} fill="#111922">
        <path d="M-17 0L-8 -12H11L18 0L11 12H-8Z M-8 -12V12M11 -12V12"/>
      </g>
      <g transform={'translate('+(w-58)+' 125)'} opacity={c}><Endpoint kind={+data.symbols} end/></g>
    </svg>
    <Line text={String(data.from)} y={top+203} width={w*.48} size={side?47:55} bold t={t} start={3.35}/>
    <Line text={String(data.to)} x={w*.52} y={top+203} width={w*.48} size={side?47:55} bold t={t} start={6.02} color={color} right/>
  </>;
}

export function Documentary({preset,seconds,transparent=false}:{preset:Preset;seconds:number;transparent?:boolean}){
  const {width,height}=useVideoConfig();
  const frame=useCurrentFrame();
  const last=Math.round(seconds*30)-1;
  const t=ease(frame/last,preset.curve)*last/30;
  const {params:data,accent:color}=preset;
  const tall=height>width,wide=width>height,side=wide&&data.position!==2;
  const left=data.position===1;
  const w=side?670:wide?1020:935;
  const x=side?(left?width-w-112:112):wide?108:72;
  const Art=preset.component==='SpeakerProfile'?Profile:preset.component==='DistanceScale'?Distance:Journey;
  const y=Art===Profile?(side?212:tall?1048:wide?554:551):(side?335:tall?1160:545);
  const shade=side?'linear-gradient('+(left?270:90)+'deg,#070b12 24%,#070b12e0 39%,transparent 60%)':
    'linear-gradient(0deg,#070b12 35%,#070b12ec 40%,transparent 61%)';
  const end=1-q(t,seconds-.49,seconds-.05);
  return <div style={{...full,background:transparent?'transparent':'linear-gradient(125deg,#0c1018,#314254)'}}>
    <div style={{...full,background:shade,opacity:+data.shade/100*(transparent?end*q(t,0,.26):1)}}/>
    <div style={{...at(x,y),opacity:end,transform:'translateY('+(-14*(1-end))+'px)'}}>
      <Art {...{data,t,color,w,side,tall}}/>
    </div>
  </div>;
}
