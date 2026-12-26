import React from 'react';
import {AbsoluteFill,useVideoConfig} from 'remotion';
import {mix,p,q,springAt,textWidth,typed,wipe} from '../../motion';
import {S} from '../core/theme';
import {center,useT} from '../core/ui';
import {editorialSurface} from './Editorial';

// Queue length illustrates congestion, not measured throughput.
export function BottleneckFlow({words,conclusion,marks=[]}:{words:string[];conclusion:string;marks?:number[]}) {
  const t=useT(),[at=1.85]=marks;
  const {width,height}=useVideoConfig();
  const compact=width<=height,tall=height>width;
  const w=compact?1080:1920,h=compact?height:1080;
  const pitch=compact?(tall?91:55):99;
  const gate=compact?(tall?1130:674):1070;
  const lane=compact?313:557;
  const size=pitch*.72;
  const release=[at,at+.64].map(time=>q(t,time,time+.59));
  const fit=(text:string,max:number,room:number)=>Math.min(max,room/Math.max(1,
    Array.from(text).reduce((n,c)=>n+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.67),0)));
  const labelSize=Math.min(...words.map(word=>fit(word,compact?65:71,compact?498:375)));
  const axisEnd=gate+pitch*5.8;
  const output=gate+pitch*4.75;
  const pulse=release.reduce((sum,r)=>sum+Math.sin(Math.PI*r),0);
  return <AbsoluteFill style={editorialSurface}>
    <svg width={w} height={h} fill={S.ink} textAnchor="middle" fontFamily={S.body} fontWeight={750}>
      <text x={w/2} y={compact?h*.134:275} fontSize={fit(conclusion,compact?87:110,w*.86)}>{conclusion}</text>
      <g transform={compact?`translate(${lane} 0) rotate(90)`:`translate(0 ${lane})`}>
        <path d={`M${gate-8.9*pitch} 0H${axisEnd}l-25 -25m25 25-25 25`} stroke={S.line} strokeWidth={6} fill="none"/>
        {Array.from({length:7},(_,i)=>{
          const arrive=q(t,at*(i*.1-.12),at*(i*.1+.26));
          const advance=release.slice(0,Math.min(i,2)).reduce((a,b)=>a+b,0);
          const start=gate+pitch*(-1.74-i+advance-.9*(1-arrive));
          const x=mix(start,output-i*pitch,release[i]??0);
          return <rect key={i} x={x-size/2} y={-size/2} width={size} height={size} rx={size*.16}
            fill={x>gate?S.accent:S.ink} opacity={arrive}/>;
        })}
        {[1,-1].map(side=><path key={side} transform={`translate(${gate} 0) scale(${pitch/100} ${side*pitch/100})`}
          d={`M-130 120 L-42 ${55-pulse*9} H42 L130 120`} fill="none" stroke={S.accent} strokeWidth="15" strokeLinejoin="round" strokeLinecap="round"/>)}
      </g>
      {words.map((word,i)=>{
        const pos=[gate-5.05*pitch,gate,output-.45*pitch][i];
        return <text key={i} x={compact?523:pos} y={compact?pos+labelSize*.33:828}
          textAnchor={compact?'start':'middle'} fontSize={labelSize} fill={i===1?S.accent:S.ink}
          opacity={i===2?.53+.47*release[0]:1}>{word}</text>;
      })}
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
  const split=conclusion.match(/^(.{1,24},\s+)(.{2,})$/u);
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
  const t=useT(),{width,height}=useVideoConfig();
  const compact=width<=height,tall=height>width;
  const count=total/perCell,cols=Math.ceil(Math.sqrt(count)),rows=Math.ceil(count/cols);
  const side=compact?(tall?866:535):818;
  const step=Math.min(208,side/cols), cx=compact?540:1410, cy=compact?(tall?1330:759):540;
  const progress=q(t,1.1,3.04)*(count-1);
  const lit=1+Math.floor(progress);
  const number=(n:number)=>n.toLocaleString('en-US');
  const equation=`${number(count)} × ${number(perCell)} = ${number(total)}`;
  const legend=`${number(perCell)} ${unit} per cell`;
  const fit=(s:string,max:number,w:number)=>Math.min(max,w/Array.from(s).reduce((a,c)=>a+(/[^\x00-\x7f]|[MW@]/.test(c)?1:.66),0));
  const textWidth=compact?905:750;
  const square=compact&&!tall;
  const readout=Math.min(square?130:184,textWidth/(number(total).length*.63));
  return <AbsoluteFill style={{background:S.bg}}>
    <svg width={compact?1080:1920} height={compact?height:1080} fontFamily={S.body} fill={S.ink} fontWeight={750}>
      <g transform={`translate(${compact?540:115} ${square?91:tall?218:258})`} textAnchor={compact?'middle':'start'}>
        <text fontSize={fit(title,square?46:56,textWidth)}>{title}</text>
        <text y={square?142:230} fontFamily={S.mono} fontSize={readout} fill={S.accent}>{number(lit*perCell)}</text>
        <text y={square?228:357} fontSize={square?42:56}>{unit}</text>
        <g transform={`translate(${compact?-textWidth/2:0} ${square?256:425})`}>
          <path d={`M0 0h${textWidth}`} stroke={S.line} strokeWidth="4"/>
          <path d={`M0 0h${textWidth*lit/count}`} stroke={S.accent} strokeWidth="6"/>
        </g>
        <text y={square?315:515} fontSize={fit(legend,40,textWidth)}>{legend}</text>
        <text y={square?372:589} fontSize={fit(equation,39,textWidth)} fill={S.muted} opacity={p(t,3.04,3.43)}>{equation}</text>
      </g>
      {Array.from({length:count},(_,i)=>{
        const col=i%cols,row=Math.floor(i/cols);
        const rowLength=Math.min(cols,count-row*cols);
        const x=cx+(col-(rowLength-1)/2)*step,y=cy+(row-(rows-1)/2)*step;
        const delay=.33*(col+row)/(cols+rows-2);
        const show=i===0?1:wipe(t,.28+delay,.74+delay);
        const flash=i>0&&i<lit?(1-q((progress-i)/Math.max(1,count-1),0,.12))*(1-q(t,3.04,3.32)):0;
        const size=step*(.81+.1*flash)*show;
        return <rect key={i} x={x-size/2} y={y-size/2} width={size} height={size}
          rx={size*.13} fill={i<lit?S.accent:S.dark}/>;
      })}
    </svg>
  </AbsoluteFill>;
}
