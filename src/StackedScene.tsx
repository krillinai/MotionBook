import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Preset, Spec} from './registry/catalog';
import {scenePalette} from './core/stylebook';
import {S,themeVars} from './core/theme';
import {countState} from './charts/Data';
import {q} from '../motion';

// The three comparison originals keep their own beats on a stacked stage.
export function StackedScene({preset,spec}:{preset:Preset;spec:Spec}) {
  const t=useCurrentFrame()/useVideoConfig().fps;
  const {height:h}=useVideoConfig();
  const {params:p}=preset;
  const palette=scenePalette(preset),accent=palette.accent!;
  const common={...themeVars(palette),background:S.bg,color:S.ink,fontFamily:S.body};
  if(spec.id==='ChapterMarker')return <AbsoluteFill style={common}>{spec.draw(p)}</AbsoluteFill>;
  if(spec.id==='StarGain'){
    const {count,open}=countState(t,0,+p.value,+p.roll/1000);
    const digits=String(p.value).split('.')[1]?.length??0;
    const number=String(p.prefix)+count.toLocaleString('en-US',{minimumFractionDigits:digits, maximumFractionDigits:digits});
    const size=Math.min(235,920/(String(p.prefix).length+String(p.value).length*.7+1));
    return <AbsoluteFill style={{...common,alignItems:'center',justifyContent:'center',gap:h*.045,fontWeight:700}}>
      <div style={{fontSize:62,opacity:open}}>{p.label}</div>
      <div style={{fontSize:size,color:accent,fontVariantNumeric:'tabular-nums'}}>{number}</div>
      <div style={{fontSize:68,opacity:open}}>{!!p.star&&<span style={{color:accent}}>&#9733; </span>}{p.unit}</div>
    </AbsoluteFill>;
  }
  const values=[+p.a,+p.b,100-+p.a-+p.b],labels=[p.one,p.two,p.three],pick=+p.pick-1;
  const focus=q(t,2.4,3.05),land=q(t,3.05,3.63);
  const y=p.showNotes?h*.4:h*.53,r=Math.min(h*.26,366);
  return <AbsoluteFill style={common}>
    <svg width="1080" height={h} fill={S.ink} textAnchor="middle" fontWeight="700">
      {!!p.showTitle&&<text x="540" y={h*.085} fontSize="52">{p.title}</text>}
      <g transform={`translate(540 ${y})`}>
        {values.map((v,i)=>{
          const start=values.slice(0,i).reduce((s,n)=>s+n,0);
          const angle=(start+v/2)*Math.PI/50-Math.PI/2,offset=i===pick?28*focus:0;
          const span=Math.max(0,Math.min(v,100*q(t,.15,1.57)-start)-.38);
          return <circle key={i} r={r} stroke={i===pick?accent:i===(pick+1)%3?palette.series1??S.line:palette.series2??S.muted} strokeWidth="46"
            fill="none" pathLength="100" strokeDasharray={`${span} 101`}
            transform={`translate(${offset*Math.cos(angle)} ${offset*Math.sin(angle)}) rotate(${start*3.6-90})`}/>;
        })}
        <text y="-33" fontSize="45" opacity={focus}>{labels[pick]}</text>
        <text y="100" fontSize="126" opacity={land} fill={accent}>{values[pick]}%</text>
      </g>
      {!!p.showNotes&&labels.map((label,i)=><g key={i} transform={`translate(0 ${h*(.76+i*.087)})`} opacity={q(t,.15+i*.46,.65+i*.46)} fill={i===pick?accent:S.ink} fontSize="48">
        <text x="176" textAnchor="start">{label}</text><text x="904" textAnchor="end">{values[i]}%</text>
      </g>)}
    </svg>
  </AbsoluteFill>;
}
