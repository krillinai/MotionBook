import React from 'react';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {DepthStage, flat, studio, type Build, type Cue} from '../core/DepthStage';
import {clear, block, text} from '../core/ChartMarks';
import {study, type Highlight} from '../core/StudyPalette';
import type {Params} from '../registry/catalog';

type Input={data:Params;marks?:number[]};
const split=[.32,1.53,4.56],scan=[0,2.9];

// The abstract planes stand for layers, not a physical chip cross-section.
function layout(d:Params,k:Cue,stack:boolean){
  const n=stack?Number(d.layers):15;
  const open=stack?k(0,1.12)*(1-k(2,1.13)):k(0,2.45);
  const focus=stack?k(1,.6)*(1-k(2,1)):k(1,1.35);
  const side=d.direction===1?-1:1;
  return Array.from({length:n},(_,i)=>{
    const offset=i-(n-1)/2;
    const x=stack?offset*open*125/(n-1):(i%5-2)*195+side*112*(1-open);
    const y=stack?offset*(28+open*520/(n-1)):(Math.floor(i/5)-1)*205;
    const active=stack?i===Math.floor(n/2):i===7;
    const size=stack?1:1-.17*focus;
    return {x,y,size,active,focus,lift:active?focus*(stack?75:154):0};
  });
}
function caption(c:CanvasRenderingContext2D,d:Params,hi:Highlight,stack:boolean){
  text(c,d.label,130,458,136,510,study.text,'left');
  if(stack)text(c,`${d.layers} ${/\p{Script=Han}/u.test(String(d.label))?'层':'layers'}`,135,609,81,460,hi.accent,'left');
  if(d.showNotes)text(c,d.detail,136,stack?738:598,42,526,study.muted,'left',600);
}
const makeStage=(stack:boolean):Build=>(d,hi)=>{
  const stage=studio(null),cam=new T.OrthographicCamera(-960,960,540,-540,1,5000);
  cam.position.z=1900;stage.scene.background=new T.Color(study.black);
  const pivot=new T.Group();pivot.position.x=302;stage.scene.add(pivot);
  const geometry=stack?new RoundedBoxGeometry(690,490,23,3,10):new RoundedBoxGeometry(172,174,36,3,12);
  const elements=Array.from({length:stack?+d.layers:15},(_,i)=>{
    const active=i===(stack?Math.floor(+d.layers/2):7);
    const color=active?hi.accent:i%2?study.steel:study.silver;
    const plate=stage.mesh(geometry,new T.MeshStandardMaterial({color,roughness:.68,metalness:.18}),0,0,0);
    pivot.add(plate);return plate;
  });
  return {...stage,cam,pose(t,k){
    const slots=layout(d,k,stack);
    pivot.rotation.set(stack?-1.24:-.67,0,stack?-.26:.19);
    slots.forEach(({x,y,size,lift},i)=>{
      elements[i].position.set(x+ (stack?lift:0),stack?0:y,stack?y:lift);
      elements[i].scale.setScalar(size);
    });
  },overlay(c){caption(c,d,hi,stack)}};
};
function create(stack:boolean){
  const marks=stack?split:scan,build=makeStage(stack);
  const Plan=flat(marks,(c,d,t,k,hi)=>{
    clear(c);caption(c,d,hi,stack);
    for(const {x,y,size,lift,active} of layout(d,k,stack)){
      const w=stack?716:156*size,h=stack?25:156*size;
      block(c,1262+x-w/2+(stack?lift:0),540-y-h/2-(stack?0:lift*.24),w,h,active?hi.accent:study.steel,8);
    }
  });
  return function Structure(props:Input){
    return <DepthStage {...props} defaults={marks} build={build}><Plan {...props}/></DepthStage>;
  };
}
export const ChipExplode=create(true);
export const ChipFlyover=create(false);
