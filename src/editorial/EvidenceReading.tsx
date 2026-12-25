import React from 'react';
import {q, textWidth, requireTimes} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';
import type {Params} from '../registry/catalog';

type Reading={data:Params; marks?:number[]};
type View=Reading & {time:number; vertical?:boolean};
const fit=(s:string,w:number,h:number)=>Math.min(h,w/Math.max(1,textWidth(s,1)*1.12));
const ink='#f5f6f1';
const stage=(vertical:boolean):React.CSSProperties=>({position:'absolute',width:1080,height:1344,top:vertical?0:-132,left:vertical?0:420,
  transform:vertical?'none':'scale(.79)',fontFamily:S.body,color:ink,background:'radial-gradient(ellipse closest-side,#293434,transparent)',perspective:2300});
const pos=(top:number):React.CSSProperties=>({position:'absolute',left:0,width:'100%',top,textAlign:'center',fontWeight:650,whiteSpace:'nowrap'});

// Studio uses editable extracts. The episode can supply the matching source pixels instead.
export function DocumentView({time:t,vertical=false,data:d,marks=[.95,3.23,5.34],clips}:View & {clips?:[string,string]}) {
  requireTimes(...marks);
  const [a,b,c]=marks, enter=q(t,0,.58),swap=q(t,b-.54,b+.32),second=q(t,b,b+.65),read=q(t,c,c+.42);
  return <div style={stage(vertical)}>
    {[0,1].map(i=>{
      const label=String(i?d.second:d.first),quote=String(i?d.right:d.left);
      const focus=i?second:enter, mark=i?read:q(t,a,a+.46), width=fit(quote,835,87);
      const y=i?602+73*(1-second):325-283*swap+112*(1-enter);
      return <div key={i} style={{...pos(y),opacity:focus*(i?1:1-.31*second+.24*read),transform:`rotateX(${(1-focus)*20}deg) rotateZ(${(1-focus)*(i?4:-4)}deg) scale(${i?.96+.04*read:1-.15*swap})`}}>
        <div style={{fontSize:fit(label,925,65),height:118}}>{label}</div>
        <div style={{position:'relative',width:956,height:320,margin:'auto',display:'grid',placeItems:'center',color:'#12201f',background:'linear-gradient(104deg,#dfe5e4,#fafbf8 24%,#ecf0ed 78%,#dbe3e1)',boxShadow:'1px 4px #a6afad,2px 8px #ebefed,4px 13px #aeb7b5,0 24px 47px #0009'}}>
          <div style={{position:'absolute',inset:'25px 62px',background:'repeating-linear-gradient(0deg,#4a636025 0 4px,transparent 4px 19px)',maskImage:'linear-gradient(black,transparent 29%,transparent 71%,black)',filter:'blur(2px)'}}/>
          <div style={{position:'relative',display:'flex',alignItems:'center',padding:'9px 14px',font:`600 ${width}px Georgia,${S.body}`}}>
            <div style={{position:'absolute',inset:0,transform:`scaleX(${mark})`,transformOrigin:'left',background:S.accent,opacity:i?.68:1}}/>
            {clips?<img style={{width:i?864:730,mixBlendMode:'multiply'}} src={clips[i]}/>:<span style={{position:'relative'}}>{quote}</span>}
          </div>
        </div>
      </div>;
    })}
    {!!+d.showNotes && <div style={{...pos(824+320*q(t,b-.54,b)),fontSize:fit(String(d.note),910,93),color:S.accent,opacity:q(t,a+.18,a+.47)*(1-.42*second+.42*read)}}>{d.note}</div>}
  </div>;
}

export function rowsOf(d:Params){
  const rows=String(d.rows).normalize('NFKC').split(',').map(s=>s.trim());
  if(rows.length<2||rows.length>5||rows.some(r=>!r||r.length>26)||new Set(rows).size!==rows.length||+d.row>rows.length)
    throw Error('Enter 2 to 5 distinct row names of up to 26 characters each and select a target row in the table.');
  return rows;
}

export function RecordView({time:t,vertical=false,data:d,marks=[1,2,3.5,5,6,7]}:View){
  requireTimes(...marks);
  const rows=rowsOf(d), index=+d.row-1;
  const [roll,locate,reveal,limit,compare,answer]=marks;
  const travel=q(t,roll,locate-.1),pick=q(t,locate,locate+.42),rise=q(t,locate+.25,reveal-.07),result=q(t,reveal,reveal+.34);
  const explain=+d.showNotes?q(t,limit,limit+.5):0;
  const top=516-(rows.length-1)*71+242*(1-travel);
  const target=top+142*index;
  return <div style={stage(vertical)}>
    <div style={{...pos(44),fontSize:fit(String(d.title),960,70)}}>{d.title}</div>
    <div style={{...pos(top-168),font:`44px ${S.mono}`,color:'#bdc9c9',opacity:1-travel}}>{d.stamp}</div>
    {rows.map((name,i)=>{
      const active=i===index, on=active?pick:0, y=active?target+(526-target)*rise-210*explain:top+i*142;
      const size=fit(name,active?860-390*rise:860,47+17*on);
      return <div key={name} style={{position:'absolute',left:70,width:940,height:142,top:y,display:'flex',alignItems:'center',padding:'0 38px',font:`${active?650:500} ${size}px ${S.mono}`,whiteSpace:'nowrap',borderTop:'2px solid #435152',color:active?ink:'#c0cece',zIndex:active?1:0,
        opacity:active?1:1-pick,background:'linear-gradient(110deg,#273638,#182325)',transform:`scale(${1+.042*on})`,boxShadow:`0 ${24*on}px ${44*on}px rgba(0,0,0,${.46*on})`}}>
        {name}
        {active&&<><div style={{position:'absolute',left:0,width:8,height:'100%',background:S.accent,transform:`scaleY(${pick})`}}/>
          <div style={{position:'absolute',right:30,background:S.accent,color:'#0c1011',fontSize:fit(String(d.result),320,58),padding:'9px 20px',opacity:result,clipPath:`inset(0 ${100*(1-result)}% 0 0)`}}>{d.result}</div></>}
      </div>;
    })}
    {!!+d.showNotes&&<div style={{...pos(545+45*(1-explain)),opacity:explain}}>
      {[d.subject,d.question,d.note].map((v,i)=><div key={i} style={{height:i===1?209:116,fontSize:fit(String(v),930,i===0?57:79),color:i===2?S.accent:i===0?'#b4c1bf':ink,opacity:i===0?1:q(t,i===1?compare:answer,(i===1?compare:answer)+.34)}}>{v}</div>)}
    </div>}
  </div>;
}

export const DocumentPair=(p:Reading)=><DocumentView {...p} time={useT()}/>;
export const RecordFocus=(p:Reading)=><RecordView {...p} time={useT()}/>;
