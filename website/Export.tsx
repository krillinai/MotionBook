import {useLanguage} from './i18n';
import {useEffect,useRef,useState} from 'react';
import {Download,FileDown,X} from 'lucide-react';
import {fps,type Preset,type Example} from '../catalog';
import {formats,type Format} from '../src/studies';
import type {FileType} from './render';
import {isDocumentary} from '../src/editorial/documentary';

// Only offer alpha where the artwork has a single removable backdrop.
const overlays=new Set(['Rise','Folio','Orbit','Aftertype','Typeset','Signal','Relief','StarGain','ShareRing']);

type Props={
  scene:{preset:Preset;example?:Example;footage?:import('./footage').Footage};frames:number;disabled:boolean;
  busy:boolean;setBusy:(busy:boolean)=>void;all:boolean;
};
export function Export({scene,frames,disabled,busy,setBusy,all}:Props){
  const {t}=useLanguage();
  const [type,setType]=useState<FileType>('mp4');
  const [progress,setProgress]=useState(0);
  const [error,setError]=useState('');
  const [download,setDownload]=useState('');
  const job=useRef<AbortController|null>(null);
  const {component,format,speed}=scene.preset;
  const [width,height]=formats[format??'16:9'];
  const scale=type==='gif'?.5:1;
  const filename=all?`MotionBook-${component}-${type}.zip`:`MotionBook-${component}-${width*scale}x${height*scale}.${type}`;
  useEffect(()=>()=>job.current?.abort(),[]);
  useEffect(()=>()=>{if(download)URL.revokeObjectURL(download);},[download]);
  useEffect(()=>{setDownload('');setError('');},[scene,type,all]);
  async function start(){
    if(job.current)return;
    const controller=new AbortController();
    job.current=controller;
    setBusy(true);setProgress(0);setError('');setDownload('');
    try{
      const {render}=await import('./render');
      controller.signal.throwIfAborted();
      let blob:Blob;
      if(all){
        const {zipSync,strToU8}=await import('fflate');
        const files:Record<string,Uint8Array>={};
        const ratios=Object.keys(formats) as Format[];
        for(const [i,format] of ratios.entries()){
          controller.signal.throwIfAborted();
          const preset={...scene.preset,format};
          const output=await render({...scene,preset},frames,type,controller.signal,n=>setProgress(Math.floor((i*100+n)/ratios.length)));
          const name=component+'-'+formats[format].map(n=>n*scale).join('x');
          files[name+'.'+type]=new Uint8Array(await output.arrayBuffer());
          files[name+'.json']=strToU8(JSON.stringify({...preset,example:undefined},null,2));
        }
        blob=new Blob([zipSync(files,{level:0}).slice()],{type:'application/zip'});
      }else blob=await render(scene,frames,type,controller.signal,setProgress);
      controller.signal.throwIfAborted();
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);
      link.download=filename;
      setDownload(link.href);
      link.click();
    }catch(err){
      if(!controller.signal.aborted){
        console.error(err);
        setError(err instanceof Error && err.constructor===Error ? err.message : 'Export failed. Retry or try another format.');
      }
    }finally{
      job.current=null;
      setBusy(false);
    }
  }
  if(busy)return <>
    <span role="status">{t('Exporting')} {type.toUpperCase()} · {progress}%</span>
    <progress value={progress} max="100" aria-label={t('Export progress')}/>
    <button className="primary" onClick={()=>job.current?.abort()}><X size={16}/>{t('Cancel')}</button>
  </>;
  return <>
    {error&&<span className="error" role="alert">{t(error)}</span>}
    {download&&<a href={download} download={filename} className="icon" title={t('Download again')}><FileDown size={17}/></a>}
    <select aria-label={t('Export format')} title={`${width*scale} × ${height*scale} · ${fps*scale} fps`} value={type} onChange={e=>setType(e.target.value as FileType)}>
      <option value="mp4">MP4</option>
      {(overlays.has(component)||isDocumentary(component))&&<option value="webm">{t('WebM (alpha)')}</option>}
      <option value="gif">{all?'GIF':`GIF · ${width/2}×${height/2}`}</option>
    </select>
    <button className="primary" disabled={disabled} title={all?t('Export all formats as ZIP'):undefined} onClick={start}><Download size={16}/>{t(all?'Export all':'Export')}</button>
  </>;
}
