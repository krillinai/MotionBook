import {study as s,type Highlight} from './StudyPalette';
import {dot,line,type Cue} from './DepthStage';
import type {Params} from '../registry/catalog';
import {defaultPalette} from './theme';

type C=CanvasRenderingContext2D;
export function text(c:C,value:string|number,x:number,y:number,size:number,width:number,color=s.text,align:CanvasTextAlign='center',weight=850){
  const label=String(value);
  const face='"Helvetica Neue", "PingFang SC", sans-serif';
  c.font=`${weight} ${size}px ${face}`;
  const length=c.measureText(label).width;
  if(length>width)c.font=`${weight} ${size*width/length}px ${face}`;
  c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
  c.fillText(label,x,y);
}
export function clear(c:C){c.fillStyle=s.black;c.fillRect(0,0,1920,1080)}
export function block(c:C,x:number,y:number,w:number,h:number,color:string,r=22){
  if(w<=0||h<=0)return;
  c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));c.fillStyle=color;c.fill();
}
export function figure(c:C,value:string|number,x:number,y:number,size:number,width:number,color:string){
  const str=String(value);
  c.font=`bold ${size}px ${defaultPalette.mono}`;
  const fit=Math.min(1,width/Math.max(1,c.measureText(str).width));
  c.font=`bold ${size*fit}px ${defaultPalette.mono}`;c.textBaseline='middle';c.textAlign='center';
  c.fillStyle=color;c.fillText(str,x,y);
}
export function node(c:C,x:number,y:number,label:string|number,hi:Highlight,active=false,width=412){
  block(c,x-width/2,y-86,width,172,active?hi.accent:s.bar);
  text(c,label,x,y,72,width-62,active?s.black:s.text);
}
// Endpoints are the edges of the labels. The moving point becomes the arrowhead.
export function link(c:C,x:number,y:number,u:number,v:number,r:number,color:string){
  const dx=u-x,dy=v-y;
  c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
  const length=Math.hypot(dx,dy),end=length*r;
  c.lineCap='round';line(c,0,0,length,0,5,s.bar);
  if(r>0){
    line(c,0,0,end,0,7,color);
    if(r<.94)dot(c,end,0,12,color);
    else for(const side of [-1,1])line(c,end-23,side*18,end,0,7,color);
  }
  c.restore();
}

// All three-column reveals share fixed column centres, even while numbers change.
export function table(c:C,d:Params,k:Cue,hi:Highlight,report=false){
  const names=report?[d.row,d.base]:[d.one,d.two,d.three];
  const target=report?0:+d.row-1;
  const focus=k(0,.55),land=k(report?4:3,.65),y=d.showNotes?425+target*187:560;
  const rowY=(i:number)=>d.showNotes?425+187*i:y;
  const xs=[764,1154,1544];
  c.save();
  if(report){c.translate(1320,540);c.scale(.92+.08*land,.92+.08*land);c.translate(-1320,-540)}
  if(d.showTitle)text(c,d.title,175,142,78,1190,s.text,'left');
  text(c,report?d.unit:`Unit: ${d.unit}`,1738,146,42,356,s.muted,'right',600);
  xs.forEach((x,j)=>text(c,d[report?'q'+j:'c'+(j+1)],x,d.showNotes?280:365,54,345,s.muted));
  block(c,157,y-84,1606*focus,168,s.panel);
  names.forEach((name,i)=>{
    const selected=i===target;
    if(!selected&&!d.showNotes)return;
    const cy=rowY(i),col=selected?s.text:s.muted;
    text(c,name,202,cy,selected?68:53,345,col,'left');
    const series=report?['0','1','2'].map(j=>d[(i?'b':'a')+j]):String([d.x,d.y,d.z][i]).normalize('NFKC').split(',');
    xs.forEach((x,j)=>{
      const r=selected?k(j+1,.45):1,hot=selected&&j===2;
      const opacity=c.globalAlpha;
      c.save();c.globalAlpha=opacity*(1-r);figure(c,'?',x,cy-24*r,80,310,s.muted);
      c.globalAlpha=opacity*r;figure(c,series[j],x,cy+33*(1-r),selected?94:66,315,hot?hi.accent:col);c.restore();
    });
  });
  block(c,157,y-57,9,114*focus,hi.accent,4);c.restore();
}
