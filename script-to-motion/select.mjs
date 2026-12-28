import * as lib from './.build/library.mjs';
import {intents} from './intents.mjs';
import {slots,bind,transform} from './slots.mjs';

const source = 'SRT / TXT';
const media = {
  EvidenceDates:'two dated source images', MotionWall:'source clips', GalleryRelay:'three images',
  SubjectRelay:'two shots of the subject', BeforeAfter:'original and edited images',
  WindowStack:'three screenshots', MediaWall:'source media', ChapterWindow:'chapter footage',
  CardMerge:'three source cards', SubjectBridge:'paired shots and shared subject',
};
const details = new Map();
function info(key) {
  if (!details.has(key)) details.set(key, lib.describeMotion(key));
  return details.get(key);
}

function fill(key, shape, input) {
  const spec = info(key);
  const {words, nums, text} = input;
  let values = bind(shape, input);
  if (key === 'CurveTrace') values = bind('title unit|point values:*',input);
  if (key === 'RecordFocus') {
    const [title,stamp,...items] = words;
    const [result,subject,question,note] = items.splice(-4);
    values = {title,stamp,rows:items.join(','),result,subject,question,note,row:nums[0]};
    if (nums.length !== 1) values.unassigned = true;
  }
  if (key === 'StockWindow') {
    const size = (nums.length-1)/2;
    if (!Number.isInteger(size) || size < 4) throw Error('Need event day and two equal price series');
    values = bind('title stock index event|day prices:'+size+' benchmark:'+size,input);
  }
  if (key === 'StarGain' && words.length === 1) {
    values.unit = text.includes('%') ? '%' : '';
  }
  if (key === 'RateCalendar' || key === 'ScaleGrid') {
    const unit = text.match(/\d+\s*(\u5e27|\u4eba|\u4ef6|\u5f20|\u672c|\u4efd|\u9875|\u6761|\u6b21|files|frames|items|users|pages|tasks|books|photos)/i)?.[1];
    if (unit && !values.unit) values.unit = unit;
    if (key === 'ScaleGrid' && !values.title) values.title = unit;
    if (key === 'RateCalendar' && /^(\u6bcf\u5929|\u6bcf\u65e5)|\d+\s*\w+ (?:per|a) day.*(?:total|out of)/i.test(text))
      [values.total,values.daily] = [values.daily,values.total];
  }
  if (key === 'StarGain' && !words.length) {
    values.label = text.match(/^([\w.-]+)\s+(?:has |gained |earned |reached )?\d+/i)?.[1]
      ?? text.match(/^(.{1,12}?)(?:\u83b7\u5f97|\u6536\u83b7|\u5df2\u6709|\u65b0\u589e)\s*\d+/)?.[1];
  }
  transform(key,values,input);
  const missing = Object.keys(values).filter(k => values[k] == null);
  if (values.unassigned) missing.push('unassigned copy or numbers');
  const fields = spec.fields;
  const params = {...spec.preset.params};
  for (const [k,v] of Object.entries(values)) {
    if (v != null && fields[k]) params[k] = typeof params[k] === 'number' ? Number(v) : v;
  }
  if ('source' in params) {
    params.source = source;
    if ('showSource' in params) params.showSource = 0;
  }
  const needsMedia = spec.media === 'demo' || (spec.media === 'optional' &&
    /\u622a\u56fe|\u5b9e\u62cd|\u7167\u7247|\u89c6\u9891\u7d20\u6750|\u5f55\u5c4f|\u5546\u6807\u56fe|footage|screenshot|photos?|recording|logo files/i.test(text));
  const required = needsMedia ? [media[key] ?? 'source image or footage'] : [];
  const draft = Object.fromEntries(Object.entries(values).filter(([k,v])=>fields[k] && v!=null));
  if (missing.length) return {draft,required:[...missing,...required]};
  const proposal = lib.readPreset({...spec.preset,params});
  return {proposal,required};
}

export function select(text, {previous, durationMs} = {}) {
  if (!lib.describeMotion) return;
  const input = slots(text);
  const candidates = [];
  for (const [key,[pattern,shape]] of Object.entries(intents)) {
    const evidence = input.prose.match(pattern)?.[0] ??
      (key === 'OffsetColumns' && /\u4e8f\u635f|\u635f\u5931|loss/i.test(text) ? text.match(pattern)?.[0] : null);
    if (!evidence) continue;
    const spec = info(key);
    let result;
    try { result = fill(key,shape,input); }
    catch (e) { result = {required:[e.message],draft:bind(shape,input)}; }
    const fit = durationMs ? Math.min(1,durationMs / (spec.seconds*1000)) : 1;
    const score = (result.proposal ? 6 : 0) + Math.min(evidence.length,12)/12 +
      fit * 0.6 - (previous === key ? 0.35 : 0);
    candidates.push({...result,key,evidence,score});
  }
  candidates.sort((a,b)=>b.score-a.score);
  const best = candidates[0];
  if (!best) return;
  const {key,evidence,proposal,required,draft} = best;
  const alternatives = candidates.slice(1,4).map(c=>c.key);
  if (candidates[1]?.proposal && (candidates[1].score > best.score-0.22 || /\u6216\u8005|\u8fd8\u662f|\u6216\u662f|\bor\b/i.test(text)))
    required.push('ambiguous: '+alternatives[0]);
  if (durationMs && durationMs < 250) required.push('longer cue (at least 250 ms)');
  const reason = key+' · '+evidence;
  if (required.length) return {action:'pending',key,reason:reason+' · \u5f85\u8865 / required: '+required.join(', '),
    preset:null,required,alternatives,...(proposal ? {proposal} : {draft})};
  return {action:'render',key,preset:proposal,reason,alternatives};
}
