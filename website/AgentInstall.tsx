import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Check,Copy} from 'lucide-react';
import {useLanguage} from './i18n';

import {entries} from './library';
const repo='https://github.com/krillinai/MotionBook';
const command=`npx -y skills@1.12.2 add ${repo}/tree/main/skills/motionbook -a codex -y`;
const guide=`${repo}/blob/main/skills/motionbook/references/install.md`;

export function AgentInstall(){
  const {t}=useLanguage();
  const [state,setState]=useState<'idle'|'copied'|'manual'>('idle');
  const code=useRef<HTMLElement>(null);
  useEffect(()=>{
    if(state==='idle')return;
    const timer=setTimeout(()=>setState('idle'),3000);
    return ()=>clearTimeout(timer);
  },[state]);
  async function copy(){
    try{await navigator.clipboard.writeText(command);setState('copied');}
    catch{
      window.getSelection()?.selectAllChildren(code.current!);
      setState('manual');
    }
  }
  return <section className="agent">
    <div><strong>{t('Install for Codex')}</strong>
      <small>main · {entries.length}{t(' motions')}</small>
      <a href={guide} target="_blank" rel="noreferrer">{t('Render setup')}<ArrowUpRight size={13}/></a></div>
    <code ref={code}>{command}</code>
    <button onClick={copy} aria-live="polite">{state==='copied'?<Check size={16}/>:<Copy size={16}/>}
      {state==='manual'?(t('Copy manually')):state==='copied'?(t('Copied')):(t('Copy command'))}</button>
  </section>;
}
