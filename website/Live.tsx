import {useLanguage} from './i18n';
import {useEffect, useMemo, useRef, useState} from 'react';
import {footageBox} from '../src/editorial/documentary';
import {videoTime,type Footage} from './footage';
import {Thumbnail} from '@remotion/player';
import {Composition,studioCatalog, fps, type Preset, type Example} from '../catalog';
import {formats} from '../src/studies';
import {defaults,shareURL} from './preset';
import {reduced, Transport, useClock} from './Playback';

export function Preview({preset,example,frame,frames,footage}:{preset:Preset;example?:Example;frame:number;frames:number;footage?:Footage}) {
  const [width,height]=formats[preset.format??'16:9'];
  const inputProps=useMemo(()=>({preset,example,transparent:!!footage}),[preset,example,footage]);
  const ref=useRef<HTMLVideoElement>(null);
  const sync=()=>{
    const video=ref.current;
    if(video&&Number.isFinite(video.duration)&&!video.seeking) {
      const target=videoTime(video,frame/fps/preset.speed);
      if(Math.abs(target-video.currentTime)>.01)video.currentTime=target;
    }
  };
  useEffect(sync,[frame,footage,preset.speed]);
  const art=<Thumbnail component={Composition} inputProps={inputProps} compositionWidth={width} compositionHeight={height}
    durationInFrames={frames} fps={fps} frameToDisplay={frame} style={{width:'100%',aspectRatio:width/height}}/>;
  if(!footage)return art;
  const box=footageBox(width,height,footage.w,footage.h,+preset.params.position,+preset.params.focus);
  return <div style={{position:'relative',overflow:'hidden',background:'#070b12',aspectRatio:width/height}}>
    <video ref={ref} muted playsInline src={footage.url} onLoadedData={sync} onSeeked={sync}
      style={{position:'absolute',top:0,left:box.left/width*100+'%',width:box.width/width*100+'%',maxWidth:'none',
        maskImage:box.height<height?'linear-gradient(black 80%,transparent)':undefined}}/>
    {art}
  </div>;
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
