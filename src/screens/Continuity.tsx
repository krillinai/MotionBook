import React, { ReactNode } from 'react';
import { AbsoluteFill, useVideoConfig } from 'remotion';
import { abs, between, Box, useT } from '../core/ui';
import { clamp, mix, p, q, quintic, requireTimes } from '../../motion';
import { S } from '../core/theme';

export const stageBox: Box = { x: 0, y: 0, w: 1920, h: 1080 };
export type WindowPose = Box & { radius: number };
export type Move = { at: number; duration: number; to: WindowPose };
function checkBox(b: WindowPose) {
  if (![b.x, b.y, b.w, b.h, b.radius].every(Number.isFinite) || b.w <= 0 || b.h <= 0 || b.radius < 0)
    throw new RangeError('Invalid window geometry');
}

// Evaluate against the enclosing sequence clock, never restart the source at a layout change.
export function windowPose(t: number, from: WindowPose, moves: readonly Move[]): WindowPose {
  checkBox(from);
  let last = 0,
    pose = from;
  for (const { at, duration, to } of moves) {
    requireTimes(at, at + duration);
    if (at < last) throw new RangeError('Overlapping window moves');
    checkBox(to);
    last = at + duration;
    const k = quintic(t, at, last);
    pose = { ...between(pose, to, k), radius: mix(pose.radius, to.radius, k) };
  }
  return pose;
}

type WindowProps = { from: WindowPose; moves: readonly Move[]; children: ReactNode };
export function MorphWindow({ from, moves, children }: WindowProps) {
  const {width,height}=useVideoConfig();
  const pose = windowPose(useT(), from, moves);
  const b=width<=height?{...pose,x:pose.x*width/1920,y:pose.y*height/1080,w:pose.w*width/1920,h:pose.h*height/1080}:pose;
  return (
    <div
      style={{
        ...abs(b),
        borderRadius: b.radius,
        overflow: 'hidden',
        background: S.dark,
        boxShadow: S.shadow,
      }}
    >
      {children}
    </div>
  );
}

// The adjacent shot changes around a single mounted subject, as in the Kling trial sequence.
export function SubjectBridge({
  from,
  moves,
  children,
  previous,
  next,
  change,
  duration = 0.5,
}: WindowProps & {
  previous: ReactNode;
  next: ReactNode;
  change: number;
  duration?: number;
}) {
  requireTimes(change, change + duration);
  const k = q(useT(), change, change + duration);
  return (
    <>
      {k < 1 && (
        <AbsoluteFill style={{ opacity: 1 - k, transform: `translateX(${-140 * k}px)` }}>
          {previous}
        </AbsoluteFill>
      )}
      {k > 0 && (
        <AbsoluteFill style={{ opacity: k, transform: `translateX(${140 * (1 - k)}px)` }}>
          {next}
        </AbsoluteFill>
      )}
      <MorphWindow from={from} moves={moves}>
        {children}
      </MorphWindow>
    </>
  );
}

export function wallCell(count: number, index: number): WindowPose {
  if (![4, 6, 9].includes(count) || !Number.isInteger(index) || index < 0 || index >= count)
    throw new RangeError('Wall needs 4, 6 or 9 tiles and a valid selection');
  const cols = count === 4 ? 2 : 3,
    rows = count / cols,
    gap = 22;
  const w = Math.min((1760 - gap * (cols - 1)) / cols, (((934 - gap * (rows - 1)) / rows) * 16) / 9),
    h = (w * 9) / 16;
  return {
    x: 960 + ((index % cols) - (cols - 1) / 2) * (w + gap) - w / 2,
    y: 540 + (Math.floor(index / cols) - (rows - 1) / 2) * (h + gap) - h / 2,
    w,
    h,
    radius: 19,
  };
}

export function MediaWall({
  tiles,
  selected,
  at = 2.14,
  duration = 1.18,
  into = { ...stageBox, radius: 0 },
}: {
  tiles: readonly ReactNode[];
  selected: number;
  at?: number;
  duration?: number;
  into?: WindowPose;
}) {
  const t = useT();
  wallCell(tiles.length, selected);
  const {width,height}=useVideoConfig();
  const compact=width<=height;
  const cols=2,rows=Math.ceil(tiles.length/cols),gap=24;
  const cw=(width-120-gap)/cols,ch=Math.min(cw,(height-160-gap*(rows-1))/rows);
  requireTimes(at, at + duration);
  const retreat = q(t, at, at + duration * 0.58);
  const mark = q(t, Math.max(0, at - 0.27), at + 0.01) * (1 - q(t, at, at + 0.45 * duration));
  return (
    <>
      {tiles.map((tile, i) => {
        const hero = selected === i;
        if (!hero && retreat === 1) return null;
        const b = compact?{x:60+i%cols*(cw+gap),y:(height-rows*(ch+gap)+gap)/2+Math.floor(i/cols)*(ch+gap),
          w:cw,h:ch,radius:20}:wallCell(tiles.length, i);
        const up = p(t, 0.035 * i, 0.035 * i + 0.34);
        const box = hero ? windowPose(t, b, [{ at, duration, to: compact?{x:0,y:0,w:width,h:height,radius:0}:into }]) : b;
        const scale = hero ? 1 + 0.035 * mark : 1 - 0.13 * retreat;
        return (
          <div
            key={i}
            style={{
              ...abs(box),
              borderRadius: box.radius,
              overflow: 'hidden',
              transform: `translateY(${(1 - up) * 29}px) scale(${scale})`,
              zIndex: hero ? 2 : 1,
              opacity: clamp(0.62 + 0.38 * up) * (hero ? 1 : 1 - retreat),
              outline: hero ? `${5 * mark}px solid ${S.accent}` : undefined,
            }}
          >
            {tile}
          </div>
        );
      })}
    </>
  );
}
