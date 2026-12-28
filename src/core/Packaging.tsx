import React, { CSSProperties, ReactNode } from 'react';
import { S } from './theme';
import packaging from './packaging.json';

export { packaging };
const { tag, note } = packaging;
export const focusNote: CSSProperties = {
  boxSizing: 'border-box',
  borderLeft: `${note.stripe}px solid ${S.accent}`,
  borderRadius: note.radius,
};
export const numberBlock: CSSProperties = {
  background: S.accent,
  color: S.onAccent,
  borderRadius: packaging.radius.number,
};

export function ProjectTag({ rank, children, value, style }: {
  rank?: number; children: ReactNode; value?: ReactNode; style?: CSSProperties;
}) {
  const numbered = rank !== undefined && rank > 0;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', overflow: 'hidden',
      background: S.dark, color: 'var(--mb-foreground, #fff)', fontWeight: 900, fontSize: 44,
      height: tag.height, gap: tag.gap, paddingRight: 34, boxSizing: 'border-box',
      ...(numbered ? { borderRadius: tag.radius } : { ...focusNote, paddingLeft: 24 }),
      ...style,
    }}>
      {numbered && <span style={{
        ...numberBlock, borderRadius: 0, flex: `0 0 ${tag.width}px`, alignSelf:'stretch',
        display: 'grid', placeItems: 'center', fontSize: 45,
      }}>{rank}</span>}
      {children}
      {value != null && <span style={{color: S.accent, fontSize: 37, marginLeft: 10}}>{value}</span>}
    </div>
  );
}
