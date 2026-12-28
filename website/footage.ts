export type Footage={url:string;w:number;h:number};
export async function loadVideo(url:string){
  const video=document.createElement('video');
  video.muted=true;
  video.playsInline=true;
  video.preload='auto';
  await new Promise<void>((resolve,reject)=>{
    video.onloadeddata=()=>resolve();
    video.onerror=()=>reject(Error('Choose a playable local video.'));
    video.src=url;
  });
  if(!Number.isFinite(video.duration)||!video.videoWidth)throw Error('Choose a playable local video.');
  return video;
}
export function videoTime(video:HTMLVideoElement,time:number){
  return Math.min(time,Math.max(0,video.duration-.001));
}
export async function seekVideo(video:HTMLVideoElement,time:number,signal:AbortSignal){
  const next=videoTime(video,time);
  if(video.currentTime===next)return;
  await new Promise<void>((resolve,reject)=>{
    const fail=()=>{done();reject(Error('Choose a playable local video.'));};
    const done=()=>{
      signal.removeEventListener('abort',fail);
      video.onseeked=video.onerror=null;
    };
    signal.addEventListener('abort',fail,{once:true});
    video.onseeked=()=>{done();resolve();};
    video.onerror=fail;
    video.currentTime=next;
  });
}
