import {study} from '../core/StudyPalette';
import * as T from 'three';
import type {Params} from '../registry/catalog';
import {studio,surface,texture,type Build} from '../core/DepthStage';
import {text,table} from '../core/ChartMarks';
import {mix} from '../../motion';

// Keep the twelve cue positions addressable by existing narration tracks.
export const relayMarks=[.33,1.47,2.61,4.02,5.34,6.05,6.93,7.87,9.18,10.48,12.05,12.56];
export function relayData(d:Params){
  const labels=[d.one,d.two,d.three].map(s=>String(s).trim());
  const pick=+d.row-1,order=[pick,...[0,1,2].filter(i=>i!==pick)];
  const amounts=order.map(i=>Math.round(Number(String([d.x,d.y,d.z][i]).normalize('NFKC').split(',')[2])*100));
  const total=amounts.reduce((a,b)=>a+b,0),parts=amounts.map(v=>100*v/total);
  if(new Set(labels).size!==3||parts.some(n=>!Number.isFinite(n)||n<.1))
    throw Error('Use three distinct items, each representing at least 0.1% of the final column.');
  const display=parts.map(v=>Number(v.toFixed(1)));
  const sign=amounts[0]*1000===Math.round(parts[0]*10)*total?'=':'≈';
  const fraction=`${amounts[0]/100} ÷ ${total/100}`;
  const formula=`${fraction} ${sign} ${display[0]}%`;
  const deck={...d,title:d.opening,x:d.note1,y:d.note2,z:d.note3};
  const ring={showTitle:d.showTitle,showNotes:d.showNotes,title:`${d.c3} total ${total/100} ${d.unit}`,one:labels[pick],two:labels[order[1]],
    three:labels[order[2]],a:display[0],b:display[1],c:display[2],pick:1};
  return {deck,ring,parts,fraction,formula,pick,numerator:amounts[0]/100};
}

// Each card has the real row name on the front. The selected amount crosses
// the same screen plane as the table so its point of origin stays identifiable.
export const relay:Build=(d,hi)=>{
  const data=relayData(d),stage=studio(null);
  const cam=new T.OrthographicCamera(-960,960,540,-540,1,3600);
  cam.position.z=1800;stage.scene.background=new T.Color(study.black);
  const card=(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void)=>{
    const c=surface(w,h);draw(c);
    const face=new T.MeshBasicMaterial({map:texture(c)});
    const edge=new T.MeshStandardMaterial({color:study.line});
    return stage.mesh(new T.BoxGeometry(w,h,16),[edge,edge,edge,edge,face,edge],0,0,0);
  };
  const labels=[d.one,d.two,d.three];
  const cards=labels.map((name,i)=>card(480,370,c=>{
    const hot=i===data.pick;
    c.fillStyle=hot?hi.accent:study.panel;c.fillRect(0,0,480,370);
    const ink=hot?study.black:study.text;
    text(c,`0${i+1}`,48,55,39,102,ink,'left');
    text(c,name,240,d.showNotes?170:206,77,404,ink);
    if(d.showNotes)text(c,d[`note${i+1}`],240,275,39,424,ink);
  }));
  const token=card(340,138,c=>{
    c.fillStyle=hi.accent;c.fillRect(0,0,340,138);
    text(c,data.numerator,170,69,89,306,study.black);
  });
  return {...stage,cam,pose(t,k){
    const enter=k(3,.64),lift=k(8,.8,.24),land=k(9,.64);
    cards.forEach((m,i)=>{
      const turn=k(i,.64);
      m.position.set((i-1)*532,95*(turn-1)+772*enter,0);
      m.rotation.y=(1-turn)*Math.PI;
      m.visible=enter<1;
    });
    token.visible=k(8,.24)>0&&land<1;
    token.position.set(mix(584,0,lift),mix(115-187*data.pick,0,lift),225*Math.sin(Math.PI*lift));
    token.rotation.x=.43*Math.sin(Math.PI*lift);token.scale.setScalar((1+.33*lift)*(1-land));
  },overlay(c,k){
    const enter=k(3,.64),lift=k(8,.8,.24),draw=k(9,1.23);
    const opacity=enter*(1-k(8,.24));
    if(d.showTitle&&enter<1){c.save();c.globalAlpha=1-enter;text(c,d.opening,960,167,80,1560);c.restore()}
    if(opacity>0){
      c.save();c.globalAlpha=opacity;c.translate(0,1080*(1-enter));
      table(c,{...d,showNotes:1},(i,len,delay)=>k(i+4,len,delay),hi);c.restore();
    }
    if(!lift)return;
    c.globalAlpha=lift;
    text(c,data.ring.title,960,133,56,1410,study.text);
    c.lineWidth=47;
    const start=-Math.PI/2;
    for(const [share,color] of [[1,study.bar],[data.parts[0]/100,hi.accent]] as const){
      c.strokeStyle=color;c.beginPath();c.arc(960,530,266,start,start+2*Math.PI*share*draw);c.stroke();
    }
    c.globalAlpha=k(9,.47,.36);text(c,data.ring.one,960,459,59,430);
    c.globalAlpha=k(10,.46);text(c,`${data.ring.a}%`,960,600,131,414,hi.accent);
    c.globalAlpha=k(11,.44);text(c,d.showResult?data.formula:data.fraction,960,930,62,1450);
  }};
};
