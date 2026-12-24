import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mix, p, q, textWidth} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';

const ink=S.bg, paper=S.ink, lime=S.accent;
const items=(n:number)=>Array.from({length:n},(_,i)=>i);
function Word({x,y,size,value,color=paper,alpha=1,center=false,width=1640}:{x:number;y:number;size:number;value:string;color?:string;alpha?:number;center?:boolean;width?:number}){
  return <text x={x} y={y} fill={color} opacity={alpha} textAnchor={center?'middle':'start'} fontFamily={S.body} fontWeight={800} fontSize={Math.min(size,width/textWidth(value,1))}>{value}</text>;
}
function Stage({children}:{children:React.ReactNode}){
  return <AbsoluteFill style={{background:ink}}><svg width={1920} height={1080}>{children}</svg></AbsoluteFill>;
}
function Die({x,y,scale,t,next=false}:{x:number;y:number;scale:number;t:number;next?:boolean}){
  const id=React.useId().replace(/:/g,'');
  const hi=next?lime:'#d4dedc';
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <defs><linearGradient id={id} x2="80%" y2="100%">
      <stop stopColor="#f6fff7"/><stop offset=".26" stopColor="#7c9389"/><stop offset=".49" stopColor="#d8e3dd"/><stop offset=".8" stopColor="#4c605b"/><stop offset="1" stopColor="#a5b7b4"/>
    </linearGradient></defs>
    {items(4).map(i=><g key={i} transform={`rotate(${90*i})`}>
      {items(18).map(j=><path key={j} d={`M${j*24-204} -216v-50`} stroke={j%4===0?lime:`url(#${id})`} strokeWidth={11} strokeLinecap="square"/>)}
    </g>)}
    <rect x={-232} y={-232} width={464} height={464} rx={26} fill="#1f302c" stroke={`url(#${id})`} strokeWidth={10}/>
    <rect x={-210} y={-210} width={420} height={420} rx={10} fill="#0b1715" stroke="#475b54" strokeWidth={4}/>
    {items(64).map(i=><rect key={i} x={-194+i%8*49} y={-194+Math.floor(i/8)*49} width={45} height={45} rx={3} fill={hi} opacity={.1+.46*Math.pow(.5+.5*Math.sin(i*.71-t*4),4)}/>)}
    <rect x={-110} y={-110} width={220} height={220} rx={12} fill={next?lime:`url(#${id})`}/>
    <Word x={0} y={32} value={next?'02':'01'} color={ink} size={94} center/>
    <circle cx={-220} cy={-220} r={6} fill={lime}/>
  </g>;
}

type BeatProps={marks?:number[]};
export function BranchElimination({words,conclusion,marks=[]}:BeatProps & {words:string[];conclusion:string}){
  const t=useT();
  const [reject=.5,retry=2]=marks;
  const stop=p(t,reject,reject+.3), fade=q(t,reject+.08,reject+.52);
  const second=p(t,retry,retry+.36), arrive=q(t,retry+.85,retry+1.15);
  const fork=(x:number,side:number)=>552+side*175*q(x,560,1040);
  // Keep the moving tip on the same smoothstep curve as the drawn track.
  const track=(side:number)=>`M310 552 H560 C720 552 880 ${fork(1040,side)} 1040 ${fork(1040,side)} H1320`;
  const route=(side:number,progress:number)=>{
    const x=mix(310,1320,progress), y=fork(x,side);
    const active=side>0;
    return <g opacity={active?second:1-.74*fade}>
      <svg x={276} y={290} width={x-276} height={535} overflow="hidden">
        <path transform="translate(-276 -290)" d={track(side)} stroke={S.muted} strokeWidth={14} fill="none"/>
        {active && <path transform="translate(-276 -290)" d={track(side)} stroke={lime} strokeWidth={14} fill="none"/>}
      </svg>
      <circle cx={x} cy={y} r={32} fill={active?lime:paper} stroke={ink} strokeWidth={12}/>
    </g>;
  };
  return <Stage>
    <Word x={160} y={195} size={98} value={conclusion} color={paper} width={1330}/>
    <Word x={1575} y={178} size={40} value="Example" color={paper} alpha={.64}/>
    {[-1,1].map(side=><path key={side} d={track(side)} fill="none" stroke={S.line} strokeWidth={16} strokeDasharray="18 16"/>)}
    {route(-1,q(t,0,reject))}
    {route(1,q(t,retry,retry+1))}
    <circle cx={310} cy={552} r={46} fill={S.dark}/>
    <circle cx={310} cy={552} r={22} fill={second?lime:paper}/>
    <Word x={310} y={665+22*(1-second)} size={64} value={words[0]} center color={paper} alpha={second} width={430}/>
    <g transform={`translate(1320 377) scale(${stop})`}>
      <circle r={67} fill={S.dark}/>
      <path d="M-26 -26L26 26M-26 26L26 -26" stroke={paper} strokeWidth={15}/>
    </g>
    <Word x={1435+28*(1-stop)} y={404} size={77} value={words[1]} color={paper} alpha={stop} width={375}/>
    <circle cx={1320} cy={727} r={43+31*arrive} stroke={lime} strokeWidth={6} fill="none" opacity={arrive*(.55+.2*Math.sin(7*t))}/>
    <Word x={1435+28*(1-arrive)} y={754} size={77} value={words[2]} color={paper} alpha={arrive} width={375}/>
  </Stage>;
}

export function SiliconStory({phase,title,result,marks=[]}:BeatProps & {phase:number;title:string;result:string}){
  const t=useT();
  const [a=1.1,b=2.3,c=3.4]=marks;
  const change=p(t,a,a+.65), end=q(t,b,b+.85);
  const spec=phase===2, compare=phase>=3;
  const onset=spec?c:a;
  const draw=q(t,onset,onset+.86);
  const pull=compare?q(t,phase===4?b:a,(phase===4?b:a)+.76):0;
  const cx=compare?mix(960,492,pull):535;
  const scale=1.08+.14*(1-p(t,-.1,.8))-.24*pull+.026*Math.sin(t*1.6);
  return <Stage>
    {items(22).map(i=>{
      const y=222+i*24, yy=y+(i-10)*12;
      return <g key={i}><path d={`M-10 ${yy} H92 L${92+Math.abs(y-yy)} ${y} H${cx}`} stroke="#284135" strokeWidth={3} fill="none"/>
        <path d={`M-10 ${yy} H92 L${92+Math.abs(y-yy)} ${y} H${cx}`} stroke={lime} opacity={.64} strokeWidth={3} strokeDasharray="32 470" strokeDashoffset={-t*215+i*127} fill="none"/></g>;
    })}
    <Die x={cx} y={470} scale={scale} t={t} next={spec && end>.6}/>
    {!compare && <>
      <Word x={942} y={242} size={43} value={spec?'Hypothesis / Design target':phase===1?'Compute / Projection':'Sam Altman · a16z interview'} color={lime}/>
      <Word x={934} y={425} size={121} width={880} value={title}/>
      <Word x={934} y={593+32*(1-draw)} size={124} width={880} value={result} color={lime} alpha={draw}/>
      {spec ? <g opacity={change}>
        {items(20).map(i=><rect key={i} x={947+i*39} y={685} width={32} height={76} rx={4} fill={lime} opacity={i<10?1:1-.86*q(draw,(19-i)*.06,(19-i)*.06+.42)}/>)}
        <Word x={945} y={826} size={38} value="Same task / Relative energy use"/>
      </g> : <g opacity={.92}>
        {items(44).map(i=>{const h=14+(i+1)*2*(.65+.35*Math.sin(i*.6+t*3));return <rect key={i} x={947+i*18} y={764-h} width={10} height={h} fill={i/44<change?lime:'#65736b'}/>})}
      </g>}
    </>}
    {compare && <>
      <Word x={960} y={142} size={74} value={title} center/>
      <g opacity={pull}>
        {items(7).map(i=><path key={i} d={`M747 ${410+20*i} H1170`} stroke={lime} strokeWidth={3} strokeDasharray="58 96" strokeDashoffset={-t*187+i*41}/>)}
        <Die x={1430} y={470} scale={scale*pull} t={t} next/>
        <Word x={960} y={845} size={70} value={result} center color={lime}/>
      </g>
    </>}
  </Stage>;
}

export function AgentReroute({task,unit,perGroup=100,marks=[]}:BeatProps & {task:string;unit:string;perGroup?:number}){
  const t=useT();
  const [goal=1,fork=2,fail=3.3,move=4.5,join=5.7]=marks;
  const split=q(t,fork,fork+.86), stop=q(t,fail,fail+.48), shift=q(t,move,move+1.2), done=q(t,join,join+.65);
  return <Stage>
    <Word x={132} y={244} size={155} width={660} color={paper} value={(100*perGroup).toLocaleString('en-US')}/>
    <Word x={140} y={331} size={54} color={paper} value={unit} width={585}/>
    <g opacity={p(t,goal,goal+.42)}>
      <rect x={132} y={408} width={592} height={144} fill={lime} rx={12}/>
      <Word x={166} y={507} size={78} value={task} color={ink} width={524}/>
    </g>
    <Word x={136} y={697} size={62} color={paper} value={shift>.2?'Join team B':stop>.5?'One path fails':'Try three paths'} alpha={split} width={618}/>
    <Word x={138} y={793} size={39} color={S.muted} value={`Each cell: ${perGroup} ${unit}`}/>
    {[0,1,2].map(i=><g key={i} opacity={split}>
      <Word x={864} y={242+i*260} size={60} color={paper} value={'ABC'[i]}/>
      <path d={`M949 ${219+i*260} h64`} stroke={S.line} strokeWidth={3}/>
    </g>)}
    {items(100).map(i=>{
      const row=Math.floor(i/10), col=i%10, lane=row<3?0:row<7?1:2;
      const r=row-[0,3,7][lane];
      const fly=lane===0?q(t,move+col*.052,move+.82+col*.052):0;
      const x=mix(1036+col*62,1062+col*62,split)+fly*158;
      const y=mix(184+row*62,140+lane*260+r*54,split)+fly*(260+r*2)-Math.sin(Math.PI*fly)*48;
      const shrink=lane===1?q(t,move,move+.68):0;
      const finalX=lane===1?mix(x,1062+col*36,shrink):x+fly*(208-col*26);
      return <g key={i} transform={`translate(${finalX} ${y}) scale(${(.25+.75*p(t,-.2+i*.009,.26+i*.009))*(1-.32*(shrink+fly))})`}>
        <rect width={50} height={50} rx={6} fill={lane===1 && shift>.1 || fly>.2?lime:S.line}/>
      </g>;
    })}
    <path d="M1048 222 H1698" stroke={S.muted} strokeWidth={10} opacity={stop*(1-shift)}/>
    <Word x={1060} y={249} size={57} value="Stop" alpha={shift} color={S.muted}/>
    <path d="M1798 455 l14 18 34 -46" stroke={lime} strokeWidth={10} fill="none" opacity={done}/>
  </Stage>;
}

export function HorizonRuler({first,second,third,title='How far can he see?',marks=[]}:BeatProps & {first:number;second:number;third:number;title?:string}){
  const t=useT(), [a=2,b=3.7]=marks;
  const change=q(t,b,b+.84), start=p(t,a,a+.9);
  const span=Math.max(1,second-first), short=Math.max(0,third-second);
  const end=200+1430*start*mix(1,Math.min(1,short/span),change);
  return <Stage>
    <Word x={192} y={201} size={67} value={title}/>
    <Word x={179} y={466} size={185} value={`${change>.5?short:span} yr`} color={lime} alpha={start}/>
    <path d="M200 630 H1630" stroke="#596560" strokeWidth={8}/>
    {items(41).map(i=><path key={i} d={`M${200+i*35.75} 630 v${i%10?-26:-64}`} stroke="#87948b" strokeWidth={3}/>)}
    <path d={`M200 630 H${end}`} stroke={lime} strokeWidth={14}/>
    <circle cx={end} cy={630} r={22} fill={lime}/>
    <Word x={200} y={766} size={72} value={String(change>.5?second:first)}/>
    <Word x={end} y={766} size={72} value={String(change>.5?third:second)} color={lime} alpha={q(start,.45,.85)} center/>
  </Stage>;
}
