import palettes from './stylebook.json';
import {blend, type Palette} from './theme';

export {palettes};
export const paletteFor=(id?:string)=>palettes.find(p=>p.id===id);
export type StyleColor=typeof palettes[number];

export function scenePalette({stylebook,accent}:{stylebook?:string;accent:string}):Palette {
  const p=paletteFor(stylebook);
  if(!p)return {accent};
  const dark=parseInt(p.bg.slice(1,3),16)<128;
  return {stylebook:p.id,bg:p.bg,ink:p.ink,muted:p.muted,accent:p.accent,onAccent:p.onAccent,
    canvas:p.bg,foreground:p.ink,surface:p.surface,overlayAccent:overlayAccent(p),
    dark,windowBar:blend(p.bg,p.surface,.57),windowBody:p.surface,bar:p.surface,
    second:blend(p.bg,p.ink,.38),paperAccent:dark?blend(p.accent,p.bg,.62):p.accent,
    series1:p.series[1],series2:p.series[2],series3:p.series[3]};
}

// Interview graphics are composited on a dark scrim, even for paper palettes.
export function overlayAccent(p:StyleColor){
  return parseInt(p.bg.slice(1,3),16)<128?p.accent:blend(p.accent,p.bg,.64);
}
