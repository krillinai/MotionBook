import {fps, studioCatalog} from '../catalog';
import {plan,timeline,nativeFrames} from '../script-to-motion/timeline.mjs';
import en from './narration/en.srt?raw';
import cnSource from './narration/zh.srt?raw';
import {fixtureText} from '../script-to-motion/fixture-text.mjs';
import {entries} from './library';
import {describeMotion} from './plannerLibrary';

const cn=fixtureText(cnSource);
const names=new Map(entries.map(e=>[e.key,e.name]));
export function script(source:string,format:'srt'|'json'|'txt'='srt') {
  const value=format==='json'?JSON.parse(source.replace(/^\uFEFF/,'')):plan(source,format==='srt');
  const cues=timeline(value).map(shot=>{
    const spec=studioCatalog.find(s=>s.id===shot.preset?.component);
    const key=spec?.id==='ChapterMarker'?'ChapterMarker-'+shot.preset!.params.variant:spec?.id??shot.key;
    const name=key&&names.get(key);
    const required=Array.isArray(shot.required)?shot.required.filter(s=>typeof s==='string'):[];
    const alternatives=Array.isArray(shot.alternatives)?shot.alternatives.flatMap(k=>names.get(k)??[]):[];
    const media=shot.action==='pending'&&key&&name&&describeMotion(key).media==='demo';
    return {...shot,key,name,required,alternatives,media,native:spec?nativeFrames(spec.id):0,poster:Math.round((spec?.poster??0)*fps)};
  });
  return {cues,total:cues.reduce((n,s)=>Math.max(n,s.stop),0),value,format};
}
export const sample=(zh:boolean)=>script(zh?cn:en);
export type Script=ReturnType<typeof script>;
type Cue=Script['cues'][number];

export function cueLabel(c:Cue,t:(s:string)=>string){
  if(c.action==='skip')return t('Skipped');
  if(!c.name||!c.key)return t('No matching motion');
  const name=t(c.name);
  if(c.preset)return name;
  const needs=c.required.join(' ');
  if(/ambiguous|low confidence/i.test(needs))
    return [t('Review match'),name,...c.alternatives.map(t)].join(' · ');
  if(/longer cue/i.test(needs))return name+' · '+(t('Cue too short'));
  if(c.media||/footage|screenshot|source (image|media)|logo files/i.test(needs))
    return name+' · '+(t('Source media needed'));
  return name+' · '+(t('More data needed'));
}

// Same half-open intervals and accelerated short shots as script-to-motion/scene.jsx.
export function current(cues:Cue[],frame:number){
  let caption:Cue|undefined,art:Cue|undefined;
  for(const c of cues){
    if(c.start>frame)break;
    if(frame<c.stop){caption=c;if(c.preset)art=c;}
  }
  let position=0;
  if(art?.preset){
    const rate=Math.max(art.preset.speed,(art.native-1)/Math.max(1,art.frames-1));
    position=art.frames===1?art.native-1:Math.min(art.native-1,Math.floor((frame-art.start)*rate+1e-7));
  }
  return {caption,art,position};
}

export function downloadSample(zh:boolean){
  download(zh?cn:en,'motionbook.srt','text/plain');
}
export function downloadPlan(script:Script){
  download(JSON.stringify(script.value,null,2),'motionbook-plan.json','application/json');
}
function download(content:string,name:string,type:string){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([content],{type}));
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}

export function timecode(frame:number) {
  const tenths=Math.round(frame/fps*10);
  return String(Math.floor(tenths/600)).padStart(2,'0')+':'+((tenths%600)/10).toFixed(1).padStart(4,'0');
}
