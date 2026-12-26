import type {Params} from '../catalog';

export type Region = {x:number;y:number;w:number;h:number};
export type Point = {x:number;y:number};
export const regionKeys = ['x','y','w','h'] as const;
export const hasRegion = (id:string)=>['RegionLift','EvidenceBoundary','Focus','ScreenshotSpot'].includes(id);
export const regionOf = (p:Params):Region=>({x:+p.x,y:+p.y,w:+p.w,h:+p.h});
const round=(n:number)=>Math.round(n*100)/100;
const limit=(n:number,min:number,max:number)=>round(Math.max(min,Math.min(n,max)));

export function readRegion(p:Params):Region {
  if(!p||Object.keys(p).length!==4||!regionKeys.every(k=>Number.isFinite(p[k])))throw Error('Invalid region.');
  const {x,y,w,h}=regionOf(p);
  if(x<0||y<0||w<1||h<1||x+w>100||y+h>100)throw Error('Invalid region.');
  return {x:round(x),y:round(y),w:limit(w,1,100-round(x)),h:limit(h,1,100-round(y))};
}

// Each gesture is relative to its starting rectangle, including after leaving the image.
export function changeRegion(box:Region,mode:string,start:Point,end:Point):Region {
  function axis(pos:number,size:number,a:number,b:number,low:string,high:string) {
    if(mode==='move')return [limit(pos+b-a,0,100-size),size];
    let l=pos,r=pos+size;
    if(mode==='draw'){
      l=limit(Math.min(a,b),0,99);
      r=limit(Math.max(a,b),l+1,100);
    }else if(mode.includes(low))l=limit(pos+b-a,0,r-1);
    else if(mode.includes(high))r=limit(r+b-a,l+1,100);
    return [round(l),round(r-l)];
  }
  const [x,w]=axis(box.x,box.w,start.x,end.x,'w','e');
  const [y,h]=axis(box.y,box.h,start.y,end.y,'n','s');
  return {x,y,w,h};
}
