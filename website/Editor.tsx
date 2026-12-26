import {LanguageSwitch,useLanguage} from './i18n';
import {motionIds} from '../packages/remotion/package.json';
import {useEffect, useMemo, useRef, useState} from 'react';
import {Preview} from './Live';
import {Export} from './Export';
import {formats,curves,reflows,studyFor,type Format,type Curve} from '../src/studies';
import {Transport,useClock,reduced} from './Playback';
import {Check, Copy, Code2, Download, FileArchive, Link, RotateCcw, X, ImagePlus, Maximize2, Minimize2} from 'lucide-react';
import {studioCatalog, colors, fps, validate, type Preset, type Spec} from '../catalog';
import {chapterStyles} from '../discovery';
import {defaults, readLink, shareURL, snippet} from './preset';
import type gallery from './gallery.json';

const slots: Record<string, number> = {
  KeywordReveal:1, KeywordCaption:1, DockTitle:1, ChapterWindow:1, RegionLift:1, Focus:1,
  ScreenshotSpot:1, ScreenExpand:1, MorphWindow:1, EvidenceDates:1, EvidenceBoundary:1,
  SubjectRelay:2, BeforeAfter:2, WindowStack:3, SubjectBridge:3, CardMerge:3, MediaWall:4, GalleryRelay:6,
};

function Fields({spec, draft, update}: {spec: Spec; draft: Preset; update: (p: Preset) => void}) {
  const {t}=useLanguage();
  const fields = Object.entries(spec.fields);
  const hidden = new Set(fields.flatMap(([k,f]) => 'overlay' in f && !draft.params[k] ? (f.overlay ?? []) : []));
  return fields.map(([key, field]) => {
    if (hidden.has(key)) return null;
    const value = draft.params[key];
    function set(next: number | string) {
      const params = {...draft.params, [key]: next};
      if (!next && 'overlay' in field) for (const name of field.overlay ?? []) params[name] = spec.fields[name].value;
      update({...draft, params});
    }
    const variant = spec.id === 'ChapterMarker' && key === 'variant';
    const choices = variant ? chapterStyles.map(s => s.name) : 'options' in field ? field.options : null;
    if ('overlay' in field) return <label className="toggle" key={key}><input type="checkbox" checked={!!value}
      onChange={e => set(Number(e.target.checked))}/>{t(field.label)}</label>;
    return <label key={key}>{t(variant ? 'Style' : field.label)}
      {choices ? <select value={value} onChange={e => set(Number(e.target.value))}>
        {choices.map((s,i) => <option key={s} value={variant ? i+1 : i}>{t(s)}</option>)}
      </select> : 'min' in field ? <input type="number" min={field.min} max={field.max} step={10 ** -(field.decimals ?? 0)}
        value={value} onChange={e => set(e.target.value === '' ? '' : Number(e.target.value))}/>
        : field.multiline ? <textarea rows={4} value={value} maxLength={field.max} onChange={e => set(e.target.value)}/>
        : <input value={value} maxLength={field.max} onChange={e => set(e.target.value)}/>}
    </label>;
  });
}

type Props = {item: typeof gallery[number]; entries: typeof gallery; config?: string; close: () => void};
export default function Editor({item, entries, config, close}: Props) {
  const {t,zh}=useLanguage();
  const spec = studioCatalog.find(s => s.id === item.id)!;
  const family = entries.filter(c => c.family === item.family);
  const [start] = useState(() => readLink(spec, item.key, config));
  const [draft, setDraft] = useState(start.preset);
  const [preset, setPreset] = useState(start.preset);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(start.warning ?? '');
  const [files, setFiles] = useState<string[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const count = slots[spec.id];
  const format=preset.format??'16:9';
  const [width,height]=formats[format];
  const [loop,setLoop]=useState(true);
  const [expanded,setExpanded]=useState(false);
  const [busy,setBusy]=useState(false);
  const [packing,setPacking]=useState(false);
  const project=useRef<AbortController|null>(null);
  useEffect(()=>()=>project.current?.abort(),[draft]);
  async function downloadProject(){
    if(project.current || error)return;
    const job=new AbortController();
    project.current=job;
    setPacking(true);
    try{
      const {projectZip}=await import('./project');
      job.signal.throwIfAborted();
      const zip=projectZip(preset);
      const link=document.createElement('a');
      link.href=URL.createObjectURL(zip);
      link.download=`MotionBook-${spec.id}.zip`;
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      setNotice('Project downloaded');
    }catch{
      if(!job.signal.aborted)setNotice('Project download failed. Try again.');
    }finally{
      project.current=null;
      setPacking(false);
    }
  }
  const clock=useClock(Math.round(spec.seconds*fps),!busy,preset.speed,loop,Math.round(spec.poster*fps),spec.id==='RankShift'?fps:0);
  useEffect(()=>{if(!reduced())clock.preview();},[]);
  useEffect(()=>{
    function shortcut(e:KeyboardEvent){
      if(e.code!=='Space'||e.repeat||e.target instanceof HTMLElement&&e.target.closest('input,select,textarea,button,a'))return;
      e.preventDefault();clock.toggle();
    }
    window.addEventListener('keydown',shortcut);
    return ()=>window.removeEventListener('keydown',shortcut);
  },[clock.running,clock.frame===clock.frames-1]);
  const looks=[
    {name:'Punch',accent:colors[0].accent,curve:'Snap',speed:1.25},
    {name:'Drift',accent:colors[1].accent,curve:'Glide',speed:.75},
    {name:'Pop',accent:colors[5].accent,curve:'Natural',speed:1},
  ] as const;
  useEffect(() => () => files.forEach(url => URL.revokeObjectURL(url)), [files]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  function update(next: Preset) {
    setDraft(next);
    setNotice('');
    try {
      validate(next); setPreset(next); setError('');
    }
    catch (err) {setError((err as Error).message);}
  }
  const inputProps = useMemo(() => {
    if (!files.length) return {preset};
    const example = {id:'local', source:'Local', component: spec.id, params:preset.params, media:files, mediaBase:''};
    return {preset: {...preset, example:example.id}, example};
  }, [preset, files, spec]);
  async function copy(text: string, message: string) {
    try {await navigator.clipboard.writeText(text); setNotice(message);}
    catch {setNotice('Clipboard unavailable. Download the preset instead.');}
  }
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(preset, null, 2)], {type:'application/json'}));
    const link = document.createElement('a');
    link.href = url; link.download = `${spec.id}.json`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Preset downloaded');
  }
  return <div className={expanded?'editor expanded':'editor'}>
    <div className="editorTop">
      {family.length > 1 ? <select aria-label={t('Component')} disabled={busy} value={item.key} onChange={e => location.hash = e.target.value}>
        {family.map(c => <option key={c.key} value={c.key}>{t(c.name)}</option>)}</select>
        : <h1>{t(spec.id === 'ChapterMarker' ? chapterStyles[Number(preset.params.variant)-1].name : item.name)}</h1>}
      <LanguageSwitch/>
      <button className="icon" title={t('Close')} onClick={close}><X size={20}/></button>
    </div>
    <div className="monitor" inert={busy}>
      <div className="formats" role="group" aria-label={t('Aspect ratio')}>
        {(Object.keys(formats) as Format[]).map(f=><button key={f} aria-pressed={format===f} onClick={()=>update({...draft,format:f})}>{f}</button>)}
        <small>{width} × {height}</small>
        <button className="icon" title={t(expanded?'Show settings':'Expand preview')} onClick={()=>setExpanded(!expanded)}>
          {expanded?<Minimize2 size={17}/>:<Maximize2 size={17}/>}
        </button>
      </div>
      <div className="stage" tabIndex={0} role="group" aria-label={t('Motion preview')}>
        <div style={{width:`min(100%, ${100*width/height}cqh)`,aspectRatio:width/height}}>
          <Preview {...inputProps} frame={clock.frame} frames={clock.frames}/>
        </div>
      </div>
      <Transport clock={clock} loop={loop} setLoop={setLoop} rate={preset.speed}/>
    </div>
    <aside inert={busy}>
      <div className="settingsHead"><strong>{t('Settings')}</strong>
      {motionIds.includes(spec.id)&&
        <button className="project" title={t('Download Remotion project (.zip)')} disabled={!!error||packing}
          onClick={downloadProject}><FileArchive size={16}/>{t(packing?'Preparing…':'Remotion project')}</button>}
      <button className="icon" title={t('Reset settings')} onClick={() => {
        update(defaults(spec, item.key)); setFiles([]); clock.seek(Math.round(spec.poster*fps));
      }}><RotateCcw size={16}/></button></div>
      <div className="looks" role="group" aria-label={t('Style presets')}>
        {looks.map(({name,...look})=><button key={name} aria-pressed={draft.accent===look.accent&&draft.speed===look.speed&&(draft.curve??'Natural')===look.curve}
          onClick={()=>{update({...draft,...look});if(!reduced())clock.replay();}}>
          <i style={{background:look.accent}}/>{t(name)}</button>)}
      </div>
      <div className="swatches" role="group" aria-label={t('Accent')}>
        {colors.map(c => <button key={c.id} title={t(c.name)} aria-pressed={draft.accent === c.accent}
          style={{background:c.accent}} onClick={() => update({...draft,accent:c.accent})}>
          {draft.accent === c.accent && <Check size={16} strokeWidth={3}/>}</button>)}
      </div>
      <div className="timing">
      <label>{t('Easing')}<select value={draft.curve??'Natural'} onChange={e=>update({...draft,curve:e.target.value as Curve})}>
        {curves.filter(c=>c!=='Linear'||studyFor(spec.id)).map(c=><option key={c} value={c}>{t(c)}</option>)}</select></label>
      <label>{t('Speed')}<select aria-label={t('Speed')} value={draft.speed} onChange={e => update({...draft,speed:Number(e.target.value)})}>
        {[0.5,0.75,1,1.25,1.5,2].map(n => <option key={n} value={n}>{n}x · {(Math.ceil(clock.frames/n)/fps).toFixed(2)}s</option>)}</select></label></div>
      <Fields spec={spec} draft={draft} update={update}/>
      {count && <div className="media">
        <input hidden ref={fileInput} type="file" multiple={count > 1} accept="image/png,image/jpeg,image/webp" onChange={e => {
          const list = Array.from(e.target.files ?? []); e.target.value = '';
          if (list.length !== count || list.some(f => !['image/png','image/jpeg','image/webp'].includes(f.type))) {
            setNotice(`Choose ${count} PNG, JPEG or WebP ${count === 1 ? 'image' : 'images'}.`); return;
          }
          setFiles(list.map(f => URL.createObjectURL(f)));
        }}/>
        <button onClick={() => fileInput.current?.click()}><ImagePlus size={16}/>{zh?t('chooseImages').replace('$1',String(count)):count === 1 ? 'Choose image' : `Choose ${count} images`}</button>
        {!!files.length && <><button className="icon" title={t('Clear images')} onClick={() => setFiles([])}><X size={16}/></button><small>{t('Included in exports. Links and presets exclude images.')}</small></>}
      </div>}
    </aside>
    <div className="actions">
      {!busy&&<>
      <span role="status" className={error ? 'error' : ''}>{t(error || notice || (!reflows(spec.id)&&format!=='16:9'?'Fitted landscape scene':''))}</span>
      <button className="icon" title={t('Copy link')} disabled={!!error} onClick={() => copy(shareURL(preset), 'Link copied')}><Link size={17}/></button>
      <button className="icon" title={t('Download JSON')} disabled={!!error} onClick={download}><Download size={17}/></button>
      <button className="icon" title={t('Copy code')} disabled={!!error} onClick={() => copy(snippet(preset,spec.seconds,fps),'Code copied')}><Code2 size={17}/></button>
      <button className="icon" title={t('Copy preset')} disabled={!!error} onClick={()=>copy(JSON.stringify(preset,null,2),'Preset copied')}><Copy size={16}/></button>
      </>}
      <Export scene={inputProps} frames={clock.frames} disabled={!!error} busy={busy} setBusy={setBusy}/>
    </div>
  </div>;
}
