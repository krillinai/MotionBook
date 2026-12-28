import {study,type Highlight} from '../core/StudyPalette';
import {flat,line,dot,type Cue} from '../core/DepthStage';
import {mix} from '../../motion';
import {text,block,figure,clear} from '../core/ChartMarks';
import type {Params} from '../registry/catalog';

type C=CanvasRenderingContext2D;
const labels=(d:Params)=>[d.one,d.two,d.three];
function distinct(list:(string|number)[]){
  if(new Set(list.map(v=>String(v).trim())).size!==list.length)throw Error('Use unique item names.');
}
function numbers(s:string|number,n=12){
  const a=String(s).normalize('NFKC').split(',').map(v=>v.trim());
  if(a.length!==n||a.some(v=>!/^\d{1,5}(\.\d{1,2})?$/.test(v)))throw Error(`Enter ${n} comma-separated nonnegative values with up to two decimal places.`);
  return a.map(Number);
}
function fill(c:C,color:string|CanvasGradient){c.fillStyle=color;c.fillRect(0,0,c.canvas.width,c.canvas.height)}
type Print=(c:C,d:Params,k:Cue,hi:Highlight)=>void;
function sheet(marks:number[],print:Print){
  return flat(marks,(c,d,t,k,hi)=>print(c,d,k,hi));
}
function chartTop(peak:number){
  const scale=10**Math.floor(Math.log10(peak/4));
  const step=[1,1.5,2,2.5,3,4,5,6,8,10].find(v=>v*scale*4>=peak)??10;
  return Math.max(.04,4*step*scale);
}
export function areaData(d:Params){
  distinct(labels(d));
  const series=[d.a,d.b,d.c].map(v=>numbers(v));
  if(series.some(a=>!a.some(Boolean)))throw Error('Each layer needs at least one positive value.');
  const totals=series[0].map((v,i)=>+(v+series[1][i]+series[2][i]).toFixed(2));
  return {series,totals};
}
export const AreaLayers=sheet([.08,1.3,2.54,3.96],(c,d,k,hi)=>{
  const {series,totals}=areaData(d),base=Array(12).fill(0);
  const max=chartTop(Math.max(...totals)),land=k(3,.58);
  const X=(i:number)=>191+i*1050/11,Y=(v:number)=>850-v*592/max;
  fill(c,study.black);
  if(d.showTitle)text(c,d.title,191,132,70,713,study.text,'left');
  text(c,d.unit,1241,150,43,460,study.muted,'right',600);
  text(c,d.end,1370,239,50,393,study.text,'left');
  for(let i=0;i<=4;i++){
    if(!d.showNotes&&i%2)continue;
    const v=max*i/4,y=Y(v);
    line(c,X(0),y,X(11),y,3,study.bar);
    text(c,+v.toFixed(4),164,y,38,122,study.muted,'right',550);
  }
  text(c,d.start,X(0),925,43,424,study.muted,'left');
  text(c,d.end,X(11),925,43,424,study.muted,'right');
  series.forEach((a,j)=>{
    const r=k(j,1.04),clr=hi.series?.[2-j]??[study.line,study.muted,hi.accent][j],y=375+j*124;
    c.save();c.beginPath();c.rect(X(0),Y(max)-1,1051*(j?r:.18+.82*r),594);c.clip();
    c.beginPath();base.forEach((b,i)=>c.lineTo(X(i),Y(b)));
    for(let i=11;i>=0;i--)c.lineTo(X(i),Y(base[i]+a[i]));
    c.closePath();c.fillStyle=clr;c.fill();c.restore();
    a.forEach((v,i)=>base[i]+=v);
    block(c,1370,y-14,28,28,clr,5);
    text(c,labels(d)[j],1420,y,49,176,study.text,'left',600);
    c.save();c.globalAlpha=k(j,.38,.61);
    text(c,a[11],1774,y,62,157,study.text,'right');c.restore();
  });
  c.save();c.globalAlpha=land;
  line(c,1370,707,1774,707,3,study.line);
  text(c,'Total',1370,807,49,113,study.text,'left');
  text(c,totals[11],1774,807,96,264,hi.accent,'right');
  dot(c,X(11),Y(totals[11]),17,study.black);dot(c,X(11),Y(totals[11]),11,hi.accent);
  if(d.showResult)text(c,`${series.map(a=>a[11]).join(' + ')} = ${totals[11]}`,1774,931,42,477,study.muted,'right');
  c.restore();
});

export function changeRange(d:Params){
  const values=numbers(d.series),a=+d.from-1,b=+d.to-1;
  if(!(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&a<b&&b<12&&values[a]>0&&values[b]!==values[a]))throw Error('Choose two periods in order with different values and a positive starting value.');
  const change=(values[b]-values[a])*100/values[a];
  return {values,a,b,change};
}
export const DeltaMeasure=sheet([.1,1.58,2.46,3.51],(c,d,k,hi)=>{
  const {values,a,b,change}=changeRange(d),max=chartTop(Math.max(...values));
  clear(c);
  const X=(i:number)=>187+1010*i/11,Y=(v:number)=>830-500*v/max;
  if(d.showTitle)text(c,d.title,182,121,70,930,study.text,'left');
  text(c,d.unit,181,215,46,662,study.muted,'left');
  for(const v of d.showNotes?[0,max/2,max]:[0,max]){
    line(c,X(0),Y(v),X(11),Y(v),3,study.bar);
    text(c,+v.toFixed(4),154,Y(v),37,132,study.muted,'right');
  }
  text(c,d.start,X(0),909,44,419,study.muted,'left');text(c,d.end,X(11),909,44,419,study.muted,'right');
  for(let i=1;i<12;i++){
    const reveal=k(0,.37,(i-1)*.096);
    line(c,X(i-1),Y(values[i-1]),X(i-1+reveal),Y(mix(values[i-1],values[i],reveal)),7,study.silver);
  }
  [a,b].forEach((i,j)=>{
    const r=k(j+1,.68),y=345+j*154;
    dot(c,X(i),Y(values[i]),18*r,hi.accent);
    c.save();c.globalAlpha=r;
    text(c,`Period ${i+1}`,1300,y,46,190,study.muted,'left');
    text(c,values[i],1784,y,67,261,study.text,'right');c.restore();
  });
  const pct=+change.toFixed(1),small=Math.abs(pct)<.1;
  const label=small?`${change<0?'Down':'Up'} < 0.1%`:`${pct>0?'+':''}${pct}%`;
  c.globalAlpha=k(3,.6);line(c,1300,612,1784,612,3,study.bar);
  text(c,label,1784,737,107,490,hi.accent,'right');
});

export function cohorts(d:Params){
  const count=[+d.a,+d.b,10-+d.a-+d.b],amount=[+d.x,+d.y,+d.z],sum=amount.reduce((a,b)=>a+b,0);
  if(count.some(n=>!Number.isInteger(n)||n<1)||amount.some(n=>!(n>0)))throw Error('Split ten figures into three nonempty groups with positive amounts.');
  return {count,amount,percent:amount.map(n=>+(100*n/sum).toFixed(1))};
}
export const CrowdLedger=sheet([.1,1.12,2.1,3.97],(c,d,k,hi)=>{
  const {count,amount,percent}=cohorts(d),sum=amount.reduce((a,b)=>a+b,0);
  clear(c);
  if(d.showTitle)text(c,d.title,135,117,72,1540,study.text,'left');
  const heading=d.showTitle?270:215;
  const max=amount.indexOf(Math.max(...amount));
  text(c,'People',650,heading,43,182,study.muted);
  text(c,'Share',1048,heading,43,340,study.muted);
  text(c,`Total: ${sum} ${d.unit}`,1774,heading,43,480,study.muted,'right');
  labels(d).forEach((label,i)=>{
    const y=heading+142+i*212,hot=i===max,ink=hot?hi.accent:study.text;
    const reveal=k(2,.75,i*.14),x=810;
    text(c,label,137,y,63,385,study.text,'left');
    text(c,`${count[i]}`,650,y,56,190,study.text);
    block(c,x,y-15,455,30,study.bar,7);
    block(c,x,y-15,455*amount[i]/sum*k(1,.77,i*.12),30,hot?hi.accent:study.steel,7);
    c.save();c.globalAlpha=reveal;text(c,`${percent[i]}%`,1506,y,62,219,ink,'right');c.restore();
    c.save();c.globalAlpha=k(0,.5,i*.1);text(c,amount[i],1774,y,69,239,ink,'right');c.restore();
    if(d.showNotes){c.save();c.globalAlpha=k(3,.4);text(c,`Per person: ${+(amount[i]/count[i]).toFixed(2)} ${d.unit}`,1774,y+72,37,505,study.muted,'right');c.restore()}
  });
});

export const ColumnArc=sheet([.16,1.04,2.07,3.38],(c,d,k,hi)=>{
  clear(c);
  const rows=[d.a,d.b,d.c].map(v=>numbers(v,3));
  const y=d.showNotes?636:594;
  if(d.showTitle)text(c,d.title,148,119,68,1120,study.text,'left');
  text(c,d.unit,1760,119,45,472,study.muted,'right');
  for(let j=0;j<3;j++)text(c,d[`q${j}`],700+430*j,237,47,382,study.muted);
  if(d.showNotes)for(const i of [0,2]){
    const cy=i?860:348;
    text(c,labels(d)[i],147,cy,50,340,study.muted,'left');
    rows[i].forEach((v,j)=>text(c,v,700+430*j,cy,55,365,study.muted));
  }
  block(c,112,y-79,1696,158,study.panel);
  text(c,d.two,147,y,62,358,study.text,'left');
  rows[1].forEach((v,j)=>{
    const hot=j===0?k(1):j===2?k(3):0;
    text(c,v,700+430*j,y,76,368,hot>.5?hi.accent:study.text);
  });
  const r=k(2,1.15),h=y-98;
  c.save();c.lineWidth=6;c.strokeStyle=hi.accent;
  c.beginPath();c.moveTo(700,h);c.bezierCurveTo(902,h-154,1358,h-154,1560,h);
  c.setLineDash([960*r,1000]);c.stroke();c.restore();
  dot(c,700,h,k(0)*12,hi.accent);dot(c,1560,h,k(3)*12,hi.accent);
});

const deckMarks=[.14,1.94,3.99];
const deckLabels=(d:Params)=>[d.one,d.two,d.three,d.four,d.five];
export const CardSpotlight=flat(deckMarks,(c,d,t,k,hi)=>{
  fill(c,study.black);
  const active=1+k(1,1.12)+k(2,1.08),y=d.showTitle?569:498;
  if(d.showTitle)text(c,d.title,960,172,78,1530,study.text);
  const labels=deckLabels(d);
  labels.forEach((name,i)=>{
    const x=276+i*342,focus=Math.max(0,1-Math.abs(i-active)),enter=k(0,.42,.06*i);
    c.save();c.globalAlpha=enter;c.translate(x,y+28*(1-enter)-19*focus);
    block(c,-153,-91,306,182,study.panel);
    c.globalAlpha*=focus;block(c,-153,-91,306,182,hi.accent);c.globalAlpha=enter;
    text(c,name,0,0,66,263,focus>.48?study.black:study.text);
    if(d.showNotes)figure(c,'0'+(i+1),0,-162,48,135,focus>.48?hi.accent:study.muted);
    c.restore();
  });
  block(c,276,y+206,1368,8,study.bar,4);
  block(c,276+active*342-70,y+203,140,14,hi.accent,7);
});

export function validateDiagrams(id:string,d:Params){
  if(id==='AreaLayers')areaData(d);
  if(id==='ColumnArc'){
    distinct(labels(d));[d.a,d.b,d.c].forEach(s=>numbers(s,3));
    distinct([d.q0,d.q1,d.q2]);
  }
  if(id==='DeltaMeasure')changeRange(d);
  if(id==='CrowdLedger'){distinct(labels(d));cohorts(d)}
  if(id==='CardSpotlight')distinct(deckLabels(d));
}
