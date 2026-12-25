import React from 'react';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {DepthStage, flat, studio, type Build, type Cue} from '../core/DepthStage';
import {clear, block, text} from '../core/ChartMarks';
import {study, type Highlight} from '../core/StudyPalette';
import type {Params} from '../registry/catalog';

type Input={data:Params;marks?:number[]};
const marks=[.32,1.53,4.56];

// The abstract planes stand for layers, not a physical chip cross-section.
function layout(d:Params,k:Cue){
  const n=Number(d.layers);
  const open=k(0,1.12)*(1-k(2,1.13));
  const focus=k(1,.6)*(1-k(2,1));
  return Array.from({length:n},(_,i)=>{
    const offset=i-(n-1)/2;
    const x=offset*open*125/(n-1);
    const y=offset*(28+open*520/(n-1));
    const active=i===Math.floor(n/2);
    return {x,y,active,lift:active?focus*75:0};
  });
}
function caption(c:CanvasRenderingContext2D,d:Params,hi:Highlight){
  text(c,d.label,130,458,136,510,study.text,'left');
  text(c,`${d.layers} layers`,135,609,81,460,hi.accent,'left');
  if(d.showNotes)text(c,d.detail,136,738,42,526,study.muted,'left',600);
}
const build:Build=(d,hi)=>{
  const stage=studio(null),cam=new T.OrthographicCamera(-960,960,540,-540,1,5000);
  cam.position.z=1900;stage.scene.background=new T.Color(study.black);
  const pivot=new T.Group();pivot.position.x=302;stage.scene.add(pivot);
  pivot.rotation.set(-1.24,0,-.26);
  const geometry=new RoundedBoxGeometry(690,490,23,3,10);
  const elements=Array.from({length:+d.layers},(_,i)=>{
    const active=i===Math.floor(+d.layers/2);
    const color=active?hi.accent:i%2?study.steel:study.silver;
    const plate=stage.mesh(geometry,new T.MeshStandardMaterial({color,roughness:.68,metalness:.18}),0,0,0);
    pivot.add(plate);return plate;
  });
  return {...stage,cam,pose(t,k){
    layout(d,k).forEach(({x,y,lift},i)=>elements[i].position.set(x+lift,0,y));
  },overlay(c){caption(c,d,hi)}};
};
const Plan=flat(marks,(c,d,t,k,hi)=>{
  clear(c);caption(c,d,hi);
  for(const {x,y,lift,active} of layout(d,k)){
    block(c,1262+x-358+lift,540-y-12.5,716,25,active?hi.accent:study.steel,8);
  }
});
export function ChipExplode(props:Input){
  return <DepthStage {...props} defaults={marks} build={build}><Plan {...props}/></DepthStage>;
}
