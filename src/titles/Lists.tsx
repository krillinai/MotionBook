import React, { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { clamp, mix, p, q, quintic, requireTimes, springAt, textWidth } from '../../motion';
import { S } from '../core/theme';
import { packaging } from '../core/Packaging';
import { center, MacWindow, textBase, useT } from '../core/ui';

type Brand = { name: string; logo: ReactNode };
export function LogoGroups({
  groups,
  active,
  at = 0,
  groupAt = 2.15,
  focusAt = 3.55,
}: {
  groups: readonly { label: string; items: readonly Brand[] }[];
  active: number;
  at?: number;
  groupAt?: number;
  focusAt?: number;
}) {
  const t = useT();
  requireTimes(at, groupAt, focusAt);
  const n = groups.reduce((a, g) => a + g.items.length, 0);
  const withLogos = groups.some(group=>group.items.some(item=>item.logo!=null));
  if (!groups[active] || groups.some((g) => !g.items.length) || n > 6)
    throw new RangeError('Use 1–6 logos in non-empty groups');
  const w = Math.min(330, (1630 - 44 * (groups.length - 1)) / n),
    focus = q(t, focusAt, focusAt + 0.45);
  let index = 0;
  return (
    <AbsoluteFill style={{ ...center, flexDirection: 'row', gap: 44 }}>
      {groups.map((group, i) => {
        const selected = i === active,
          e = p(t, groupAt + i * 0.14, groupAt + i * 0.14 + 0.38);
        return (
          <div
            key={i}
            style={{
              position: 'relative',
              height: withLogos ? 404 : 248,
              display: 'flex',
              alignItems: 'center',
              opacity: selected ? 1 : 1 - 0.52 * focus,
              transform: `translateY(${-22 * focus * Number(selected)}px)`,
            }}
          >
            <AbsoluteFill
              style={{
                borderRadius: packaging.radius.card,
                background: S.windowBody,
                opacity: e,
                boxShadow: S.shadow,
                outline: selected
                  ? `3px solid color-mix(in srgb,${S.accent} ${focus * 85}%,transparent)`
                  : 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -42,
                left: 28,
                background: selected ? S.accent : S.dark,
                color: selected ? S.onAccent : S.ink,
                padding: '16px 32px',
                borderRadius: packaging.radius.number,
                ...textBase(Math.min(46,(w*group.items.length-112)/textWidth(group.label,1))),
                opacity: e,
                transform: `translateY(${24 * (1 - e)}px)`,
              }}
            >
              {group.label}
            </div>
            {group.items.map((item, j) => {
              const a = at + 0.08 + index++ * 0.12,
                u = springAt(t, a, 0.54);
              return (
                <div
                  key={j}
                  style={{
                    width: w,
                    display: 'grid',
                    justifyItems: 'center',
                    gap: 20,
                    transform: `scale(${0.72 + 0.28 * u}) translateY(${(1 - u) * 50}px)`,
                    opacity: clamp(u * 1.7),
                  }}
                >
                  {withLogos && <div style={{ ...center, width: w * 0.57, height: w * 0.57 }}>{item.logo}</div>}
                  <div style={{...textBase(Math.min(withLogos?43:76, (w * 0.86) / Math.max(1, textWidth(item.name, 1)))),color:selected && focus>.5?S.accent:S.ink}}>
                    {item.name}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

type Score = { name: string; value: number };
export function orderScores(rows: readonly Score[], ascending = false) {
  if (
    rows.length < 2 ||
    rows.length > 10 ||
    rows.some((r) => !Number.isFinite(r.value) || !r.name.trim())
  )
    throw new RangeError('Expected 2–10 named, finite scores');
  return [...rows].sort((a, b) => (a.value - b.value) * (ascending ? 1 : -1));
}
export function rankState(t: number, index: number, count: number, step = 0.62, pause = 0.5) {
  if (!Number.isFinite(step) || step <= 0 || !Number.isFinite(pause) || pause < 0)
    throw new RangeError('Invalid reveal timing');
  const a = 0.2 + (count - 1 - index) * step + (index === 0 ? pause : 0);
  const start = a + (index === 0 ? 0.25 : 0.22);
  return { flip: quintic(t, a, a + 0.31), roll: p(t, start, start + 0.95) };
}
export function RankReveal({
  rows,
  at = 0,
  step,
  pause,
  ascending = false,
  unit = '',
  decimals = 0,
  caption,
}: {
  rows: readonly Score[];
  at?: number;
  step?: number;
  pause?: number;
  ascending?: boolean;
  unit?: string;
  decimals?: number;
  caption?: string;
}) {
  const t = useT() - at,
    sorted = orderScores(rows, ascending);
  const h = Math.min(199, 810 / rows.length),
    font = Math.min(79, h * 0.48);
  return (
    <AbsoluteFill style={{ ...center, flexDirection: 'column', gap: 8 }}>
      {sorted.map((row, i) => {
        const { flip: e, roll } = rankState(t, i, sorted.length, step, pause);
        const value = (row.value * roll).toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
        return (
          <div
            key={i}
            style={{
              width: 1360,
              height: h,
              borderRadius: packaging.radius.card,
              background: S.windowBar,
              perspective: 1200,
            }}
          >
            <div
              style={{
                ...center,
                boxSizing: 'border-box',
                padding: '0 66px',
                gap: 42,
                width: '100%',
                height: '100%',
                borderRadius: packaging.radius.card,
                background: i ? S.windowBody : S.dark,
                opacity: clamp(2 * e),
                transform: `rotateX(${(1 - e) * -104}deg) scale(${i ? 1 : 1 + 0.055 * e})`,
                transformOrigin: 'center bottom',
                ...textBase(font),
              }}
            >
              <span style={{ color: i ? S.muted : S.accent, fontFamily: S.mono }}>{i + 1}</span>
              <span style={{ fontSize: Math.min(font, 680 / Math.max(textWidth(row.name, 1), 1)) }}>
                {row.name}
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontVariantNumeric: 'tabular-nums',
                  color: i ? S.ink : S.accent,
                }}
              >
                {value}
                {unit}
              </span>
            </div>
          </div>
        );
      })}
      {caption && <div style={{ marginTop: 42, color: S.muted, ...textBase(34, 600) }}>{caption}</div>}
    </AbsoluteFill>
  );
}

// All points are local to the window. The inter-row path returns to the first column.
export function StepChain({
  steps,
  title,
  at = 0,
  step = 0.72,
}: {
  steps: readonly string[];
  title: string;
  at?: number;
  step?: number;
}) {
  const t = useT() - at,
    enter = p(t, 0, 0.32);
  if (steps.length < 2 || steps.length > 9 || !(step > 0))
    throw new RangeError('Expected 2–9 steps and positive spacing');
  const cols = Math.min(steps.length, 3),
    rows = Math.ceil(steps.length / cols),
    h = rows * 226 + 122;
  const x = (i: number) => 840 + ((i % cols) - (cols - 1) / 2) * 498,
    y = (i: number) => 125 + 226 * Math.floor(i / cols);
  const font = Math.min(72, 365 / Math.max(1, ...steps.map((s) => textWidth(s, 1))));
  return (
    <MacWindow
      title={title}
      bar={70}
      box={{ x: 120, y: 540 - h / 2, w: 1680, h }}
      style={{ opacity: enter, transform: `translateY(${(1 - enter) * 55}px)` }}
    >
      <svg width={1680} height={h - 70} style={{ position: 'absolute' }}>
        {steps.slice(1).map((_, i) => {
          const line = !(i % cols === cols - 1),
            a = 0.3 + (i + (line ? 0.35 : 0.2)) * step,
            u = q(t, a, a + step * (line ? 0.75 : 0.63));
          const d = line
            ? `M${x(i) + 200},${y(i)} h98`
            : `M${x(i) + 200},${y(i)} h30 a56 56 0 0 1 0 112 H110 a57 57 0 0 0 0 114 H${x(i + 1) - 200}`;
          return (
            <g key={i} stroke={S.muted} fill="none" strokeWidth={4} strokeLinecap="round">
              <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} />
              <path
                d={`M${x(i + 1) - 218},${y(i + 1) - 12} l18 12 -18 12`}
                opacity={clamp((u - 0.93) * 15)}
              />
            </g>
          );
        })}
      </svg>
      {steps.map((s, i) => {
        const a = 0.28 + i * step,
          u = p(t, a, a + 0.31);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x(i) - 200,
              top: y(i) - 60,
              width: 400,
              height: 120,
              ...center,
              ...textBase(font),
              opacity: u,
              transform: `translateY(${24 * (1 - u)}px)`,
              color: i === steps.length - 1 ? S.accent : S.ink,
            }}
          >
            {s}
          </div>
        );
      })}
    </MacWindow>
  );
}
