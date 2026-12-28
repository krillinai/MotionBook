import React from 'react';
import {useVideoConfig} from 'remotion';
import {useT} from '../core/ui';
import {S} from '../core/theme';
import {flat,line,dot,type Cue} from '../core/DepthStage';
import {block,clear,text} from '../core/ChartMarks';
import {study,type Highlight} from '../core/StudyPalette';
import {mix,q,requireTimes} from '../../motion';
import type {Params} from '../registry/catalog';

type C=CanvasRenderingContext2D;
const fmt=(v:number)=>v.toLocaleString('en-US',{maximumFractionDigits:4});
export {fmt as formatMetric};
export function series(s:string|number,count?:number){
  const a=String(s).normalize('NFKC').split(',').map(v=>v.trim());
  if((count!==undefined?a.length!==count:a.length<4||a.length>40)||a.some(v=>!/^\d{1,7}(\.\d{1,4})?$/.test(v)))
    throw Error(`Enter ${count??'4 to 40'} nonnegative values with up to four decimal places.`);
  return a.map(Number);
}
export function percent(p:number){
  if(p===0)return '0%';
  const n=Math.abs(p*100);
  if(n<.01)return (p>0?'Gain':'Loss')+' <0.01%';
  return (p>0?'+':'−')+fmt(+n.toFixed(2))+'%';
}
export function priceAxis(prices:number[]){
  const lo=Math.min(...prices),hi=Math.max(...prices);
  const rough=Math.max((hi-lo)/4,hi*.0025,.0001),base=10**Math.floor(Math.log10(rough));
  const step=[1,2,5,10].find(n=>n*base>=rough)!*base;
  const first=Math.max(0,Math.floor(lo/step-.08)),last=Math.ceil(hi/step+.08);
  const count=Math.max(4,last-first),start=Math.max(0,Math.floor((first+last-count)/2));
  return {min:start*step,max:(start+count)*step,count};
}
export function stockData(d:Params){
  const prices=series(d.prices),i=+d.day-1;
  if(!Number.isInteger(i)||i<0||i>=prices.length-1||prices.some(v=>v===0))throw Error('Use positive prices and include at least one trading day after the event.');
  return {prices,i,change:(prices[i+1]-prices[i])/prices[i]};
}
export function tokenData(d:Params){
  const [a,b]=[d.before,d.after].map(v=>series(v,1)[0]);
  if(!a||!b||a===b||!(+d.budget>0))throw Error('Enter two different positive prices and a positive budget.');
  return {a,b,change:(b-a)/a,multiple:a/b,oldVolume:+d.budget/a,newVolume:+d.budget/b};
}
export function rankData(d:Params){
  const names=[d.one,d.two,d.three,d.four].map(v=>String(v).trim());
  const a=series(d.before,4),b=series(d.after,4);
  if([names,a,b].some(v=>new Set<string|number>(v).size!==4)||String(d.start).trim()===String(d.end).trim())throw Error('Use distinct companies and periods. Tied ranks are not supported.');
  const ranks=(v:number[])=>v.map(n=>v.filter(x=>x>n).length);
  return {names,a,b,from:ranks(a),to:ranks(b),max:Math.max(...a,...b)};
}
export function validateTech(id:string,d:Params){
  if(id==='StockEvent')stockData(d);
  if(id==='TokenPrice')tokenData(d);
  if(id==='RankShift')rankData(d);
}
function stage(c:C,d:Params,label:string){
  clear(c);
  const main=study.text,sub=study.muted;
  if(d.showTitle){text(c,d.title,108,118,80,1070,main,'left');line(c,108,203,1812,203,2,sub+'66')}
  if(label)text(c,label,1812,129,42,588,sub,'right',600);
  if(d.showSource)text(c,d.source,1812,993,34,846,sub,'right',500);
}
export function fade(c:C,v:number,fn:()=>void){c.save();c.globalAlpha*=v;fn();c.restore()}

export const StockEvent=flat([.12,1.5,2.15,3.42],(c,d,t,k,hi)=>{
  const {prices:p,i,change}=stockData(d),last=p.length-1;
  stage(c,d,`Close  /  ${d.unit}`);
  c.save();if(!d.showTitle&&!d.showNotes)c.translate(0,-74);
  const {min,max,count}=priceAxis(p);
  const X=(j:number)=>232+j*1528/last,Y=(v:number)=>876-460*(v-min)/(max-min);
  const event=(X(i)+X(i+1))/2,r=k(1,.58),after=k(2,.87),tone=change<0?study.loss:change>0?hi.accent:study.silver;
  const x0=Math.min(1550,Math.max(421,event));
  if(d.showNotes)for(let j=0;j<=count;j++){
    const value=mix(min,max,j/count),y=Y(value);line(c,210,y,1788,y,2,'#e1e7df2f');
    text(c,fmt(value),187,y,34,143,study.muted,'right',500);
  }
  if(d.showNotes)for(let j=0;j<=last;j++){
    line(c,X(j),416,X(j),877,1.5,'#e1e7df18');line(c,X(j),877,X(j),891,2,'#bdd4e580');
    for(let l=0;l<=count;l++)dot(c,X(j),Y(mix(min,max,l/count)),2,'#c9d9f54d');
  }
  fade(c,r,()=>{
    const strip=c.createLinearGradient(event,0,1788,0);strip.addColorStop(0,'#ffffff0c');strip.addColorStop(1,'#ffffff00');
    c.fillStyle=strip;c.fillRect(event,416,1788-event,460);
    c.setLineDash([8,9]);line(c,event,391,event,888,3,study.silver);c.setLineDash([]);
    text(c,d.showNotes?`${d.event} · after hours`:d.event,x0,369,42,472,study.silver);
    line(c,x0,393,event,393,2,study.silver);
  });
  const tip=i*k(0,1.32)+after+(last-i-1)*k(3,1.55);
  const path=new Path2D();path.moveTo(X(0),Y(p[0]));let head=Y(p[0]);
  c.save();c.lineCap='round';
  for(let j=1;j<=last&&j-1<tip;j++){
    const f=Math.min(1,tip-j+1),x=X(j-1+f),y=Y(mix(p[j-1],p[j],f));
    const col=j<=i?study.muted:tone;
    c.shadowBlur=10;c.shadowColor=col+'40';line(c,X(j-1),head,x,y,j<=i?6:9,col);
    path.lineTo(x,y);head=y;
  }
  c.restore();path.lineTo(X(tip),876);path.lineTo(X(0),876);path.closePath();
  c.save();c.clip(path);
  const area=c.createLinearGradient(0,420,0,879);area.addColorStop(0,tone+'47');area.addColorStop(1,tone+'00');c.fillStyle=area;c.fillRect(event,416,1788-event,460);c.restore();
  dot(c,X(tip),head,12,study.text);dot(c,X(tip),head,6,tip<=i?study.silver:tone);
  for(const [j,v] of [[i,r],[i+1,k(2,.33,.68)]])fade(c,v,()=>{
    const col=j===i?study.silver:tone;
    dot(c,X(j),Y(p[j]),32,col+'32');dot(c,X(j),Y(p[j]),19,col);dot(c,X(j),Y(p[j]),10,'#101310');
  });
  if(d.showNotes)fade(c,r,()=>text(c,`Prior close  ${fmt(p[i])}`,109,278,55,520,study.silver,'left'));
  fade(c,k(2,.4,.67),()=>{
    if(d.showNotes)text(c,`Next close  ${fmt(p[i+1])}`,687,278,55,554,study.text,'left');
    else text(c,`${fmt(p[i])}  →  ${fmt(p[i+1])}`,109,278,70,880,study.text,'left');
    if(d.showResult)text(c,percent(change),1811,280,91,510,tone,'right');
  });
  c.restore();
  if(d.showNotes)text(c,`${p.length} trading days`,108,996,34,851,study.muted,'left',500);
},[1160,570,.038]);

function ratioLabel(n:number){return n<.0001?'<0.0001':fmt(n)}
export function volumeLabel(millions:number){
  if(millions>=1000)return fmt(millions/1000)+'B';
  if(millions>=1)return fmt(millions)+'M';
  return fmt(millions*1e6);
}
const priceMarks=[.1,1.25,2.45,3.46];
const priceY=(d:Params,i:number)=>(d.showNotes||d.showResult?349:426)+i*217;
function pricePrint(c:C,d:Params,k:Cue,hi:Highlight){
  const {a,b,change,multiple,oldVolume,newVolume}=tokenData(d);
  stage(c,d,`${d.unit} / 1M tokens`);
  const tone=hi.accent;
  for(const [i,v] of [a,b].entries()){
    const y=priceY(d,i),r=k(i,.87),w=974*v/Math.max(a,b);
    text(c,i?'New':'Old',110,y,49,184,study.text,'left');
    block(c,341,y-46,974,92,study.panel,28);
    block(c,341,y-46,w*r,92,i?tone:study.text,28);
    fade(c,r,()=>text(c,fmt(v),1804,y,97,454,i?tone:study.text,'right'));
  }
  if(d.showNotes||d.showResult)line(c,110,677,1810,677,2,'#b7c4af66');
  if(d.showNotes)fade(c,k(2,.5),()=>text(c,`Price change  ${percent(change)}`,108,741,49,840,tone,'left'));
  if(d.showResult)fade(c,k(3,.68),()=>{
    text(c,`${fmt(+d.budget)} ${d.unit} buys`,108,822,52,953,study.text,'left');
    text(c,`${volumeLabel(oldVolume)}  →  ${volumeLabel(newVolume)}`,108,914,61,1044,tone,'left');
    text(c,'Same budget',1804,747,42,547,study.text,'right',550);
    text(c,`${ratioLabel(multiple)}×`,1808,869+26*(1-k(3,.68)),158,542,tone,'right');
  });
}
export const TokenPrice=flat(priceMarks,(c,d,t,k,hi)=>pricePrint(c,d,k,hi));

export function RankShift({data:d,marks=[.06,1.65,3.1,4.55]}:{data:Params;marks?:number[]}){
  if(marks.length!==4)throw Error('Expected 4 timing marks.');
  requireTimes(...marks);
  const {names,a,b,from,to}=rankData(d),t=useT();
  const {width,height}=useVideoConfig(),compact=width<=height,tall=height>width;
  const w=compact?1080:1920,h=compact?height:1080;
  const edge=compact?56:112,span=compact?278:485;
  const left=compact?428:735,right=w-left;
  const y=(rank:number)=>h*(.326+rank*.157);
  const cue=(index:number,duration:number,delay=0)=>q(t,marks[index]+delay,marks[index]+delay+duration);
  const fit=(s:string|number,max:number,room:number)=>Math.min(max,room/Math.max(1,
    Array.from(String(s)).reduce((v,c)=>v+(/[^\x00-\x7f]|[MW@]/.test(c)?1:/[., ]/.test(c)?.33:.68),0)));
  const colors=to.map(r=>r===0?S.accent:S.ink);
  const size=Math.min(...names.map(name=>fit(name,compact?46:62,span)));
  const rowOffset=d.showNotes?(compact&&!tall?31:39):0;
  // Identity belongs to the input index, not the current rank or the winning color.
  const markers=['M-13 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0','M-12 -12h24v24h-24Z','M0 -17L17 0 0 17 -17 0Z','M0 -16L16 12H-16Z'];
  return <svg width={w} height={h} fontFamily={S.body} fill={S.ink} fontWeight={700}>
    {!!d.showTitle&&<text x={edge} y={h*.114} fontSize={fit(d.title,compact?61:73,w*.6)}>{d.title}</text>}
    {!!d.showNotes&&<text x={w-edge} textAnchor="end" y={h*.114} fontSize={fit(d.unit,40,w*.24)} fill={S.muted}>{d.unit}</text>}
    {[d.start,d.end].map((label,j)=><text key={j} x={j?w-edge:edge} y={h*.216}
      textAnchor={j?'end':'start'} fontSize={fit(label,compact?44:52,span)} fill={S.muted}>{label}</text>)}
    {[0,1,2,3].sort((i,j)=>to[j]-to[i]).map(i=>{
      const start=y(from[i]),end=y(to[i]);
      const reach=cue(1,1.24,from[i]*.1);
      const bend=left+(right-left)*(.29+i*.14);
      const path=`M${left} ${start} C${bend} ${start} ${bend} ${end} ${right} ${end}`;
      return <g key={i} strokeDasharray={`${reach} 1`} fill="none">
        <path d={path} stroke={S.bg} strokeWidth="20" pathLength="1"/>
        <path d={path} stroke={to[i]===0?S.accent:S.muted} strokeWidth={to[i]===0?10:6} pathLength="1"/>
      </g>;
    })}
    {names.map((name,i)=>[0,1].map(j=>{
      const rank=j?to[i]:from[i],value=fmt(j?b[i]:a[i]),delta=from[i]-to[i];
      const labelX=j?right+(compact?34:53):left-(compact?34:53);
      const anchor=j?'start':'end';
      const show=j?cue(2,.54,rank*.105):cue(0,.58,rank*.105);
      return <g key={i+'-'+j} transform={`translate(0 ${y(rank)})`} fill={colors[i]} opacity={show}>
        <path d={markers[i]} transform={`translate(${j?right:left} 0)`}/>
        <text x={labelX} textAnchor={anchor} y={size*.34-rowOffset} fontSize={size}>{name}</text>
        {!!d.showNotes&&<text x={labelX} textAnchor={anchor} y={rowOffset+13}
          fontSize={fit(value,compact?38:45,span)} fontWeight={550} style={{fontVariantNumeric:'tabular-nums'}}>{value}</text>}
        {!j&&!!d.showNotes&&<text x={edge} y="12" fontSize={compact?28:40} fill={S.muted}>#{rank+1}</text>}
        {!!j&&!!d.showResult&&<text x={w-edge} y="12" textAnchor="end" fontSize={compact?30:43}
          opacity={cue(3,.58)}>{delta===0?'—':`${delta>0?'↑':'↓'}${Math.abs(delta)}`}</text>}
      </g>;
    }))}
    {!!d.showSource&&<text x={edge} y={h*.935} fontSize={fit(d.source,34,w-edge*2)} fill={S.muted} fontWeight={500}>{d.source}</text>}
  </svg>;
}
