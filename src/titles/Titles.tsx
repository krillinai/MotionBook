import React, { ReactNode } from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { clamp, mix, p, q, quintic, requireTimes, springAt, textWidth, typed } from '../../motion';
import { center, MacWindow, textBase, useT } from '../core/ui';
import { S } from '../core/theme';
import { ProjectTag, focusNote, packaging } from '../core/Packaging';

export function DockTitle({
  label,
  number,
  icon,
  at = 0.05,
  fly = 1.2,
  out = 1e9,
}: {
  label: string;
  number: number;
  icon?: ReactNode;
  at?: number;
  fly?: number;
  out?: number;
}) {
  const t = useT();
  const {width,height}=useVideoConfig();
  requireTimes(at, fly, out);
  const w = packaging.tag.width + packaging.tag.gap + 34 + (icon ? 58 + packaging.tag.gap : 0) + textWidth(label, 40) * 1.03;
  const intro = p(t,at,at+.38);
  const dock = q(t,fly,fly+.55);
  const leave = q(t,out,out+.32);
  if(width<=height || w>960){
    const portrait=height>width, side=width<=height?62:70, top=portrait?128:62;
    const tagWidth=Math.min(width-2*side,Math.max(260,w+36));
    const zoom=mix(Math.min(2.1,(width-2*side)/tagWidth),1,dock);
    return <ProjectTag rank={number} style={{
      position:'absolute',left:mix(width/2,side,dock),top:mix(height*.46,top,dock)+68*(1-intro)-50*leave,
      width:tagWidth,height:'auto',minHeight:packaging.tag.height,alignItems:'stretch',
      transformOrigin:'top left',transform:`translate(${-50*(1-dock)*zoom}%,${-50*(1-dock)*zoom}%) scale(${zoom})`,
      opacity:intro*(1-leave),zIndex:60,boxShadow:S.capsuleShadow,whiteSpace:'normal',
    }}>
      {icon&&<span style={{...center,flex:'0 0 58px'}}>{icon}</span>}
      <span style={{alignSelf:'center',fontSize:42,lineHeight:1.15,paddingBlock:18,overflowWrap:'anywhere',textWrap:'balance'}}>{label}</span>
    </ProjectTag>;
  }
  const scale = mix(Math.min(2,1620/w),1,dock);
  return (
    <ProjectTag rank={number}
      style={{
        position: 'absolute',
        left: mix(960,70+w/2,dock),
        top: mix(470,46+packaging.tag.height/2,dock)+68*(1-intro)-50*leave,
        minWidth: w,
        width: 'max-content',
        boxShadow: S.capsuleShadow,
        transform: `translate(-50%,-50%) scale(${scale})`,
        opacity: intro*(1-leave),
        zIndex: 60,
        ...textBase(40),
      }}
    >
      {icon && <span style={{ ...center, width: 58, height: 58 }}>{icon}</span>}
      {label}
    </ProjectTag>
  );
}

type Phrase = { lead: string; keyword: string; at?: number };
function phraseSize(lead: string, keyword: string, limit: number) {
  const width = textWidth(lead + keyword, 1);
  if (!keyword.trim() || width > 20) throw new RangeError('Use a short keyword phrase');
  return Math.min(limit, 1420 / width);
}
export function KeywordReveal({ lead, keyword, at = 0 }: Phrase) {
  const t = useT() - at,
    size = phraseSize(lead, keyword, 154),
    h = size * 2.03;
  const grow = quintic(t, 0.56, 1.04),
    w = mix(h, textWidth(lead + keyword, size) + size * 1.65, grow);
  const chars = Array.from(lead + keyword);
  return (
    <AbsoluteFill style={center}>
      <div
        style={{
          ...center,
          width: w,
          height: h,
          background: S.dark,
          ...focusNote,
          overflow: 'hidden',
          boxShadow: S.capsuleShadow,
          transform: `scale(${springAt(t, 0.04, 0.7)})`,
          ...textBase(size),
        }}
      >
        {chars.map((ch, i) => {
          const a = 1 + (0.42 * i) / chars.length;
          return (
            <span
              key={i}
              style={{
                whiteSpace: 'pre',
                color: i < Array.from(lead).length ? S.ink : S.accent,
                opacity: q(t, a, a + 0.1),
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

export function ChapterWindow({
  lead,
  keyword,
  children,
  at = 0,
  expand = 1.25,
}: { children: ReactNode; expand?: number } & Phrase) {
  const t = useT() - at,
    size = phraseSize(lead, keyword, 112),
    h = 218;
  requireTimes(0.5, expand);
  const {width,height}=useVideoConfig(),compact=width<=height;
  if(compact){
    const open=quintic(t,expand,expand+.66);
    return <AbsoluteFill style={center}>
      <div style={{position:'relative',width:960,height:540,borderRadius:22,overflow:'hidden',opacity:open,transform:`scale(${.5+.5*open})`}}>{children}</div>
      <div style={{position:'absolute',width:920,fontSize:72,textAlign:'center',fontWeight:800,background:S.dark,
        padding:32,overflowWrap:'anywhere',opacity:q(t,.2,.6),transform:`translateY(${open*340}px) scale(${1-.35*open})`}}>
        {lead}<span style={{color:S.accent}}>{keyword}</span>
      </div>
    </AbsoluteFill>;
  }
  const u = quintic(t, expand, expand + 0.66),
    w = mix(h, textWidth(lead + keyword, size) + 190, quintic(t, 0.12, 0.52));
  return (
    <AbsoluteFill style={center}>
      <div
        style={{
          position: 'relative',
          ...center,
          background: S.dark,
          boxShadow: S.shadow,
          width: mix(w, 1440, u),
          height: mix(h, 810, u),
          borderRadius: mix(packaging.radius.card, 28, u),
          overflow: 'hidden',
          transform: `scale(${springAt(t, 0, 0.48)})`,
        }}
      >
        <div style={{ position: 'absolute', width: 1440, height: 810, opacity: q(u, 0.03, 0.46) }}>
          {children}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          ...textBase(size),
          opacity: q(t, 0.37, 0.62),
          padding: '24px 68px',
          ...focusNote,
          background: S.dark,
          boxShadow: u > 0.8 ? S.capsuleShadow : undefined,
          transform: `translateY(${390 * u}px) scale(${mix(1, 0.55, u)})`,
        }}
      >
        {lead}
        <span style={{ color: S.accent }}>{keyword}</span>
      </div>
    </AbsoluteFill>
  );
}

type LogLine = { at: number; text: string };
export function TerminalRun({
  command,
  lines,
  result,
  at = 0,
  run = 1.08,
  focus = 3.1,
  title = 'Terminal',
}: {
  command: string;
  lines: readonly LogLine[];
  result: LogLine;
  at?: number;
  run?: number;
  focus?: number;
  title?: string;
}) {
  const t = useT() - at;
  requireTimes(0, run, ...lines.map((l) => l.at), result.at, focus);
  const start = p(t, 0, 0.36),
    z = quintic(t, focus, focus + 0.5);
  const rows = [{ at: 0, text: '$ ' + typed(command, t, 0.14, run) }, ...lines, result];
  const shift = rows.slice(8).reduce((s, l) => s + p(t, l.at, l.at + 0.2), 0);
  const lastY = 275 + Math.min(rows.length - 1, 7) * 72;
  const font = Math.min(
    43,
    1390 / Math.max(1, ...rows.map((row) => textWidth(row.text, 1)), textWidth('$ ' + command + '▍', 1)),
  );
  const width = Math.max(1, textWidth(result.text, font) * 1.06),
    zoom = Math.min(1.64, 1580 / width);
  const dx = clamp(750 - (width * zoom) / 2, -40, 260);
  return (
    <AbsoluteFill
      style={{
        opacity: start,
        transformOrigin: `210px ${lastY}px`,
        transform: `translate(${dx * z}px,${(1 - start) * 70 + (640 - lastY) * z}px) scale(${mix(1, zoom, z)})`,
      }}
    >
      <MacWindow title={title} bar={70} box={{ x: 150, y: 160, w: 1620, h: 795 }}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 60, top: 22 - shift * 72 }}>
            {rows.map((line, i) => {
              const u = p(t, line.at, line.at + 0.25),
                final = i === rows.length - 1;
              return (
                <div
                  key={i}
                  style={{
                    ...textBase(font, 600, S.mono),
                    whiteSpace: 'pre',
                    height: 72,
                    color: final ? S.accent : i ? S.muted : S.ink,
                    opacity: u * (final ? 1 : 1 - 0.76 * z),
                    transform: `translateX(${20 * (1 - u)}px)`,
                  }}
                >
                  {line.text}
                  {i === 0 && t < run ? '▍' : ''}
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </MacWindow>
    </AbsoluteFill>
  );
}
