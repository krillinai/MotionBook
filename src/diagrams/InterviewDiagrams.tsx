import React from 'react';
import { AbsoluteFill } from 'remotion';
import { p, q, textWidth } from '../../motion';
import { textBase, useT } from '../core/ui';
import { S } from '../core/theme';

type HorizonProps = { title: string; first: number; second: number; third: number; now?:string; target: number; marks?: number[] };
export function HorizonSteps({title, first, second, third, now='Now', target, marks=[]}: HorizonProps) {
  const t=useT();
  const longest=Math.max(1,Math.abs(second-first),Math.abs(third-second));
  return <AbsoluteFill style={{background:S.bg}}>
    <div style={{position:'absolute',left:128,top:112,...textBase(82,800)}}>{title}</div>
    {[[first,second],[second,third],[0,target]].map(([a,b],i)=>{
      const at=[0,marks[0]??1.3,marks[1]??2.6][i];
      const enter=p(t,at,at+.38), run=q(t,at+.08,at+(i===2?.66:1.04));
      const width=Math.abs(b-a)/longest*875;
      const hue=i===2?S.accent:S.muted;
      return <div key={i} style={{position:'absolute',top:284+i*211,left:128,width:1630,height:168,opacity:enter,
        transform:`translateY(${(1-enter)*24}px)`}}>
        <div style={{position:'absolute',top:82,transform:'translateY(-50%)',...textBase(i===2?Math.min(64,214/textWidth(now,1)):64,700,S.mono)}}>{i===2?now:a}</div>
        <svg width={1060} height={166} style={{position:'absolute',left:238}}>
          {i<2 ? <><path d={`M0 82 h${width*run}`} stroke={hue} strokeWidth={8}/>
            <circle cx={width*run} cy={82} r={13} fill={hue}/></> :
            [-2,-1,0,1,2].map(j=><path key={j} d={`M0 82 Q160 82 382 ${82+j*32}`} stroke={hue}
              fill="none" strokeWidth={5} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1-run} opacity={1-.24*Math.abs(j)}/>)}
        </svg>
        <div style={{position:'absolute',top:44,left:238+(i===2?418:width+36),opacity:run,...textBase(64,700,S.mono)}}>{b}</div>
        <div style={{position:'absolute',top:40,right:0,color:hue,...textBase(64,780),opacity:enter}}>{i===2?'?':`${Math.round(run*Math.abs(b-a))} yr`}</div>
      </div>;
    })}
  </AbsoluteFill>;
}

type GridProps={unit:string; goal:string; question:string; side:number; marks?:number[]};
export function AgentGrid({unit,goal,question,side,marks=[]}:GridProps) {
  const t=useT();
  const id=React.useId().replace(/:/g,'');
  const [join=1.8,ask=3.5]=marks;
  const amount=q(t,0,Math.min(join,1.65)), link=q(t,join,join+.8), change=p(t,ask,ask+.5);
  const cell=700/side;
  return <AbsoluteFill style={{background:S.bg,color:S.ink}}>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <defs><pattern id={id} width={cell} height={cell} patternUnits="userSpaceOnUse">
        <circle cx={cell/2} cy={cell/2} r={cell*.31} fill={S.muted}/>
      </pattern></defs>
      <g transform="translate(120 140)">
        {side === 100 ? Array.from({length:100},(_,k)=>{
          const row=Math.floor(k/10),col=k%10;
          const fill=Math.min(1,Math.max(0,amount*100-k));
          return <g key={k} transform={`translate(${col*70} ${row*70}) scale(.84)`}>
            <rect width={70} height={70*fill} fill={((k+Math.floor(t*6))%17===0)?S.line:S.dark}/>
            <rect width={70} height={70*fill} fill={`url(#${id})`}/>
          </g>;
        }):<rect width={700} height={700*amount} fill={`url(#${id})`}/>}
      </g>
      {Array.from({length:24},(_,i)=><path key={i} d={`M820 ${154+i*29} C985 ${154+i*29} 880 512 1040 512`} fill="none"
        stroke={S.accent} strokeWidth={2.5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-link} opacity={.52+.4*Math.cos(i+4*t)}/>)}
      <circle cx={1040} cy={512} r={link*16} fill={S.muted}/>
    </svg>
    <div style={{position:'absolute',left:1050,top:182,...textBase(142,800,S.mono)}}>{Math.round(amount*side*side).toLocaleString('en-US')}</div>
    <div style={{position:'absolute',left:1060,top:357,...textBase(49,660)}}>{unit}</div>
    <div style={{position:'absolute',left:1090,top:461,background:S.accent,color:S.onAccent,borderRadius:18,padding:'12px 28px',opacity:link,...textBase(Math.min(72,620/textWidth(goal,1)),800)}}>{goal}</div>
    <div style={{position:'absolute',left:1050,top:666,width:715,opacity:change,transform:`translateY(${24*(1-change)}px)`,...textBase(51,700),whiteSpace:'normal',textWrap:'balance'}}>{question}</div>
  </AbsoluteFill>;
}
