import {study} from '../core/StudyPalette';
import type {Params} from '../registry/catalog';
import {flat,line} from '../core/DepthStage';
import {text,block,clear as backdrop,link,node,table} from '../core/ChartMarks';

const white=study.text;
function unique(names:(string|number)[]){
  if(new Set(names.map(n=>String(n).trim())).size!==names.length)throw Error('Use distinct names for each subject.');
}
export function funding(d:Params){
  unique([d.owner,d.one,d.two,d.three]);
  const weights=[+d.pre,+d.a,+d.b,+d.c],total=weights.reduce((a,b)=>a+b,0);
  if(weights.some(n=>!Number.isInteger(n)||n/total<.08)||weights[0]/total<.24||weights[0]/total>.7)throw Error('Existing holders must retain 24% to 70%. Each new investor needs at least 8%.');
  return {weights,total,added:total-weights[0]};
}
export const FundingPartition=flat([.2,1.42,2.36,3.52],(c,d,t,k,hi)=>{
  backdrop(c);
  const {weights,total,added}=funding(d);
  if(d.showTitle)text(c,d.company,153,126,70,716,white,'left');
  text(c,`Pre-money: ${d.pre} ${d.unit}`,150,267,54,738,study.muted,'left');
  text(c,`Post-money: ${total} ${d.unit}`,1760,267,58,701,white,'right');
  const colors=[hi.accent,study.silver,study.steel,study.line];
  const names=[d.owner,d.one,d.two,d.three];
  let edge=150;
  weights.forEach((value,i)=>{
    const r=i===0?1:k(1,.74,(i-1)*.15),w=1620*value/total,x=352+i*405;
    block(c,edge,371,w*r,106,colors[i],5);edge+=w;
    c.save();c.globalAlpha=i?k(2,.45,i*.09):k(0,.48);
    block(c,x-131,574,262,9,colors[i],4);
    text(c,names[i],x,657,54,365,white);
    text(c,`${+(100*value/total).toFixed(1)}%`,x,764,88,363,i?white:hi.accent);
    c.restore();
  });
  c.globalAlpha=k(3,.56);
  if(d.showNotes)text(c,`Cash after funding: ${+d.reserve+added} ${d.unit}`,155,936,49,753,study.muted,'left');
  if(d.showResult)text(c,`New capital: ${added} ${d.unit}`,1762,936,52,775,hi.accent,'right');
});

export const ReportZoom=flat([.22,1.12,2.02,3.14,4.02],(c,d,t,k,hi)=>{
  backdrop(c);table(c,d,k,hi,true);
});

export const BillBridge=flat([.08,1.18,2.03,2.77,3.86],(c,d,t,k,hi)=>{
  backdrop(c);
  const via=k(2,.76),y=540-123*via,m=693;
  c.save();c.globalAlpha=1-via;
  link(c,550,y,1370,y,k(0,.94),study.muted);
  c.globalAlpha*=k(1,.3);block(c,902,y-58,116,116,study.black);
  for(const sign of [-1,1])line(c,928,y+32*sign,992,y-32*sign,11,study.text);
  c.restore();
  c.save();c.globalAlpha=via;
  link(c,484,y+104,757,m-101,k(3,.79),hi.accent);
  link(c,1163,m-101,1436,y+104,k(4,.79),hi.accent);
  node(c,960,m+55*(1-via),d.via,hi,true);c.restore();
  node(c,320,y,d.left,hi);node(c,1600,y,d.right,hi);
  if(d.showNotes)text(c,via<.5?d.before:d.after,960,922,56,1570,study.muted);
});

export const OffsetColumns=flat([.28,1.36,2.08,3.37,4.77],(c,d,t,k,hi)=>{
  backdrop(c);
  const open=k(1,.68),width=1016+464*open,x=960-width/2,focus=k(3,.45)-k(4,.55);
  if(!d.showResult)c.translate(0,68);
  for(const y of [314,503])line(c,x,y,x+width,y,3,study.bar);
  for(let j=0;j<2;j++){
    text(c,j?d.two:d.one,x+225,398+j*189,57,244,white);
    const cx=x+677+j*458;
    c.save();c.globalAlpha=j?open:1;text(c,j?d.plus:d.minus,cx,244,48,387,white);c.restore();
    for(let i=0;i<2;i++){
      const r=k(j?2:0,.52,i*.19),amount=d[['a','b','c','e'][j*2+i]];
      c.save();c.globalAlpha=r*(j?1-focus*.73:1);const col=j?hi.accent:study.text;
      text(c,`${j?'+':'−'} ${amount} ${d.unit}`,cx,408+189*i+21*(1-r),98,403,col);c.restore();
    }
  }
  c.save();c.globalAlpha=k(4,.61);if(d.showResult)text(c,d.title,960,902,65,1560,white);c.restore();
});

export const ArticleSweep=flat([.26,1,2.75,3.55],(c,d,t,k,hi)=>{
  backdrop(c);
  const move=k(2,.85),full=!!d.showNotes;
  if(d.showTitle)text(c,d.title,960,139,64,1530,study.text);
  const rows=full?[0,1,2,3,4,5]:[1,3];
  rows.forEach((j,i)=>{
    const y=full?300+i*120:470+i*200-50*move,active=j===1||j===3;
    const label=d['line'+j],r=j===3?k(3,.89):k(1,.89);
    const size=full?59:94;
    c.save();c.globalAlpha=active?(j===1?1-.32*move:full?1:move):1-.53*k(0,.7);
    text(c,label,960,y,size,1560,active?study.text:study.muted,'center',active?800:550);
    if(active){
      const w=Math.min(1560,c.measureText(String(label)).width);
      c.beginPath();c.rect(960-w/2-5,y-size,(w+10)*r,size*2);c.clip();
      c.globalAlpha*=j===1?1-move:1;text(c,label,960,y,size,1560,hi.accent,'center',800);
    }
    c.restore();
  });
});

export function shares(d:Params){
  const values=String(d.series).normalize('NFKC').split(',');
  if(values.length<4||values.length>36||values.some(s=>!/^\d{1,3}$/.test(s.trim())||+s>100))throw Error('Enter 4 to 36 whole percentages from 0 to 100.');
  unique([d.one,d.two]);return values.map(Number);
}
export const MarketStack=flat([.12,1.56,2.69,3.64],(c,d,t,k,hi)=>{
  backdrop(c);
  const values=shares(d),width=1190/values.length,base=824;
  if(d.showTitle)text(c,d.title,151,115,72,1400,white,'left');
  for(const v of d.showNotes?[0,25,50,75,100]:[0,100]){
    text(c,`${v}%`,171,base-5.6*v,36,126,study.muted,'right');
    line(c,191,base-5.6*v,1381,base-5.6*v,2,study.bar);
  }
  values.forEach((v,i)=>{
    const x=191+width*(i+.09),delay=i/values.length;
    const lower=5.6*v*k(0,.6,delay),upper=(560-5.6*v)*k(1,.67,delay*.48);
    const selected=i===values.length-1;
    block(c,x,base-lower,width*.82,lower,selected?hi.accent:study.steel,3);
    block(c,x,base-lower-upper,width*.82,upper,selected?study.silver:study.line,3);
  });
  text(c,d.start,191,910,42,454,white,'left');text(c,d.end,1381,910,42,454,white,'right');
  const end=values[values.length-1];
  [d.two,d.one].forEach((label,i)=>{
    const y=356+i*269;
    text(c,label,1490,y,48,300,study.muted,'left');
    c.save();c.globalAlpha=k(i?2:3,.55);text(c,`${i?end:100-end}%`,1485,y+101,97,311,i?hi.accent:white,'left');c.restore();
  });
});

export const TierPyramid=flat([.12,1.28,2.44,3.09],(c,d,t,k,hi)=>{
  backdrop(c);
  const origin=477-(d.showNotes?318*k(2,.62):0);
  for(let i=0;i<5;i++){
    const y=208+166*i,x=origin+52*i;
    const open=k(0,.56,.18*i),reveal=k(1,.6,i*.11);
    c.save();c.globalAlpha=i?open:1;
    text(c,`0${i+1}`,x,y,44,108,i?study.muted:hi.accent,'left');
    block(c,x+110,y-35,9,70,i?study.line:hi.accent,4);
    c.globalAlpha*=i?reveal:1;
    text(c,d[`tier${i}`],x+161,y,70,544,i?white:hi.accent,'left');
    if(d.showNotes){
      c.globalAlpha*=k(3,.56,i*.2);
      text(c,d[`note${i}`],1120,y,46,660,study.muted,'left',600);
    }
    c.restore();
  }
});

export function validateCrossEpisode(id:string,d:Params){
  if(id==='FundingPartition')funding(d);
  if(id==='MarketStack')shares(d);
  if(id==='BillBridge')unique([d.left,d.via,d.right]);
  if(id==='TierPyramid')unique(Array.from({length:5},(_,i)=>d['tier'+i]));
  if(id==='ReportZoom'||id==='OffsetColumns'){
    const report=id==='ReportZoom';
    if(report){unique([d.q0,d.q1,d.q2]);unique([d.row,d.base])}
    else {unique([d.one,d.two]);unique([d.plus,d.minus])}
    const keys=report?['a0','a1','a2','b0','b1','b2']:['a','b','c','e'];
    for(const key of keys)if(!/^\d+(\.\d+)?$/.test(String(d[key])))throw Error('Enter unsigned amounts. The layout supplies the signs.');
  }
}
