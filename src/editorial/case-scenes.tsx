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
  | 'GitHubRepoEvidence'
  | 'GitHubWorkflowHandoff'
  | 'SkydiveEmailQuestion'
  | 'SkydiveTaskFlow'
  | 'SkydiveInterfaceDemo'
  | 'SkydiveReplyReveal'
  | 'InterviewHook'
  | 'PredictionGap'
  | 'GovernanceBridge'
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

function FakeRepo({ name, description }: { name: string; description: string }) {
  return (
    <AbsoluteFill style={{ background: '#fff', color: '#182311', padding: 74 }}>
      <div style={{ ...textBase(54, 850), marginBottom: 22 }}>{name}</div>
      <div style={{ color: '#53604d', fontSize: 30, maxWidth: 880 }}>{description}</div>
      <div style={{ display: 'flex', gap: 22, marginTop: 54 }}>
        <TextPill active>README</TextPill>
        <TextPill>Demo</TextPill>
        <TextPill>Docs</TextPill>
      </div>
      <div
        style={{
          position: 'absolute',
          right: 70,
          bottom: 62,
          color: '#53604d',
          fontFamily: S.mono,
          fontSize: 27,
        }}
      >
        github.com/{name.toLowerCase().replace(/\s+/g, '-')}
      </div>
    </AbsoluteFill>
  );
}

function FakeSkydive({ label, detail, product, task }: { label: string; detail: string; product:string; task:string }) {
  return (
    <AbsoluteFill style={{ background: S.windowBody, color: S.ink, padding: 62 }}>
      <div style={{ color: S.muted, fontSize: 24, marginBottom: 18 }}>{product}</div>
      <div style={{ ...textBase(48, 850), marginBottom: 30 }}>{label}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 24 }}>
        <div style={{ background: S.dark, borderRadius: 24, padding: 28 }}>
          <div style={{ color: S.muted, fontSize: 23, marginBottom: 14 }}>Input</div>
          <div style={{ fontSize: 29, lineHeight: 1.45 }}>{task}</div>
        </div>
        <div style={{ background: '#182311', color: S.ink, borderRadius: 24, padding: 28 }}>
          <div style={{ color: S.accent, fontSize: 23, marginBottom: 14 }}>Processing</div>
          <div style={{ fontFamily: S.mono, fontSize: 26, lineHeight: 1.65 }}>{detail}</div>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 62, right: 62, bottom: 60, height: 150, background: S.dark, borderRadius: 22, padding: 24 }}>
        <div style={{ color: S.muted, fontSize: 23 }}>Preview</div>
        <div style={{ position: 'absolute', left: 24, right: 24, bottom: 28, height: 5, background: S.line, borderRadius: 4 }}>
          <div style={{ width: '72%', height: '100%', background: S.accent, borderRadius: 4 }} />
        </div>
      </div>
    </AbsoluteFill>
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

export function GitHubRepoEvidence({ name = 'Archify', description = 'Explore code and workflows', content }: { name?: string; description?: string; content?: ReactNode }) {
  const target = { x: 190, y: 110, w: 720, h: 112 };
  return (
    <ScreenExpand at={0.42}>
      <MacWindow box={screen} title={`${name} · GitHub`} light>
        <Focus source={{ w: 1500, h: 690 }} target={target} box={{ x: 0, y: 0, w: 1500, h: 690 }} scale={1.02}>
          {content ?? <FakeRepo name={name} description={description} />}
        </Focus>
      </MacWindow>
    </ScreenExpand>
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

function EmailCard({ from, subject, body, accent = false, expand=false }: { from: string; subject: string; body: string; accent?: boolean; expand?:boolean }) {
  const t=useT();
  const zoom=expand?quintic(t,2.55,3.15):0;
  return (
    <div style={{ background: S.windowBody, color: S.ink, borderRadius: 28, padding:`${28+34*zoom}px ${36+28*zoom}px`, boxShadow: S.shadow, borderLeft: `10px solid ${accent ? S.accent : S.line}` }}>
      <div style={{ color: S.muted, fontSize: 25+10*zoom, marginBottom: 12 }}>{from}</div>
      <div style={{ ...textBase(36+16*zoom, 850), whiteSpace:'normal',overflowWrap:'anywhere',marginBottom: 18 }}>{subject}</div>
      <div style={{ color: expand?S.ink:S.muted, fontSize: 28+24*zoom, overflowWrap:'anywhere',lineHeight: 1.45 }}>{body}</div>
    </div>
  );
}

export function SkydiveEmailQuestion({ subject = 'Can you plan this hike?', question = 'Which route? How much climb?', from='Leah', body='Oregon Coast Trail in June?', sender='Kate', topic='Re: can you help?', message='Can you map four days of climbing?' }: Partial<Record<'subject'|'question'|'from'|'body'|'sender'|'topic'|'message',string>>) {
  const t = useT();
  const reveal=quintic(t,1.16,1.82);
  return (
    <AbsoluteFill style={{ background: S.bg, ...center }}>
      <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:36,width:1632,
        transform:`translateY(${-146*reveal}px) scale(${1-.08*reveal})`,opacity:1-.32*reveal }}>
        {[[from,subject,body],[sender,topic,message]].map(([author,heading,copy],i)=>{
          const show=i?p(t,.45,.94):1;
          return <div key={i} style={{background:S.windowBody,borderRadius:S.radius,padding:'44px 50px',minWidth:0,
            transform:`translate(${i?0:416*(1-quintic(t,.24,.84))}px,${38*(1-show)}px)`,opacity:show}}>
            <div style={{...textBase(34,650),color:S.muted}}>{author}</div>
            <div style={{...textBase(Math.min(52,672/textWidth(heading,1)),820),margin:'16px 0 26px'}}>{heading}</div>
            <div style={{fontSize:Math.min(46,1960/textWidth(copy,1)),lineHeight:1.4,overflowWrap:'anywhere'}}>{copy}</div>
          </div>;
        })}
      </div>
      <div style={{ position:'absolute',top:680,color:S.accent,...textBase(Math.min(106,1560/textWidth(question,1)),850),opacity:reveal,transform:`translateY(${(1-reveal)*44}px)` }}>
        {question}
      </div>
    </AbsoluteFill>
  );
}

export function SkydiveTaskFlow({ steps = ['Read', 'Map', 'Elevation', 'Reply'], title='Skydive tasks', heading='Beyond a reply',result='A complete plan' }: FlowProps) {
  return (
    <AbsoluteFill>
      <StepChain steps={steps.slice(0, 4)} title={title} step={0.68} />
      <div style={{ position: 'absolute', left: 210, right: 210, bottom: 100, display: 'flex', justifyContent: 'space-between', color: S.muted, fontSize: 31 }}>
        <span>{heading}</span><span style={{ color: S.accent }}>{result}</span>
      </div>
    </AbsoluteFill>
  );
}

export function SkydiveInterfaceDemo({ label = 'Oregon Coast Trail', detail = 'Map / Elevation / Days',product='Skydive',task='Plan a hike and draft a reply.', content }: { label?: string; detail?: string; product?:string;task?:string;content?: ReactNode }) {
  const t = useT();
  const pulse = q(t, 1.45, 1.8);
  return (
    <ScreenExpand at={0.3} duration={1.05}>
      <MacWindow box={screen} title={product}>
        <AbsoluteFill>
          {content ?? <FakeSkydive label={label} detail={detail} product={product} task={task} />}
          <div style={{ position: 'absolute', left: 90, bottom: 70, background: '#182311', color: S.accent, borderRadius: 18, padding: '18px 28px', ...textBase(30, 800), opacity: pulse, transform: `scale(${0.94 + pulse * 0.06})` }}>
            {product} · Processing
          </div>
        </AbsoluteFill>
      </MacWindow>
    </ScreenExpand>
  );
}

export function SkydiveReplyReveal({ title = 'Re: hiking plan', reply = 'Here is the route and ascent.',sender='Skydive',first='Route',second='Climb',a='Oregon Coast Trail',b='Daily elevation gain' }: Partial<Record<'title'|'reply'|'sender'|'first'|'second'|'a'|'b',string>>) {
  return (
    <CardMerge
      cues={[0.38, 0.92, 1.46]}
      focusIndex={2}
      merge={2.55}
      into={{ x: 320, y: 310, w: 1280, h: 610 }}
      cards={[
        { label:first, content: <EmailCard from={sender} subject={first} body={a} accent /> },
        { label:second, content: <EmailCard from={sender} subject={second} body={b} /> },
        { label: 'Reply', content: <EmailCard from={sender} subject={title} body={reply} accent expand /> },
      ]}
    />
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
  title = 'Forecasting is harder',
  speaker = 'Sam Altman · a16z interview',
  marks = [],
}: { title?: string; speaker?: string; marks?: number[] }) {
  const t = useT();
  const year = title.normalize('NFKC').match(/^(\d{4})[, ]?(.+)/);
  const detail = year?.[2] ?? title;
  const enter = p(t, 0, 0.48);
  const reveal = p(t, marks[0] ?? 0.7, (marks[0] ?? 0.7)+0.5);
  const size = Math.min(114, 1800 / textWidth(detail, 1));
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

export function GovernanceBridge({
  title = 'Rules before rollout',
}: { title?: string }) {
  const t = useT();
  const enter = quintic(t, 0, 0.8);
  const bridge = q(t, 0.9, 1.8);
  const cards = [
    ['Models', 'Suggest solutions'],
    ['Government', 'Set limits'],
    ['Society', 'Stay in control'],
  ];
  return (
    <AbsoluteFill style={{ background: S.bg }}>
      <div style={{ position: 'absolute', left: 150, top: 100, ...textBase(58, 880), opacity: enter }}>{title}</div>
      <div style={{ position: 'absolute', left: 150, top: 188, color: S.muted, fontFamily: S.mono, fontSize: 24 }}>POST-QUANTUM / GOVERNANCE / CONTROL</div>
      {cards.map(([label, detail], i) => {
        const x = 160 + i * 560;
        const on = quintic(t, 0.35 + i * 0.18, 0.95 + i * 0.18);
        return (
          <React.Fragment key={label}>
            <div style={{ position: 'absolute', left: x, top: 420, width: 440, height: 250, padding: 34, border: `2px solid ${i === 1 ? S.accent : S.line}`, background: i === 1 ? '#192618' : '#111912', opacity: on, transform: `translateY(${(1 - on) * 28}px)` }}>
              <div style={{ color: i === 1 ? S.accent : S.muted, fontFamily: S.mono, fontSize: 25 }}>0{i + 1}</div>
              <div style={{ ...textBase(48, 860), marginTop: 28 }}>{label}</div>
              <div style={{ color: S.muted, fontSize: 27, lineHeight: 1.35, marginTop: 22 }}>{detail}</div>
            </div>
            {i < 2 && <div style={{ position: 'absolute', left: x + 440, top: 545, width: 120, height: 3, background: S.line }}><div style={{ width: `${Math.round(bridge * 100)}%`, height: '100%', background: S.accent }} /></div>}
          </React.Fragment>
        );
      })}
      <div style={{ position: 'absolute', left: 160, right: 160, bottom: 188, color: S.accent, fontSize: 31 }}>Update safeguards before accelerating.</div>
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
    case 'GitHubRepoEvidence': return <GitHubRepoEvidence name={title.includes('Archify') ? 'Archify' : 'Hindsight'} description={action} />;
    case 'GitHubWorkflowHandoff': return <GitHubWorkflowHandoff />;
    case 'SkydiveEmailQuestion': return <SkydiveEmailQuestion />;
    case 'SkydiveTaskFlow': return <SkydiveTaskFlow />;
    case 'SkydiveInterfaceDemo': return <SkydiveInterfaceDemo label="Oregon Coast Trail" detail={action} />;
    case 'SkydiveReplyReveal': return <SkydiveReplyReveal />;
    case 'InterviewHook': return <InterviewHook title={title} />;
    case 'PredictionGap': return <PredictionGap />;
    case 'GovernanceBridge': return <GovernanceBridge title={title} />;
    case 'RenaissanceTurn': return <RenaissanceTurn />;
  }
}

export const caseSceneMeta: Record<CaseSceneId, { name: string; group: string; description: string; usage: string; tags: string[] }> = {
  GitHubTrendOpening: { name: 'Ranking Opener', group: 'Data and Time', usage: 'Open with a ranked list', description: 'Scale bars to the values and highlight first place.', tags: ['leaderboard','ranking','ascending','descending','table'] },
  GitHubStarDifference: { name: 'Combined Comparison', group: 'Data and Time', usage: 'Compare a leader with a sum', description: 'Compare first place with the sum of second and third on one scale.', tags: ['stars','gap','sum'] },
  GitHubRepoEvidence: { name: 'Repository Zoom', group: 'Interfaces and Actions', usage: 'Introduce a repository', description: 'Open a sample repository page and enlarge its description.', tags: ['GitHub','repository','screen'] },
  GitHubWorkflowHandoff: { name: 'Workflow Handoff', group: 'Processes and Relationships', usage: 'Connect successive outputs', description: 'Pass each output into the next step as its input.', tags: ['workflow','process','steps'] },
  SkydiveEmailQuestion: { name: 'Inbox Question', group: 'Openers and Emphasis', usage: 'Introduce a user problem', description: 'Distill two emails into one question.', tags: ['inbox','prompt','email'] },
  SkydiveTaskFlow: { name: 'Task Steps', group: 'Processes and Relationships', usage: 'Break down a task', description: 'Split one agent task into four consecutive steps.', tags: ['agent','workflow','instructions'] },
  SkydiveInterfaceDemo: { name: 'Task Window', group: 'Interfaces and Actions', usage: 'Show work in progress', description: 'Expand the task window while keeping its status visible.', tags: ['interface','product','demo'] },
  SkydiveReplyReveal: { name: 'Reply Summary', group: 'Media and Results', usage: 'Present the results', description: 'Gather multiple outputs into one email reply.', tags: ['results','reply','email'] },
  InterviewHook: { name: 'Quote Opener', group: 'Openers and Emphasis', usage: 'Introduce an interview', description: 'Open with the source, speaker and one key claim.', tags: ['quote','podcast','interview'] },
  PredictionGap: { name: 'Forecast Window', group: 'Data and Time', usage: 'Contrast past and future', description: 'Place a known time span and an uncertain forecast on the same scale.', tags: ['forecast','timeline','uncertainty'] },
  GovernanceBridge: { name: 'Governance Path', group: 'Processes and Relationships', usage: 'Explain oversight', description: 'Connect model capabilities, government rules and public oversight in sequence.', tags: ['governance','risk','policy'] },
  RenaissanceTurn: { name: 'Change of Perspective', group: 'Openers and Emphasis', usage: 'Offer an alternative view', description: 'Move from a common assumption to another possibility.', tags: ['reversal','closing','opinion'] },
};

export const caseSceneIds = Object.keys(caseSceneMeta) as CaseSceneId[];
