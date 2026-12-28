import React from 'react';
import {Img,useVideoConfig} from 'remotion';
import {rowsOf} from './EvidenceReading';
import {q,quintic,textWidth,requireTimes} from '../../motion';
import {S} from '../core/theme';
import {useT} from '../core/ui';
import type {Params} from '../registry/catalog';

type Props={data:Params; marks?:number[]};
const stage:React.CSSProperties={position:'absolute',inset:0,perspective:2400,fontFamily:S.body,
  background:'var(--mb-canvas, radial-gradient(ellipse at 46% 40%,#273332,#101615 58%,#090d0d))',color:S.ink};
const paper:React.CSSProperties={position:'absolute',width:620,height:820,left:650,top:130,color:'#18211e',
  background:'linear-gradient(102deg,#c3cac8 0%,#f4f6f4 7%,#e4e9e6 93%,#cfd7d3)',
  boxShadow:'1px 3px #9ca6a2,2px 6px #dfe6e3,0 23px 55px #0006'};
const fit=(s:string,w:number,h:number)=>Math.min(h,w/Math.max(1,textWidth(s,1)*1.14));
function cues(input:number[]|undefined,defaults:number[]){
  if(input && input.length!==defaults.length)throw Error(`Expected ${defaults.length} timing marks.`);
  const times=input??defaults;requireTimes(...times);return times;
}
function Print({page=1}:{page?:number}){
  return <svg width="620" height="820" style={{position:'absolute',inset:0}} aria-hidden>
    {Array.from({length:26},(_,i)=><rect key={i} x="62" y={237+i*19} width={i%7===6?154+page%8*23:450+42*Math.cos(i*page)} height="6" fill="#31413e" opacity={i%7===6?.1:.21}/>) }
    <text x="554" y="766" fontSize="32" textAnchor="end" fill="#36423e">{page}</text>
  </svg>;
}

export function samples(d:Params){
  const fields=String(d.pages).normalize('NFKC').split(',').map(s=>s.trim());
  if(fields.length<2||fields.length>20||fields.some((s,i)=>!/^\d{1,5}$/.test(s)||+s<=+(fields[i-1]??0)))
    throw Error('Enter 2 to 20 strictly increasing positive page numbers of at most five digits each.');
  return fields.map(Number);
}

// The episode supplies matching page images in sample order. Never invent intermediate numbers.
export function PageTurn({data:d,marks,images}:Props & {images?:string[]}){
  const t=useT(),pages=samples(d),[a,b]=cues(marks,[.48,3.23]);
  if(images && (images.length!==pages.length||images.some(x=>!x)))throw Error('Provide one image per selected page.');
  const cursor=q(t,a,b)*(pages.length-1),active=Math.round(cursor);
  const {width,height}=useVideoConfig(),compact=width<=height;
  const zoom=height>width?1.15:compact?.79:1;
  return <div style={stage}>
    {pages.map((number,i)=>{
      const turn=q(cursor,i,i+1),depth=Math.max(0,i-cursor);
      if(turn===1||depth>6)return null;
      return <div key={number} style={{...paper,left:compact?width/2-310*zoom:444,top:compact?height*.42-410:130,zIndex:pages.length-i,transformOrigin:'left',
        transform:`translate(${depth*4}px,${depth*3}px) scale(${zoom}) rotateZ(-3deg) rotateY(${-129*turn}deg)`,opacity:1-turn**5}}>
        <div style={{opacity:1-q(turn,.62,.7)}}>{images?<Img src={images[i]} style={{width:620,height:820,objectFit:'contain',background:'white'}}/>:<>
          <Print page={number}/><div style={{position:'absolute',top:98,left:60,fontSize:fit(String(d.title),485,47),fontWeight:680}}>{d.title}</div>
        </>}</div>
        <div style={{position:'absolute',inset:0,opacity:Math.sin(Math.PI*turn),background:'linear-gradient(90deg,#17211cb0,#ffffff80 28%,#0005)'}}/>
      </div>;
    })}
    <div style={{position:'absolute',left:compact?0:1240,top:compact?height*.79:422,width:compact?'100%':undefined,textAlign:compact?'center':'left',font:`600 ${compact?86:132}px ${S.mono}`,color:S.accent}}>
      <div style={{font:`500 38px ${S.body}`,color:S.ink,marginBottom:12}}>Sample pages</div>{pages[active]}
    </div>
  </div>;
}

export function ListExpand({data:d,marks}:Props){
  const t=useT(),[a,b]=cues(marks,[.38,1.5]),rows=rowsOf(d),index=+d.row-1;
  const pull=quintic(t,b,b+.89),light=q(t,a,a+.52);
  return <div style={stage}>{rows.map((name,i)=>{
    const keep=i===index||i===index+1;
    const start=(i-(rows.length-1)/2)*132,finish=(i-index-.5)*188;
    return <div key={i} style={{position:'absolute',left:505,top:474+start*(1-pull)+finish*pull,width:910,height:132,
      display:'flex',alignItems:'center',paddingLeft:68,borderTop:'2px solid #afc6be40',fontWeight:600,
      fontSize:fit(name,785,66),opacity:keep?1:.72*(1-pull),transform:`scale(${1+.24*pull})`,
      background:keep?'var(--mb-surface, linear-gradient(98deg,#30403e,#192322))':'transparent',boxShadow:keep?`0 ${pull*18}px 38px #0004`:'none'}}>
      {keep&&<div style={{position:'absolute',left:0,width:9,height:'100%',background:S.accent,transform:`scaleY(${light})`}}/>}{name}
    </div>;
  })}</div>;
}

export function valuesOf(d:Params){
  const values=String(d.values).normalize('NFKC').split(',').map(s=>s.trim());
  if(values.length<3||values.length>24||values.some(s=>!/^\d{1,6}(\.\d{1,2})?$/.test(s))||+d.point>values.length)
    throw Error('Enter 3 to 24 nonnegative readings with up to six integer digits and two decimal places. Select a point in range.');
  return values.map(Number);
}
export function CurveTrace({data:d,marks}:Props){
  const t=useT(),[a,b]=cues(marks,[.2,2.55]),values=valuesOf(d),max=Math.max(1,...values);
  const points=values.map((v,i)=>[268+1384*i/(values.length-1),830-488*v/max]);
  const draw=q(t,a,b),read=q(t,b,b+.48),index=+d.point-1,[x,y]=points[index];
  const path=points.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(' ');
  const label=`${values[index]} ${d.unit}`;
  return <div style={stage}><svg width="1920" height="1080">
    {[342,464,586,708,830].map(y=><path key={y} d={`M268 ${y}h1384`} stroke="#abbbb8" strokeOpacity=".18" strokeWidth="2"/>)}
    <text x="268" y="178" fill={S.ink} fontSize="52" fontWeight="600">{d.title}</text>
    <path d={path} fill="none" stroke={S.accent} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-draw}/>
    <g opacity={read}>
      <path d={`M${x} ${y}V830`} stroke={S.accent} strokeWidth="3" strokeDasharray="7 9"/>
      <circle cx={x} cy={y} r={19*read} fill={S.bg} stroke={S.accent} strokeWidth="7"/>
      <text x={x} y={927} textAnchor="middle" fill={S.accent} fontWeight="650" fontSize={fit(label,460,68)}>{label}</text>
    </g>
  </svg></div>;
}
