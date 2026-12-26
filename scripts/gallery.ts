import {readFile, mkdir, writeFile, copyFile, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {catalog} from '../catalog';
import {defaults} from '../website/preset';
import {defaultPalette} from '../src/core/theme';
import {archived, chapterStyles, componentCards, componentInfo, familyOf} from '../discovery';

const target = 'website/public/generated';
const rgb=(hex:string)=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const lime=rgb(defaultPalette.accent);

// The source GIFs bake in Terminal Lime. Only retint its hue, including
// anti-aliased edges, so neutral text, backgrounds and loss indicators stay intact.
async function poster(gif:Buffer,page:number,accent:string){
  const image=sharp(gif,{page});
  if(accent===defaultPalette.accent)return image;
  const {data,info:{width,height,channels}}=await image.raw().toBuffer({resolveWithObject:true});
  const delta=rgb(accent).map((v,i)=>v-lime[i]);
  for(let i=0;i<data.length;i+=channels){
    const [r,g,b]=[data[i],data[i+1],data[i+2]];
    const chroma=g-b;
    if(chroma<26||r<=b||r>=g)continue;
    const hue=(g-r)/chroma;
    if(hue<.16||hue>.54)continue;
    const amount=Math.min(1,chroma/(lime[1]-lime[2]));
    for(let j=0;j<3;j++)data[i+j]=Math.max(0,Math.min(255,Math.round(data[i+j]+delta[j]*amount)));
  }
  return sharp(data,{raw:{width,height,channels}});
}
const index = await readFile('docs/catalog.md', 'utf8');
const artwork = new Map(index.split('\n').flatMap(line => {
  const id = line.match(/\| `([A-Za-z]+)` \|/)?.[1];
  return id ? [[id, [...line.matchAll(/\(previews\/([\w-]+\.gif)\)/g)].map(m => m[1])] as const] : [];
}));
await rm(target, {recursive: true, force: true});
await mkdir(target, {recursive: true});
await copyFile('docs/brand/mark.svg', `${target}/mark.svg`);
const cards = componentCards(catalog, new Map(), '', 'All');
const active = catalog.filter(s => !archived.has(s.id));
const entries = [];
for (const spec of active) {
  const styles = spec.id === 'ChapterMarker' ? chapterStyles : [undefined];
  for (const [i, style] of styles.entries()) {
    const key = style ? `${spec.id}-${i+1}` : spec.id;
    const {accent}=defaults(spec, key);
    const family = style ? key : familyOf(spec.id);
    const order = cards.findIndex(c => c.spec.id === familyOf(spec.id) && c.style === style);
    const file = artwork.get(spec.id)?.[i];
    if (!file || order < 0) throw Error(`Incomplete gallery entry: ${key}`);
    const gif = await readFile(`docs/previews/${file}`);
    const {pages, delay} = await sharp(gif).metadata();
    if (!pages || !delay) throw Error(`Missing animation: ${file}`);
    // The curated clips hold a representative frame for longer than the motion.
    // The longest hold for the layer stack is the closed stack, not the exploded view.
    let page = key==='ChipExplode' ? Math.floor(pages/2) : delay.indexOf(Math.max(...delay));
    // RankShift has a uniform frame cadence, so the first longest delay is a blank frame.
    if (key==='RankShift') {
      let elapsed=0;
      page=delay.findIndex(ms=>(elapsed+=ms)>spec.poster*1000);
      if(page<0)page=pages-1;
    }
    const webp=await (await poster(gif,page,accent)).webp({quality:94}).toBuffer();
    const asset = `${key}-${createHash('sha256').update(gif).update(webp).digest('hex').slice(0,10)}`;
    await writeFile(`${target}/${asset}.webp`,webp);
    await writeFile(`${target}/${asset}.gif`, gif);
    entries.push({key, family, order, asset, seconds:spec.seconds, id: spec.id, name: style?.name ?? spec.name,
      group: spec.group, search: [componentInfo(spec).text, style?.alias, style?.params.title,
        style?.description].join(' ').toLowerCase()});
  }
}
entries.sort((a,b) => a.order - b.order || Number(b.key === b.family) - Number(a.key === a.family));
await writeFile('website/gallery.json', JSON.stringify(entries));
console.log(`${active.length} components, ${entries.length} previews, ${cards.length} cards`);
