import React from 'react';
import { AbsoluteFill } from 'remotion';
import { p, q, textWidth } from '../../motion';
import { S } from '../core/theme';
import { textBase, useT } from '../core/ui';

type LoopProps = {
  title: string;
  input: string;
  output: string;
  revision: string;
  result: string;
  takeaway: string;
  marks?: number[];
};

// The same two endpoints survive the shift from a pipeline to a feedback loop.
export function FeedbackLoop({ title, input, output, revision, result, takeaway, marks = [] }: LoopProps) {
  const t = useT();
  const [write = 0.55, check = 1.3, edit = 2.1, improve = 3, repeat = 4.2, finish = 5.7] = marks;
  const show = (at: number) => p(t, at, at + 0.48);
  const cycle = q(t, improve, improve + 1.1);
  const position = q(t, write, write + 0.55);
  const revised = q(t, edit, edit + 0.32);
  const again = q(t, repeat, repeat + 1.1);
  const closing = takeaway ? show(finish) : 0;
  const ink = S.ink;
  const loop = 'M1510 567 V670 Q1510 762 1418 762 H502 Q410 762 410 670 V567';
  return (
    <AbsoluteFill style={{ background: S.bg, color: ink }}>
      <AbsoluteFill style={{ opacity: 1 - closing, transform: `translateY(${-100 * closing}px)` }}>
        <div style={{position:'absolute',top:170,width:'100%',textAlign:'center',...textBase(Math.min(100,1560/textWidth(title,1)),820)}}>{title}</div>
        <svg width={1920} height={1080} style={{ position: 'absolute' }}>
          <path d="M660 482 H1260" stroke={S.line} strokeWidth={4} opacity={position}/>
          <path d="M660 482 H1260" stroke={ink} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-q(t,check,check+0.45)}/>
          <path d="M1218 462 l24 20 -24 20" fill="none" stroke={ink} strokeWidth={6} opacity={show(check)}/>
          <path d={loop} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-cycle} stroke={S.accent} strokeWidth={8}/>
          <path d="M390 608 l20 -25 20 25" stroke={S.accent} strokeWidth={7} fill="none" opacity={q(t,improve+0.93,improve+1.1)}/>
          <path d={`M660 482 h${600*again}`} stroke={S.accent} strokeWidth={8}/>
          <circle cx={660+600*again} cy={482} r={15} fill={S.accent} opacity={show(repeat)}/>
        </svg>
        {[input, t < edit ? output : revision].map((s, i) => (
          <div key={i} style={{ position: 'absolute', top: 397, left: i ? 1260 : 160+550*(1-position), width: 500, height: 170,
            display: 'grid', placeItems: 'center', borderRadius: 18, background: (i ? t >= edit && t < repeat : t >= repeat) ? S.accent : S.dark,
            color: (i ? t >= edit && t < repeat : t >= repeat) ? S.onAccent : S.ink, ...textBase(Math.min(65,432/textWidth(s,1)), 780),
            opacity: show(i ? check : 0), transform: `translateY(${28*(1-show(i ? check : 0))}px) scale(${i ? 1+0.07*Math.sin(revised*Math.PI) : 1+0.42*(1-position)})` }}>
            {s}
          </div>
        ))}
        <div style={{position:'absolute',left:660,top:600,width:600,textAlign:'center',opacity:show(improve),...textBase(54,740)}}>{result}</div>
      </AbsoluteFill>
      <div style={{position:'absolute',left:120,top:375,opacity:closing,...textBase(Math.min(152,1650/textWidth(takeaway,1)),850)}}>
        {takeaway}
        <div style={{height:14,marginTop:32,background:S.accent,width:`${100*q(t,finish+0.2,finish+1.3)}%`}}/>
      </div>
    </AbsoluteFill>
  );
}
