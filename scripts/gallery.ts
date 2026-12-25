import {readFile, mkdir, writeFile, copyFile, rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {catalog} from '../catalog';
import {defaults} from '../website/preset';
import {archived, chapterStyles, componentCards, componentInfo, familyOf} from '../discovery';

const target = 'website/public/generated';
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
    defaults(spec, key);
    const family = style ? key : familyOf(spec.id);
    const order = cards.findIndex(c => c.spec.id === familyOf(spec.id) && c.style === style);
    const file = artwork.get(spec.id)?.[i];
    if (!file || order < 0) throw Error(`Incomplete gallery entry: ${key}`);
    const gif = await readFile(`docs/previews/${file}`);
    const asset = `${key}-${createHash('sha256').update(gif).digest('hex').slice(0,10)}`;
    const {pages, delay} = await sharp(gif).metadata();
    if (!pages || !delay) throw Error(`Missing animation: ${file}`);
    // The curated clips hold a representative frame for longer than the motion.
    const page = delay.indexOf(Math.max(...delay));
    await sharp(gif, {page}).webp({quality: 94}).toFile(`${target}/${asset}.webp`);
    await writeFile(`${target}/${asset}.gif`, gif);
    entries.push({key, family, order, asset, seconds:spec.seconds, id: spec.id, name: style?.name ?? spec.name,
      group: spec.group, search: [componentInfo(spec).text, style?.alias, style?.params.title,
        style?.description].join(' ').toLowerCase()});
  }
}
entries.sort((a,b) => a.order - b.order || Number(b.key === b.family) - Number(a.key === a.family));
await writeFile('website/gallery.json', JSON.stringify(entries));
console.log(`${active.length} components, ${entries.length} previews, ${cards.length} cards`);
