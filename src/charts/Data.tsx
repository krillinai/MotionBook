import React, {type CSSProperties, type ReactNode} from 'react';
import {S} from '../core/theme';
import {focusNote, packaging} from '../core/Packaging';
import {mix,p,q,requireTimes,textWidth} from '../../motion';
import {center,textBase,useT} from '../core/ui';

const commas = new Intl.NumberFormat('en-US',{maximumFractionDigits:0});
export function fmt(n:number) {return commas.format(Math.round(n));}

function decimalPlaces(value:number) {
  return String(value).split('.')[1]?.length ?? 0;
}

export function countState(t:number, at:number, value:number, roll=.9) {
  const elapsed = t-at;
  const scale = 10 ** decimalPlaces(value);
  const count = Math.round(Math.abs(value) * scale * p(elapsed,.08,roll+.08)) / scale * Math.sign(value) || 0;
  return {count,open:p(elapsed,0,.32)};
}

type CounterProps = {
  value:number; label?:string; suffix?:string; prefix?:string; icon?:ReactNode;
  at?:number; roll?:number; out?:number; inline?:boolean; dark?:boolean;
  size?:number; style?:CSSProperties; cx?:number; cy?:number;
};

export function StarGain({value,at=0,out=1e9,roll=.9,label,prefix='+',suffix,icon,
  inline=false,size=64,dark=true,cx=960,cy=540,style}:CounterProps) {
  const now=useT();
  requireTimes(at,out);
  const digits=decimalPlaces(value);
  if (!Number.isFinite(value) || digits>4 || Math.abs(value)>Number.MAX_SAFE_INTEGER/10**digits ||
      Number(value.toFixed(digits))!==value || !(roll>0 && Number.isFinite(roll)))
    throw new RangeError('Invalid count or roll duration');
  const {count,open}=countState(now,at,value,roll);
  const opacity=open*(1-q(now,out,out+.3));
  if (!opacity) return null;
  const format=(n:number)=>(value<0 && prefix==='+'?'':prefix)+n.toLocaleString('en-US',{
    minimumFractionDigits:digits,maximumFractionDigits:digits,
  });
  const amount=format(count);
  if (inline) return <span style={{opacity,...style}}>{amount}{suffix}</span>;
  const accent=dark?S.accent:S.paperAccent;
  const units=2.6+textWidth(label??'',.67)+textWidth(format(value),1.12)+textWidth(suffix??'',.76);
  size=Math.min(size,1660/units);
  const base:CSSProperties={...focusNote,...center,...textBase(size),position:'absolute',left:cx,top:cy,whiteSpace:'nowrap',
    paddingInline:size*.48,height:size*1.75,gap:size*.24,backgroundColor:dark?S.dark:'white',
    color:dark?S.ink:S.onPaper,opacity,zIndex:50,boxShadow:S.shadow,
    transform:`translate(-50%, -50%) translateY(${(1-open)*size*.4}px)`};
  return <div style={{...base,...style}}>
    {label && <span style={{fontSize:'.62em',opacity:.82}}>{label}</span>}
    {icon===undefined ? <span style={{color:accent}}>★</span> : icon}
    <span style={{minWidth:textWidth(format(value),size),fontVariantNumeric:'tabular-nums',textAlign:'right'}}>{amount}</span>
    {suffix && <span style={{fontSize:'.7em',color:accent}}>{suffix}</span>}
  </div>;
}

export type RankRow = {rank:number; name:string; highlight?:boolean; icon?:ReactNode; value:number};
type Pair = {
  title:string; rows:readonly [RankRow,RankRow]; max:number; min?:number;
  unit?:string; gapLabel?:string; at?:number; gapAt?:number;
};
const track = 620;
export function barState(t:number, at:number, i:number, value:number, min:number, max:number) {
  if (![value,min,max].every(Number.isSafeInteger) || !(min<=value && value<=max && min<max))
    throw new RangeError('Score outside scale');
  const elapsed=t-at-i*.12;
  const amount=mix(min,value,q(elapsed,.06,.8));
  return {score:Math.round(amount),width:track*((amount-min)/(max-min))};
}

export function CompareBars({rows,max,min=0,title,at=0,gapAt=at+1.2,unit='',gapLabel='Gap'}:Pair) {
  const t=useT();
  requireTimes(at,gapAt);
  const ready=p(t,at,at+.38);
  const reveal=q(t,gapAt,gapAt+.32);
  const gap=Math.abs(rows[0].value-rows[1].value);
  return <div style={{position:'absolute',top:245,left:215,width:1490,padding:'42px 52px',boxSizing:'border-box',
    borderRadius:packaging.radius.card,background:S.windowBody,opacity:ready,boxShadow:S.shadow,
    transform:`translateY(${48*(1-ready)}px)`}}>
    <div style={{...textBase(40,600),color:S.muted,marginBottom:34}}>{title}</div>
    {rows.map(({rank,name,icon,value,highlight},index)=>{
      const {width,score}=barState(t,at,index,value,min,max);
      const tone=highlight?S.accent:S.ink;
      const scoreSize=Math.min(46,132/Math.max(1,textWidth(String(value),1),textWidth(String(min),1)));
      return <div key={index} style={{display:'grid',alignItems:'center',height:140,columnGap:24,
        gridTemplateColumns:`90px 1fr ${track}px`,paddingRight:150}}>
        <span style={{...center,...textBase(42),height:76,background:S.dark,color:tone,borderRadius:packaging.radius.number}}>{rank}</span>
        <div style={{display:'flex',alignItems:'center',gap:15,...textBase(Math.min(43,346/Math.max(textWidth(name,1),1)))}}>{icon}{name}</div>
        <div style={{height:66,position:'relative',background:'#8882',borderRadius:packaging.radius.file}}>
          <div style={{width,height:'100%',background:tone,borderRadius:'inherit'}}/>
          <span style={{...textBase(scoreSize),position:'absolute',top:'50%',left:track+18,width:132,textAlign:'right',
            color:S.ink,transform:'translateY(-50%)',fontVariantNumeric:'tabular-nums'}}>{score}</span>
        </div>
      </div>;
    })}
    <div style={{...textBase(40),opacity:reveal,textAlign:'right',marginTop:20}}>
      {gapLabel} <span style={{color:S.accent}}>{gap} {unit}</span>
    </div>
  </div>;
}
