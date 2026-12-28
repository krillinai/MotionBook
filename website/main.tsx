import {LanguageProvider, LanguageSwitch, useLanguage, chinese} from './i18n';
import {lazy, Suspense, useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Bookmark, BookOpen, Github, Search, X, Play, ArrowUpRight, Pause, Repeat, RotateCcw, Columns2} from 'lucide-react';
import {demos} from './demo';
import {entries,collections,categories,matchesCategory,type Category} from './library';
import {studyFor,studyPreset} from '../src/studies';
import {StudyArt} from '../src/StudyArt';
import {reduced,useClock} from './Playback';
const Live=lazy(()=>import('./Live'));
const Compare=lazy(()=>import('./Live').then(m=>({default:m.Compare})));
import './style.css';
import './collections.css';
import './reel.css';
import {AgentInstall} from './AgentInstall';
const Showreel=lazy(()=>import('./Showreel'));

const Editor = lazy(() => import('./Editor'));
const repo = 'https://github.com/krillinai/MotionBook';
const assets = `${import.meta.env.BASE_URL}generated/`;
type Entry = typeof entries[number];
const views = ['Gallery','Compare','Saved'] as const;
type View = typeof views[number];
function currentView():View {
  const value=new URLSearchParams(location.search).get('view');
  return views.find(v=>v.split(' ')[0].toLowerCase()===value)??'Gallery';
}
const storageKey = 'motionbook.saved.v1';

function savedKeys(): string[] {
  try {
    const keys = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(keys) ? keys.filter(key=>entries.some(e=>e.key===key)) : [];
  } catch { return []; }
}

type Playback = {active:string; start:(key:string)=>void; rate:number; loop:boolean; blocked:boolean};
function Card({item,saved,toggle,play}:{item:Entry;saved:boolean;toggle:()=>void;play:Playback}){
  const {t,zh}=useLanguage();
  const name=t(item.name);
  const action=(verb:string)=>t(verb)+(zh?'':' ')+name;
  const ref=useRef<HTMLElement>(null);
  const study=studyFor(item.id);
  // Show the stepped edge before it crosses the word.
  const demo=demos[item.key]??(!item.asset&&!study?{}:undefined);
  const art=study&&studyPreset(study);
  if(art&&demo)Object.assign(art.params,demo);
  const poster=Math.round((item.key==='Traverse'?1.05:study?.poster??0)*30);
  const [visible,setVisible]=useState(false);
  const frames=Math.round(item.seconds*30);
  const active=play.active===item.key;
  const clock=useClock(frames,visible&&active&&!play.blocked,play.rate,play.loop,poster,item.key==='RankShift'?30:0);
  useEffect(()=>{
    const observer=new IntersectionObserver(([e])=>setVisible(e.isIntersecting));
    observer.observe(ref.current!);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(active)clock.preview();else {clock.setRunning(false);clock.seek(poster);}
  },[active]);
  function replay(){if(active)clock.replay();else play.start(item.key);}
  const Icon=active&&clock.running?Pause:Play;
  return <article ref={ref}>
    <a className="art" aria-label={action('Edit')} href={'#'+item.key}
      onPointerEnter={e=>{if(e.pointerType==='mouse'&&!reduced()&&!active)play.start(item.key);}}>
      {art?<StudyArt preset={art} progress={clock.frame/(frames-1)}/>:
       <>{!demo&&<img loading="lazy" src={assets+item.asset+'.webp'} alt=""/>}
       {visible&&(demo||active&&!play.blocked)&&<Suspense fallback={null}><div className="live"><Live id={item.id} itemKey={item.key} frame={active?clock.frame:undefined}/></div></Suspense>}</>}
      <span className="edit"><ArrowUpRight size={19}/></span>
      {active&&<span className="progress" style={{width:100*clock.frame/(frames-1)+'%'}}/>}
    </a>
    <div className="caption">
      <button className="icon" title={action(Icon===Play?'Play':'Pause')} onClick={()=>active?clock.toggle():replay()}><Icon size={15} fill="currentColor"/></button>
      <a href={'#'+item.key}>{name}</a>
      <small>{item.seconds.toFixed(1)}s</small>
      <button className="icon" title={action('Replay')} onClick={replay}><RotateCcw size={16}/></button>
      <button className="icon" title={action(saved?'Unsave':'Save')} aria-pressed={saved} onClick={toggle}><Bookmark size={17} fill={saved?'currentColor':'none'}/></button>
    </div>
  </article>;
}

function Rate({value,change}:{value:number;change:(n:number)=>void}){
  const {t}=useLanguage();
  return <select className="rate" aria-label={t('Preview speed')} value={value} onChange={e=>change(+e.target.value)}>
    {[.25,.5,.75,1,1.5,2].map(n=><option key={n} value={n}>{n}x</option>)}</select>;
}
function App() {
  const {t,zh}=useLanguage();
  const [hash, setHash] = useState(location.hash.slice(1));
  const [query, setQuery] = useState('');
  const [category,setCategory]=useState<Category>('All');
  const [saved, setSaved] = useState(savedKeys);
  const [view,setView]=useState<View>(currentView);
  const gallery=useRef<HTMLDivElement>(null);
  function navigate(next:View) {
    const url=new URL(location.href);
    if(next==='Gallery')url.searchParams.delete('view');
    else url.searchParams.set('view',next.toLowerCase());
    history.replaceState(null,'',url);
    setView(next); setCategory('All'); setQuery('');
    start(reduced()?'':collections.All[0].key);
    if(next==='Gallery')requestAnimationFrame(()=>gallery.current?.scrollIntoView({behavior:reduced()?'instant':'smooth'}));
  }
  const onlySaved=view==='Saved';
  const words=query.trim().toLowerCase();
  const shelf=collections.All;
  const [active,start]=useState(()=>reduced()?'':shelf[0].key);
  const [loop,setLoop]=useState(true);
  const [rate,setRate]=useState(1);
  const search = useRef<HTMLInputElement>(null);
  const [key, config] = hash.split('?');
  const selected = entries.find(item => item.key === key);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => {
    history.replaceState(null, '', location.pathname + location.search);
    setHash('');
  };
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1));
    const shortcut = (event: KeyboardEvent) => {
      if (view!=='Compare' && !location.hash && event.key === '/' && document.activeElement !== search.current) {
        event.preventDefault(); search.current?.focus();
      }
    };
    window.addEventListener('hashchange', update);
    window.addEventListener('keydown', shortcut);
    return () => {window.removeEventListener('hashchange', update); window.removeEventListener('keydown', shortcut);};
  }, [view]);
  useEffect(() => {
    if (selected) dialog.current?.showModal(); else dialog.current?.close();
    document.title = selected ? `${t(selected.name)} | MotionBook` : 'MotionBook';
  }, [selected,t]);
  const toggle = (id: string) => {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    try {localStorage.setItem(storageKey, JSON.stringify(next));} catch { /* Session only. */ }
  };
  const matching = shelf.filter(item=>{
    if (onlySaved && !saved.includes(item.key)) return false;
    if (!matchesCategory(item.key, category)) return false;
    const text = `${item.key} ${item.name} ${item.search} ${chinese(item.name)} ${Object.values(demos[item.key]??{}).join(" ")}`.toLowerCase();
    return words.split(/\s+/).every(word=>text.includes(word));
  });
  const showcase=!onlySaved&&!words&&category==='All';
  return <>
    <header><div className="wrap bar">
      <a className="brand" href={import.meta.env.BASE_URL}><img src={`${assets}mark.svg`} alt="" width="33" height="33"/>MotionBook</a>
      <nav aria-label={t('Views')}>{views.map(v=><button key={v} aria-pressed={view===v} onClick={()=>navigate(v)}>
        {v==='Saved'?<Bookmark size={16}/>:v==='Compare'?<Columns2 size={16}/>:null}{t(v)}</button>)}</nav>
      <div className="links"><LanguageSwitch/><a href={`${repo}/blob/main/${zh?'README.zh-CN.md#'+t('quickStart'):'docs/guide.md'}`} target="_blank" rel="noreferrer" aria-label={t('Guide')}><BookOpen size={17}/><span>{t('Guide')}</span></a>
        <a href={repo} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/><span>GitHub</span></a></div>
    </div></header>
    <main className="wrap">
      {view==='Gallery'&&<>
        <Suspense fallback={<div className="reel loading">{t('Loading preview...')}</div>}>
          <Showreel blocked={!!selected}/>
        </Suspense>
        <AgentInstall/>
      </>}
      <div className="shelf" ref={gallery}>
      <div className="heading">
        <h1>{t(onlySaved?'Saved motions':view==='Compare'?'Compare motions':words?'Search results':category==='All'?'All motions':category)}{view!=='Compare'&&<sup>{matching.length}</sup>}</h1>
        {view!=='Compare'&&<div className="search"><Search size={18}/><input ref={search} aria-label={t('Search motions')} placeholder={t('Search motions')} value={query} onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==='Escape'){setQuery('');search.current?.blur();}}}/>
          {query?<button className="icon" title={t('Clear search')} onClick={()=>setQuery('')}><X size={16}/></button>:<kbd>/</kbd>}</div>}
        {view==='Compare'&&<Rate value={rate} change={setRate}/>}
      </div>
      {view==='Compare'?<Suspense fallback={<p>{t('Loading comparisons...')}</p>}><Compare enabled={!selected} rate={rate} loop={loop} setLoop={setLoop}/></Suspense>:<>
      <div className="filters">
        <nav className="categories" aria-label={t('Categories')}>{categories.map(name=>
          <button key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{t(name)}</button>
        )}</nav>
        <div className="tools">
          <button className="icon" title={t('Loop previews')} aria-pressed={loop} onClick={()=>setLoop(!loop)}><Repeat size={18}/></button><Rate value={rate} change={setRate}/></div>
      </div>
      <div className={showcase?'grid signature':'grid'}>{matching.map(item=><Card key={item.key} item={item} saved={saved.includes(item.key)} toggle={()=>toggle(item.key)} play={{active,start,rate,loop,blocked:!!selected}}/>)}</div>
      {!matching.length&&<div className="empty">{t(onlySaved&&!saved.length?'No saved motions yet':'No matching motions')}
        <button onClick={()=>navigate('Gallery')}>{t('Show all motions')}</button></div>}</>}
      </div>
    </main>
    <dialog ref={dialog} aria-label={selected&&t(selected.name)} onCancel={e => {e.preventDefault(); close();}}
      onClick={e => {if (e.target === dialog.current) close();}}>
      {selected && <Suspense fallback={<div className="empty"><Play/>{t('Loading preview...')}</div>}>
        <Editor key={hash} item={selected} entries={entries} config={config} close={close}/>
      </Suspense>}
    </dialog>
  </>;
}
createRoot(document.getElementById('root')!).render(<LanguageProvider><App/></LanguageProvider>);
