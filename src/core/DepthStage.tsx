import React,{useLayoutEffect,useRef,useState} from 'react';
import * as T from 'three';
import {requireTimes,q,quintic} from '../../motion';
import {useT} from './ui';
import type {Params} from '../registry/catalog';
import {defaultPalette} from './theme';
import {study,highlight,type Highlight} from './StudyPalette';

export function surface(w:number,h:number){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  return canvas.getContext('2d')!;
}
export function texture(ctx:CanvasRenderingContext2D){
  const map=new T.CanvasTexture(ctx.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map;
}
// Texture is generated once in stock space, never re-seeded on a frame boundary.
export function stock(w:number,h:number,color:string,cloth=false){
  let seed=123;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const c=surface(w,h);c.fillStyle=color;c.fillRect(0,0,w,h);
  const pic=c.getImageData(0,0,w,h),a=pic.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=4*(y*w+x),weave=cloth?4*Math.sin(x*1.18+.14*Math.sin(y*.09))+3*Math.cos(y*1.16)+2.8*Math.sin((x+y)*.46):0;
    const v=weave*.45+(rand()+rand()-1)*(cloth?9:6);
    for(let j=0;j<3;j++)a[i+j]+=v;
  }
  c.putImageData(pic,0,0);
  return c.canvas;
}

// One reflection rig per renderer. Its rectangular sources reflect in the edges
// of turned metal, while the photographed background stays independent.
let rig:T.Texture|undefined;
function reflectionRoom(){
  if(rig)return rig;
  const room=surface(512,256);room.fillStyle='#141b25';room.fillRect(0,0,512,256);
  for(const [x,y,w,h,col] of [[24,63,18,113,'#f5f8ff'],[55,63,4,113,'#c5d0da'],[98,28,162,44,'#ffffff'],[302,95,90,12,'#f1f5ff'],[427,63,39,95,'#eff3fa']] as const){
    room.fillStyle=col;room.fillRect(x,y,w,h);
  }
  rig=texture(room);rig.mapping=T.EquirectangularReflectionMapping;return rig;
}

export function studio(base:string|null=study.surface){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(29,16/9,10,6000);
  scene.environment=reflectionRoom();scene.environmentIntensity=.68;
  const mesh=(geo:T.BufferGeometry,material:T.Material|T.Material[],x:number,y:number,z:number,angle=0)=>{
    const m=new T.Mesh(geo,material);m.receiveShadow=true;m.castShadow=true;
    m.position.set(x,y,z);m.rotation.z=angle;scene.add(m);return m;
  };
  if(base!==null){
    const cloth=new T.CanvasTexture(stock(1024,1024,base,true));
    cloth.colorSpace=T.SRGBColorSpace;cloth.wrapS=cloth.wrapT=T.RepeatWrapping;cloth.repeat.set(5,5);
    mesh(new T.PlaneGeometry(4800,4800),new T.MeshStandardMaterial({map:cloth,roughness:.92,bumpMap:cloth,bumpScale:1.7}),0,0,-34,-.28).castShadow=false;
  }
  const light=new T.DirectionalLight(0xffffff,1.48);light.position.set(-850,1060,1700);
  light.castShadow=true;light.shadow.mapSize.set(2048,2048);
  Object.assign(light.shadow.camera,{left:-1100,right:1100,top:900,bottom:-900,near:80,far:4000});
  light.shadow.normalBias=1.25;light.shadow.bias=-.00013;
  light.shadow.radius=5;light.shadow.intensity=.85;
  const pool=new T.PointLight(0xfafdff,2.15e6);
  const kicker=new T.DirectionalLight(0xe2edfa,1.23);kicker.position.set(975,650,-380);
  scene.add(light,pool,kicker,new T.HemisphereLight(0xf2f6ff,0xadb2ab,.67));
  pool.position.set(-380,300,1190);
  cam.position.z=2088;
  const lens={point:new T.Vector3(),strength:0,band:65};
  return {scene,cam,mesh,pool,light,lens};
}

// A printed sheet has separate edges, a shallow curl and two offset leaves.
// Distort the substrate, never the ink independently of the sheet.
export function folio(s:ReturnType<typeof studio>,map:T.Texture,z:number){
  const paper=new T.CanvasTexture(stock(1024,576,'#bbbbbb'));
  const geo=new T.PlaneGeometry(1920,1080,64,36),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
    const corner=Math.max(0,(p.getX(i)-p.getY(i)-1200)/300);
    p.setZ(i,corner*corner*39+2*Math.sin(p.getX(i)/270));
  }
  geo.computeVertexNormals();
  const board=s.mesh(geo,new T.MeshStandardMaterial({map,roughness:.92,bumpMap:paper,bumpScale:.67,side:T.DoubleSide}),0,0,z);
  for(let i=0;i<2;i++){
    const leaf=s.mesh(new T.BoxGeometry(1920,1080,6),new T.MeshStandardMaterial({color:i?study.steel:study.silver,roughness:.8}),6+i*5,-7-i*8,-7-i*8,i?.018:-.009);
    board.add(leaf);
  }
  s.light.position.set(-750,870,1940);s.light.intensity=1.54;
  s.pool.position.set(-450,470,z+1350);s.pool.intensity=1.77e6;
  return board;
}

export type Cue=(index:number,duration?:number,delay?:number)=>number;
type Ctx=CanvasRenderingContext2D;
const frameHighlight=(canvas:HTMLCanvasElement)=>
  highlight(getComputedStyle(canvas).getPropertyValue('--mb-accent').trim()||defaultPalette.accent);
type Paint=(c:Ctx,d:Params,t:number,k:Cue,h:Highlight)=>void;
export function flat(defaults:number[],paint:Paint,travel?:[number,number,number]){
  return function Graphic({data,marks=defaults}:{data:Params;marks?:number[]}){
    const t=useT(),canvas=useRef<HTMLCanvasElement>(null);
    if(marks.length!==defaults.length)throw Error(`Expected ${defaults.length} timing marks.`);
    requireTimes(...marks);
    useLayoutEffect(()=>{
      const c=canvas.current!.getContext('2d')!;
      c.save();try{
        if(travel){
          const [x,y,distance]=travel,r=quintic(t,marks[0],marks.at(-1)!+.84),z=1+distance*r;
          c.translate(x*(1-z),y*(1-z));c.scale(z,z);
        }
        paint(c,data,t,(i,len=.6,delay=0)=>q(t,marks[i]+delay,marks[i]+delay+len),frameHighlight(c.canvas));
      }finally{c.restore()}
    });
    return <canvas width={1920} height={1080} ref={canvas}/>;
  };
}
let fiber:HTMLCanvasElement|undefined;
export function finish(c:Ctx,strength:number){
  fiber??=stock(1920,1080,'#808080');
  c.save();c.globalCompositeOperation='overlay';c.globalAlpha*=strength;c.drawImage(fiber,0,0);c.restore();
}
export function falloff(c:Ctx,x:number,y:number,power:number){
  const g=c.createRadialGradient(x,y,130,x,y,1450);
  g.addColorStop(0,'#ffffff07');g.addColorStop(.42,'#00071700');g.addColorStop(1,'#02071868');
  c.save();c.globalAlpha*=power;c.fillStyle=g;c.fillRect(0,0,1920,1080);c.restore();
}
export function line(c:Ctx,x:number,y:number,u:number,v:number,width:number,color:string){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke();
}
export function dot(c:Ctx,x:number,y:number,r:number,color:string){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
}
type Stage=Omit<ReturnType<typeof studio>,'cam'>&{cam:T.Camera};
export type Build=(data:Params,h:Highlight)=>Stage & {
  pose:(time:number,cue:Cue)=>void;
  // Exposure in seconds. Only moving props opt in; keep overlays crisp.
  exposure?:(cue:Cue)=>number;
  overlay?:(ctx:CanvasRenderingContext2D,cue:Cue)=>void;
};
function dispose({scene,light}:Stage){
  const materials=new Set<T.Material>(),textures=new Set<T.Texture>();
  if(scene.background instanceof T.Texture)textures.add(scene.background);
  scene.traverse(m=>{
    if(m instanceof T.Mesh){
      if(m instanceof T.InstancedMesh)m.dispose();
      m.geometry.dispose();
      for(const mat of [m.material].flat()) materials.add(mat);
    }
  });
  materials.forEach(m=>{
    for(const v of Object.values(m)) if(v instanceof T.Texture)textures.add(v);
    m.dispose();
  });
  textures.forEach(m=>m.dispose());light.shadow.dispose();
}

// Studio may mount many thumbnails. Copy the finished image, not a GL context, per player.
let shared:T.WebGLRenderer|undefined;
// A depth-derived mip bias keeps the chosen distance sharp. Only perspective shots opt in.
function focusPass(){
  const buffer=new T.WebGLRenderTarget(1920,1080,{
    samples:4,depthTexture:new T.DepthTexture(1920,1080),colorSpace:T.SRGBColorSpace,
    generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,
  });
  const uniforms={image:{value:buffer.texture},depth:{value:buffer.depthTexture},
    clipping:{value:new T.Vector2()},focus:{value:0},strength:{value:0},band:{value:0}};
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 vUV;
      void main(){ vUV=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`varying vec2 vUV;
      uniform sampler2D image,depth;
      uniform vec2 clipping;
      uniform float focus,strength,band;
      void main(){
        float d=texture2D(depth,vUV).x;
        float z=clipping.x*clipping.y/mix(clipping.y,clipping.x,d);
        float blur=strength*smoothstep(band,band+175.,abs(z-focus));
        gl_FragColor=textureLod(image,vUV,blur);
        #include <colorspace_fragment>
      }`,
  }));
  quad.frustumCulled=false;
  const screen=new T.OrthographicCamera(-1,1,1,-1,0,1);
  return (gl:T.WebGLRenderer,{scene,cam,lens}:Stage)=>{
    if(!(cam instanceof T.PerspectiveCamera)||lens.strength<.01){gl.render(scene,cam);return}
    gl.setRenderTarget(buffer);
    try {gl.render(scene,cam)} finally {gl.setRenderTarget(null)}
    uniforms.focus.value=-lens.point.clone().applyMatrix4(cam.matrixWorldInverse).z;
    uniforms.clipping.value.set(cam.near,cam.far);
    uniforms.band.value=lens.band;uniforms.strength.value=lens.strength;
    gl.render(quad,screen);
  };
}
let renderScene:ReturnType<typeof focusPass>;
function renderer(){
  if(shared&&!shared.getContext().isContextLost())return shared;
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{antialias:true});
  if(!context)return null;
  shared=new T.WebGLRenderer({canvas,context});
  shared.setSize(1920,1080,false);
  shared.shadowMap.enabled=true;shared.shadowMap.type=T.PCFShadowMap;
  renderScene=focusPass();
  return shared;
}
type Props={build:Build;data:Params;marks?:number[];defaults:number[];children:React.ReactNode};
export function DepthStage({build,data,marks,defaults,children}:Props){
  const t=useT(),ref=useRef<HTMLCanvasElement>(null),[flat,setFlat]=useState(false);
  const cache=useRef<{key:string;stage:ReturnType<Build>}|null>(null);
  const times=marks??defaults;
  if(times.length!==defaults.length)throw Error(`Expected ${defaults.length} timing marks.`);
  requireTimes(...times);
  useLayoutEffect(()=>()=>{if(cache.current)dispose(cache.current.stage);cache.current=null},[]);
  useLayoutEffect(()=>{
    if(!ref.current)return;
    const gl=renderer();if(!gl){setFlat(true);return}
    const h=frameHighlight(ref.current);
    const key=JSON.stringify([h.accent,data]);
    if(cache.current?.key!==key){
      if(cache.current)dispose(cache.current.stage);
      cache.current={key,stage:build(data,h)};
    }
    const {stage}=cache.current;
    const at=(time:number):Cue=>(i,duration=.64,delay=0)=>q(time,times[i]+delay,times[i]+delay+duration);
    const cue=at(t),exposure=stage.exposure?.(cue)??0,samples=exposure>0?5:1;
    const ctx=ref.current.getContext('2d')!;
    // Centered subframes make a seek and sequential playback produce the same frame.
    ctx.save();
    for(let i=0;i<samples;i++){
      const time=Math.max(0,t+exposure*((i+.5)/samples-.5));
      stage.pose(time,at(time));
      stage.scene.environmentRotation.y=-.46+.83*quintic(time,times[0],times.at(-1)!+1);
      renderScene(gl,stage);
      ctx.globalAlpha=1/(i+1);ctx.drawImage(gl.domElement,0,0);
    }
    ctx.restore();
    falloff(ctx,736+358*cue(0,3.8),380,.55);
    ctx.save();stage.overlay?.(ctx,cue);ctx.restore();
  });
  return flat?<>{children}</>:<canvas ref={ref} width={1920} height={1080}/>;
}
