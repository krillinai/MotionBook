import {defaultPalette} from './theme';

export const study={
  black:defaultPalette.bg,surface:defaultPalette.windowBar,ink:defaultPalette.onPaper,
  panel:defaultPalette.windowBody,bar:defaultPalette.bar,line:defaultPalette.second,
  white:'#f9fbf9',text:defaultPalette.ink,muted:defaultPalette.muted,
  steel:'#879086',silver:'#d5dbd4',
  loss:'#ff827c',lossOnWhite:'#bd3941',
};

// Canvas colors must be concrete, including the textures cached by Three.js.
function blend(a:string,b:string,amount:number){
  return '#'+[1,3,5].map(i=>{
    const x=parseInt(a.slice(i,i+2),16),y=parseInt(b.slice(i,i+2),16);
    return Math.round(x+(y-x)*amount).toString(16).padStart(2,'0');
  }).join('');
}
export function highlight(accent:string){
  return {
    accent,
    onWhite:accent.toLowerCase()===defaultPalette.accent.toLowerCase()
      ?defaultPalette.paperAccent:blend(accent,study.black,.60),
    tint:blend(accent,study.white,.46),
    shade:blend(accent,study.black,.27),
    deep:blend(accent,study.black,.76),
  };
}
export type Highlight=ReturnType<typeof highlight>;
