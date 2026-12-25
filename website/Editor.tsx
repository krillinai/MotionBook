import {useEffect, useMemo, useRef, useState} from 'react';
import {Player} from '@remotion/player';
import {Check, Code2, Download, Link, RotateCcw, X, ImagePlus} from 'lucide-react';
import {catalog, colors, Composition, fps, validate, type Preset, type Spec} from '../catalog';
import {chapterStyles} from '../discovery';
import {defaults, readLink, shareURL, snippet} from './preset';
import type gallery from './gallery.json';

const slots: Record<string, number> = {
  KeywordReveal:1, KeywordCaption:1, DockTitle:1, ChapterWindow:1, RegionLift:1, Focus:1,
  ScreenshotSpot:1, ScreenExpand:1, MorphWindow:1, EvidenceDates:1, EvidenceBoundary:1,
  SubjectRelay:2, BeforeAfter:2, WindowStack:3, SubjectBridge:3, CardMerge:3, MediaWall:4, GalleryRelay:6,
};

function Fields({spec, draft, update}: {spec: Spec; draft: Preset; update: (p: Preset) => void}) {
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
      onChange={e => set(Number(e.target.checked))}/>{field.label}</label>;
    return <label key={key}>{variant ? 'Style' : field.label}
      {choices ? <select value={value} onChange={e => set(Number(e.target.value))}>
        {choices.map((s,i) => <option key={s} value={variant ? i+1 : i}>{s}</option>)}
      </select> : 'min' in field ? <input type="number" min={field.min} max={field.max} step={10 ** -(field.decimals ?? 0)}
        value={value} onChange={e => set(e.target.value === '' ? '' : Number(e.target.value))}/>
        : field.multiline ? <textarea rows={4} value={value} maxLength={field.max} onChange={e => set(e.target.value)}/>
        : <input value={value} maxLength={field.max} onChange={e => set(e.target.value)}/>}
    </label>;
  });
}

type Props = {item: typeof gallery[number]; entries: typeof gallery; config?: string; close: () => void};
export default function Editor({item, entries, config, close}: Props) {
  const spec = catalog.find(s => s.id === item.id)!;
  const family = entries.filter(c => c.family === item.family);
  const [start] = useState(() => readLink(spec, item.key, config));
  const [draft, setDraft] = useState(start.preset);
  const [preset, setPreset] = useState(start.preset);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState(start.warning ?? '');
  const [files, setFiles] = useState<string[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const count = slots[spec.id];
  useEffect(() => () => files.forEach(url => URL.revokeObjectURL(url)), [files]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  function update(next: Preset) {
    setDraft(next);
    setNotice('');
    try {validate(next); setPreset(next); setError('');}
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
  return <div className="editor">
    <div className="editorTop">
      {family.length > 1 ? <select aria-label="Component" value={item.key} onChange={e => location.hash = e.target.value}>
        {family.map(c => <option key={c.key} value={c.key}>{c.name}</option>)}</select>
        : <h1>{spec.id === 'ChapterMarker' ? chapterStyles[Number(preset.params.variant)-1].name : item.name}</h1>}
      <button className="icon" title="Close" onClick={close}><X size={20}/></button>
    </div>
    <div className="stage">
      <Player component={Composition} inputProps={inputProps} compositionWidth={1920} compositionHeight={1080}
        durationInFrames={Math.round(spec.seconds*fps)} fps={fps} playbackRate={preset.speed} controls loop
        autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches} initiallyMuted showVolumeControls={false}
        hideControlsWhenPointerDoesntMove={750}
        initialFrame={matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.round(spec.poster*fps) : 0}
        style={{width:'100%', aspectRatio:'16/9'}}/>
    </div>
    <aside>
      <div className="settingsHead"><strong>Settings</strong><button className="icon" title="Reset settings" onClick={() => {
        update(defaults(spec, item.key)); setFiles([]);
      }}><RotateCcw size={16}/></button></div>
      <div className="swatches" role="group" aria-label="Accent">
        {colors.map(c => <button key={c.id} title={c.name} aria-pressed={draft.accent === c.accent}
          style={{background:c.accent}} onClick={() => update({...draft,accent:c.accent})}>
          {draft.accent === c.accent && <Check size={16} strokeWidth={3}/>}</button>)}
      </div>
      <label>Speed<select aria-label="Speed" value={draft.speed} onChange={e => update({...draft,speed:Number(e.target.value)})}>
        {[0.5,0.75,1,1.25,1.5,2].map(n => <option key={n} value={n}>{n}x</option>)}</select></label>
      {count && <div className="media">
        <input hidden ref={fileInput} type="file" multiple={count > 1} accept="image/png,image/jpeg,image/webp" onChange={e => {
          const list = Array.from(e.target.files ?? []); e.target.value = '';
          if (list.length !== count || list.some(f => !['image/png','image/jpeg','image/webp'].includes(f.type))) {
            setNotice(`Choose ${count} PNG, JPEG or WebP ${count === 1 ? 'image' : 'images'}.`); return;
          }
          setFiles(list.map(f => URL.createObjectURL(f)));
        }}/>
        <button onClick={() => fileInput.current?.click()}><ImagePlus size={16}/>{count === 1 ? 'Choose image' : `Choose ${count} images`}</button>
        {!!files.length && <><button className="icon" title="Clear images" onClick={() => setFiles([])}><X size={16}/></button><small>Local preview only. Exports exclude images.</small></>}
      </div>}
      <Fields spec={spec} draft={draft} update={update}/>
    </aside>
    <div className="actions">
      <span role="status" className={error ? 'error' : ''}>{error || notice || `1920 × 1080  ·  ${(spec.seconds/preset.speed).toFixed(2)}s`}</span>
      <button className="icon" title="Copy link" disabled={!!error} onClick={() => copy(shareURL(preset), 'Link copied')}><Link size={17}/></button>
      <button className="icon" title="Download JSON" disabled={!!error} onClick={download}><Download size={17}/></button>
      <button className="primary" disabled={!!error} onClick={() => copy(snippet(preset,spec.seconds,fps),'Code copied')}><Code2 size={17}/>Copy code</button>
    </div>
  </div>;
}
