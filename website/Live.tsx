import {useLanguage} from './i18n';
import {useEffect, useMemo, useState} from 'react';
import {Thumbnail} from '@remotion/player';
import {Composition,studioCatalog, fps, type Preset, type Example} from '../catalog';
import {formats} from '../src/studies';
import {defaults,shareURL} from './preset';
import {reduced, Transport, useClock} from './Playback';

export function Preview({preset,example,frame,frames}:{preset:Preset;example?:Example;frame:number;frames:number}) {
  const [width,height]=formats[preset.format??'16:9'];
  const inputProps=useMemo(()=>({preset,example}),[preset,example]);
  return <Thumbnail component={Composition} inputProps={inputProps} compositionWidth={width} compositionHeight={height}
    durationInFrames={frames} fps={fps} frameToDisplay={frame} style={{width:'100%',aspectRatio:width/height}}/>;
}
export default function Live({id,itemKey,frame}:{id:string;itemKey:string;frame?:number}){
  const spec=studioCatalog.find(s=>s.id===id)!;
  const preset=useMemo(()=>defaults(spec,itemKey),[spec,itemKey]);
  return <Preview preset={preset} frame={frame??Math.round(spec.poster*fps)} frames={Math.round(spec.seconds*fps)}/>;
}

const sets=[
  {name:'Counter timing',id:'StarGain',labels:['300 ms','900 ms','1,800 ms'],key:'roll',values:[300,900,1800]},
  {name:'Chapter style',id:'ChapterMarker',labels:['Number fill','Keycap press','Progress ring'],key:'variant',values:[1,2,3]},
  {name:'Chart focus',id:'ShareRing',labels:['Inference','Training','Testing'],key:'pick',values:[1,2,3]},
];
export function Compare({rate,loop,setLoop,enabled}:{rate:number;loop:boolean;setLoop:(v:boolean)=>void;enabled:boolean}){
  const {t}=useLanguage();
  const [group,setGroup]=useState(0);
  const set=sets[group], spec=studioCatalog.find(s=>s.id===set.id)!;
  const variants=useMemo(()=>set.values.map(value=>{
    const preset=defaults(spec,set.id==='ChapterMarker'?'ChapterMarker-1':set.id);
    if(set.id==='ChapterMarker')Object.assign(preset.params,{title:'Workflow',rank:3,total:5});
    preset.params[set.key]=value;
    return preset;
  }),[set,spec]);
  const clock=useClock(Math.round(spec.seconds*fps),enabled,rate,loop);
  useEffect(()=>{if(reduced()){clock.setRunning(false);clock.seek(Math.round(spec.poster*fps));}else clock.replay();},[group]);
  return <section className="comparison">
    <nav>{sets.map((s,i)=><button key={s.id} aria-pressed={i===group} onClick={()=>setGroup(i)}>{t(s.name)}</button>)}</nav>
    <div className="grid">{variants.map((preset,i)=><a href={shareURL(preset)} key={i}>
      <div className="art"><Preview preset={preset} frame={Math.min(clock.frames-1,clock.frame)} frames={clock.frames}/></div>
      <strong>{t(set.labels[i])}</strong></a>)}</div>
    <Transport clock={clock} loop={loop} setLoop={setLoop} rate={rate}/>
  </section>;
}
