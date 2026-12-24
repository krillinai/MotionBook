import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mix, p, q, textWidth} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';

export function ChapterMarker({variant, rank, total, title}: {
  variant: number; rank: number; total: number; title: string;
}) {
  const t = useT();
  const id = React.useId().replace(/:/g, '');
  const enter = p(t, 0, .38), reveal = p(t, 1.04, 1.58), settle = q(t, .86, 1.45);
  const label = String(rank).padStart(2, '0');
  const ring = variant === 3;
  const step = Math.min(186, 1440 / total);
  return <AbsoluteFill style={{background:S.bg}}>
    <svg width={1920} height={1080} fontFamily={S.body} fontWeight={800} textAnchor="middle" fill={S.ink}>
      <g opacity={enter} transform={`translate(${ring ? mix(960, 393, settle) : 960} ${ring ? 510 : mix(510, 380, settle)})`}>
        {variant === 1 ? <g fontSize={328} fontFamily={S.mono}>
          <defs><clipPath id={id}><rect x={-310} y={146-306*q(t,.17,1.02)} width={620} height={315}/></clipPath></defs>
          <text y={110} stroke={S.accent} fill="none" strokeWidth={4}>{label}</text>
          <text y={110} clipPath={`url(#${id})`} fill={S.accent}>{label}</text>
        </g> : variant === 2 ? Array.from({length:total}, (_, i) => {
          const active = rank === i+1, press = active ? q(t,.35,.57)-q(t,.63,.91) : 0;
          return <g key={i} transform={`translate(${step*(i-(total-1)/2)} ${22*press}) scale(${step/186})`} opacity={active ? 1 : 1-.6*settle}>
            <rect x={-78} y={-64-22*press} width={156} height={164} rx={18} fill={S.line}/>
            <rect x={-78} y={-80} width={156} height={156} rx={18} fill={active && t>.47 ? S.accent : S.dark}/>
            <text y={25} fontSize={76} fill={active && t>.47 ? S.onAccent : S.ink}>{i+1}</text>
          </g>;
        }) : <g transform={`scale(${1-.22*settle})`}>
          <circle r={208} fill="none" stroke={S.line} strokeWidth={26}/>
          <circle r={208} fill="none" stroke={S.accent} strokeWidth={26} pathLength={1} transform="rotate(-90)"
            strokeDasharray={`${rank / total * q(t,.06,1.13)} 1`}/>
          <text y={53} fontSize={158} fontFamily={S.mono}>{label}</text>
        </g>}
      </g>
      <g opacity={reveal} transform={`translate(${ring ? 650 : 960} ${(ring ? 552 : 746)+32*(1-reveal)})`} textAnchor={ring?'start':'middle'}>
        <text y={-123} fontSize={38} fill={S.muted}>{/\p{Script=Han}/u.test(title) ? `第 ${rank} 章 · 共 ${total} 章` : `Chapter ${rank} of ${total}`}</text>
        <text fontSize={Math.min(102,(ring ? 1090 : 1550)/textWidth(title,1))}>{title}</text>
      </g>
    </svg>
  </AbsoluteFill>;
}
