import React, { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { CardMerge, ScreenExpand } from '../screens/Screens';
import { StarGain } from '../charts/Data';
import { StepChain } from '../titles/Lists';
import { Focus } from '../screens/Focus';
import { MacWindow, center, textBase, useT, type Box } from '../core/ui';
import { clamp, mix, p, q, quintic, springAt, textWidth } from '../../motion';
import { S } from '../core/theme';

export type CaseSceneId =
  | 'GitHubTrendOpening'
  | 'GitHubStarDifference'
  | 'GitHubWorkflowHandoff'
  | 'InterviewHook'
  | 'PredictionGap'
  | 'RenaissanceTurn';

export type CaseSceneProps = {
  title: string;
  action: string;
};

const stage: Box = { x: 0, y: 0, w: 1920, h: 1080 };
const screen: Box = { x: 210, y: 150, w: 1500, h: 780 };

function TextPill({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <div
      style={{
        ...center,
        minWidth: 230,
        height: 68,
        padding: '0 24px',
        borderRadius: 34,
        background: active ? S.accent : S.dark,
        color: active ? S.onAccent : S.ink,
        ...textBase(30, 850),
      }}
    >
      {children}
    </div>
  );
}

export function rankingData(input:string) {
  const lines=input.trim().split(/\r?\n/);
  if(lines.length<2 || lines.length>5) throw Error('Rankings need 2 to 5 rows.');
  const seen=new Set<string>();
  return lines.map((line,i)=>{
    const columns=line.normalize('NFKC').split(line.includes('\t')?'\t':',').map(v=>v.trim());
    const [name,amount]=columns;
    if(columns.length!==2 || !name || name.length>18 || !/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,4})?$/.test(amount))
      throw Error(`Row ${i+1}: separate the name and nonnegative value with a tab or comma.`);
    const value=Number(amount.replaceAll(',',''));
    if(value>=1e9) throw Error(`Row ${i+1}: the value must be below one billion.`);
    if(seen.has(name)) throw Error(`Row ${i+1}: duplicate name.`);
    seen.add(name);
    return {name,value};
  });
}

export function GitHubTrendOpening({ title = 'GitHub trending', projects = ['Orca', 'Strata', 'Magnitude', 'Hindsight'], values=[19830,9653,8800,7709,5253], metric='New stars this week', ascending=false, note='Starting at No. 1' }: { title?: string; projects?: string[]; values?: number[]; metric?:string; ascending?:boolean; note?:string }) {
  const rows = projects.slice(0,5).map((name,i)=>({name,value:values[i]??0})).sort((a,b)=>ascending?a.value-b.value:b.value-a.value);
  const peak=Math.max(...rows.map(row=>row.value)) || 1;
  const digits=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:4});
  const track=Math.min(950,1160-Math.max(...rows.map(row=>textWidth(digits(row.value),37))));
  const nameSize=Math.min(46,322/Math.max(1,...rows.map(row=>textWidth(row.name,1))));
  const t = useT();
  const intro = quintic(t, 0, 0.55);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 150, top: 100, color: S.muted, ...textBase(34, 700), opacity: intro }}>
        {metric}
      </div>
      <div style={{ position: 'absolute', left: 150, top: 155, ...textBase(Math.min(82,1560/textWidth(title,1)), 900), opacity: intro }}>
        {title}
      </div>
      {rows.map(({name,value}, i) => {
        const enter = springAt(t, 0.55 + i * 0.23, 0.58);
        const lead = value === rows[0].value;
        const width = track * value / peak * clamp(enter);
        const rank=rows.findIndex(row=>row.value===value)+1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 150,
              top: 350 + i * 116,
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              opacity: clamp(enter * 1.7),
              transform: `translateX(${(1 - enter) * -80}px)`,
            }}
          >
            <div style={{ width: 72, color: lead ? S.accent : S.muted, ...textBase(38, 850) }}>{rank}</div>
            <div style={{ width: 330, whiteSpace:'nowrap', ...textBase(nameSize, lead ? 900 : 700) }}>{name}</div>
            <div style={{ width, height: lead ? 62 : 40, borderRadius: 20, background: lead ? S.accent : S.dark }} />
            <div style={{ color: lead ? S.accent : S.muted, fontSize: 34, fontVariantNumeric: 'tabular-nums' }}>
              {digits(value)}
            </div>
          </div>
        );
      })}
      {note && <div style={{ position: 'absolute', right: 148, bottom: rows.length===5?66:116, opacity: q(t, 2.7, 3.25), transform: `scale(${0.88 + 0.12 * q(t, 2.7, 3.25)})` }}>
        <TextPill active>{note}</TextPill>
      </div>}
    </AbsoluteFill>
  );
}

export function GitHubStarDifference({ first = 19830, second = 9653, third = 8800, left='Orca', right='Strata + Magnitude', unit='stars' }: { first?: number; second?: number; third?: number; difference?: number; left?:string; right?:string; unit?:string }) {
  const t = useT();
  const total = second + third;
  const difference = first-total;
  const enter = quintic(t, 0.1, 0.8);
  return (
    <AbsoluteFill>
      <StarGain value={first} label={left} prefix="" icon={null} suffix={unit} size={86} cy={190} out={6} roll={0.8} />
      <div style={{ position: 'absolute', left: 180, top: 330, color: S.muted, ...textBase(34, 700), opacity: enter }}>{left} vs. {right}</div>
      {[{ label: left, value: first, color: S.accent }, { label: right, value: total, color: S.ink }].map((row, i) => {
        const w = 1500 * (row.value / Math.max(first,total,1)) * p(t, 0.8 + i * 0.18, 1.55 + i * 0.18);
        return (
          <div key={row.label} style={{ position: 'absolute', left: 180, top: 435 + i * 150, width: 1500 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <span style={textBase(42, i === 0 ? 900 : 700)}>{row.label}</span>
              <span style={{ color: row.color, ...textBase(42, 850), fontVariantNumeric: 'tabular-nums' }}>{row.value.toLocaleString('en-US')}</span>
            </div>
            <div style={{ height: 70, background: S.dark, borderRadius: 35, overflow: 'hidden' }}>
              <div style={{ width: w, height: '100%', background: row.color, borderRadius: 35 }} />
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', right: 190, bottom: 100, opacity: q(t, 2.5, 2.95), transform: `translateY(${(1 - q(t, 2.5, 2.95)) * 30}px)` }}>
        <TextPill active>{difference===0 ? 'Tied' : `${difference>0?'Ahead by':'Behind by'} ${Math.abs(difference).toLocaleString('en-US')} ${unit}`}</TextPill>
      </div>
    </AbsoluteFill>
  );
}

type FlowProps = {steps?:string[]; heading?:string; title?:string; result?:string};
export function GitHubWorkflowHandoff({ steps = ['Rank', 'Verify', 'Script', 'Export'], heading='Each step feeds the next', title='GitHub weekly recap',result='Data → Script → Video' }: FlowProps) {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 180, top: 160, ...textBase(68, 900) }}>{heading}</div>
      <StepChain steps={steps.slice(0, 4)} title={title} step={0.62} />
      <div style={{ position: 'absolute', left: 180, bottom: 120, opacity: q(t, 3.1, 3.55) }}>
        <TextPill active>{result}</TextPill>
      </div>
    </AbsoluteFill>
  );
}

function Dial({ t, unfold = 0 }: { t: number; unfold?: number }) {
  return <svg width="1920" height="1080" style={{ position: 'absolute' }}>
    {Array.from({ length: 120 }, (_, i) => {
      const angle = (i * 3 + t * 5) * Math.PI / 180;
      const x = 180 + 1560 * i / 119;
      const radius = i % 10 ? 308 : 268;
      return <line key={i}
        x1={mix(1470 + radius * Math.cos(angle), x, unfold)} y1={mix(468 + radius * Math.sin(angle), 555, unfold)}
        x2={mix(1470 + 326 * Math.cos(angle), x, unfold)} y2={mix(468 + 326 * Math.sin(angle), i % 10 ? 571 : 591, unfold)}
        stroke={i%10 ? S.line : S.accent} strokeWidth={i%10 ? 2 : 4} />;
    })}
    <g opacity={1-unfold} transform={`translate(1470 468) rotate(${t*5})`}>
      <circle r={246} fill="none" stroke={S.line} strokeWidth={2} />
      <path d="M-223 0H223M0 -223V223" stroke={S.line} strokeDasharray="4 7" />
      <g transform={`rotate(${t*48-110})`}>
        <path d="M0 0 H302" stroke={S.accent} strokeWidth={3} />
        <circle cx={246} r={12} fill={S.accent} />
      </g>
      <circle r={8} fill={S.ink}/>
    </g>
  </svg>;
}

export function InterviewHook({
  inlineWidth,
  title = 'Forecasting is harder',
  speaker = 'Sam Altman · a16z interview',
  marks = [],
}: { title?: string; speaker?: string; marks?: number[]; inlineWidth?:number }) {
  const t = useT();
  const year = title.normalize('NFKC').match(/^(\d{4})[, ]?(.+)/);
  const detail = year?.[2] ?? title;
  const enter = p(t, 0, 0.48);
  const reveal = p(t, marks[0] ?? 0.7, (marks[0] ?? 0.7)+0.5);
  const size = Math.min(114, 1800 / textWidth(detail, 1));
  if(inlineWidth)return <div style={{fontWeight:800,fontSize:Math.min(83,inlineWidth*1.76/textWidth(title,1)),
    lineHeight:1.25,overflowWrap:'anywhere',textWrap:'balance',opacity:reveal,transform:`translateY(${22*(1-reveal)}px)`}}>
    {title}<div style={{marginTop:24,width:96*reveal,height:7,background:S.accent}}/>
  </div>;
  if (!year && textWidth(detail,1)<=13) {
    const beat = marks[0] ?? .35;
    const accent=p(t,beat,beat+.58);
    const font=Math.min(182,1600/textWidth(detail,1));
    return <AbsoluteFill style={{background:S.bg}}>
      <div style={{position:'absolute',left:125,top:100,color:S.muted,...textBase(31,600,S.mono)}}>{speaker}</div>
      <div style={{position:'absolute',left:120,top:382,transform:`translateY(${(1-enter)*40}px)`,...textBase(font,820)}}>
        {detail}
        <div style={{marginTop:32,height:14,width:`${100*accent}%`,background:S.accent}}/>
      </div>
    </AbsoluteFill>;
  }
  return (
    <AbsoluteFill style={{ background: S.bg }}>
      <Dial t={t}/>
      <div style={{position:'absolute',left:125,top:100,color:S.muted,...textBase(31,600,S.mono)}}>{speaker}</div>
      {year && <div style={{position:'absolute',left:100,top:196,color:S.accent,...textBase(356,800,S.mono),transform:`translateX(${(enter-1)*54}px)`}}>{year[1]}</div>}
      <div style={{position:'absolute',left:118,top:year ? 590 : 315,width:955,...textBase(size,850),whiteSpace:'normal',overflowWrap:'anywhere',textWrap:'balance',opacity:year?0.72+0.28*reveal:1,transform:`translateY(${(1-(year?reveal:enter))*30}px)`}}>{detail}</div>
      <div style={{position:'absolute',left:125,top:830,height:4,width:1660*enter,background:S.line}}/>
    </AbsoluteFill>
  );
}

export function PredictionGap({
  left = '2000 → 2020',
  right = '2029',
  question='How far ahead?',
  marks = [],
  dialFrom,
}: { left?: string; right?: string; question?:string; marks?: number[]; dialFrom?: number }) {
  const t = useT();
  const [start = 0.3, stretch = 0.72, , future = 2.2] = marks;
  const unfold = dialFrom === undefined ? 1 : quintic(t, 0, Math.min(0.96, start));
  const draw = quintic(t,stretch,stretch+0.96);
  const back = p(t,start,start+0.42);
  const reveal = q(t,future,future+0.62);
  const years = left.split('→').map(s=>s.trim());
  const span = Number(years[1])-Number(years[0]);
  return (
    <AbsoluteFill style={{ background:S.bg,color:S.ink }}>
      {dialFrom!==undefined && <AbsoluteFill style={{opacity:1-unfold}}><Dial t={dialFrom+t} unfold={unfold} /></AbsoluteFill>}
      <div style={{position:'absolute',left:158,top:192,...textBase(Math.min(102,1580/textWidth(question,1)),820)}}>{question}</div>
      <svg width={1920} height={1080} style={{position:'absolute'}}>
        <path d="M180 555 H1740" stroke={S.line} strokeWidth={3} opacity={unfold}/>
        <path d={`M180 555 h${1080*draw}`} stroke={S.accent} strokeWidth={10}/>
        <circle cx={180+1080*draw} cy={555} r={16} fill={S.accent} opacity={back}/>
        {[-2,-1,0,1,2].map(i=><path key={i} d={`M1260 555 Q1490 555 1740 ${555+i*78}`} stroke={S.accent} strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-reveal} opacity={1-.24*Math.abs(i)}/>)}
      </svg>
      {[years[0],years[1],right].map((label,i)=><div key={i} style={{position:'absolute',left:[180,1260,1700][i],top:[627,627,777][i],transform:'translateX(-50%)',color:i===2?S.accent:S.ink,...textBase(Math.min(64,290/textWidth(label||' ',1)),700,S.mono),opacity:[back,draw,reveal][i]}}>{label}</div>)}
      {span>0 && <div style={{position:'absolute',left:180,top:398,color:S.accent,...textBase(65,800),opacity:draw}}>{Math.round(draw*span)} yr</div>}
    </AbsoluteFill>
  );
}

export function RenaissanceTurn({
  question = 'Will AI take our jobs?',
  answer = 'More people could create',
}: { question?: string; answer?: string }) {
  const t = useT();
  const enter = quintic(t, 0, 0.72);
  const turn = quintic(t, 0.8, 1.75);
  return (
    <AbsoluteFill style={{ background: S.bg }}>
      <AbsoluteFill style={{ ...center, flexDirection:'column', textAlign:'center', paddingInline:150 }}>
        <div style={{ ...textBase(Math.min(106,1580/textWidth(question,1)),800), opacity:enter*(1-0.32*turn),
          transform:`translateY(${36*(1-enter)-106*turn}px) scale(${1-0.28*turn})` }}>{question}</div>
        <div style={{ position:'absolute', top:567, color:S.accent, ...textBase(Math.min(122,1580/textWidth(answer,1)),900),
          opacity:turn, transform:`translateY(${54*(1-turn)}px)` }}>{answer}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export function CaseScene({ id, title, action }: { id: CaseSceneId; title: string; action: string }) {
  switch (id) {
    case 'GitHubTrendOpening': return <GitHubTrendOpening title={title} />;
    case 'GitHubStarDifference': return <GitHubStarDifference />;
    case 'GitHubWorkflowHandoff': return <GitHubWorkflowHandoff />;
    case 'InterviewHook': return <InterviewHook title={title} />;
    case 'PredictionGap': return <PredictionGap />;
    case 'RenaissanceTurn': return <RenaissanceTurn />;
  }
}

export const caseSceneMeta: Record<CaseSceneId, { name: string; group: string; description: string; usage: string; tags: string[] }> = {
  GitHubTrendOpening: { name: 'Ranking Opener', group: 'Data and Time', usage: 'Open with a ranked list', description: 'Scale bars to the values and highlight first place.', tags: ['leaderboard','ranking','ascending','descending','table'] },
  GitHubStarDifference: { name: 'Combined Comparison', group: 'Data and Time', usage: 'Compare a leader with a sum', description: 'Compare first place with the sum of second and third on one scale.', tags: ['stars','gap','sum'] },
  GitHubWorkflowHandoff: { name: 'Workflow Handoff', group: 'Processes and Relationships', usage: 'Connect successive outputs', description: 'Pass each output into the next step as its input.', tags: ['workflow','process','steps'] },
  InterviewHook: { name: 'Quote Opener', group: 'Openers and Emphasis', usage: 'Introduce an interview', description: 'Open with the source, speaker and one key claim.', tags: ['quote','podcast','interview'] },
  PredictionGap: { name: 'Forecast Window', group: 'Data and Time', usage: 'Contrast past and future', description: 'Place a known time span and an uncertain forecast on the same scale.', tags: ['forecast','timeline','uncertainty'] },
  RenaissanceTurn: { name: 'Change of Perspective', group: 'Openers and Emphasis', usage: 'Offer an alternative view', description: 'Move from a common assumption to another possibility.', tags: ['reversal','closing','opinion'] },
};

export const caseSceneIds = Object.keys(caseSceneMeta) as CaseSceneId[];
