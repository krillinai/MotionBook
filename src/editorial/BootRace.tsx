import React from 'react';
import type {Params} from '../registry/catalog';
import {mix,q,quintic,requireTimes,textWidth} from '../../motion';
import {useT} from '../core/ui';
import {S} from '../core/theme';
import {DepthStage} from '../core/DepthStage';
import {workbench} from './BootWorkbench';

const fit=(s:string,w:number,h:number)=>Math.min(h,w/(1.08*textWidth(s,1)));
const clock=(minutes:number)=>minutes%60===0?`${minutes/60} hr`:`${minutes} min`;
export function checkRace(d:Params){
  if(+d.short>=+d.long||+d.hits>+d.tries||String(d.left).trim()===String(d.right).trim())
    throw Error('Check the two distinct versions, increasing build limits and success count.');
}

// Both windows have the same wallpaper: the position/label identifies the version.
function Desktop({id,shift}:{id:string;shift:number}){
  return <g clipPath={`url(#${id}-view)`}>
    <rect width={760} height={416} fill={`url(#${id}-sky)`}/>
    <circle cx={476} cy={171} r={96} fill="#ffe9af"/>
    <path d="M-50 295L100 194 181 225 354 112 495 249 630 149 808 267V450H-50Z" fill="#a8727f" transform={`translate(${shift*14} 0)`}/>
    <path d="M269 168L354 112 437 193 373 158 350 171 338 146Z" fill="#ffdec2" transform={`translate(${shift*14} 0)`}/>
    <path d="M-40 214L61 238 186 195 357 283 473 259 598 213 801 175V425H-40Z" fill="#434f69" transform={`translate(${-shift*19} 0)`}/>
    <path d="M-50 298L170 271 309 325 485 296 632 240 820 211V440H-50Z" fill="#133e41"/>
    {Array.from({length:54},(_,i)=>{
      const x=i*15-24,h=16+Math.sin(i*9)*8+Math.abs(x-360)*.21;
      return <path key={i} d={`M0 0l${h*.23} ${h}h${-h*.46}Z`} transform={`translate(${x-shift*24} ${350-h-40*Math.cos(i/9)})`} fill="#092e30"/>;
    })}
    <path d="M-45 300Q276 367 425 353T815 269V455H-45Z" fill="#092e30"/>
    <rect x={219} y={335} width={322} height={66} rx={20} fill="#082428" opacity={.8}/>
    {['#f2b95f','#a6dfd8','#243442','#fa8167','#e8e6d8'].map((c,i)=><g key={i} transform={`translate(${240+60*i} 346)`}>
      <rect width={42} height={42} rx={10} fill={c}/>
      {i===2?<path d="M8 14l9 7-9 7m13 0h11" fill="none" stroke="white" strokeWidth={3}/>:<circle cx={21} cy={21} r={10} fill="none" stroke="#16323d" strokeWidth={3}/>}
    </g>)}
  </g>;
}

const defaults=[.8,1.9,2.9,4,5.2,6.6,8,9.1,10.3,11.7];
export function BootRace({data:d,marks=defaults}:{data:Params;marks?:number[]}){
  requireTimes(...marks);
  if(marks.length!==10||marks.some((v,i)=>i&&v-marks[i-1]<.7-1e-6))throw Error('Provide ten timing marks at least 0.7 seconds apart.');
  const flat=<FlatRace data={d} marks={marks}/>;
  return d.spatial?<DepthStage build={workbench} data={d} marks={marks} defaults={defaults}>{flat}</DepthStage>:flat;
}
function FlatRace({data:d,marks}:{data:Params;marks:number[]}){
  const id='boot'+React.useId().replace(/[^a-z0-9]/gi,''),t=useT();
  const beat=(i:number,len=.65)=>quintic(t,marks[i],marks[i]+len);
  const split=beat(0),limit=beat(1),built=beat(2),goal=beat(3),relax=beat(6),success=beat(7),race=beat(8);
  const title=String(d.task),maxTime=Math.max(+d.secondsA,+d.secondsB);
  const cell=(i:number)=>{
    const cx=960+(i?1:-1)*434*split,cy=505-58*race,scale=1+.17*(1-split)-.25*race;
    const result=beat(4+i)*(1-relax),load=q(t,marks[9]+i*(+d.lag/1000),marks[9]+i*(+d.lag/1000)+.68);
    const sec=i?+d.secondsB:+d.secondsA;
    const visible=i?1:split;
    return <g key={i} opacity={visible}>
      <g transform={`translate(${cx} ${cy}) scale(${scale}) translate(-380 -230)`}>
        <rect y={12} width={760} height={474} rx={22} fill="#030706" opacity={.7}/>
        <rect width={760} height={474} rx={22} fill="#263534" stroke="#516763" strokeWidth={2}/>
        <rect x={1} y={1} width={758} height={64} rx={20} fill="#ecede5"/>
        <path d="M1 40h758v25H1z" fill="#ecede5"/>
        {['#ed7a65','#f6b84b','#65b88f'].map((c,j)=><circle key={j} cx={32+j*29} cy={33} r={9} fill={c}/>)}
        <text x={380} y={47} fontSize={38} fill="#1a2827">{i?d.right:d.left}</text>
        <g transform="translate(0 64)">
          <g opacity={1-success}>
            {Array.from({length:5},(_,j)=><g key={j} transform={`translate(380 ${192+(j-2)*40*built})`} opacity={(j===2?1:built)*(1-goal)}>
              <path d={`M-158 0L0 -67 158 0 0 67Z`} fill={j===2?S.accent:'#568784'} fillOpacity={.22} stroke={j===2?S.accent:'#8cd7cb'} strokeWidth={3}/>
            </g>)}
            <g opacity={goal*(1-q(result,0,.45))}>
              <rect x={245} y={99} width={270} height={158} rx={12} fill="none" stroke={S.accent} strokeWidth={7}/>
              <path d="M380 260v22m-57 0h114M277 145l22 18-22 18m37 0h55" stroke={S.accent} strokeWidth={7} fill="none"/>
              <text x={380} y={361} fontSize={43} fill="#f0f4ee">{d.desktop}</text>
            </g>
            <g opacity={q(result,.45,1)}>
              <text x={380} y={222} fontSize={106} fill={i?S.accent:'#ff9a79'}>{i?`${d.hits} / ${d.tries}`:'Timeout'}</text>
              <text x={380} y={313} fontSize={41} fill="#d3e0dc">{i?'Wins / attempts':'Out of time'}</text>
            </g>
          </g>
          <g opacity={success} transform={`translate(0 ${20*(1-success)})`}><Desktop id={id} shift={q(t,marks[7],marks[9]+1)}/></g>
        </g>
      </g>
      <g opacity={race} transform={`translate(${cx-340} 708)`}>
        <rect width={680} height={20} rx={10} fill="#374444"/>
        <rect width={680*sec/maxTime*load} height={20} rx={10} fill={i?S.accent:'#f3f5ec'}/>
        <text x={340} y={132} fontSize={88} opacity={load} fill={i?S.accent:'#f3f5ec'}>{sec} s</text>
      </g>
    </g>;
  };
  return <svg width={1920} height={1080} textAnchor="middle" fontFamily={S.body} fontWeight={680} fill={S.ink}>
    <defs>
      <linearGradient id={id+'-sky'} x2="0" y2="1"><stop stopColor="#5396ba"/><stop offset=".49" stopColor="#ffd29a"/><stop offset="1" stopColor="#f27c5e"/></linearGradient>
      <clipPath id={id+'-view'}><rect width={760} height={410} rx={14}/></clipPath>
      <radialGradient id={id+'-back'}><stop stopColor="#284343"/><stop offset="1" stopColor="#0d1314"/></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}-back)`}/>
    <g opacity={1-q(race,0,.45)}>
      <text x={mix(960,555,limit)} y={168} fontSize={fit(title,840,76)}>{title}</text>
      <text x={1380} y={168} opacity={limit} fontSize={70} fill={S.accent}>Time limit {clock(relax<.5?+d.short:+d.long)}</text>
    </g>
    <text x={960} y={162} fontSize={79} opacity={q(race,.45,1)}>Boot time</text>
    {cell(0)}{cell(1)}
    <text x={1770} y={899} textAnchor="end" fontSize={31} fill="#c1d2ca">Demo</text>
  </svg>;
}
