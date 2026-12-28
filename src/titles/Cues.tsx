import React from 'react';
import {useVideoConfig} from 'remotion';
import { abs, Box, useT } from '../core/ui';
import { p, q, requireTimes, textWidth } from '../../motion';
import { S } from '../core/theme';

export type ReviewItem = {
  label: string;
  at: number;
  outcome?: 'pass' | 'partial' | 'fail';
  evidence?: string;
};
export function taskState(item: ReviewItem, t: number) {
  requireTimes(item.at);
  if (!item.label.trim()) throw new RangeError('Empty checklist label');
  if (t < item.at || !item.outcome || !item.evidence?.trim()) return 'pending';
  return item.outcome;
}
const icons = {
  pass: 'M11 29 L23 41 L46 14',
  partial: 'M12 28 H44',
  fail: 'M13 13 L43 43 M43 13 L13 43',
};
export function EvidenceChecklist({
  items,
  box,
  size = 55,
}: {
  items: readonly ReviewItem[];
  box: Box;
  size?: number;
}) {
  const t = useT();
  if (!items.length || size <= 0 || box.h / items.length < size * 1.45)
    throw new RangeError('Checklist needs more room');
  requireTimes(...items.map((i) => i.at));
  return (
    <div style={abs(box)}>
      {items.map((item, i) => {
        const state = taskState(item, t),
          done = state !== 'pending',
          k = done ? p(t, item.at, item.at + 0.31) : 0;
        const color = state === 'pass' ? S.accent : state === 'partial' ? '#F6C766' : S.ink;
        if (textWidth(item.label, size) + 1.95 * size > box.w)
          throw new RangeError('Split long checklist labels');
        return (
          <div
            key={i}
            style={{
              height: box.h / items.length,
              display: 'flex',
              gap: size * 0.62,
              alignItems: 'center',
              fontSize: size,
              whiteSpace: 'nowrap',
              fontWeight: 700,
              color: done ? color : S.muted,
              transform: `translateX(${10 * Math.sin(k * Math.PI)}px)`,
            }}
          >
            <svg viewBox="0 0 56 56" width={size * 1.14} height={size * 1.14}>
              <rect
                x="2"
                y="2"
                width="52"
                height="52"
                rx="10"
                stroke={done ? color : S.line}
                strokeWidth="3"
                fill={done ? color : 'none'}
              />
              {done && (
                <path
                  d={icons[state]}
                  stroke={S.bg}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={`${k} 1`}
                  fill="none"
                />
              )}
            </svg>
            {item.label}
          </div>
        );
      })}
    </div>
  );
}

export type WordMark = { word: string; at: number };
export function splitCaption(text: string, marks: readonly WordMark[]) {
  if (!text.trim() || /[\r\n]/.test(text)) throw new Error('Expected one caption line');
  requireTimes(...marks.map((m) => m.at));
  let cursor = 0;
  const parts = marks.map(({ word, at }) => {
    // A single terminal emphasis belongs to the final word, even when the lead repeats it.
    const atChar = marks.length===1&&text.endsWith(word)?text.length-word.length:text.indexOf(word,cursor);
    if (!word.trim() || atChar < 0) throw new Error('Missing or out-of-order keyword: ' + word);
    const prefix = text.slice(cursor, atChar);
    cursor = atChar + word.length;
    return { prefix, word, at };
  });
  return { parts, tail: text.slice(cursor) };
}

// The complete line occupies the same pixels before and after the spoken accent.
export function KeywordCaption({
  text,
  marks,
  size = 51,
  y = 941,
  width = 1920,
}: {
  text: string;
  marks: readonly WordMark[];
  size?: number;
  y?: number;
  width?: number;
}) {
  const t=useT(),video=useVideoConfig();
  const {parts,tail}=splitCaption(text,marks);
  const compact=width===1920&&video.width<=video.height;
  const lower=y>720;
  if(size<=0)throw new RangeError('Caption size must be positive');
  if(compact)width=video.width;
  const room=width*(compact?.86:.9)-64;
  const units=(s:string)=>Array.from(s).reduce((n,c)=>n+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.7),0);
  const limit=compact?(lower?68:108):lower?size:Math.min(132,size*1.38);
  const largest=Math.max(1,...parts.flatMap(({word,prefix})=>[units(word),...prefix.split(/\s/).map(units)]));
  const fontSize=Math.min(limit,room/(compact?largest:Math.max(1,units(text))));
  const position=compact?(lower?{bottom:video.height*.115}:{top:'50%',transform:'translateY(-50%)'}):{top:y};
  return <div style={{position:'absolute',left:0,width,...position,display:'flex',justifyContent:'center',zIndex:50}}>
    <div style={{maxWidth:room+64,boxSizing:'border-box',background:lower?'rgba(9,12,10,.94)':'transparent',
      borderRadius:16,fontSize,fontWeight:700,lineHeight:1.43,color:lower?'#fff':'var(--mb-foreground, #fff)',padding:'5px 30px 19px',
      whiteSpace:'pre-wrap',textAlign:'center',textWrap:'balance',overflowWrap:'anywhere'}}>
      {parts.map(({prefix,word,at},i)=>{
        const stroke=q(t,at,at+.23);
        return <React.Fragment key={i}>{prefix}<span style={{display:'inline-block',position:'relative',
          color:t>=at?(lower?S.overlayAccent:S.accent):'inherit',whiteSpace:'pre'}}>
          {word}
          <span style={{position:'absolute',left:0,bottom:-Math.max(6,fontSize*.078),height:Math.max(5,fontSize*.078),width:'100%',
            borderRadius:fontSize*.04,background:S.accent,transformOrigin:'left',transform:`scaleX(${stroke})`}}/>
        </span></React.Fragment>;
      })}
      {tail}
    </div>
  </div>;
}
