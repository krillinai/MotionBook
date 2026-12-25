import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mix, p, q, textWidth} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';

const ink=S.bg, paper=S.ink, lime=S.accent;
const items=(n:number)=>Array.from({length:n},(_,i)=>i);
function Word({x,y,size,value,color=paper,alpha=1,center=false,width=1640}:{x:number;y:number;size:number;value:string;color?:string;alpha?:number;center?:boolean;width?:number}){
  return <text x={x} y={y} fill={color} opacity={alpha} textAnchor={center?'middle':'start'} fontFamily={S.body} fontWeight={800} fontSize={Math.min(size,width/textWidth(value,1))}>{value}</text>;
}
function Stage({children}:{children:React.ReactNode}){
  return <AbsoluteFill style={{background:ink}}><svg width={1920} height={1080}>{children}</svg></AbsoluteFill>;
}

type BeatProps={marks?:number[]};
export function BranchElimination({words,conclusion,marks=[]}:BeatProps & {words:string[];conclusion:string}){
  const t=useT();
  const [reject=.5,retry=2]=marks;
  const stop=p(t,reject,reject+.3), fade=q(t,reject+.08,reject+.52);
  const second=p(t,retry,retry+.36), arrive=q(t,retry+.85,retry+1.15);
  const fork=(x:number,side:number)=>552+side*175*q(x,560,1040);
  // Keep the moving tip on the same smoothstep curve as the drawn track.
  const track=(side:number)=>`M310 552 H560 C720 552 880 ${fork(1040,side)} 1040 ${fork(1040,side)} H1320`;
  const route=(side:number,progress:number)=>{
    const x=mix(310,1320,progress), y=fork(x,side);
    const active=side>0;
    return <g opacity={active?second:1-.74*fade}>
      <svg x={276} y={290} width={x-276} height={535} overflow="hidden">
        <path transform="translate(-276 -290)" d={track(side)} stroke={S.muted} strokeWidth={14} fill="none"/>
        {active && <path transform="translate(-276 -290)" d={track(side)} stroke={lime} strokeWidth={14} fill="none"/>}
      </svg>
      <circle cx={x} cy={y} r={32} fill={active?lime:paper} stroke={ink} strokeWidth={12}/>
    </g>;
  };
  return <Stage>
    <Word x={160} y={195} size={98} value={conclusion} color={paper} width={1330}/>
    <Word x={1575} y={178} size={40} value="Example" color={paper} alpha={.64}/>
    {[-1,1].map(side=><path key={side} d={track(side)} fill="none" stroke={S.line} strokeWidth={16} strokeDasharray="18 16"/>)}
    {route(-1,q(t,0,reject))}
    {route(1,q(t,retry,retry+1))}
    <circle cx={310} cy={552} r={46} fill={S.dark}/>
    <circle cx={310} cy={552} r={22} fill={second?lime:paper}/>
    <Word x={310} y={665+22*(1-second)} size={64} value={words[0]} center color={paper} alpha={second} width={430}/>
    <g transform={`translate(1320 377) scale(${stop})`}>
      <circle r={67} fill={S.dark}/>
      <path d="M-26 -26L26 26M-26 26L26 -26" stroke={paper} strokeWidth={15}/>
    </g>
    <Word x={1435+28*(1-stop)} y={404} size={77} value={words[1]} color={paper} alpha={stop} width={375}/>
    <circle cx={1320} cy={727} r={43+31*arrive} stroke={lime} strokeWidth={6} fill="none" opacity={arrive*(.55+.2*Math.sin(7*t))}/>
    <Word x={1435+28*(1-arrive)} y={754} size={77} value={words[2]} color={paper} alpha={arrive} width={375}/>
  </Stage>;
}

export function HorizonRuler({first,second,third,title='How far can he see?',marks=[]}:BeatProps & {first:number;second:number;third:number;title?:string}){
  const t=useT(), [a=2,b=3.7]=marks;
  const change=q(t,b,b+.84), start=p(t,a,a+.9);
  const span=Math.max(1,second-first), short=Math.max(0,third-second);
  const end=200+1430*start*mix(1,Math.min(1,short/span),change);
  return <Stage>
    <Word x={192} y={201} size={67} value={title}/>
    <Word x={179} y={466} size={185} value={`${change>.5?short:span} yr`} color={lime} alpha={start}/>
    <path d="M200 630 H1630" stroke="#596560" strokeWidth={8}/>
    {items(41).map(i=><path key={i} d={`M${200+i*35.75} 630 v${i%10?-26:-64}`} stroke="#87948b" strokeWidth={3}/>)}
    <path d={`M200 630 H${end}`} stroke={lime} strokeWidth={14}/>
    <circle cx={end} cy={630} r={22} fill={lime}/>
    <Word x={200} y={766} size={72} value={String(change>.5?second:first)}/>
    <Word x={end} y={766} size={72} value={String(change>.5?third:second)} color={lime} alpha={q(start,.45,.85)} center/>
  </Stage>;
}
