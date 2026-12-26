import {BufferTarget, CanvasSource, canEncodeVideo, Mp4OutputFormat, Output, WebMOutputFormat} from 'mediabunny';
import {fps} from '../catalog';

export async function videoWriter(canvas:HTMLCanvasElement, transparent:boolean) {
  const codec=transparent?'vp9':'avc';
  const {width,height}=canvas;
  const bitrate=12_000_000;
  if (!window.isSecureContext || !window.VideoEncoder ||
      !await canEncodeVideo(codec,{width,height,frameRate:fps,bitrate})) {
    throw new Error(`This browser can’t encode ${transparent?'VP9':'H.264'}. Try Chrome or Edge over HTTPS, or choose GIF.`);
  }
  let packets=0, alphaPackets=0;
  const target=new BufferTarget();
  const output=new Output({target,format:transparent?new WebMOutputFormat():new Mp4OutputFormat({fastStart:'in-memory'})});
  const source=new CanvasSource(canvas,{
    codec,bitrate,alpha:transparent?'keep':'discard',latencyMode:'quality',
    onEncodedPacket(packet){packets++;if(packet.sideData.alpha?.length)alphaPackets++;},
  });
  output.addVideoTrack(source,{frameRate:fps});
  await output.start();
  return {
    add:(frame:number)=>source.add(frame/fps,1/fps),
    async finish(frames:number) {
      await output.finalize();
      if (packets!==frames || !target.buffer?.byteLength) throw Error('Incomplete video. Retry export.');
      if (transparent && alphaPackets!==frames) throw Error('Transparency unavailable. Try Chrome or choose MP4.');
      return new Blob([target.buffer],{type:transparent?'video/webm':'video/mp4'});
    },
    async cancel(){if(output.state==='started')await output.cancel();},
  };
}
