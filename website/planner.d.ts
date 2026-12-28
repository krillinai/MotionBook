declare module '*fixture-text.mjs' {
  export function fixtureText(text:string):string;
}
declare module '*script-to-motion/timeline.mjs' {
  export function plan(text:string,timed:boolean):unknown;
  export function timeline(value:unknown):Array<{
    id:string;text:string;start:number;stop:number;frames:number;
    key?:string;required?:string[];reason?:string;alternatives?:string[];
    action:'pending'|'skip'|'render';preset:import('../catalog').Preset|null;
  }>;
  export function nativeFrames(id:string):number;
}
