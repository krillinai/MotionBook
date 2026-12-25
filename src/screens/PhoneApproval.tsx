import React, { CSSProperties } from 'react';
import { AbsoluteFill, Img, staticFile, useVideoConfig } from 'remotion';
import { S } from '../core/theme';
import { mix, p, q, quintic, springAt, typed, requireTimes, textWidth } from '../../motion';
import { useT } from '../core/ui';

export const phoneCues = {
  enter: 0,
  notify: 1.25,
  open: 2.12,
  type: 2.5,
  typed: 2.96,
  send: 3.17,
  result: 3.67,
};
export type ApprovalCopy = {
  brand: string;
  logo?: string;
  project: string;
  title: string;
  pending: string;
  now: string;
  loading: string;
  workers: { name: string; status: string }[];
  summary: string;
  question: string;
  reply: string;
  result: string;
  status: string;
};
type Copy = ApprovalCopy;
type Props = { t: number; cues: typeof phoneCues; content: Copy };
const at = (left: number, top: number): CSSProperties => ({ position: 'absolute', left, top });
const line: CSSProperties = { display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' };
const center: CSSProperties = { ...line, justifyContent: 'center' };
const green = S.accent;
const muted = S.muted;

function StatusBar() {
  return (
    <div style={{ ...at(0, 0), width: 1000, height: 99, ...center }}>
      <span style={{ ...at(90, 29), fontSize: 35, fontWeight: 900 }}>9:41</span>
      <div
        style={{ width: 246, height: 62, borderRadius: 50, background: '#000', position: 'relative' }}
      >
        <div
          style={{
            ...at(193, 17),
            width: 26,
            height: 26,
            borderRadius: 26,
            background: 'radial-gradient(circle at 42% 38%,#343e5c,#0b0c14 37%,#151620 72%)',
          }}
        />
      </div>
      <svg style={at(750, 35)} width="166" height="34" viewBox="0 0 166 34" fill="white">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 12} y={22 - i * 6} width="9" height={9 + i * 6} rx="2.6" />
        ))}
        <path d="M55 11Q76 -7 98 11L92 17Q76 4 61 17ZM64 20Q76 9 89 20L83 26Q76 20 70 26ZM72 29Q76 25 81 29L76 34Z" />
        <rect x="109" y="5" rx="7" width="50" height="25" fill="none" stroke="#fff9" strokeWidth="2.5" />
        <rect x="113" y="9" width="41" height="17" rx="4" />
        <path d="M163 13v9q6-4 0-9" />
      </svg>
    </div>
  );
}

function Header({ project }: { project: string }) {
  return (
    <div
      style={{
        ...at(0, 102),
        ...center,
        width: 1000,
        height: 94,
        borderBottom: '2px solid #ffffff15',
        fontFamily: S.mono,
        fontSize: 38,
      }}
    >
      <svg style={at(47, 28)} width="24" height="38" viewBox="0 0 24 38">
        <path
          d="M20 4 5 19l15 15"
          fill="none"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {project}
      <svg style={at(891, 40)} width="61" height="15">
        {[8, 30, 52].map((x) => (
          <circle key={x} cx={x} cy="7" r="6" fill="white" />
        ))}
      </svg>
    </div>
  );
}

function ApprovalList({ content, dim }: { content: Copy; dim: number }) {
  return (
    <div
      style={{
        ...at(56, 243),
        width: 888,
        opacity: 1 - 0.65 * dim,
        transform: `translateY(${dim * 36}px)`,
      }}
    >
      <div style={{ ...line, justifyContent: 'space-between', marginBottom: 26, opacity: 1 - dim }}>
        <div style={{ fontSize: 53, fontWeight: 900 }}>{content.title}</div>
        <div style={{ ...line, fontSize: 34, color: S.accent, gap: 14 }}>
          <span style={{ width: 15, height: 15, borderRadius: 20, background: S.accent }} />
          {content.pending}
        </div>
      </div>
      {content.workers.map(({ name, status }) => (
        <div key={name} style={{ ...line, height: 133, borderTop: '2px solid #ffffff19', gap: 24 }}>
          <svg width="51" height="51" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="22" fill="#19372e" />
            <path
              d="m13 24 8 8 14-16"
              fill="none"
              stroke={green}
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <span style={{ fontSize: 39, fontFamily: S.mono }}>{name}</span>
          <span style={{ marginLeft: 'auto', fontSize: 37, color: muted }}>{status}</span>
        </div>
      ))}
    </div>
  );
}

function Query({
  content,
  t,
  cues,
  open,
}: {
  content: Copy;
  t: number;
  cues: Props['cues'];
  open: number;
}) {
  const arrival = springAt(t, cues.notify, 0.53);
  const touch = q(t, cues.open - 0.1, cues.open + 0.03) * (1 - q(t, cues.open + 0.03, cues.open + 0.22));
  const width = mix(936, 810, open);
  return (
    <div
      style={{
        ...at(mix(32, 51, open), mix(114, 229, open) - 414 * (1 - arrival)),
        width,
        height: 221,
        transform: `scale(${1 - 0.038 * touch})`,
        opacity: q(t, cues.notify, cues.notify + 0.11),
        boxSizing: 'border-box',
        border: '2px solid #ffffff21',
        borderRadius: `${mix(51, 12, open)}px 51px 51px 51px`,
        background: S.dark,
        boxShadow: `0 21px 42px rgba(0,0,0,${0.45 * (1 - open)})`,
      }}
    >
      <div
        style={{
          ...at(29, 31),
          ...center,
          width: 93,
          height: 93,
          borderRadius: 25,
          background: '#111115',
          boxShadow: 'inset 0 0 0 2px #ffffff14',
        }}
      >
        {content.logo ? (
          <Img src={staticFile(content.logo)} style={{ width: 76, height: 76, objectFit: 'contain' }} />
        ) : (
          <b style={{ fontSize: 55, color: S.accent }}>{Array.from(content.brand)[0]}</b>
        )}
      </div>
      <div
        style={{
          ...at(147, 23),
          ...line,
          width: width - 191,
          justifyContent: 'space-between',
          fontSize: 30,
          color: S.accent,
        }}
      >
        <span>{content.brand}</span>
        <span style={{ opacity: 1 - open, color: muted }}>{content.now}</span>
      </div>
      <div
        style={{ ...at(147, 70), fontSize: 43, fontWeight: 600, lineHeight: 1.45, whiteSpace: 'nowrap' }}
      >
        {content.summary && <>{content.summary}<br /></>}
        {content.question}
      </div>
      <div
        style={{
          ...at(width - 142, 128),
          width: 87,
          height: 87,
          border: '4px solid #fff',
          borderRadius: 100,
          opacity: touch * 0.68,
          transform: `scale(${0.6 + touch * 0.45})`,
        }}
      />
    </div>
  );
}

function Reply({ t, cues, content }: Props) {
  const send = quintic(t, cues.send, cues.send + 0.29),
    press = Math.sin(Math.PI * q(t, cues.send - 0.1, cues.send + 0.1));
  const active = q(t, cues.open + 0.12, cues.type),
    written = typed(content.reply, t, cues.type, cues.typed);
  const emphasis = q(t, cues.send - 0.02, cues.send + 0.15);
  const button = 1 - q(t, cues.send, cues.send + 0.1);
  const width = mix(894, Math.max(352, textWidth(content.reply, 45) + 110), send);
  return (
    <div
      style={{
        ...at(947 - width, mix(579, 484, send)),
        width,
        height: 117,
        opacity: active,
        boxSizing: 'border-box',
        ...line,
        paddingLeft: mix(35, 40, send),
        fontSize: 45,
        fontWeight: 600,
        transform: `translateY(${30 * (1 - active)}px)`,
        background: emphasis > 0.5 ? S.accent : S.windowBody,
        color: emphasis > 0.5 ? S.onAccent : S.ink,
        border: `3px solid ${S.accent}`,
        borderRadius: `40px ${mix(40, 10, send)}px 40px 40px`,
      }}
    >
      {written}
      <span style={{ marginLeft: 4, height: 54, width: 4, background: S.accent, opacity: button }} />
      <div
        style={{
          ...at(width - 114, 12),
          ...center,
          width: 86,
          height: 86,
          borderRadius: 86,
          opacity: button,
          background: written ? S.accent : '#545460',
          transform: `scale(${1 - 0.19 * press})`,
        }}
      >
        <svg width="48" height="52" viewBox="0 0 48 52">
          <path
            d="M24 46V7M6 25 24 7l18 18"
            stroke={written ? S.onAccent : 'white'}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

function Receipt({ t, content, cues }: Props) {
  const ready = p(t, cues.result, cues.result + 0.26);
  const loading = q(t, cues.send + 0.17, cues.send + 0.3) * (1 - q(t, cues.result - 0.09, cues.result));
  return (
    <div style={{ ...at(52, 635), width: 895, height: 94 }}>
      <div style={{ ...at(0, 10), ...line, gap: 16, color: muted, fontSize: 37, opacity: loading }}>
        {content.loading}
      </div>
      <div
        style={{
          ...line,
          height: 83,
          gap: 23,
          opacity: ready,
          transform: `translateY(${30 * (1 - ready)}px)`,
        }}
      >
        <svg
          width="57"
          height="57"
          viewBox="0 0 48 48"
          stroke={green}
          strokeWidth="3.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="24" cy="24" r="21" />
          <path d="m13 24 8 8 14-16" />
        </svg>
        <span style={{ color: green, fontSize: 50, fontWeight: 900 }}>{content.result}</span>
        <span style={{ marginLeft: 'auto', fontSize: 37, color: muted }}>{content.status}</span>
      </div>
    </div>
  );
}

export function PhoneApproval({
  cues = phoneCues,
  content,
}: {
  cues?: typeof phoneCues;
  content: Copy;
}) {
  const t = useT();
  requireTimes(
    cues.enter,
    cues.notify,
    cues.open,
    cues.open + 0.12,
    cues.type,
    cues.typed,
    cues.send,
    cues.result,
  );
  if (
    content.workers.length > 3 ||
    textWidth(content.reply, 45) > 710 ||
    Math.max(textWidth(content.question, 43), textWidth(content.summary, 43)) > 631
  )
    throw new RangeError('Shorten phone copy or split the shot');
  const rise = quintic(t, cues.enter, cues.enter + 0.65),
    open = quintic(t, cues.open, cues.open + 0.37);
  const dim = q(t, cues.notify, cues.notify + 0.21);
  const {width,height}=useVideoConfig();
  const compact=width<=height;
  // The bottom extends past the canvas. Only the upper 740 px carry story content.
  return (
    <AbsoluteFill style={{ opacity: rise, color: S.ink }}>
      <div
        style={{
          ...at(compact?width/2-533:427, (compact?height*.14:142) + (compact?height:790) * (1 - rise) - 55 * open),
          ...(compact?{transform:'scale(.86)',transformOrigin:'top center'}:{}),
          width: 1066,
          height: 2100,
          borderRadius: 158,
          boxShadow: '0 0 0 2px #d4d2df55,0 10px 90px #0009',
          background:
            'linear-gradient(100deg,#56545e,#b5b2be 8%,#605f6b 17%,#282731 61%,#92919d 95%,#4f5059)',
        }}
      >
        <div
          style={{ ...at(9, 9), width: 1048, height: 2082, background: '#030306', borderRadius: 149 }}
        />
        <div
          style={{
            ...at(33, 33),
            width: 1000,
            height: 2034,
            background: S.windowBar,
            borderRadius: 125,
            overflow: 'hidden',
          }}
        >
          <StatusBar />
          <Header project={content.project} />
          <div style={{ opacity: 1 - q(open, 0, 0.55) }}>
            <ApprovalList content={content} dim={dim} />
          </div>
          <Query t={t} content={content} cues={cues} open={open} />
          <Reply t={t} content={content} cues={cues} />
          <Receipt t={t} content={content} cues={cues} />
        </div>
      </div>
    </AbsoluteFill>
  );
}
