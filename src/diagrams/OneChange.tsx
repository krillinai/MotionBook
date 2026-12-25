import React from 'react';
import {AbsoluteFill} from 'remotion';
import {S} from '../core/theme';
import {q,requireTimes,textWidth} from '../../motion';
import {useT} from '../core/ui';
import type {Params} from '../registry/catalog';

// Keep the baseline visible while the viewer predicts the second outcome.
export function OneChange({data,marks=[]}:{data:Params;marks?:number[]}) {
  const t=useT();
  const [change,reveal]=marks.length?marks:[2.2,5.6];
  requireTimes(change,reveal);
  if(marks.length && (marks.length!==2 || reveal-change<1)) throw Error('Provide two timing marks at least one second apart for the change and reveal.');
  const ink=S.ink,paper=S.bg,delta=q(t,change,change+.4),answer=q(t,reveal,reveal+.42);
  function label(key:string,x:number,y:number,size:number,w:number,anchor:'start'|'middle'='middle') {
    const s=String(data[key]);
    return <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={Math.min(size,w/textWidth(s,1))} fontWeight={800} fill={key==='result'?S.onAccent:key==='why'?S.muted:ink}>{s}</text>;
  }
  return <AbsoluteFill style={{background:paper,fontFamily:S.body}}>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080">
      {data.context!==0 && <>{label('fixed',960,115,42,1540)}{label('question',960,239,94,1630)}</>}
      {['before','after'].map((key,k)=><g key={key} transform={`translate(0 ${420+k*248+(data.context===0?110*(1-delta):0)})`} opacity={k?delta:1-.42*delta}>
        {label(key,552,0,90,724)}
        <path d="M965 0H1110M1075 -32L1110 0L1075 32" fill="none" stroke={S.muted} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
        {k===0?label('original',1450,0,98,510):<>
          <text x="1450" y="30" fontSize="102" textAnchor="middle" fontWeight="900" fill={ink} opacity={1-answer}>?</text>
          <g opacity={answer} transform={`translate(0 ${22*(1-answer)})`}>
            <rect x="1170" y="-84" width="560" height="168" rx="24" fill={S.accent}/>
            {label('result',1450,0,98,510)}
          </g></>}
      </g>)}
      {data.explain!==0 && <g opacity={answer}>{label('why',960,877,46,1580)}</g>}
    </svg>
  </AbsoluteFill>;
}
