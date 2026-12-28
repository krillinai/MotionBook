import {useEffect,useMemo,useRef,useState} from 'react';
import {ArrowUpRight,FileVideo,Pause,Play,RotateCcw,Volume2,VolumeX,X,Subtitles,Download} from 'lucide-react';
import {fps} from '../catalog';
import {current,cueLabel,script,sample,timecode,downloadSample,downloadPlan,type Script} from './cues';
import {Preview} from './Live';
import {shareURL} from './preset';
import {useLanguage} from './i18n';
import {useClock} from './Playback';

export default function Showreel({blocked}:{blocked:boolean}) {
  const {zh,t}=useLanguage();
  const [custom,setCustom]=useState<Script>();
  const [invalid,setInvalid]=useState(false);
  const data=useMemo(()=>custom??sample(zh),[custom,zh]);
  const {cues,total}=data;
  const labels=useMemo(()=>cues.map(c=>cueLabel(c,t)),[cues,t]);
  const subtitles=useRef<HTMLInputElement>(null);
  const list=useRef<HTMLDivElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const picker=useRef<HTMLInputElement>(null);
  const [clip,setClip]=useState('');
  const [duration,setDuration]=useState(0);
  const [offset,setOffset]=useState(0);
  const [muted,setMuted]=useState(false);
  const [failed,setFailed]=useState(false);
  const [visible,setVisible]=useState(true);
  const reel=useRef<HTMLElement>(null);
  const enabled=visible&&!blocked;
  const clock=useClock(total,enabled&&!clip,1,false,cues[0].poster);
  const {frame,running,seek,setRunning}=clock;
  const {caption,art,position}=current(cues,frame);
  const active=art??caption;
  const end=clip?Math.min(duration-offset,total):total;
  const PlayIcon=running?Pause:Play;
  const SoundIcon=muted?VolumeX:Volume2;
  const stopAt=useRef(total);
  useEffect(()=>{
    const panel=list.current;
    const item=panel?.querySelector<HTMLElement>('[aria-pressed=true]');
    if(!panel||!item||!running)return;
    if(item.offsetTop<panel.scrollTop||item.offsetTop+item.offsetHeight>panel.scrollTop+panel.clientHeight)
      panel.scrollTop=item.offsetTop;
  },[active,running]);

  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(reel.current!);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>()=>{if(clip)URL.revokeObjectURL(clip);},[clip]);
  useEffect(()=>{
    if(!enabled||!running) {
      video.current?.pause();
      if(!enabled)setRunning(false);
    }
  },[enabled,running]);
  // Uploaded footage is the master clock, including during decoder stalls.
  useEffect(()=>{
    const player=video.current;
    if(!player||!running||!enabled)return;
    let id=0;
    const sync=()=>{
      if(!player.seeking)seek(Math.max(0,Math.min(end-1,Math.floor(player.currentTime*fps)-offset)));
      id=requestAnimationFrame(sync);
    };
    id=requestAnimationFrame(sync);
    return ()=>cancelAnimationFrame(id);
  },[clip,running,enabled,end,offset]);
  useEffect(()=>{
    if(running&&frame>=stopAt.current-1){
      setRunning(false);
      seek(stopAt.current-1);
    }
  },[frame,running]);

  function load(file?:File,error=false) {
    video.current?.pause();
    setRunning(false);setFailed(error);setDuration(0);setOffset(0);
    setClip(file?URL.createObjectURL(file):'');
    seek(file?0:frame);
  }
  async function readScript(file?:File){
    try{
      if(file&&(!/\.(srt|txt|json)$/i.test(file.name)||file.size>2_000_000))throw Error();
      const next=file?script(await file.text(),/\.json$/i.test(file.name)?'json':/\.txt$/i.test(file.name)?'txt':'srt'):undefined;
      if(next&&next.cues.length>2000)throw Error();
      setCustom(next);setInvalid(false);jump(0);
      if(list.current)list.current.scrollTop=0;
    }catch{setInvalid(true);}
  }
  function jump(next:number,play=false,until=end) {
    stopAt.current=until;
    seek(next);
    setRunning(play);
    const player=video.current;
    if(!player)return;
    player.currentTime=(offset+next)/fps;
    if(!play)player.pause();
    else player.play().catch(error=>{
      if(error.name!=='AbortError'&&video.current===player)load(undefined,true);
    });
  }
  const playLabel=t(running?'Pause':'Play');
  return <section className="reel" ref={reel} aria-label={t('Scripted motion demo')}>
    <div className="viewer">
      <div className={'picture'+(clip?' composite':'')}>
        {clip&&<video key={clip} ref={video} src={clip} muted={muted} playsInline preload="auto"
          onLoadedMetadata={e=>{
            const v=e.currentTarget;
            if(!v.videoWidth||!Number.isFinite(v.duration)||v.duration<1/fps)load(undefined,true);
            else setDuration(Math.floor(v.duration*fps));
          }}
          onEnded={()=>{setRunning(false);seek(end-1);}} onError={()=>load(undefined,true)}/>}
        {art?.preset&&<div className="insert" key={art.id}>
          <Preview preset={art.preset} frame={position} frames={art.native}/>
        </div>}
        {caption&&(clip||!art)&&<span className="spoken">{caption.text}</span>}
      </div>
      <div className="reelControls">
        <button title={playLabel} aria-label={playLabel} disabled={!end}
          onClick={()=>running?setRunning(false):jump(frame>=end-1?0:frame,true)}>
          <PlayIcon size={17} fill="currentColor"/>
        </button>
        <button title={t('Replay')} disabled={!end} onClick={()=>jump(0,true)}><RotateCcw size={17}/></button>
        <input type="range" min="0" max={Math.max(0,end-1)} value={frame} disabled={!end}
          aria-label={t('Timeline')} onChange={e=>jump(+e.target.value)}/>
        <output>{timecode(offset+frame)} / {timecode(offset+end)}</output>
        {clip&&<button title={muted?(t('Unmute')):(t('Mute'))} onClick={()=>setMuted(!muted)}><SoundIcon size={17}/></button>}
      </div>
    </div>
    <div className="script">
      <h2>{t('Motion for narration')}</h2>
      <p>{!custom?(t('Sample SRT · Rule-based matches')):
        data.format==='json'?(t('Imported shot plan')):
        data.format==='txt'?(t('Local script · Estimated timing')):
        (t('Local SRT · Rule-based matches'))}</p>
      <div className="cueList" ref={list}>
        {cues.map((c,i)=><button key={c.id} aria-pressed={c===active} disabled={c.start>=end}
          onClick={()=>jump(c.start,true,Math.min(end,c.start+c.frames))}>
          <time>{timecode(offset+c.start)}</time>
          <span>{c.text}<small>{labels[i]}</small></span>
          <Play size={15} fill={c===active?'currentColor':'none'}/>
        </button>)}
      </div>
      <div className="reelActions">
        {art?.preset?<a href={shareURL(art.preset)}>{t('Edit motion')}<ArrowUpRight size={17}/></a>:
          <button className="noArt" disabled>{t('No motion here')}</button>}
        <input type="file" ref={picker} hidden accept="video/*" onChange={e=>{
          const file=e.target.files?.[0]; if(file)load(file); e.target.value='';
        }}/>
        <button onClick={()=>clip?load():picker.current?.click()}>
          {clip?<X size={17}/>:<FileVideo size={17}/>}
          {clip?(t('Remove video')):(t('Add local video'))}
        </button>
      </div>
      <div className="scriptFiles">
        <input type="file" hidden ref={subtitles} accept=".srt,.txt,.json" onChange={e=>{
          const file=e.target.files?.[0];if(file)void readScript(file);e.target.value='';
        }}/>
        <button onClick={()=>subtitles.current?.click()}><Subtitles size={16}/>{t('Load SRT, TXT, JSON')}</button>
        <button onClick={()=>downloadPlan(data)}><Download size={15}/>{t('Shot plan')}</button>
        {custom?<button onClick={()=>readScript()}><RotateCcw size={14}/>{t('Reset')}</button>:
          <button onClick={()=>downloadSample(zh)}><Download size={15}/>{t('Sample SRT')}</button>}
      </div>
      {invalid&&<p role="alert">{t('Check the SRT, TXT or shot plan JSON. Use UTF-8, up to 2 MB and 2,000 cues.')}</p>}
      {failed&&<p role="alert">{t('Cannot play this video. Try an H.264 MP4.')}</p>}
      {clip&&duration>0&&<>
        <label className="clipStart">{t('Video start (s)')}
          <input type="number" min={0} step={0.1} max={Math.floor((duration-1)/3)/10} key={clip} defaultValue={0}
            onChange={e=>{
              const seconds=e.currentTarget.valueAsNumber;
              if(!Number.isFinite(seconds)||!e.currentTarget.validity.valid)return;
              const player=video.current!;
              player.pause();setRunning(false);
              const start=Math.round(seconds*fps);
              setOffset(start);seek(0);player.currentTime=start/fps;
            }}
            onBlur={e=>{e.currentTarget.value=String(offset/fps);}}/>
        </label>
        <p role="status">{end<total?(t('Short clip: only available lines play. ')):''}
          {t('Local preview only. Edits and exports include the motion alone.')}</p>
      </>}
    </div>
  </section>;
}
