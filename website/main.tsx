import {lazy, Suspense, useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Bookmark, BookOpen, Github, Search, X, Play, ArrowUpRight} from 'lucide-react';
import entries from './gallery.json';
import './style.css';

const Editor = lazy(() => import('./Editor'));
const repo = 'https://github.com/krillinai/MotionBook';
const assets = `${import.meta.env.BASE_URL}generated/`;
const categories = ['All', 'Openers', 'Chapters', 'Data', 'Processes', 'Interfaces', 'Media'];
type Entry = typeof entries[number];
const storageKey = 'motionbook.saved.v1';

function savedKeys(): string[] {
  try {
    const keys = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(keys) ? keys : [];
  } catch { return []; }
}

function Card({item, saved, toggle}: {item: Entry; saved: boolean; toggle: () => void}) {
  const [active, setActive] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!active) return;
    const observer = new IntersectionObserver(([entry]) => {if (!entry.isIntersecting) setActive(false);});
    observer.observe(link.current!);
    return () => observer.disconnect();
  }, [active]);
  const src = assets + item.asset;
  return <article>
    <a ref={link} href={`#${item.key}`} onClick={() => setActive(false)}
      onPointerEnter={e => e.pointerType === 'mouse' && !matchMedia('(prefers-reduced-motion: reduce)').matches && setActive(true)}
      onPointerLeave={() => setActive(false)} onBlur={() => setActive(false)}>
      <div className="art">
        <img loading={item.order < 6 ? 'eager' : 'lazy'} src={`${src}.webp`} alt=""/>
        {active && <img src={`${src}.gif`} alt=""/>}
        <ArrowUpRight size={18}/>
      </div>
      <span>{item.name}</span>
    </a>
    <button className="icon save" aria-label={`Save ${item.name}`} title={saved ? 'Remove from saved' : 'Save'}
      aria-pressed={saved} onClick={toggle}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'}/></button>
  </article>;
}

function App() {
  const [hash, setHash] = useState(location.hash.slice(1));
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [saved, setSaved] = useState(savedKeys);
  const [onlySaved, setOnlySaved] = useState(false);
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
      if (!location.hash && event.key === '/' && document.activeElement !== search.current) {
        event.preventDefault(); search.current?.focus();
      }
    };
    window.addEventListener('hashchange', update);
    window.addEventListener('keydown', shortcut);
    return () => {window.removeEventListener('hashchange', update); window.removeEventListener('keydown', shortcut);};
  }, []);
  useEffect(() => {
    if (selected) dialog.current?.showModal(); else dialog.current?.close();
    document.title = selected ? `${selected.name} | MotionBook` : 'MotionBook';
  }, [selected]);
  const toggle = (id: string) => {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    try {localStorage.setItem(storageKey, JSON.stringify(next));} catch { /* Session only. */ }
  };
  const words = query.trim().toLowerCase();
  const matching = new Map<string, Entry>();
  for (const item of entries) {
    if (onlySaved && !saved.includes(item.key)) continue;
    if (category !== 'All' && !item.group.startsWith(category)) continue;
    const text = `${item.name.toLowerCase()} ${item.search}`;
    if (!words.split(/\s+/).every(word => text.includes(word))) continue;
    const slot = onlySaved ? item.key : item.family;
    if (!matching.has(slot) || [item.name, item.id].some(s => s.toLowerCase() === words)) matching.set(slot, item);
  }
  return <>
    <header><div className="wrap bar">
      <a className="brand" href={import.meta.env.BASE_URL}><img src={`${assets}mark.svg`} alt="" width="33" height="33"/>MotionBook</a>
      <div className="search"><Search size={17}/><input ref={search} aria-label="Search motions" placeholder="Search motions" value={query} onChange={e => setQuery(e.target.value)}
        onKeyDown={e => {if (e.key === 'Escape') { setQuery(''); search.current?.blur(); }}}/>
        {query ? <button className="icon" title="Clear search" onClick={() => setQuery('')}><X size={16}/></button> : <kbd>/</kbd>}
      </div>
      <div className="links"><a href={`${repo}/blob/main/docs/guide.md`} target="_blank" rel="noreferrer" aria-label="Guide"><BookOpen size={17}/><span>Guide</span></a>
        <a href={repo} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/><span>GitHub</span></a></div>
    </div></header>
    <main className="wrap">
      <div className="filters"><nav aria-label="Categories">{categories.map(c => <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</nav>
        <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All motions' : c}</option>)}
        </select>
        <button className="saved" aria-pressed={onlySaved} title="Saved motions" onClick={() => setOnlySaved(!onlySaved)}><Bookmark size={16}/><span>Saved</span></button>
      </div>
      <div className="grid">{Array.from(matching.values(), item => <Card key={item.key} item={item} saved={saved.includes(item.key)} toggle={() => toggle(item.key)}/>)}</div>
      {!matching.size && <div className="empty">{onlySaved && !saved.length ? 'No saved motions yet' : 'No matching motions'}
        <button onClick={() => {setQuery(''); setCategory('All'); setOnlySaved(false);}}>Show all</button></div>}
    </main>
    <dialog ref={dialog} aria-label={selected?.name} onCancel={e => {e.preventDefault(); close();}}
      onClick={e => {if (e.target === dialog.current) close();}}>
      {selected && <Suspense fallback={<div className="empty"><Play/>Loading preview...</div>}>
        <Editor key={hash} item={selected} entries={entries} config={config} close={close}/>
      </Suspense>}
    </dialog>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
