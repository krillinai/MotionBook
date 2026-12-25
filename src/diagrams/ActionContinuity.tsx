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
