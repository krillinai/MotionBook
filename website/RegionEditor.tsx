import {useLayoutEffect,useRef,useState,type PointerEvent} from 'react';
import {Check,Hand,Scan,ZoomIn,ZoomOut} from 'lucide-react';
import {useLanguage} from './i18n';
import {changeRegion,type Point,type Region} from './region';

export type LocalImage={url:string;w:number;h:number;name:string};
type Gesture={id:number;mode:string;start:Point;box:Region;left:number;top:number;cx:number;cy:number};
type Props={image:LocalImage;box:Region;update:(box:Region)=>void;done:()=>void};
export function RegionEditor({image,box,update,done}:Props){
  const {t}=useLanguage();
  const [zoom,setZoom]=useState(1);
  const [tool,setTool]=useState<'auto'|'draw'|'pan'>('auto');
  const drag=useRef<Gesture|null>(null);
  const scroller=useRef<HTMLDivElement>(null);
  const surface=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const s=scroller.current!,r=surface.current!;
    s.scrollLeft=r.offsetLeft+r.clientWidth*(box.x+box.w/2)/100-s.clientWidth/2;
    s.scrollTop=r.offsetTop+r.clientHeight*(box.y+box.h/2)/100-s.clientHeight/2;
    if(zoom===1)setTool('auto');
  },[zoom]);
  function point(e:PointerEvent){
    const rect=surface.current!.getBoundingClientRect();
    return {x:(e.clientX-rect.left)*100/rect.width,y:(e.clientY-rect.top)*100/rect.height};
  }
  function down(e:PointerEvent<HTMLDivElement>){
    if(!e.isPrimary||e.button!==0||drag.current)return;
    const s=scroller.current!;
    const mode=tool==='auto'?(e.target as HTMLElement).dataset.mode??'draw':tool;
    drag.current={id:e.pointerId,mode,start:point(e),box,left:s.scrollLeft,top:s.scrollTop,cx:e.clientX,cy:e.clientY};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e:PointerEvent){
    const d=drag.current;
    if(!d||d.id!==e.pointerId)return;
    if(d.mode==='pan'){
      scroller.current!.scrollTo(d.left+d.cx-e.clientX,d.top+d.cy-e.clientY);
      return;
    }
    if(d.mode==='draw'&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<3){update(d.box);return;}
    update(changeRegion(d.box,d.mode,d.start,point(e)));
  }
  function stop(e:PointerEvent){
    const d=drag.current;
    if(!d||d.id!==e.pointerId)return;
    drag.current=null;
    if(e.type!=='pointerup')update(d.box);
    if(tool==='draw')setTool('auto');
  }
  return <>
    <div className="stage">
      <div className="cropScroll" ref={scroller}>
        <div ref={surface} className={'cropSurface '+tool} style={{width:`min(calc((100cqw - 32px) * ${zoom}), calc((100cqh - 32px) * ${zoom*image.w/image.h}))`,aspectRatio:image.w/image.h}}
          onPointerDown={down} onPointerMove={move} onPointerUp={e=>{move(e);stop(e);}} onPointerCancel={stop} onLostPointerCapture={stop}>
          <img src={image.url} alt={image.name} draggable={false}/>
          <div className="cropMask"><div style={{left:box.x+'%',top:box.y+'%',width:box.w+'%',height:box.h+'%'}}/></div>
          <div className="cropBox" data-mode="move" style={{left:box.x+'%',top:box.y+'%',width:box.w+'%',height:box.h+'%'}}>
            {['n','s','w','e','nw','ne','sw','se'].map(dir=><i key={dir} data-mode={dir} style={{
              left:dir.includes('w')?0:dir.includes('e')?'100%':'50%',top:dir.includes('n')?0:dir.includes('s')?'100%':'50%',cursor:dir+'-resize',
            }}/>)}
          </div>
        </div>
      </div>
    </div>
    <div className="transport cropTools">
      <button className="icon" title={t('Draw new region')} aria-pressed={tool==='draw'} onClick={()=>setTool(tool==='draw'?'auto':'draw')}><Scan size={18}/></button>
      <button className="icon" disabled={zoom===1} title={t('Pan image')} aria-pressed={tool==='pan'} onClick={()=>setTool(tool==='pan'?'auto':'pan')}><Hand size={17}/></button>
      <button className="icon" title={t('Zoom out')} disabled={zoom===1} onClick={()=>setZoom(zoom/2)}><ZoomOut size={18}/></button>
      <button title={t('Fit image')} onClick={()=>setZoom(1)}>{zoom}×</button>
      <button className="icon" title={t('Zoom in')} disabled={zoom===8} onClick={()=>setZoom(zoom*2)}><ZoomIn size={18}/></button>
      <button className="primary" onClick={done}><Check size={16}/>{t('Done')}</button>
    </div>
  </>;
}
