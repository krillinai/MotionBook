import {Check} from 'lucide-react';
import {useLanguage} from './i18n';
import {palettes,paletteFor} from '../src/core/stylebook';
import './stylebook.css';

const key='motionbook.stylebook';
// Keep the full registry available to links and imported presets.
const featured=palettes.filter(p=>p.editorOrder!==undefined)
  .sort((a,b)=>a.editorOrder!-b.editorOrder!);
export function lastStyle(){
  try{return paletteFor(sessionStorage.getItem(key)??'')?.id;}catch{return undefined;}
}
export function rememberStyle(id?:string){
  try{if(id)sessionStorage.setItem(key,id);else sessionStorage.removeItem(key);}catch{/* Private session */}
}

export function StylePicker({value,onChange}:{value?:string;onChange:(id?:string)=>void}){
  const {zh,t}=useLanguage();
  const label=zh?'zh':'name';
  const active=paletteFor(value);
  return <div className="stylebook" role="group" aria-label={t('Color palette')}>
    <div><strong>StyleBook</strong><span aria-live="polite">{active?.[label]}</span>
      <button aria-pressed={!active} onClick={()=>onChange()}>{t('Original')}</button>
    </div>
    <div className="stylebookGrid">
      {featured.map(p=><button key={p.id} aria-label={p[label]} title={p[label]} aria-pressed={value===p.id}
        onClick={()=>onChange(p.id)} style={{background:p.bg,color:p.ink}}>
        <i style={{background:p.accent,color:p.onAccent}}>{value===p.id&&<Check size={12} strokeWidth={3}/>}</i>
      </button>)}
    </div>
  </div>;
}
