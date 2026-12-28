import {bundle} from '@remotion/bundler';
import {renderFrames,selectComposition} from '@remotion/renderer';
import {existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {corpus} from './corpus.mjs';
import {execFileSync} from 'node:child_process';

const data = corpus();
const folder = resolve('out/gallery');
mkdirSync(folder,{recursive:true});
writeFileSync(folder+'/selection.json',JSON.stringify(data,null,2)+'\n');
const items = data.filter(s=>s.shot.preset).map(({shot,frame,lang,key})=>({preset:shot.preset,frame,lang,key}));
const work = mkdtempSync(resolve('.build/gallery-'));
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
try {
  const serveUrl = await bundle({entryPoint:resolve('test/gallery.jsx'),outDir:work+'/bundle',enableCaching:false});
  const options = {serveUrl, inputProps:{items}, browserExecutable:process.env.CHROME_PATH || (existsSync(chrome)?chrome:null),
    chromiumOptions:{gl:process.platform==='darwin'?'angle':'swangle'}};
  const composition = await selectComposition({...options,id:'Samples'});
  const names = [];
  await renderFrames({...options,composition,scale:0.5,concurrency:3,outputDir:null,imageFormat:'jpeg',
    onFrameUpdate:()=>{}, onStart:()=>{}, onFrameBuffer:(buffer,frame)=>{
      const {key,lang} = items[frame];
      names[frame] = key+'-'+lang+'.jpg';
      writeFileSync(folder+'/'+names[frame],buffer);
    }});
  if (names.filter(Boolean).length!==items.length) throw Error('Missing samples');
  for (const lang of ['zh','en']) {
    const paths = names.filter(s=>s.endsWith('-'+lang+'.jpg'));
    const list = work+'/'+lang+'.txt';
    writeFileSync(list,paths.map(name=>'file '+JSON.stringify(folder+'/'+name).replaceAll('"',"'")).join('\n'));
    const pixels = execFileSync('ffmpeg',['-v','error','-f','concat','-safe','0','-i',list,
      '-vf','scale=96:54','-pix_fmt','gray','-fps_mode','passthrough','-f','rawvideo','-']);
    const size = 96*54;
    if (pixels.length !== paths.length*size) throw Error('Unexpected decoded frame count');
    for (let i=0; i<paths.length; i++) {
      const image = pixels.subarray(i*size,(i+1)*size);
      if (Math.max(...image)-Math.min(...image)<12) throw Error('Blank image: '+paths[i]);
    }
    execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',list,'-vf','scale=320:180,tile=5x8',
      '-fps_mode','passthrough',folder+'/'+lang+'-%d.jpg']);
  }
  console.log(names.length+' real frames: '+folder);
} finally { rmSync(work,{force:true,recursive:true}); }
