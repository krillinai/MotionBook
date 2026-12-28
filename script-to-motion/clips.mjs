import {existsSync, readFileSync, mkdtempSync, renameSync, rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderMedia} from '@remotion/renderer';
import {nativeFrames} from './timeline.mjs';

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

export async function clips(shots, cache) {
  const entryPoint = resolve('scene.jsx');
  const gl = process.platform === 'darwin' ? 'angle' : 'swangle';
  const version = createHash('sha256').update(gl).update(readFileSync(entryPoint))
    .update(readFileSync('.build/library.mjs')).digest('hex');
  let browser, serveUrl;
  const temp = mkdtempSync(resolve('.build/render-'));
  try {
    for (const shot of shots.filter(s => s.preset)) {
      const {preset, frames} = shot;
      const inputProps = {preset, frames, native: nativeFrames(preset.component)};
      const key = createHash('sha256').update(version + JSON.stringify(inputProps)).digest('hex');
      const file = resolve(cache, key + '.mp4');
      const reuse = existsSync(file);
      console.log(reuse ? 'reuse' : 'render', shot.id, preset.component, frames);
      if (!reuse) {
        serveUrl ??= await bundle({entryPoint, outDir: resolve(temp, 'bundle'), enableCaching: false});
        browser ??= await openBrowser('chrome', {
          browserExecutable: process.env.CHROME_PATH || (existsSync(chrome) ? chrome : null),
          chromiumOptions: {gl},
        });
        const options = {serveUrl, puppeteerInstance: browser, inputProps};
        const composition = await selectComposition({...options, id: 'ScriptShot'});
        const outputLocation = resolve(temp, 'clip.mp4');
        await renderMedia({...options, composition, outputLocation, codec: 'h264', muted: true,
          concurrency: 3, pixelFormat: 'yuv420p', crf: 16});
        renameSync(outputLocation, file);
      }
      shot.cache = file;
      shot.reused = reuse;
    }
  } finally {
    await browser?.close({silent: true});
    rmSync(temp, {recursive: true, force: true});
  }
}
