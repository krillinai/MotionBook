import {Thumbnail} from '@remotion/player';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {useCurrentFrame} from 'remotion';
import {Composition, fps, type Preset, type Example} from '../catalog';
import {formats} from '../src/studies';
import {footageBox} from '../src/editorial/documentary';
import {loadVideo,seekVideo,type Footage} from './footage';

export type FileType='mp4'|'webm'|'gif';
type Scene={preset:Preset;example?:Example;footage?:Footage;transparent?:boolean};

function Artwork(props:Scene){
  return <div data-frame={useCurrentFrame()} style={{position:'relative',width:'100%',height:'100%',
    font:"14px/1.42 'Helvetica Neue', Arial, sans-serif",WebkitFontSmoothing:'antialiased'}}>
    <Composition {...props} playing={false}/>
  </div>;
}

// A foreignObject image can't reference blob URLs or retain a cloned canvas bitmap.
async function inlineMedia(scene:Scene,signal:AbortSignal){
  if(!scene.example)return scene;
  const media=await Promise.all(scene.example.media.map(async url=>{
    if (!url.startsWith('blob:')) throw Error('Choose a local image before exporting.');
    const blob=await (await fetch(url,{signal})).blob();
    const src=await new Promise<string>((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=()=>reject(reader.error);
      reader.onload=()=>resolve(String(reader.result));
      reader.readAsDataURL(blob);
    });
    const image=new Image();
    image.src=src;
    try{await image.decode();}catch{throw Error('Image could not be read. Choose another PNG, JPEG or WebP.');}
    return src;
  }));
  return {...scene,example:{...scene.example,media}};
}

async function paint(node:HTMLElement,ctx:CanvasRenderingContext2D,width:number,height:number,alpha:boolean,video:HTMLVideoElement|undefined,preset:Preset){
  const copy=node.cloneNode(true) as HTMLElement;
  const canvases=node.querySelectorAll('canvas');
  copy.querySelectorAll('canvas').forEach((canvas,i)=>{
    const image=new Image(canvas.width,canvas.height);
    image.style.cssText=canvas.style.cssText;
    image.src=canvases[i].toDataURL();
    canvas.replaceWith(image);
  });
  if(alpha){
    const backdrop=copy.firstElementChild as HTMLElement|SVGElement;
    backdrop.style.background='transparent';
  }
  const html=new XMLSerializer().serializeToString(copy);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><style>*{box-sizing:border-box}</style><foreignObject width="100%" height="100%">${html}</foreignObject></svg>`;
  const image=new Image();
  image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await image.decode();
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
  if(video){
    const box=footageBox(ctx.canvas.width,ctx.canvas.height,video.videoWidth,video.videoHeight,+preset.params.position,+preset.params.focus);
    ctx.fillStyle='#070b12';
    ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
    ctx.drawImage(video,box.left,box.top,box.width,box.height);
    if(box.height<ctx.canvas.height){
      const fade=ctx.createLinearGradient(0,box.height*.8,0,box.height);
      fade.addColorStop(0,'#070b1200');fade.addColorStop(1,'#070b12');
      ctx.fillStyle=fade;ctx.fillRect(0,0,ctx.canvas.width,box.height);
    }
  }
  ctx.drawImage(image,0,0,ctx.canvas.width,ctx.canvas.height);
}

export async function render(scene:Scene,frames:number,type:FileType,signal:AbortSignal,progress:(n:number)=>void){
  const {preset}=scene;
  const [width,height]=formats[preset.format??'16:9'];
  const gif=type==='gif',alpha=type==='webm';
  const count=Math.ceil(frames/preset.speed);
  const canvas=document.createElement('canvas');
  canvas.width=gif?width/2:width;
  canvas.height=gif?height/2:height;
  const ctx=canvas.getContext('2d',{alpha,willReadFrequently:gif});
  if(!ctx)throw Error('Canvas unavailable. Try a different browser.');
  const video=scene.footage&&!alpha?await loadVideo(scene.footage.url):undefined;
  const inputProps=await inlineMedia({...scene,transparent:alpha||!!video},signal);
  signal.throwIfAborted();
  const writer=gif?(await import('./gif')).gifWriter(ctx,count)
    :await (await import('./encode')).videoWriter(canvas,alpha);
  const host=document.createElement('div');
  host.style.cssText='position:fixed;left:-10000px;top:0;pointer-events:none';
  host.inert=true;
  document.body.append(host);
  const root=createRoot(host);
  try{
    await document.fonts.ready;
    let last=-1;
    for(let i=0;i<count;i+=gif?2:1){
      signal.throwIfAborted();
      const frame=Math.floor(i*preset.speed);
      if(frame!==last||video){
        if(video)await seekVideo(video,i/fps,signal);
        flushSync(()=>root.render(<Thumbnail component={Artwork} inputProps={inputProps}
          compositionWidth={width} compositionHeight={height} durationInFrames={frames}
          fps={fps} frameToDisplay={frame} style={{width,height}}/>));
        const node=host.querySelector<HTMLElement>(`[data-frame="${frame}"]`);
        if(!node)throw Error('Frame unavailable. Retry export.');
        await paint(node,ctx,width,height,alpha,video,preset);
        last=frame;
      }
      await writer.add(i);
      progress(Math.floor((i+1)/count*99));
    }
    signal.throwIfAborted();
    return await writer.finish(count);
  } finally {
    root.unmount();
    host.remove();
    await writer.cancel();
    canvas.width=0;
  }
}
