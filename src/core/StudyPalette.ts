import {blend,defaultPalette,paperAccentFor} from './theme';
import {paletteFor,scenePalette} from './stylebook';

const original={
  black:defaultPalette.bg,surface:defaultPalette.windowBar,ink:defaultPalette.onPaper,
  panel:defaultPalette.windowBody,bar:defaultPalette.bar,line:defaultPalette.second,
  white:'#f9fbf9',text:defaultPalette.ink,muted:defaultPalette.muted,
  steel:'#879086',silver:'#d5dbd4',
  loss:'#ff827c',lossOnWhite:'#bd3941',
};
export let study=original;

// The canvas helpers run synchronously. Restore the previous bindings even when
// a nested paint fails so two thumbnails can use different colors in one frame.
export function paintWithPalette(canvas:HTMLCanvasElement,paint:(hi:Highlight)=>void){
  const css=getComputedStyle(canvas);
  const accent=css.getPropertyValue('--mb-accent').trim()||defaultPalette.accent;
  const stylebook=css.getPropertyValue('--mb-stylebook').trim();
  const p=paletteFor(stylebook),previous=study;
  try{
    if(p){
      const palette=scenePalette({stylebook,accent});
      study={...original,black:p.bg,surface:palette.windowBar!,panel:p.surface,bar:p.surface,
        line:palette.second!,text:p.ink,muted:p.muted,steel:p.muted,silver:p.series[1],
        loss:palette.dark?original.loss:original.lossOnWhite};
    }else study=original;
    paint(highlight(accent,stylebook));
  }finally{study=previous;}
}

// Canvas colors must be concrete, including the textures cached by Three.js.
export function highlight(accent:string,stylebook?:string){
  const p=paletteFor(stylebook);
  return {
    accent,
    series:p?.series,
    onWhite:p?scenePalette({stylebook,accent}).paperAccent!:paperAccentFor(accent),
    tint:blend(accent,study.white,.46),
    shade:blend(accent,study.black,.27),
    deep:blend(accent,study.black,.76),
  };
}
export type Highlight=ReturnType<typeof highlight>;
