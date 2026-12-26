import React from 'react';
import {useVideoConfig} from 'remotion';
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
  const t=useT(),[expand=1.1,collapse=113/30]=marks;
  const {width,height}=useVideoConfig(),compact=width<=height,tall=height>width;
  const w=compact?1080:1920,h=compact?height:1080;
  const cols=compact?Math.min(5,copies):copies,rows=Math.ceil(copies/cols);
  const pitch=Math.min(215,(w-170)/cols);
  const scale=compact&&!tall?.77:1;
  const rise=range(copies).map(i=>i?p(t,expand+(i-1)*.98/(copies-1),expand+(i-1)*.98/(copies-1)+.32):1);
  const opened=rise.filter(r=>r>=.5).length;
  const fold=q(t,collapse,collapse+.68),result=q(t,collapse+.42,collapse+.72);
  const sourceY=compact?h*.283:403;
  const destX=compact?w/2:1470,destY=compact?h*.888:sourceY;
  const stackX=compact?w/2:destX,stackY=compact?h*.52:721;
  const fit=(value:string,size:number,room:number)=>Math.min(size,room/Math.max(1,
    Array.from(value).reduce((n,c)=>n+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.68),0)));
  const duration=(amount:number)=>number(amount)+' '+unit;
  const fontSize=fit(duration(block*copies),tall?172:compact?126:182,compact?912:900);
  return <svg width={w} height={h} style={{background:ink}} fontFamily={S.body} textAnchor="middle" fontWeight={750}>
    <text x={compact?w/2:131} y={h*.117} textAnchor={compact?'middle':'start'} fill={S.muted}
      fontSize={fit(title,compact?52:56,w*.84)}>{title}</text>
    <text x={compact?w/2:131} y={sourceY} textAnchor={compact?'middle':'start'}
      fontSize={fontSize} fill={fold>.5?paper:S.accent}>{duration(block*opened)}</text>
    <g opacity={result}>
      <path d="M-42 0H42M12 -30L42 0L12 30" stroke={paper} strokeWidth={9} fill="none"
        transform={compact?`translate(540 ${h*.701}) rotate(90) scale(.7)`:'translate(1070 345)'}/>
      <text x={destX} y={destY} fill={S.accent} fontSize={fit(duration(target),compact?158:185,compact?904:578)}>{duration(target)}</text>
    </g>
    {range(copies).map(i=>{
      const row=Math.floor(i/cols),rowLength=Math.min(cols,copies-row*cols);
      const delay=i/(copies-1)*.14;
      const move=q(t,collapse+delay,collapse+delay+.52);
      const x=mix(w/2+(i%cols-(rowLength-1)/2)*pitch,stackX,move);
      const y=mix(stackY+(row-(rows-1)/2)*243*scale,stackY,move)+48*(1-rise[i]);
      const last=i===copies-1;
      const amount=last&&result>=.5?target:block;
      return <g key={i} opacity={rise[i]*(last?1:1-result)}
        transform={`translate(${x} ${y}) scale(${scale*(1+(last?.18:0)*result)})`}>
        <rect x="-72" y="-101" width="144" height="202" rx="11" fill={(!i||last&&result>.5)?S.accent:paper} stroke={ink} strokeWidth="4"/>
        <path d="M-70 -50H70M-37 -114v36M37 -114v36" stroke={ink} strokeWidth="9"/>
        <text y="43" fill={ink} fontSize={fit(String(amount),75,126)}>{amount}</text>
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
