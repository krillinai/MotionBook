import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {Languages} from 'lucide-react';
import translations from './zh-CN.json';

const key = 'motionbook.language';
function initialLanguage() {
  try { return localStorage.getItem(key) === 'zh-CN'; }
  catch { return false; }
}

const dictionary = new Map(Object.entries(translations));
// Catalog validation and export errors carry the original field name or limits.
export function chinese(label: string): string {
  const translated=dictionary.get(label);
  if(translated!==undefined || !label) return translated ?? '';
  return label
    .replace(/^Check the field: (.+)\.$/,(_,field)=>translations.checkField.replace('$1',chinese(field)))
    .replace(/^Choose (\d+) PNG, JPEG or WebP images?\.$/,translations.imageCount)
    .replace(/^This browser can’t encode (.+?)\. Try Chrome or Edge over HTTPS, or choose GIF\.$/,translations.codecUnavailable)
    .replace(/^Enter (\d+) distinct comma-separated names of at most (\d+) characters each\.$/,translations.distinctNames)
    .replace(/^Enter (.+) nonnegative values with up to four decimal places\.$/,translations.nonnegativeValues).replace('4 to 40',translations.valueRange)
    .replace(/^Enter (\d+) comma-separated nonnegative values with up to two decimal places\.$/,translations.twoDecimals)
    .replace(/^Enter (\d+) comma-separated nonnegative numbers with up to four integer digits and two decimal places\.$/,translations.fourDigits)
    .replace(/^Row (\d+): separate the name and nonnegative value with a tab or comma\.$/,translations.rowSeparator)
    .replace(/^Row (\d+): the value must be below one billion\.$/,translations.rowLimit)
    .replace(/^Row (\d+): duplicate name\.$/,translations.rowDuplicate)
    .replace(/^Expected (\d+) timing marks\.$/,translations.marks)
    .replace(/^Missing or out-of-order keyword: /,translations.keywordOrder);
}
const Language = createContext({zh:false, toggle:()=>{}});
export function LanguageProvider({children}:{children:ReactNode}) {
  const [zh,setZh] = useState(initialLanguage);
  useEffect(()=>{document.documentElement.lang=zh?'zh-CN':'en';},[zh]);
  function toggle() {
    setZh(!zh);
    try {localStorage.setItem(key,zh?'en':'zh-CN');} catch { /* In-memory preference only. */ }
  }
  return <Language.Provider value={{zh,toggle}}>{children}</Language.Provider>;
}

const english = (label:string)=>label;
export function useLanguage(){
  const {zh,toggle}=useContext(Language);
  return {zh,toggle,t:zh?chinese:english};
}

export function LanguageSwitch(){
  const {zh,toggle}=useLanguage();
  return <button className="language" onClick={toggle} lang={zh?'en':'zh-CN'}
    title={zh?'Switch to English':translations.switchLanguage}>
    <Languages size={16} aria-hidden="true"/>{zh?'English':translations.Chinese}
  </button>;
}
