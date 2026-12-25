import React from 'react';
import type {Params} from '../registry/catalog';
import {mix,p,q,quintic,requireTimes,textWidth} from '../../motion';
import {useT} from '../core/ui';
import {S} from '../core/theme';

type Props = {data:Params;marks?:number[]};
const paper='#f6f5ed', ink='#192620', red=S.muted, coral='#ff8777';
const fit=(s:string,size:number,w:number)=>Math.min(size,w/textWidth(s,1));
const number=(v:number)=>v.toLocaleString('en-US');

function beats(marks:number[],gaps:number[]){
  requireTimes(...marks);
  if(marks.length!==gaps.length||marks.some((v,i)=>v-(marks[i-1]??0)<gaps[i]-1e-6))throw Error('Provide every timing mark and leave enough time for each move to settle.');
  return marks;
}

export function MoveToGrid({data:d,marks=[.6,1.6,3.2,4.6,5.8,7.4]}:Props){
  const t=useT(),[mark,move,pull,expand,first,second]=beats(marks,[0,.7,1.1,1.1,1,1]);
  const drag=q(t,move,move+1),shrink=quintic(t,pull,pull+1),unfold=q(t,expand,expand+.85);
  const total=+d.total,cols=Math.ceil(Math.sqrt(total*1.25)),rows=Math.ceil(total/cols);
  const step=Math.min(142,812/cols,640/rows),size=step*.76;
  const cell=(i:number)=>[1324+(i%cols-(cols-1)/2)*step,490+(Math.floor(i/cols)-(rows-1)/2)*step];
  const anchor=Math.min(total-1,Math.floor(rows/2)*cols+Math.floor(cols/2)),[ax,ay]=cell(anchor);
  const x=mix(mix(600,1324,drag),ax,shrink),y=mix(588-44*Math.sin(drag*Math.PI),ay,shrink);
  // Follow the moving row, then release the camera before opening the grid.
  const follow=q(t,0,mark+.42)*(1-shrink);
  const zoom=1+.075*follow;
  const pan=(960-x)*follow*.21;
  const camera=`matrix(${zoom} 0 0 ${zoom} ${960*(1-zoom)+pan} ${540*(1-zoom)})`;
  const landed=p(t,move+1,move+1.28);
  const phase=t>=second?2:t>=first?1:0,errors=phase===1?+d.errorsA:+d.errorsB;
  const active=phase===2?q(t,second,second+.55):phase===1?q(t,first,first+.55):0;
  return <svg width="1920" height="1080" fontFamily={S.body} fontWeight={650} fill={S.ink}>
    <g transform={camera}>
      <g opacity={1-q(t,pull,pull+.56)}>
        <rect x={194} y={156} width={1532} height={666} rx={24} fill={S.windowBody}/>
        <g fill={S.ink}>
          <text x={290} y={296} fontSize={68}>{d.title}</text><text x={1620} y={294} fontSize={32} textAnchor="end">Demo</text>
          <path d="M290 348H1620 M960 402V732" stroke={S.line} strokeWidth={3}/>
          {[d.left,d.right].map((title,i)=><g key={i} transform={`translate(${600+724*i} 0)`}>
            <text y={454} fontSize={48} textAnchor="middle" fill={S.muted}>{title}</text>
            <rect x={-269} y={532} width={538} height={112} fill="none" rx={12} stroke={S.line} strokeDasharray="12 10" strokeWidth={3}/>
          </g>)}
        </g>
        <g fill="none" stroke={red} strokeWidth={9} strokeLinecap="round" opacity={1-q(t,move+.12,move+.68)}>
          <path d="M744 511 C439 458 270 566 366 639 S856 678 861 589 Q858 526 689 506" pathLength={1} strokeDasharray={1} strokeDashoffset={1-q(t,mark,mark+.36)}/>
          <path d="M818 638 Q1040 751 1215 661 M1153 651 L1215 661 1180 713" pathLength={1} strokeDasharray={1} strokeDashoffset={1-q(t,mark+.28,mark+.7)}/>
        </g>
        <g opacity={landed} transform={`translate(${1646+22*(1-landed)} 588)`}>
          <rect x={-30} y={-30} width={60} height={60} rx={14} fill={S.accent}/>
          <polyline points="-15,1 -5,12 16,-12" fill="none" stroke={ink} strokeWidth={7} strokeLinecap="round"/>
        </g>
      </g>
      {unfold<1&&<g transform={`translate(${x} ${y}) rotate(${-4*Math.sin(drag*Math.PI)})`}>
        <rect x={-mix(264,size/2,shrink)} y={-mix(52,size/2,shrink)} width={mix(528,size,shrink)} height={mix(104,size,shrink)} rx={mix(10,2,shrink)} fill={S.accent}/>
        <text textAnchor="middle" y={18} fill={ink} opacity={1-q(t,pull,pull+.4)} fontSize={fit(String(d.item),51,475)}>{d.item}</text>
      </g>}
      {unfold>0&&Array.from({length:total},(_,i)=>{
        const [cx,cy]=cell(i),bad=i>=total-errors;
        return <rect key={i} x={mix(ax,cx,unfold)-size/2} y={mix(ay,cy,unfold)-size/2} width={size} height={size} rx={Math.min(4,size*.12)}
          fill={phase?(bad?coral:S.accent):'#a6b6ae'} opacity={phase?mix(.5,bad||!errors?1:.5,active):.5*unfold}/>;
      })}
    </g>
    <g opacity={q(t,pull+.57,pull+.96)}>
      <text x={135} y={258} fontSize={fit(String(d.scope),56,745)}>{d.scope}</text>
      <text x={135} y={465} fontSize={157} fontWeight={800} opacity={q(t,expand+.52,expand+.88)}>{number(total)}<tspan fontSize={58}> edits</tspan></text>
      <text x={1324} y={873} textAnchor="middle" fontSize={32} fill={S.muted} opacity={unfold}>One square per edit</text>
      {[first,second].map((at,i)=>{
        const label=String(i?d.b:d.a),n=+(i?d.errorsB:d.errorsA);
        return <g key={i} opacity={p(t,at,at+.4)} transform={`translate(135 ${635+120*i})`}>
          <text fontSize={fit(label,52,355)}>{label}</text>
          <text x={737} textAnchor="end" fontSize={fit(`${n} missed`,49,355)} fill={n?coral:S.accent}>{n?`${number(n)} missed`:'All correct'}</text>
        </g>;
      })}
    </g>
  </svg>;
}

export function RequestFork({data:d,marks=[.55,1.6,2.65,4.4,6.4]}:Props){
  const t=useT(),[trigger,notice,turn,regular,caution]=beats(marks,[0,.75,.65,1.25,1.3]);
  const stop=q(t,trigger,trigger+.71),fork=q(t,turn,turn+1.18),pass=q(t,regular,regular+1.25);
  const node=(x:number,y:number,label:string,visible:number,lit:number)=><g opacity={visible} transform={`translate(${x} ${y})`}>
    <rect x={-215} y={-89} width={430} height={178} rx={20} fill={S.dark}/>
    <text y={18} textAnchor="middle" fill={S.ink} fontSize={fit(label,61,376)}>{label}</text>
    <circle cx={186} cy={-62} r={30} fill={S.accent} opacity={lit}/>
    <path d="M173 -62l10 10 17-20" fill="none" stroke={ink} strokeWidth={6} opacity={lit}/>
  </g>;
  // The request travels intact. The notification is not a third destination.
  const message=(label:string,x:number,y:number,fill:string)=> <g transform={`translate(${x} ${y})`}>
    <rect x={-210} y={-58} width={420} height={116} rx={58} fill={fill}/>
    <text y={16} textAnchor="middle" fontSize={fit(label,46,370)} fill={ink}>{label}</text>
  </g>;
  return <svg width="1920" height="1080" fill={S.ink} fontFamily={S.body} fontWeight={650}>
    <text x={132} y={163} fontSize={66}>{d.title}</text>
    <text x={1778} y={157} fontSize={33} fill={S.muted} textAnchor="end">Example</text>
    <path d="M132 221H1780" stroke={S.line} strokeWidth={2}/>
    <path d="M190 408H1360" stroke="#576962" strokeDasharray="14 12" strokeWidth={6}/>
    <path d="M190 408H710 C950 408 805 728 1045 728H1360" fill="none" stroke={S.accent} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1-(stop*.39+fork*.61)}/>
    <path d="M190 408H1360" stroke={paper} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1-pass}/>
    {node(1560,408,String(d.normal),1,pass)}
    {node(1560,728,String(d.alt),p(t,turn,turn+.5),fork)}
    <g opacity={p(t,notice,notice+.42)*(1-q(t,regular-.4,regular))}>
      <path d="M917 378v60" stroke={coral} strokeWidth={9} strokeLinecap="round"/>
      <text x={917} y={315} fontSize={42} textAnchor="middle" fill={coral}>{d.notice}</text>
    </g>
    {message(String(d.special),365+300*stop+443*fork,408+320*fork*fork*(3-2*fork),S.accent)}
    <g opacity={p(t,regular,regular+.35)}>{message(String(d.common),365+743*pass,408,paper)}</g>
    <text x={132} y={888} fill={coral} fontSize={39} opacity={p(t,caution,caution+.32)}>{d.caution}</text>
  </svg>;
}
