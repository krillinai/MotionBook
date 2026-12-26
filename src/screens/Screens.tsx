import React, { ReactNode } from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import { abs, between, Box, Media, textBase, useT } from '../core/ui';
import { clamp, mix, p, q, quintic, requireTimes, springAt, textWidth } from '../../motion';
import { S } from '../core/theme';

export function cropPose(source: { w: number; h: number }, target: Box, box: Box, u: number) {
  u = clamp(u);
  if (
    ![source.w, source.h, target.w, target.h, box.w, box.h].every(
      (x) => Number.isFinite(x) && x > 0,
    ) ||
    ![target.x, target.y].every((x) => Number.isFinite(x) && x >= 0) ||
    target.x + target.w > source.w + 1e-8 ||
    target.y + target.h > source.h + 1e-8
  )
    throw new RangeError('Check source pixels and target bounds');
  const fit = Math.min(1, box.w / source.w, box.h / source.h);
  const s = mix(
    fit,
    Math.max(fit, Math.min(1, box.w / (target.w + 90), box.h / (target.h + 90))),
    u,
  );
  function axis(view: number, extent: number, focus: number) {
    const span = extent * s;
    return span <= view
      ? (view - span) / 2
      : clamp(view / 2 - mix(extent / 2, focus, u) * s, view - span, 0);
  }
  return {
    s,
    left: axis(box.w, source.w, target.x + target.w / 2),
    top: axis(box.h, source.h, target.y + target.h / 2),
  };
}
export function ScreenshotSpot({
  src,
  children,
  source,
  target,
  box = { x: 110, y: 185, w: 1700, h: 720 },
  push = 0.45,
  mark = 1.25,
  lift = 2.1,
}: {
  src?: string;
  children?: ReactNode;
  source: { w: number; h: number };
  target: Box;
  box?: Box;
  push?: number;
  mark?: number;
  lift?: number;
}) {
  const t = useT();
  requireTimes(push, mark, lift);
  const {width,height}=useVideoConfig();
  if(width<=height)box={x:64,y:height*.2,w:width-128,h:height*.6};
  const { s, left, top } = cropPose(source, target, box, quintic(t, push, push + 0.6));
  const u = p(t, mark, mark + 0.35),
    v = p(t, lift, lift + 0.35);
  return (
    <div
      style={{
        ...abs(box),
        overflow: 'hidden',
        borderRadius: 24,
        background: S.windowBody,
        boxShadow: S.shadow,
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: source.w,
          height: source.h,
          left,
          top,
          transformOrigin: '0 0',
          transform: `scale(${s})`,
        }}
      >
        {src ? <Img src={staticFile(src)} style={{ width: '100%', height: '100%' }} /> : children}
        <div
          style={{
            ...abs(target),
            outline: `${4 / s}px solid ${S.accent}`,
            borderRadius: 12,
            boxShadow: `0 0 0 ${Math.max(source.w, source.h)}px #0009`,
            opacity: u,
            transform: `translateY(${(-Math.min(15, target.y * s) * v) / s}px)`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              width: source.w,
              height: source.h,
              left: -target.x,
              top: -target.y,
              maxWidth: 'none',
            }}
          >
            {src ? (
              <Img src={staticFile(src)} style={{ width: '100%', height: '100%' }} />
            ) : (
              children
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

type Card = { label: string } & ({ src: string; start?: number } | { content: ReactNode });
export function CardMerge({
  cards,
  focusIndex = 1,
  cues = [0.72, 1.33, 1.94],
  merge = 4.15,
  into = { x: 400, y: 150, w: 1120, h: 630 },
}: {
  cards: readonly [Card, Card, Card];
  focusIndex?: 0 | 1 | 2;
  cues?: readonly [number, number, number];
  merge?: number;
  into?: Box;
}) {
  const t = useT();
  requireTimes(...cues, merge);
  const {width,height}=useVideoConfig(),compact=width<=height;
  const pitch=height*.29,thumbH=pitch-94,thumbW=thumbH*16/9;
  const m = quintic(t, merge, merge + 0.6),
    ks = cues.map((a) => clamp(springAt(t, a, 0.5)));
  const offset = 960 - (ks.reduce((s, k) => s + 600 * k, 0) - 40) / 2;
  return (
    <>
      {cards.map((card, i) => {
        const k = ks[i];
        const focused = i === focusIndex;
        if (k === 0 || (!focused && m >= 0.625)) return null;
        const x = offset + ks.slice(0, i).reduce((s, e) => s + 600 * e, 0) - 280 * (1 - k);
        const b = compact?between(
          {x:(width-thumbW)/2,y:height*.07+i*pitch,w:thumbW,h:thumbH},
          {x:60,y:height/2-270,w:960,h:540},m
        ):between(
          { x, y: 232, w: 560, h: 315 },
          focused
            ? into
            : { x: into.x + into.w / 2 - 280, y: into.y + into.h / 2 - 157.5, w: 560, h: 315 },
          m,
        );
        return (
          <AbsoluteFill
            key={i}
            style={{
              opacity: clamp(k * 3) * (focused ? 1 : 1 - clamp(m * 1.6)),
              transform: `translateY(${(1 - k) * 60}px)`,
              zIndex: focused ? 2 : 1,
            }}
          >
            {'content' in card ? (
              <div style={{ ...abs(b), overflow: 'hidden', borderRadius: 26 }}>{card.content}</div>
            ) : (
              <Media src={card.src} start={card.start} box={b} fit="cover" radius={26} />
            )}
            <div
              style={{
                position: 'absolute',
                left: b.x,
                top: compact?b.y+b.h+12:581,
                width: b.w,
                textAlign: 'center',
                opacity: 1 - clamp(m * 2.5),
                ...textBase(compact?Math.min(46,thumbW/textWidth(card.label,1)):66),
              }}
            >
              {card.label}
            </div>
          </AbsoluteFill>
        );
      })}
    </>
  );
}

export function ScreenExpand({
  children,
  at = 0.2,
  duration = 1.35,
}: {
  children: ReactNode;
  at?: number;
  duration?: number;
}) {
  const t = useT();
  requireTimes(at, at + duration);
  const u = quintic(t, at, at + duration),
    frame = 1 - q(u, 0.36, 0.99);
  return (
    <AbsoluteFill style={{ transform: `translateY(${-60 * (1 - u)}px) scale(${mix(0.58, 1, u)})` }}>
      <div
        style={{
          position: 'absolute',
          inset: -28,
          borderRadius: 44,
          background: S.line,
          opacity: frame,
          boxShadow: S.windowShadow,
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 130,
            height: 124,
            left: 'calc(50% - 65px)',
            bottom: -124,
            background: S.line,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 465,
            height: 21,
            left: 'calc(50% - 232.5px)',
            bottom: -142,
            borderRadius: 12,
            background: S.line,
          }}
        />
      </div>
      <AbsoluteFill style={{ borderRadius: 20 * frame, overflow: 'hidden' }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
