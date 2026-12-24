import React, {type ReactNode} from 'react';
import {AbsoluteFill, Img, useVideoConfig} from 'remotion';
import {clamp, mix, p, q, quintic, textWidth} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';

const paper=S.ink, dark=S.bg;
export const editorialSurface={backgroundColor:S.bg,color:S.ink,fontFamily:S.body};
const limeFace={backgroundColor:S.accent};
const graphiteFace={background:S.dark};
const dormant=S.dark;
const fit=(str:string,px:number,width:number)=>Math.min(px,width/textWidth(str,1));

type Region=[number,number,number,number];
function cell(i:number,n:number) {
  const cols=Math.ceil(Math.sqrt(n)), step=596/cols;
  return {x:1137+i%cols*step,y:253+Math.floor(i/cols)*step,size:step*.84};
}

// Outgoing poses use the exact geometry of the next component's first frame.
export function HighlightToGrid({progress:t,box:[x,y,w,h],total}:{progress:number;box:Region;total:number}) {
  const n=Math.min(100,total), cols=Math.ceil(Math.sqrt(n)), rows=Math.ceil(n/cols);
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <AbsoluteFill style={{...editorialSurface,opacity:q(t,.04,.71)}}/>
    <svg width={1920} height={1080} style={{position:'absolute',opacity:q(t,0,.16)}}>
      {Array.from({length:n},(_,i)=>{
        const a=cell(i,n), lag=i/n*.21,k=q(t,.12+lag,.78+lag);
        const geometry={x:mix((x+w*(i%cols)/cols)*1920,a.x,k),y:mix((y+h*Math.floor(i/cols)/rows)*1080,a.y,k),
          width:mix(1920*w/cols+1,a.size,k),height:mix(1080*h/rows+1,a.size,k),rx:6*k};
        return <g key={i}><rect {...geometry} fill={dormant} opacity={.85}/><rect {...geometry} fill={S.accent} opacity={1-q(t,.54+lag,.78+lag)}/></g>;
      })}
    </svg>
  </AbsoluteFill>;
}

export function QuestionLead({progress:t,side,label}:{progress:number;side:'left'|'right';label:string}) {
  const k=quintic(t,.04,1),size=mix(60,295,k),x=94+textWidth(label.slice(0,-1),42)+52;
  return <AbsoluteFill>
    <AbsoluteFill style={{...editorialSurface,opacity:q(t,0,.78)}}/>
    <div style={{position:'absolute',left:mix(side==='left'?x:1920-140,960,k)-size/2,top:mix(121,514,k)-size/2-40*Math.sin(k*Math.PI),
      width:size,height:size,...limeFace,color:dark,borderRadius:14,opacity:q(t,0,.15),transform:`rotate(${(side==='left'?1:-1)*6*Math.sin(k*Math.PI)}deg)`,
      display:'flex',alignItems:'center',justifyContent:'center',fontFamily:S.mono,fontSize:size*.7,fontWeight:700}}>?</div>
  </AbsoluteFill>;
}

// One fixed population changes coordinate systems: quantity grid -> elapsed time.
export function RateCalendar({total,daily,unit,marks=[]}:{total:number;daily:number;unit:string;marks?:number[]}) {
  const t=useT(), [rate=1,count=2.4,result=3.8]=marks;
  const days=total/daily,years=days/365.25;
  const sweep=q(t,0,count+.05),unroll=quintic(t,result-.68,result+.18);
  const number=Math.round(total*sweep).toLocaleString('en-US');
  const n=Math.min(100,total),intro=p(t,0,.36);
  const span=years>=1?years:days;
  const answer=String(+span.toFixed(1));
  const spanUnit=(years>=1?'year':'day')+(answer==='1'?'':'s');
  const valueSize=fit(total.toLocaleString('en-US'),188,670);
  const showAnswer=q(t,result-.22,result+.12);
  const premise=`${daily.toLocaleString('en-US')} ${daily===1 && unit==='items'?'item':unit} per day`;
  const perCell=total%n===0?`Per cell: ${(total/n).toLocaleString('en-US')} ${unit}`:'Illustration';
  return <AbsoluteFill style={{...editorialSurface,fontFamily:S.body,color:paper}}>
    <div style={{position:'absolute',left:146,top:345-122*unroll,fontSize:fit(premise,62,890),fontWeight:650,
      color:S.muted,opacity:p(t,rate,rate+.35)}}>{premise}</div>
    <div style={{position:'absolute',left:136,top:456-135*unroll,display:'flex',alignItems:'baseline',gap:20,lineHeight:1,
      opacity:intro,transformOrigin:'left top',transform:`scale(${1-.48*unroll})`}}>
      <b style={{fontFamily:S.mono,fontSize:valueSize}}>{number}</b>
      <span style={{fontSize:fit(unit,72,230)}}>{unit}</span>
    </div>
    <div style={{position:'absolute',left:138,top:485,opacity:showAnswer,transform:`translateY(${(1-showAnswer)*30}px)`,display:'flex',alignItems:'baseline',gap:25,lineHeight:1,fontWeight:800,color:S.accent}}>
      <span style={{fontSize:82}}>≈</span><b style={{fontFamily:S.mono,fontSize:fit(answer,180,1030)}}>{answer}</b><span style={{fontSize:94}}>{spanUnit}</span>
    </div>
    <svg width={1920} height={1080} style={{position:'absolute'}}>
      <text x={1435} y={207} fill={S.muted} fontSize={fit(perCell,40,630)} opacity={1-unroll} textAnchor="middle">{perCell}</text>
      {Array.from({length:n},(_,i)=>{
        const u=i/(n-1),k=q(unroll,u*.25,.75+u*.25),lit=clamp(sweep*n-i),a=cell(i,n);
        return <rect key={i} x={mix(a.x,146+u*1610,k)} y={mix(a.y,764,k)} width={mix(a.size,6,k)} height={mix(a.size,15,k)} rx={mix(6,2,k)} fill={lit?S.accent:dormant} opacity={(lit?.5+lit*.5:.85)*(1-k)}/>;
      })}
      <g opacity={showAnswer} fontSize={44} fill={S.muted}>
        <rect x={146} y={764} width={1610} height={12} rx={6} fill={S.dark}/>
        <rect x={146} y={764} width={1610*showAnswer} height={12} rx={6} fill={S.accent}/>
        <circle cx={146+1610*showAnswer} cy={770} r={17} fill={S.accent}/>
        <text x={146} y={851}>0</text>
        <text x={1756} y={851} textAnchor="end">{(+days.toFixed(1)).toLocaleString('en-US')} days</text>
      </g>
    </svg>
  </AbsoluteFill>;
}

// The selected tile expands to the original image, not a library screenshot.
export function SelectionWall({many,few,detail,summary,marks=[],tiles,children}:{many:string;few:string;detail:string;summary?:string;marks?:number[];tiles?:string[];children?:ReactNode}) {
  const t=useT(),[spread=1.1,filter=2.8,group=4.3,open=summary?4.98:5.8]=marks;
  const {durationInFrames,fps}=useVideoConfig();
  const finish=Math.max(open+.68,Math.min(open+1.22,(durationInFrames-1)/fps));
  const bloom=quintic(t,spread-.18,spread+.55),collect=q(t,filter,filter+.75);
  const zoom=tiles?quintic(t,open-.06,finish):quintic(t,open,open+.68);
  const caption=t<filter+.14?many:few;
  const quantity=caption.match(/^(?:数|几|上|约|近)?[一二两三四五六七八九十百千万亿\d,.]+[条个项份组张]?/)?.[0]??'';
  const change=q(t,filter,filter+.14)-q(t,filter+.14,filter+.41);
  const breathe=18*q(t,0,spread-.1)*(1-bloom);
  return <AbsoluteFill style={{...editorialSurface,fontFamily:S.body,overflow:'hidden'}}>
    <div style={{position:'absolute',top:100,width:'100%',textAlign:'center',fontSize:fit(caption,85,1480),fontWeight:740,color:paper,
      opacity:bloom*(1-zoom)*(1-change),transform:`translateY(${(1-bloom)*30+change*(t<filter+.14?-16:16)}px)`}}>
      <span style={{color:S.accent}}>{quantity}</span>{caption.slice(quantity.length)}</div>
    <div style={{position:'absolute',width:'100%',textAlign:'center',top:219,fontSize:31,color:'#c4cecb',opacity:bloom*(1-zoom)}}>Not to scale</div>
    {Array.from({length:55},(_,i)=>i).sort((a,b)=>Number(a===27)-Number(b===27)).map(i=>{
      const center=i===27,r=Math.floor(i/11),c=i%11;
      const kept=r>0&&r<4&&[2,5,8].includes(c);
      const lag=Math.abs(c-5)*.045+Math.abs(r-2)*.036;
      const enter=center?1:q(t,spread-.17+lag,spread+.43+lag);
      const weight=kept?1:1-q(t,filter+(i%5)*.023,filter+.24+(i%5)*.023);
      const move=kept?quintic(t,filter+.16,filter+.75):0;
      const delay=(r-1)*.055+(c-2)*.015;
      const k=q(t,group+delay,group+.36+delay),reveal=center?zoom:0;
      const tile=kept?tiles?.[(r-1)*3+(c-2)/3]:undefined;
      const uncover=tile?q(t,filter+.32+delay,Math.min(group+.18,filter+.70+delay)):0;
      const w=mix(mix(center?295+breathe:116,116,bloom)+move*(tile?270:228),1920,reveal);
      const h=mix(mix(center?295+breathe:90,90,bloom)+move*(tile?96:80),1080,reveal);
      const x=mix(960+(c-5)*mix(142,tile?145:125,move)*enter,960,reveal);
      const y=mix(mix(514,565+(r-2)*mix(110,tile?211:191,move),enter*bloom),540,reveal);
      const lift=center?k*(1-zoom):0;
      const depth=center?1:1-.045*Math.abs(c-5)*(1-move);
      const scale=(.6+.4*weight)*depth+.085*lift+.025*Math.sin(move*Math.PI)-(tile && !center ? .055*k+.14*zoom : 0);
      return <div key={i} style={{position:'absolute',left:x-w/2,top:y-h/2,width:w,height:h,borderRadius:14*(1-reveal),
        overflow:'hidden',...(center?limeFace:graphiteFace),boxSizing:'border-box',
        opacity:enter*weight*(center?1:(1-zoom)*depth*(1-.28*k)),transform:`scale(${scale}) rotate(${(c-5)*2*(1-enter)}deg)`}}>
        {kept && !center && <AbsoluteFill style={{border:`3px solid ${S.accent}`,borderRadius:13,opacity:collect*(1-k)*.65}}/>}
        {center && <AbsoluteFill style={{alignItems:'center',justifyContent:'center',fontFamily:S.mono,fontWeight:700,fontSize:Math.min(w,h)*.7,
          color:dark,opacity:1-k}}>?</AbsoluteFill>}
        {tile && <AbsoluteFill style={{opacity:uncover,background:dark,overflow:'hidden',clipPath:`inset(0 ${100*(1-uncover)}% 0 0)`}}>
          <Img src={tile} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${1.1-.1*uncover+.05*k})`}}/>
          {center && <AbsoluteFill style={{background:'linear-gradient(90deg,#061316ee,transparent 85%)',color:'white',fontSize:fit(detail,40,300),
            fontWeight:740,justifyContent:'flex-end',padding:'0 0 24px 26px',border:`5px solid ${S.accent}`,borderRadius:14,boxSizing:'border-box'}}>{detail}</AbsoluteFill>}
        </AbsoluteFill>}
        {kept && !tile && <AbsoluteFill style={{opacity:k*(1-reveal),justifyContent:'center',alignItems:'center',gap:14,transform:`translateY(${20*(1-k)}px)`}}>
          {center?<b style={{fontSize:fit(detail,38,300),color:dark,marginTop:children?90:0}}>{detail}</b>:
            [.73,.55+.05*(i%4),.31+.06*(i%5)].map((v,j)=><div key={j} style={{height:j?8:12,alignSelf:'flex-start',marginLeft:38,width:`${v*100}%`,background:j?'#839391':'#b4c2c0',borderRadius:3}}/>)}
        </AbsoluteFill>}
        {center && tile && children && <AbsoluteFill style={{opacity:q(zoom,.01,.24),overflow:'hidden'}}>
          <div style={{position:'absolute',width:1920,height:1080,left:'50%',top:'50%',transformOrigin:'0 0',
            transform:`scale(${mix(.43,1,zoom)}) translate(-50%,${mix(-24,-50,zoom)}%)`}}>{children}</div>
        </AbsoluteFill>}
        {center && !tile && k>0 && <div style={{position:'absolute',width:1920,height:1080,left:mix(97,0,reveal),top:mix(13,0,reveal),transformOrigin:'0 0',
          transform:`scale(${mix(150/1920,1,reveal)})`,opacity:children?k:reveal,background:S.bg}}>
          {children??<AbsoluteFill style={{justifyContent:'center',alignItems:'center',color:S.accent,fontSize:fit(detail,138,1600),fontWeight:850,gap:40}}>{detail}
            {summary && <span style={{color:S.ink,fontSize:fit(summary,65,1560),fontWeight:650}}>{summary}</span>}
          </AbsoluteFill>}
        </div>}
      </div>;
    })}
  </AbsoluteFill>;
}
