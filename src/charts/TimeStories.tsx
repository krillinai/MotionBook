import React from 'react';
import { mix, p, q, textWidth } from '../../motion';
import { S } from '../core/theme';
import { useT } from '../core/ui';

const ink = S.bg, paper = S.ink;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const number = (n: number) => n.toLocaleString('en-US');
type Timing = { title: string; unit: string; marks?: number[] };

function label(value: string, x: number, y: number, size: number, width: number,
  fill = ink, opacity = 1, anchor: 'start' | 'middle' | 'end' = 'start') {
  return <text x={x} y={y} fontWeight={780} fontFamily={S.body} textAnchor={anchor}
    fontSize={Math.min(size, width / textWidth(value, 1))} fill={fill} opacity={opacity}>{value}</text>;
}

// Each calendar represents one block, so the peak always matches their sum.
export function TimeFold({ title, unit, block, copies, target, marks = [] }:
  Timing & { block: number; copies: number; target: number }) {
  const t = useT(), [expand = 1.1, collapse = 113 / 30] = marks;
  const spread = q(t, expand, expand + 1.12), fold = q(t, collapse, collapse + .64);
  const amount = Math.round(mix(block, block * copies, spread));
  const size = Math.min(212, 855 / textWidth(`${number(block * copies)} ${unit}`, 1));
  return <svg width={1920} height={1080} style={{background: ink}}>
    {label(title, 138, 148, 48, 1630, S.muted)}
    {label(`${number(amount)} ${unit}`, 122, 408, size, 855, fold > .5 ? paper : S.accent)}
    <g opacity={fold} transform={`translate(${80 * (1 - fold)} 0)`}>
      {label('→', 1040, 363, 110, 180, paper)}
      {label(`${number(target)} ${unit}`, 1290, 415, 216, 490, S.accent)}
    </g>
    <path d="M148 679H1433m-54 -54 54 54 -54 54" fill="none" stroke={S.muted} strokeWidth={7} opacity={fold}/>
    {range(copies).map(i => {
      const offset = i / (copies - 1);
      const start = expand + (i - 1) * .918 / (copies - 1);
      const rise = i ? p(t, start, start + .48) : 1;
      const at = collapse + offset * .162, u = q(t, at, at + .52);
      const x = mix(216 + offset * 1485, 1570, u);
      const y = 675 + 90 * (1 - rise) - 66 * Math.sin(u * Math.PI);
      return <g key={i} opacity={rise} transform={`translate(${x} ${y}) scale(${1 + .25 * u})`}>
        <rect x={-72} y={-101} width={144} height={202} rx={11} fill={u > .65 || !i ? S.accent : paper} stroke={ink} strokeWidth={4}/>
        <path d="M-70 -50H70M-37 -114v36M37 -114v36" stroke={ink} strokeWidth={9}/>
        {label(String(u > .65 ? target : block), 0, 40, u > .65 ? 86 : 64, 122, ink, 1, 'middle')}
      </g>;
    })}
  </svg>;
}

type ParallelProps = Timing & {
  action: string; groups: number; duration: number; elapsed: number; subject: string;
};
export function ParallelClock({ title, unit, action, groups, duration, elapsed, subject, marks = [] }: ParallelProps) {
  const t = useT(), [period = 50 / 30, expand = 89 / 30, focus = 154 / 30, result = 181 / 30] = marks;
  const ruler = q(t, period, period + .6), multi = q(t, expand, expand + .66);
  const day = q(t, focus, focus + .6), reveal = q(t, result, result + .55);
  const fraction=elapsed/duration;
  const durationLabel=(n:number)=>`${n} ${/^days?$/.test(unit)?n===1?'day':'days':unit}`;
  const progress=day*fraction;
  const circumference=2*Math.PI*212;
  return <svg width={1920} height={1080} style={{background:ink}}>
    {label(title,160,234,52,900,S.muted)}
    {label(`${action} ${durationLabel(duration)}`,154,420,112,900,paper,ruler)}
    {label(`${number(groups)} parallel runs`,160,559,76,900,paper,multi)}
    <g transform={`translate(1420 495)`}>
      <circle r={212} fill="none" stroke={S.dark} strokeWidth={32}/>
      <circle r={212} fill="none" stroke={S.accent} strokeWidth={32} strokeDasharray={`${circumference*progress} ${circumference}`} transform="rotate(-90)"/>
      {label(subject,0,24,80,320,paper,1-day,'middle')}
      {label(`${elapsed} / ${duration}`,0,24,83,355,S.accent,day,'middle')}
      {range(3).map(i=><circle key={i} r={248+i*30} fill="none" stroke={S.line} strokeWidth={5}
        opacity={q(t,expand+.12*i,expand+.12*i+.5)*(1-day)}/>)}
    </g>
    <g transform={`translate(0 ${30*(1-reveal)})`}>
      {label(`Elapsed: ${durationLabel(elapsed)}`,154,766,117,950,S.accent,reveal)}
    </g>
  </svg>;
}
