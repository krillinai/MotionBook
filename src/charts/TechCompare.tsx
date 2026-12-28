import {flat,line,dot,type Cue} from '../core/DepthStage';
import {block,clear,text} from '../core/ChartMarks';
import {study,type Highlight} from '../core/StudyPalette';
import {mix,clamp} from '../../motion';
import {series,formatMetric as fmt,stockData,percent,fade} from './TechNumbers';
import type {Params} from '../registry/catalog';

type C=CanvasRenderingContext2D;
function names(value:string|number,count:number,limit=12){
  const list=String(value).normalize('NFKC').split(',').map(s=>s.trim());
  if(list.length!==count||new Set(list).size!==count||list.some(s=>!s||s.length>limit))
    throw Error(`Enter ${count} distinct comma-separated names of at most ${limit} characters each.`);
  return list;
}
const backdrop=clear;
function frame(c:C,d:Params,sub:string,unit=''){
  if(d.showTitle)text(c,d.title,106,116,78,1070,study.text,'left');
  if(d.showNotes||unit)text(c,d.showNotes?sub:unit,109,d.showTitle?210:138,40,1060,study.muted,'left',550);
  if(d.showNotes||d.showSource)line(c,108,937,1812,937,2,study.muted+'44');
  if(d.showSource)text(c,d.source,1810,996,32,790,study.muted,'right',550);
}
const compact=(d:Params)=>!d.showTitle&&!d.showNotes&&!d.showResult;
function result(c:C,caption:string,value:string,col:string,r:number){
  fade(c,r,()=>{
    text(c,caption,1808,84,39,615,study.muted,'right',600);
    text(c,value,1812,189+20*(1-r),115,624,col,'right');
  });
}

export function relativeData(d:Params){
  const {prices,i}=stockData(d),bench=series(d.benchmark,prices.length);
  if(bench.some(v=>!v)||i===0||i===prices.length-2)throw Error('Use positive benchmark values and at least two closes on either side of the event.');
  if(String(d.stock).trim()===String(d.index).trim())throw Error('Use different labels for the stock and benchmark.');
  const normalize=(v:number[])=>v.map(n=>(n-v[i])/v[i]);
  const a=normalize(prices),b=normalize(bench);
  return {a,b,i,gap:(a.at(-1)!-b.at(-1)!)*100};
}
export const StockWindow=flat([.1,1.28,2.19,4.44,5.22],(c,d,t,k,hi)=>{
  const {a,b,i,gap}=relativeData(d),last=a.length-1;
  backdrop(c);frame(c,d,'Returns since the pre-event close');
  if(compact(d))c.translate(0,-60);
  const high=Math.max(.001,...a,...b),low=Math.min(-.001,...a,...b);
  const step=10**Math.floor(Math.log10((high-low)/4));
  const dy=[1,2,2.5,5,10].find(n=>n*step>=(high-low)/4)!*step;
  const top=Math.ceil(high/dy),bottom=Math.floor(low/dy);
  const X=(j:number)=>249+1140*j/last,Y=(v:number)=>800-438*(v/dy-bottom)/(top-bottom);
  const head=i*k(0,1.22)+(last-i)*k(2,2.12),x=X(head),event=X(i);
  const gapColor=gap<0?study.loss:gap>0?hi.accent:study.silver;
  for(let row=bottom;row<=top;row++){
    if(!d.showNotes && row!==0)continue;
    const y=Y(row*dy);line(c,228,y,1426,y,row?1.5:3,row?study.muted+'44':study.steel);
    text(c,percent(row*dy),206,y,32,143,study.muted,'right',550);
  }
  if(d.showNotes)for(let j=0;j<=last;j++)line(c,X(j),813,X(j),j===i?834:823,2,study.steel);
  const stamp=(j:number)=>j===i?'T':`T${j>i?'+':''}${j-i}`;
  if(d.showNotes)for(const j of [0,i,last])if(j===i||Math.abs(X(j)-event)>124)text(c,stamp(j),X(j),868,38,118,j===i?study.text:study.muted);
  fade(c,k(1,.56),()=>{
    c.fillStyle=hi.accent+'09';c.fillRect(event,362,x-event,438);
    c.setLineDash([7,9]);line(c,event,333,event,810,3,study.silver);c.setLineDash([]);
    text(c,d.showNotes?`${d.event} · after hours`:d.event,event,296,42,405,study.text);
  });
  function trace(values:number[],col:string,width:number){
    const path=new Path2D();path.moveTo(X(0),Y(values[0]));
    const n=Math.min(Math.floor(head),last-1);
    for(let j=1;j<=n;j++)path.lineTo(X(j),Y(values[j]));
    const y=Y(mix(values[n],values[n+1],head-n));path.lineTo(x,y);
    c.save();c.lineCap=c.lineJoin='round';c.lineWidth=width;c.strokeStyle=col;
    c.shadowColor=col+'46';c.shadowBlur=12;c.stroke(path);c.restore();
    dot(c,x,y,28-13*k(3),col+'35');dot(c,x,y,12,col);dot(c,x,y,5,study.black);
  }
  trace(b,study.silver,5);trace(a,hi.accent,9);
  if(d.showResult)fade(c,k(3,.6),()=>{
    const y=Y(a[last]),z=Y(b[last]);line(c,1420,y,1420,z,3,hi.accent);
    for(const v of [y,z])line(c,1408,v,1431,v,4,hi.accent);
  });
  if(!d.showNotes){
    const upper=a[last]>=b[last]?0:1;
    const low=Math.max(370,Math.min(Y(a[last]),Y(b[last]),640));
    const high=Math.min(790,Math.max(Y(a[last]),Y(b[last]),low+150));
    [a,b].forEach((v,j)=>{
      const col=j?study.silver:hi.accent,y=j===upper?low:high;
      fade(c,k(3,.48,j*.1),()=>{
        text(c,j?d.index:d.stock,1485,y-40,43,316,col,'left',600);
        text(c,percent(v[last]),1485,y+34,75,330,col,'left');
      });
    });
  }else [a,b].forEach((v,j)=>{
    const col=j?study.silver:hi.accent,y=415+j*229;
    line(c,1501,y,1552,y,7,col);text(c,j?d.index:d.stock,1574,y,39,241,study.text,'left');
    fade(c,k(3,.55,.14*j),()=>text(c,percent(v[last]),1498,y+85,74,321,col,'left'));
  });
  const abs=Math.abs(gap),display=abs<1e-9?'0':abs<.01?'<0.01':fmt(+abs.toFixed(2));
  if(d.showResult)result(c,`${stamp(last)} close · ${abs<1e-9?'Matches':gap>0?'Beats':'Trails'} benchmark`,display+' pp',gapColor,k(4,.62));
  if(d.showNotes)text(c,'T = pre-event close. Gap uses unrounded returns.',109,995,33,975,study.muted,'left',500);
},[1030,537,.028]);

export function capData(d:Params){
  const companies=names(d.companies,4),periods=names(d.periods,4);
  const values=[d.a,d.b,d.c,d.d].map(v=>series(v,4));
  if(values.some(row=>row.includes(0)||new Set(row).size!==4))throw Error('Market caps must be positive and distinct within each period.');
  const ranks=values.map(row=>row.map(n=>row.filter(x=>x>n).length));
  return {companies,periods,values,ranks,max:Math.max(...values.flat()),pick:ranks[3].indexOf(0)};
}
export const CapRace=flat([.08,1.38,3.07,4.82,6.1],(c,d,t,k,hi)=>{
  const {companies,periods,values,ranks,max,pick}=capData(d);
  const time=k(1,.98)+k(2,.98)+k(3,.98),p=Math.min(2,Math.floor(time)),r=time-p;
  const at=Math.round(time),settled=clamp(1-Math.min(r,1-r)*6);
  backdrop(c);frame(c,d,`Market cap  /  ${d.unit}     ·     Tracking ${companies[pick]}`);
  if(d.showNotes){
    const rule=(n:number)=>126+538*n;
    line(c,rule(0),305,rule(3),305,3,study.muted+'44');line(c,rule(0),305,rule(time),305,4,hi.accent);
    periods.forEach((label,j)=>{
      dot(c,rule(j),305,10,j<=time?hi.accent:study.steel);
      text(c,label,rule(j),355,36,345,j===at?hi.accent:study.muted,j===3?'right':j?'center':'left',j===at?850:500);
    });
  }else{
    const y=compact(d)?185:280;
    text(c,periods[at],146,y,compact(d)?104:76,484,study.text,'left');
    text(c,`Market cap · ${d.unit}`,1774,y,43,520,study.muted,'right',550);
  }
  const y=(rank:number)=>d.showNotes?456+rank*129:compact(d)?351+rank*164:411+rank*141;
  for(let j=0;j<4;j++)text(c,`0${j+1}`,144,y(j),43,82,study.steel,'left',650);
  // Only the geometry tweens. Numeric labels belong to the observed snapshots.
  const lanes=companies.map((name,i)=>({name,i,focus:i===pick,
    y:y(mix(ranks[p][i],ranks[p+1][i],r)),v:mix(values[p][i],values[p+1][i],r)}))
    .sort((a,b)=>Number(a.focus)-Number(b.focus));
  lanes.forEach(({name,i,focus,y:cy,v})=>{
    // Labels change slots at the midpoint; keep them apart even in a four-way swap.
    const slot=y(ranks[at][i]);
    const labelY=slot+Math.max(-23,Math.min(23,(cy-slot)*.46));
    const col=focus?hi.accent:study.silver,x=541,w=926*v/max;
    c.save();c.globalAlpha=.64+.36*k(0,.65,.06*ranks[0][i]);
    block(c,x,cy-29,w,58,focus?hi.accent:study.line,12);
    c.restore();
    text(c,name,244,labelY,58,266,col,'left');
    fade(c,settled,()=>text(c,fmt(values[at][i]),1774,cy,65,275,col,'right'));
  });
  const final=values[3],gap=final[pick]-final[ranks[3].indexOf(1)];
  if(d.showResult)result(c,`${periods[3]} lead over No. 2 (${d.unit})`,fmt(gap),hi.accent,k(4,.52));
  if(d.showNotes)text(c,'Ranked by period-end market cap in one currency',109,995,33,932,study.muted,'left',500);
},[1040,559,.021]);

export function stepData(d:Params){
  const labels=names(d.models,4,18),prices=series(d.prices,4);
  if(prices.includes(0))throw Error('All four prices must be positive.');
  return {labels,prices,max:Math.max(...prices),ratio:prices[0]/prices[3]};
}
const stepMarks=[.13,1.18,2.22,3.26,4.66];
const center=(i:number)=>326+423*i;
const baseline=768;
function stepLabels(c:C,d:Params,k:Cue,hi:Highlight){
  const {labels,prices,max,ratio}=stepData(d);
  backdrop(c);
  const unit=`${d.unit} / 1M input tokens`;
  frame(c,d,unit,unit);
  if(d.showResult)result(c,'Tokens per budget: last vs. first',`${ratio<.0001?'<0.0001':fmt(ratio)}×`,hi.accent,k(4,.82));
  prices.forEach((v,i)=>{
    const r=k(i,.91),x=center(i),h=403*v/max*r,col=i===3?hi.accent:study.text;
    block(c,x-108,baseline-h,216,h,i===3?hi.accent:study.line,13);
    text(c,labels[i],x,866,52,375,col);
    fade(c,k(i,.52,.25),()=>text(c,fmt(v),x,baseline-h-88,78,350,col));
  });
  if(d.showNotes)fade(c,k(3,.55,.51),()=>text(c,`Price change   ${percent(prices[3]/prices[0]-1)}`,109,995,36,952,study.text,'left'));
}
export const TokenSteps=flat(stepMarks,(c,d,t,k,hi)=>stepLabels(c,d,k,hi));

export function boardData(d:Params){
  const labels=names(d.models,5,22),scores=series(d.scores,5);
  if(scores.some(v=>v>100))throw Error('Scores must be between 0 and 100.');
  const rows=labels.map((label,i)=>({label,score:scores[i],rank:1+scores.filter(n=>n>scores[i]).length}));
  rows.sort((a,b)=>b.score-a.score);
  return {rows,gap:+(rows[0].score-rows[1].score).toFixed(4)};
}
export const ModelBoard=flat([.1,1.32,2.91,4.68],(c,d,t,k,hi)=>{
  const {rows,gap}=boardData(d),zoom=k(2,1.32),lock=k(3,.62);
  backdrop(c);frame(c,d,String(d.test));
  if(d.showResult)result(c,'Top two',gap?`${fmt(gap)} pp`:'Tied for first',hi.accent,lock);
  if(compact(d))c.translate(0,-28);
  // Zoom a point scale rather than truncating bar lengths.
  const pad=Math.max(1,(rows[0].score-rows[4].score)*.18);
  const lo=Math.max(0,Math.floor(rows[4].score-pad))*zoom;
  const top=mix(100,Math.min(100,Math.ceil(rows[0].score+pad)),zoom);
  const X=(v:number)=>730+776*(v-lo)/(top-lo),Y=(i:number)=>compact(d)?319+i*137:388+i*116;
  const axis=Y(0)-94;
  for(let j=0;j<=4;j++){
    const v=mix(lo,top,j/4),x=X(v);
    if(d.showNotes||j%2===0)line(c,x,axis+42,x,Y(4)+42,2,study.bar);
    if(j%2===0||d.showNotes)text(c,fmt(+v.toFixed(2))+'%',x,axis,37,171,study.muted,'center',600);
  }
  if(!d.showResult)fade(c,lock,()=>text(c,gap?`Gap: ${fmt(gap)} pp`:'Tied for first',126,axis,48,520,hi.accent,'left'));
  rows.forEach(({label,score,rank},i)=>{
    const enter=k(0,.57,i*.1),pulse=k(1,.84,i*.1);
    const col=rank===1?hi.accent:rank===2?study.text:study.muted,y=Y(i),x=X(score);
    text(c,'0'+rank,126,y,39,67,rank===1?col:study.steel,'left');
    text(c,label,214,y,52,449,col,'left',rank===1?850:600);
    line(c,730,y,1506,y,3,study.muted+'44');
    if(rank===1)dot(c,x,y,29+10*Math.sin(Math.PI*pulse),col+'30');
    dot(c,x,y,(rank===1?17:13)*(.5+.5*enter),col);
    fade(c,enter,()=>text(c,fmt(score)+'%',1794,y,58,240,col,'right'));
  });
  if(gap)fade(c,lock,()=>{
    const x=X(rows[0].score),u=X(rows[1].score),y=(Y(0)+Y(1))/2;
    line(c,x,Y(0)+26,x,y,3,hi.accent);line(c,x,y,mix(x,u,lock),y,4,hi.accent);
    line(c,u,y,u,mix(y,Y(1)-20,lock),3,hi.accent);
  });
  if(d.showNotes)text(c,'Scores apply only to these models on this test.',109,995,33,976,study.muted,'left',500);
},[1140,539,.025]);

export function cadenceData(d:Params){
  const years=names(d.periods,4),counts=series(d.counts,4);
  if(counts.some(v=>!Number.isInteger(v)||v>180))throw Error('Enter whole counts from 0 to 180 for each period.');
  return {years,counts,diff:counts[3]-counts[0]};
}
export const CadenceGrid=flat([.06,1.15,2.24,3.33,4.88],(c,d,t,k,hi)=>{
  const {years,counts,diff}=cadenceData(d);
  backdrop(c);frame(c,d,String(d.note));
  if(d.showResult)result(c,`${years[3]} vs. ${years[0]}`,`${diff>0?'+':''}${diff} launches`,hi.accent,k(4,.58));
  if(compact(d))c.translate(0,-56);
  const cols=15,rows=Math.max(1,Math.ceil(Math.max(...counts)/cols)),dy=Math.min(39,408/rows);
  years.forEach((year,i)=>{
    const x=114+437*i,r=k(i,1.2),n=counts[i]*r,col=i===3?hi.accent:study.silver;
    text(c,year,x,859,47,362,study.text,'left',600);
    fade(c,k(i,.28),()=>text(c,`${Math.floor(n)} launches`,x,328,76,355,col,'left'));
    for(let j=0;j<cols*rows;j++){
      const u=x+9+(j%cols)*23.8,v=761-Math.floor(j/cols)*dy;
      if(d.showNotes)dot(c,u,v,3.3,study.muted+'44');
      if(j>=n)continue;
      const grow=clamp(n-j);dot(c,u,v,8.4*grow,col);
      if(r<1&&j>n-15)dot(c,u,v,11*grow,col+'42');
    }
  });
  if(d.showNotes){dot(c,119,994,9,hi.accent);text(c,'One dot per launch, grouped by year',147,995,33,857,study.muted,'left',500)}
},[1112,526,.023]);

export function validateCompare(id:string,d:Params){
  if(id==='StockWindow')relativeData(d);
  if(id==='CapRace')capData(d);
  if(id==='TokenSteps')stepData(d);
  if(id==='ModelBoard')boardData(d);
  if(id==='CadenceGrid')cadenceData(d);
}
