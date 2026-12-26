import {useLanguage} from './i18n';
import {useEffect, useState, useRef} from 'react';
import {Pause, Play, Repeat, RotateCcw} from 'lucide-react';

export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function useClock(frames:number,enabled:boolean,rate:number,loop:boolean,initial=0,previewStart=0) {
  const [frame,setFrame]=useState(initial);
  const [running,setRunning]=useState(false);
  const time=useRef(initial);
  function seek(n:number){time.current=n;setFrame(n);}
  function replay(){seek(0);setRunning(true);}
  function preview(){seek(previewStart);setRunning(true);}
  function toggle(){if(frame===frames-1&&!running) replay();else setRunning(!running);}
  useEffect(()=>{
    if(!running)return;
    const preference=matchMedia('(prefers-reduced-motion: reduce)');
    function pause(){if(preference.matches)setRunning(false);}
    preference.addEventListener('change',pause);
    return ()=>preference.removeEventListener('change',pause);
  },[running]);
  useEffect(()=>{
    if(!enabled||!running)return;
    let previous=performance.now(),id=0;
    function step(now:number) {
      const delta=Math.min(100,Math.max(0,now-previous));
      previous=now;
      time.current+=delta*rate*.03;
      if(time.current>=frames){
        if(!loop){seek(frames-1);setRunning(false);return;}
        time.current=previewStart+(time.current-frames)%(frames-previewStart);
      }
      setFrame(Math.floor(time.current));
      id=requestAnimationFrame(step);
    }
    id=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(id);
  },[enabled,running,rate,loop,frames,previewStart]);
  return {frame,frames,running,toggle,seek,replay,preview,setRunning};
}
export type Clock=ReturnType<typeof useClock>;
export function Transport({clock,loop,setLoop,rate}:{clock:Clock;loop:boolean;setLoop:(on:boolean)=>void;rate:number}) {
  const {running,toggle,replay,frame,frames,seek,setRunning}=clock;
  const {t}=useLanguage();
  const Action=running?Pause:Play;
  return <div className="transport">
    <button className="icon" title={t(running?'Pause':'Play')} onClick={toggle}><Action size={17} fill="currentColor"/></button>
    <button className="icon" title={t('Replay')} onClick={replay}><RotateCcw size={17}/></button>
    <input type="range" aria-label={t('Timeline')} min="0" max={frames-1} value={frame}
      onChange={e=>{setRunning(false);seek(+e.target.value);}}/>
    <output>{(frame/30/rate).toFixed(2)} / {(frames/30/rate).toFixed(2)}s</output>
    <button className="icon" aria-pressed={loop} title={t('Loop')} onClick={()=>setLoop(!loop)}><Repeat size={17}/></button>
  </div>;
}
