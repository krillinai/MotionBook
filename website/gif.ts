import {applyPalette, GIFEncoder, quantize} from 'gifenc';
import {fps} from '../catalog';

export function gifWriter(ctx:CanvasRenderingContext2D, frames:number) {
  const gif=GIFEncoder();
  const {width,height}=ctx.canvas;
  // GIF stores hundredths of a second. Round boundaries, not individual delays.
  const time=(frame:number)=>Math.round(Math.min(frames,frame)*100/fps);
  return {
    add(frame:number) {
      const pixels=ctx.getImageData(0,0,width,height).data;
      const palette=quantize(pixels,256);
      gif.writeFrame(applyPalette(pixels,palette),width,height,{
        palette,delay:10*(time(frame+2)-time(frame)),
      });
    },
    finish() {
      gif.finish();
      return new Blob([gif.bytes()],{type:'image/gif'});
    },
    cancel(){},
  };
}
