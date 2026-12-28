import {study} from '../core/StudyPalette';
import React from 'react';
import {mix,clamp} from '../../motion';
import type {Params} from '../registry/catalog';
import {DepthStage,flat,line,dot,type Cue} from '../core/DepthStage';
import {relay,relayData,relayMarks} from '../charts/LedgerRelay';
import {block,clear,figure,link,node,table,text} from '../core/ChartMarks';
import type {Highlight} from '../core/StudyPalette';

type Props={data:Params;marks?:number[]};
type C=CanvasRenderingContext2D;
const three=(d:Params)=>[d.one,d.two,d.three].map(String);
function series(raw:Params[string],n:number){
  const cells=String(raw).normalize('NFKC').split(',').map(s=>s.trim());
  if(cells.length!==n||cells.some(c=>!/^\d{1,4}(\.\d{1,2})?$/.test(c)))
    throw Error(`Enter ${n} comma-separated nonnegative numbers with up to four integer digits and two decimal places.`);
  return cells.map(Number);
}
export function validateExplanation(id:string,d:Params){
  if(id==='TrendBand'||id==='LimitLine') series(d.series,6);
  if(id==='TrendBand'&&+d.start>=+d.end) throw Error('The end must come after the start.');
  if(['ShareRing','AllocationShift'].includes(id)&&+d.a + +d.b>=100) throw Error('The third share must be positive.');
  if(id==='LedgerReveal'||id==='LedgerRelay') [d.x,d.y,d.z].forEach(v=>series(v,3));
  if(id==='LedgerRelay')relayData(d);
}

function heading(c:C,d:Params){if(d.showTitle)text(c,d.title,960,158,88,1580,study.text)}
function cards(c:C,d:Params,k:Cue,hi:Highlight,pick?:number){
  heading(c,d);
  const row=d.showTitle?586:540;
  three(d).forEach((name,i)=>{
    const r=k(i,.64),turn=Math.cos(Math.PI*r),open=r>=.5,active=open&&(pick===undefined?(i===2||k(i+1,.5)<.5):i===pick);
    c.save();c.translate(438+i*522,row);c.scale(Math.abs(turn),1);
    block(c,-236,-184,472,368,active?study.bar:study.panel,28);
    const color=active?hi.accent:study.text;
    if(!open)figure(c,pick===undefined?'?':`0${i+1}`,0,0,116,220,study.muted);
    else {
      text(c,name,0,d.showNotes?-46:0,88,410,color);
      if(d.showNotes)text(c,[d.x,d.y,d.z][i],0,70,42,413,study.muted);
    }
    c.restore();
  });
}
export const FactorDeck=flat([.50,1.84,3.18],(c,d,t,k,hi)=>{clear(c);cards(c,d,k,hi)});
export const LedgerReveal=flat([.5,1.28,2.12,3.06],(c,d,t,k,hi)=>{clear(c);table(c,d,k,hi)});
function ratio(c:C,x:number,y:number,r:number,label:string|number,part:number,hi:Highlight,draw:number,land:number){
  c.save();c.translate(x,y);c.lineWidth=r*.15;
  c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.strokeStyle=study.bar;c.stroke();
  c.beginPath();c.arc(0,0,r,-Math.PI/2,Math.PI*(.02*part*draw-.5));c.strokeStyle=hi.accent;c.stroke();
  c.globalAlpha*=land;text(c,label,0,-r*.23,r*.22,1.44*r,study.text);
  figure(c,Number(part.toFixed(1))+'%',0,r*.19,r*.43,r*1.51,hi.accent);c.restore();
}
const RelayTable=flat(relayMarks,(c,d,t,k,hi)=>{
  const story=relayData(d),switchToTable=k(3,.7),open=k(8,1.06);
  clear(c);
  if(switchToTable<1){c.save();c.globalAlpha=1-switchToTable;c.translate(0,-85*switchToTable);cards(c,story.deck,k,hi,story.pick);c.restore()}
  if(!switchToTable)return;
  c.save();c.globalAlpha=switchToTable;c.translate(960-335*open,540+80*(1-switchToTable));
  c.scale(1-.31*open,1-.31*open);c.translate(-960,-540);
  table(c,{...d,showNotes:1},(i,len,delay)=>k(i+4,len,delay),hi);c.restore();
  if(!open)return;
  c.save();c.globalAlpha=open;
  text(c,story.ring.title,1540,181,51,610,study.muted);
  ratio(c,1540,540,241,story.ring.one,story.parts[0],hi,k(9,1.03),k(9,.51,.59));
  c.globalAlpha*=k(10,.52);
  text(c,d.showResult?story.formula:story.fraction,1540,889,60,604,study.text);
  c.restore();
});
// Explicit object carry remains available in episodes that depend on the 3D hand-off.
export function LedgerRelay(props:Props){
  return props.data.carry===1?<DepthStage {...props} defaults={relayMarks} build={relay}><RelayTable {...props}/></DepthStage>:<RelayTable {...props}/>;
}
export const ShareRing=flat([.15,2.4,3.05],(c,d,t,k,hi)=>{
  const parts=shares(d),labels=three(d),pick=+d.pick-1,show=k(0,1.42),focus=k(1,.65),land=k(2,.58);
  clear(c);heading(c,d);
  const x=d.showNotes?551:960,y=d.showTitle?598:540,r=305;
  let angle=-Math.PI/2;
  parts.forEach((part,i)=>{
    const span=part*.02*Math.PI,mid=angle+span/2,offset=i===pick?28*focus:0;
    const col=hi.series?.[(i-pick+3)%3]??(i===pick?hi.accent:i===(pick+1)%3?study.line:study.muted);
    const len=clamp((show*2*Math.PI-angle-Math.PI/2)/span)*span;
    if(len>0){
      c.beginPath();c.arc(x+offset*Math.cos(mid),y+offset*Math.sin(mid),r,angle,angle+len-Math.min(len*.09,.022));
      c.strokeStyle=col;c.lineWidth=46;c.stroke();
    }
    angle+=span;
    if(d.showNotes){
      const cy=398+i*168;c.save();c.globalAlpha=k(0,.5,.46*i);
      block(c,1050,cy-15,30,30,col,7);text(c,labels[i],1116,cy,60,351,study.text,'left');
      text(c,part+'%',1742,cy,79,244,i===pick?hi.accent:study.text,'right');c.restore();
    }
  });
  c.globalAlpha=focus;text(c,labels[pick],x,y-73,64,432,study.text);
  c.globalAlpha=land;figure(c,parts[pick]+'%',x,y+61,141,468,hi.accent);
});
export const RouteDetour=flat([.12,.94,1.88,3.03],(c,d,t,k,hi)=>{
  clear(c);heading(c,d);
  const active=k(2,.54),done=k(3,.93),y=423;
  link(c,560,y,1360,y,k(0,.77),study.line);
  c.save();c.globalAlpha=k(1,.35);block(c,904,y-55,112,110,study.black);
  for(const side of [-1,1])line(c,932,y+28*side,988,y-28*side,10,study.text);
  if(d.showNotes)text(c,d.block,960,324,47,526,study.muted);c.restore();
  node(c,330,y,d.one,hi);node(c,1590,y,d.three,hi,done>.94);
  c.save();c.globalAlpha=active;node(c,960,730,d.two,hi,done<.94);
  link(c,505,528,735,665,active,hi.accent);link(c,1185,665,1415,528,done,hi.accent);c.restore();
});
export const SplitRejoin=flat([.22,1.38,2.68,3.35],(c,d,t,k,hi)=>{
  clear(c);heading(c,d);
  const y=d.showTitle?590:540;
  node(c,320,y,d.one,hi);
  for(const i of [0,1]){
    const side=2*i-1,cy=y+side*182,r=k(i,.8),merge=k(2,.65);
    c.save();c.globalAlpha=r;
    link(c,550,y+side*44,732,cy,r,study.muted);
    node(c,960,cy,i?d.three:d.two,hi);
    link(c,1188,cy,1370,y+side*44,merge,hi.accent);c.restore();
  }
  c.globalAlpha=k(3,.43);node(c,1600,y,d.result,hi,true);
});

const shares=(d:Params)=>[+d.a,+d.b,100-Number(d.a)-Number(d.b)];

function seriesChart(limit:boolean){
  return flat([.16,2.2,3.35],(c,d,t,k,hi)=>{
    clear(c);
    const values=series(d.series,6),cap=limit?Number(d.limit):0;
    const first=limit?values.findIndex(v=>v>cap):Number(d.start)-1;
    const last=limit?first:Number(d.end)-1;
    const focus=k(1,.75),settle=k(2,.51),max=Math.max(.01,cap,...values);
    const x=(i:number)=>232+i*289,y=(v:number)=>810-438*v/max;
    if(d.showTitle)text(c,d.title,128,113,76,1000,study.text,'left');
    text(c,limit?`Limit: ${cap} ${d.unit}`:`Unit: ${d.unit}`,132,221,45,686,study.muted,'left');
    if(d.showResult){
      const diff=+(values[last]-values[first]).toFixed(2);
      const conclusion=limit?first<0?'Within limit':`First over: ${d.period} ${first+1}`:`Net change: ${diff>0?'+':''}${diff} ${d.unit}`;
      c.save();c.globalAlpha=settle;text(c,conclusion,1785,205,76,790,hi.accent,'right');c.restore();
    }
    line(c,128,810,1786,810,3,study.line);
    if(limit){
      values.forEach((v,i)=>{
        const h=810-y(v),r=k(0,.8,i*.19);
        block(c,x(i)-52,810-h*r,104,h*r,study.line,5);
        if(v>cap)block(c,x(i)-52,y(v),104,(y(cap)-y(v))*focus,i===first?hi.accent:study.silver,5);
      });
      c.setLineDash([14,12]);line(c,128,y(cap),1786,y(cap),4,study.muted);c.setLineDash([]);
    }else{
      for(let i=1;i<values.length;i++){
        const r=k(0,.46,(i-1)*.33);
        const trace=(a:number,color:string)=>line(c,x(i-1),y(values[i-1]),x(i-1+a),y(mix(values[i-1],values[i],a)),8,color);
        trace(r,study.steel);
        if(i>first&&i<=last)trace(r*focus,hi.accent);
      }
    }
    values.forEach((v,i)=>{
      const hot=i===first||i===last;
      const color=hot&&focus>.5?hi.accent:study.text;
      if(!limit){c.save();c.globalAlpha=i?k(0,.27,i*.33):1;dot(c,x(i),y(v),13+(hot?8*focus:0),color);c.restore()}
      text(c,`${i+1}${d.period}`,x(i),888,42,252,hot?color:study.muted);
      if(hot||d.showNotes){c.save();c.globalAlpha=hot?focus:settle;text(c,v,x(i),y(v)-60,53,252,color);c.restore()}
    });
  });
}
export const TrendBand=seriesChart(false);
export const LimitLine=seriesChart(true);

export const AllocationShift=flat([.55,1.92,3.15],(c,d,t,k,hi)=>{
  clear(c);
  const values=shares(d),colors=hi.series??[hi.accent,study.silver,study.line];
  if(d.showTitle)text(c,d.title,158,130,72,1500,study.text,'left');
  text(c,d.whole,960,327,72,1300);
  const left=162,width=1596;
  let cursor=left;
  block(c,left,449,width,140,study.bar,8);
  values.forEach((v,i)=>{
    const r=k(i,.84),w=v*width/100,center=428+i*532;
    block(c,cursor,449,w*r,140,colors[i],4);cursor+=w;
    c.save();c.globalAlpha=r;
    block(c,center-154,694,308,8,colors[i],4);
    text(c,three(d)[i],center,779,56,454,study.text);
    text(c,`${v}%`,center,892,95,470,i===0?hi.accent:study.text);
    if(d.showNotes)text(c,`0${i+1}`,center,649,35,132,study.muted);
    c.restore();
  });
});
