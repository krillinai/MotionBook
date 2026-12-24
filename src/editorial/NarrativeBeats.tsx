import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mix,p,q,springAt,textWidth,typed,wipe} from '../../motion';
import {S} from '../core/theme';
import {center,useT} from '../core/ui';
import {editorialSurface} from './Editorial';

// Queue length illustrates congestion, not measured throughput.
export function BottleneckFlow({words,conclusion,marks=[]}:{words:string[];conclusion:string;marks?:number[]}) {
  const t=useT(), [at=1.85]=marks;
  const gate=q(t,at-.45,at+.06),emit=q(t,at+.12,at+.82);
  const release=[at,at+.66].map(a=>q(t,a,a+.58));
  return <AbsoluteFill style={editorialSurface}>
    <svg width="1920" height="1080" fill={S.ink} textAnchor="middle" fontFamily={S.body} fontWeight={750}>
      <text x={960} y={321} fontSize={Math.min(108,1550/textWidth(conclusion,1))} fontWeight={850}>{conclusion}</text>
      <path d="M185 552H1735l-29 -29m29 29-29 29" stroke={S.line} strokeWidth={6} fill="none"/>
      {Array.from({length:7},(_,i)=>{
        const arrive=q(t,at*(i*.11-.15),at*(i*.11+.27));
        const x=840-94*i-135*(1-arrive)+94*(release[0]+release[1]);
        const exit=release[i]??0;
        return <rect key={i} x={mix(x,1570-i*100,exit)-37} y={515} width={74} height={74} rx={15}
          fill={exit>.55?S.accent:S.ink} opacity={arrive*(.52+.48*Math.max(exit,1-i*.17))}/>;
      })}
      <rect x={952} y={465} width={184} height={174} rx={26} fill={S.dark}/>
      <circle cx={1044} cy={552} r={52} fill="none" stroke={S.line} strokeWidth={12}/>
      <circle cx={1044} cy={552} r={52} fill="none" stroke={S.accent} strokeWidth={12} strokeLinecap="round"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-q(t,at-.72,at+.55)} transform="rotate(-90 1044 552)"/>
      {words.map((word,i)=><text key={i} x={[520,1044,1530][i]} y={772} fontSize={Math.min(64,425/textWidth(word,1))}
        fill={i===1?S.accent:S.ink} opacity={[1,.54+.46*gate,.4+.6*emit][i]}>{word}</text>)}
    </svg>
  </AbsoluteFill>;
}

export function ChatExchange({sender,question,replies}: {sender:string;question:string;replies:string[]}) {
  const t=useT(),send=wipe(t,1.09,1.74);
  const press=q(t,1,1.12)-q(t,1.12,1.22);
  const shadow='0 4px 7px #25351c09, 0 18px 44px -12px #25351c26';
  const text=typed(question,t,.08,1.05);
  return <AbsoluteFill style={{background:S.bg,color:S.ink}}>
    <div style={{position:'absolute',left:232,right:232,top:96,borderBottom:'2px solid var(--mb-bar)',paddingBottom:31,
      display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:52,fontWeight:800}}>
      <div style={{...center,gap:24}}><div style={{width:57,height:57,...center,gap:5,background:S.onPaper,borderRadius:16}}>
        {[0,1,2].map(i=><div key={i} style={{width:6,height:17+12*Math.sin(t*6+i*1.7)**2,background:S.accent,borderRadius:3}}/>)}
      </div>{sender}</div><span style={{fontSize:31,color:S.muted}}>Example</span>
    </div>
    <div style={{position:'absolute',top:mix(516,239,send),right:232,width:mix(1456,Math.min(1456,100+textWidth(question,48)),send),
      background:S.windowBody,color:t<1.27?S.ink:S.onAccent,borderRadius:`34px 34px ${34-27*send}px 34px`,boxShadow:shadow,overflow:'hidden',
      fontSize:48,fontWeight:700,lineHeight:'70px',height:140,padding:'35px 46px',boxSizing:'border-box',whiteSpace:'nowrap'}}>
      <AbsoluteFill style={{background:S.accent,opacity:q(t,1.11,1.44)}}/>
      <span style={{position:'relative'}}>{text}<span style={{borderLeft:`4px solid ${S.ink}`,marginLeft:4,opacity:1-q(t,1.02,1.12)}}/></span>
      <div style={{...center,position:'absolute',right:30,top:25,width:90,height:90,borderRadius:45,background:S.bg,color:S.accent,
        opacity:1-q(t,1.1,1.27),transform:`scale(${1-.19*press}) translateY(${-36*q(t,1.11,1.29)}px)`}}>↑</div>
    </div>
    {replies.map((message,i)=>{
      const at=1.63+i*1.045, enter=p(t,at,at+.35), reveal=wipe(t,at+.22,at+.67);
      const read=q(t,at+.34,at+.6);
      return <div key={i} style={{position:'absolute',top:436+167*i,left:232,opacity:enter,transformOrigin:'24px 0',
        transform:`translateY(${42*(1-enter)}px) scale(${.89+.11*springAt(t,at,.69)})`,overflow:'hidden',boxShadow:shadow,
        background:S.windowBody,borderRadius:'6px 34px 34px 34px',padding:'32px 42px',height:132,boxSizing:'border-box',
        width:mix(188,100+textWidth(message,46),reveal),fontSize:46,lineHeight:'68px',whiteSpace:'nowrap',fontWeight:650}}>
        <span style={{display:'inline-block',opacity:read,transform:`translateY(${18*(1-read)}px)`}}>{message}</span>
        <div style={{position:'absolute',top:57,left:47,display:'flex',gap:15,opacity:1-q(t,at+.23,at+.36)}}>
          {[0,1,2].map(j=><div key={j} style={{width:19,height:19,borderRadius:10,background:'#677360',transform:`translateY(${8*Math.sin(t*15-j*1.3)}px)`}}/>)}
        </div>
      </div>;
    })}
  </AbsoluteFill>;
}

export function WordRelay({words,conclusion,index=false}:{words:string[];conclusion:string;index?:boolean}) {
  const t=useT(), settle=wipe(t,2.04,2.52);
  const widths=words.map(w=>Math.min(1470,textWidth(w,228)+42));
  const w=mix(mix(widths[0],widths[1],wipe(t,.52,.83)),widths[2],wipe(t,1.22,1.53));
  const underline=[0,.7,1.4].reduce((amount,at)=>amount+p(t,at+.11,at+.31)-q(t,at+.43,at+.56),0);
  const split=conclusion.match(/^(.{1,9}，(?:可能是|也许是|是)?)(.{2,})$/u);
  const lead=split?.[1]??'', key=split?.[2]??conclusion;
  return <AbsoluteFill style={{...editorialSurface,...center}}>
    {index && <div style={{...center,position:'absolute',top:190,gap:72}}>
      {words.map((word,i)=><span key={i} style={{color:t>=i*.7&&t<(i+1)*.7?S.accent:S.muted,fontWeight:700,fontSize:Math.min(44,360/textWidth(word,1))}}>{word}</span>)}
    </div>}
    {words.map((word,i)=>{
      const at=i*.7, enter=i?q(t,at-.18,at+.15):1, exit=i===2?settle:q(t,at+.52,at+.85);
      return <span key={i} style={{position:'absolute',fontWeight:900,whiteSpace:'nowrap',fontSize:Math.min(228,1400/textWidth(word,1)),
        opacity:enter*(1-exit),transform:`translateY(${292*(1-enter-exit)-28}px)`}}>{word}</span>;
    })}
    <div style={{position:'absolute',top:680,height:12,width:w,background:S.accent,borderRadius:6,
      transform:`scaleX(${underline})`}}/>
    <div style={{...center,flexDirection:'column',position:'absolute',gap:22,lineHeight:1.18,opacity:settle,
      transform:`translateY(${292*(1-settle)}px)`}}>
      {lead && <span style={{fontWeight:650,color:S.ink,fontSize:78}}>{lead}</span>}
      <span style={{fontWeight:850,whiteSpace:'nowrap',fontSize:Math.min(178,1500/textWidth(key,1)),color:S.accent}}>{key}</span>
    </div>
  </AbsoluteFill>;
}

export function ScaleGrid({total,perCell,unit,title}: {total:number;perCell:number;unit:string;title:string}) {
  const t=useT(),count=total/perCell,cols=Math.ceil(Math.sqrt(count)),rows=Math.ceil(count/cols);
  const step=Math.min(194,816/cols), unfold=wipe(t,.38,1.14);
  const progress=q(t,1.04,3.04)*(count-1);
  const lit=1+Math.floor(progress);
  const number=(n:number)=>n.toLocaleString('en-US');
  const done=p(t,3.05,3.55);
  const equation=`${number(count)} cells × ${number(perCell)} = ${number(total)}`;
  const intro=p(t,-.05,.5);
  return <AbsoluteFill style={{background:S.bg}}>
    <svg width={1920} height={1080} fontFamily={S.body} fill={S.ink} fontWeight={750}>
      <text x={132} y={277} fontSize={Math.min(55,725/textWidth(title,1))}>{title}</text>
      <text x={121} y={518+46*(1-intro)} opacity={intro} fontFamily={S.mono} fontSize={Math.min(183,1130/number(total).length)} fill={S.accent}>{number(lit*perCell)}</text>
      <text x={132} y={624} fontSize={57}>{unit}</text>
      <path d="M132 722 H824" stroke={S.line} strokeWidth={4}/>
      <path d={`M132 722 h${692*lit/count}`} stroke={S.accent} strokeWidth={5}/>
      <text x={132} y={805} fontSize={40}>{number(perCell)} {unit} per cell</text>
      <text x={132} y={882+22*(1-done)} fontSize={Math.min(40,690/textWidth(equation,1))} fill={S.muted} opacity={done}>{equation}</text>
      {Array.from({length:count},(_,i)=>{
        const col=i%cols,row=Math.floor(i/cols),delay=.32*(col+row)/(cols+rows-2);
        const show=i===0?unfold: wipe(t,.48+delay,1.05+delay);
        const x=1440+(col-(cols-1)/2)*step,y=540+(row-(rows-1)/2)*step;
        const age=(progress-i)/Math.max(1,count-1);
        const flash=i>0 && i<lit ? (1-q(age,0,.125))*(1-done) : 0;
        const size=i===0?mix(220,step*.81,unfold)*springAt(t,0,.58):step*(.81+.12*flash)*show;
        return <g key={i} transform={`translate(${mix(1440,x,show)} ${mix(540,y,show)})`}>
          <rect x={-size/2} y={-size/2} width={size} height={size} rx={size*.13} fill={i<lit?S.accent:S.dark}/>
          {flash>0 && <rect x={-size/2} y={-size/2} width={size} height={size} rx={size*.13} fill="white" opacity={flash*.8}/>}
        </g>;
      })}
    </svg>
  </AbsoluteFill>;
}
