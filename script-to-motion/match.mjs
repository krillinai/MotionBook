import {readPreset} from './.build/library.mjs';
import {select} from './select.mjs';

const pending = reason => ({action: 'pending', reason, preset: null});
function choose(component, params, reason) {
  try {
    const defaults = readPreset(component);
    const preset = readPreset({...defaults, params: {...defaults.params, ...params}});
    return {action: 'render', reason, preset};
  } catch (e) {
    return pending(component + ': ' + e.message);
  }
}

function number(token) {
  if (/^\d+$/.test(token)) return Number(token);
  if (/^[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d]?\u5341[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d]?$/.test(token)) {
    const [a, b] = token.split('\u5341');
    return (a ? number(a) : 1) * 10 + (b ? number(b) : 0);
  }
  if (/^[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d]$/.test(token)) return '\u96f6\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d'.indexOf(token);
  return 'zero one two three four five six seven eight nine'.split(' ').indexOf(token.toLowerCase());
}

function shares(text) {
  const parts = text.replace(/^(?:\u5360\u6bd4|\u4efd\u989d|shares?|split)\s*[:\uff1a]\s*/i, '').split(/[,\uff0c;\uff1b\u3001]\s*/);
  const focus = parts.pop().match(/^(?:\u7a81\u51fa|\u5f3a\u8c03|\u805a\u7126|\u9ad8\u4eae|highlight|focus on)\s*[:\uff1a]?\s*(.+)$/i);
  const groups = parts.map(part => part.trim().match(/^([^%]+?)\s*[:\uff1a]?\s*(\d+)\s*%$/));
  if (!focus || groups.length !== 3 || groups.some(g => !g)) return pending('Orbit: \u9700\u8981\u4e09\u7ec4\u6807\u7b7e\u548c\u6574\u6570\u5360\u6bd4\u3001\u7a81\u51fa\u9879 / three labeled shares and a focus');
  const labels = groups.map(g => g[1].trim());
  const values = groups.map(g => Number(g[2]));
  const pick = labels.findIndex(l => l.toLowerCase() === focus[1].trim().toLowerCase());
  if (pick < 0 || labels.some(l => /[.\-+]\s*$/.test(l)) ||
      new Set(labels.map(l => l.toLowerCase())).size !== 3 || values.reduce((a,b) => a+b) !== 100) {
    return pending('Orbit: \u6838\u5bf9\u6807\u7b7e\u3001\u7126\u70b9\u4e0e\u5408\u8ba1 100% / check labels, focus and total');
  }
  const [one, two, three] = labels;
  return choose('Orbit', {one, two, three, a: values[0], b: values[1], pick}, '\u4e09\u9879\u5360\u6bd4 / three shares');
}

function ranking(text) {
  const [heading, ...rows] = text.split(/\s*[,\uff0c;\uff1b]\s*/);
  const meta = heading.match(/^(?:\u6392\u540d\u53d8\u5316|\u6392\u540d|rank changes?|rankings?)\s*[:\uff1a]\s*(.+?)\s*[(\uff08]([^()\uff08\uff09]+)[\uff09)]\s*(.+?)\s*(?:\u81f3|→|->| to )\s*(.+)$/i);
  const pairs = rows.map(row => row.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(?:\u81f3|→|->| to )\s*(\d+(?:\.\d+)?)$/i));
  if (!meta || pairs.length !== 4 || pairs.some(p => !p)) {
    return pending('RankShift: \u9700\u8981\u6307\u6807\u3001\u5355\u4f4d\u3001\u4e24\u671f\u548c\u56db\u7ec4\u6570\u636e / metric, unit, two periods and four value pairs required');
  }
  const [, title, unit, start, end] = meta;
  const [one, two, three, four] = pairs.map(p => p[1]);
  return choose('RankShift', {title, unit, start, end, one, two, three, four,
    before: pairs.map(p => p[2]).join(','), after: pairs.map(p => p[3]).join(','),
    source: 'SRT / TXT', showSource: 0, showTitle: 1, showNotes: 1, showResult: 1,
  }, '\u4e24\u671f\u6392\u540d\u53d8\u5316 / rank changes');
}

function classic(raw) {
  let text = raw.trim().replace(/\s*\n\s*/g, ' ').replace(/[\u3002.!\uff01]$/, '').replaceAll('\uff05', '%');
  text = text.replace(/^.*?\u5171([\d\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\u7ae0[,\uff0c].*?\u7b2c([\d\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\u7ae0[:\uff1a]/,'\u7b2c$2\u7ae0\u5171$1\u7ae0\uff1a')
    .replace(/^.*?\b(chapter\s+\d+\s+(?:of|\/)\s*\d+\s*[:\uff1a-])/i,'$1')
    .replace(/^(?:\u628a|\u5c06)?([\d\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+\u5c42\s*[A-Z0-9-]+)\s*(?:\u62c6\u5f00|\u5206\u5f00|\u5c55\u5f00).*$/,'$1')
    .replace(/^(?:show |separate |split )?(?:the )?(\w+) layers of ([\w-]+)$/i,'$1 $2 layers');
  if (/\u622a\u56fe|\u5b9e\u62cd|\u7167\u7247|\u89c6\u9891\u7d20\u6750|\u5f55\u5c4f|\u65c1\u767d\u97f3\u9891|\b(?:screenshot|footage|photograph|photo|screen recording|voiceover)\b/i.test(text)) {
    return pending('\u9700\u63d0\u4f9b\u539f\u59cb\u7d20\u6750\u5e76\u624b\u52a8\u526a\u5165 / source media and manual edit required');
  }
  if (/^(?:\u6392\u540d|rank(?:ing| changes?))/i.test(text)) return ranking(text);
  if (/^.+?[(\uff08].+?[)\uff09].+?(?:\u5230|\u81f3| to |→).+?[,\uff0c;\uff1b]/i.test(text) &&
      (text.match(/\d+\s*(?:\u5230|\u81f3| to |→)\s*\d+/gi)??[]).length === 4)
    return ranking('Ranking: '+text.replaceAll('\u5230','\u81f3'));
  const title = text.match(/^(?:\u7b49\u9ad8\u7ebf(?:\u6807\u9898)?|\u5730\u5f62\u6807\u9898|\u6807\u9898|(?:contour|topographic)(?: title)?|title)\s*[:\uff1a]\s*(.+)$/i);
  if (title) return choose('Relief', {title: title[1]}, '\u6807\u9898 / title');

  const chapter = text.match(/^\u7b2c\s*([\d\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\s*\u7ae0\s*[,\uff0c/\uff08(]?\s*\u5171\s*([\d\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\s*\u7ae0[\uff09)]?\s*[:\uff1a]?\s*(.+)$/)
    ?? text.match(/^chapter\s+(\d+)\s*(?:of|\/)\s*(\d+)\s*[:\uff1a-]\s*(.+)$/i);
  if (chapter) return choose('Folio', {rank: number(chapter[1]), total: number(chapter[2]), title: chapter[3]}, '\u7ae0\u8282 / chapter');
  if (/^\u7b2c.+\u7ae0|^chapter\b/i.test(text)) return pending('Folio: \u9700\u8981\u7ae0\u8282\u5e8f\u53f7\u3001\u603b\u6570\u548c\u6807\u9898 / rank, total and title required');

  const wipe = text.match(/^(?:\u4ece\s*(.+?)\s*(?:\u5207\u6362\u5230|\u8f6c\u5230|\u8fc7\u6e21\u5230)|(?:wipe |transition )?from\s+(.+?)\s+to\s+|(.+?)\s*(?:→|->)\s*)(.+)$/i);
  if (wipe) return choose('Traverse', {from: wipe[1] ?? wipe[2] ?? wipe[3], to: wipe[4]}, '\u6587\u5b57\u8f6c\u573a / word transition');

  const chip = text.match(/^(?:\u62c6\u89e3|\u5c55\u5f00|\u5c55\u793a)?\s*(\d+|[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\s*\u5c42\s*([A-Za-z][\w-]*)(?:\s*\u82af\u7247)?$/)
    ?? text.match(/^(?:explode |show )?(\d+|[a-z]+)[ -]+([a-z][\w-]*) (?:chip )?layers$/i);
  const reversed = text.match(/^([a-z][\w-]*)\s*(?:\u5171|\u6709|[:\uff1a])?\s*(\d+|[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]+)\s*\u5c42$/i);
  if (chip || reversed) {
    const label = chip?.[2] ?? reversed[1];
    return choose('ChipExplode', {label, layers: number(chip?.[1] ?? reversed[2]), showNotes: 0, detail: label}, '\u82af\u7247\u5c42\u6570 / chip layers');
  }
  if (/\u82af\u7247|\u5c42\s*HBM|\b(?:HBM|chip|layers)\b/i.test(text)) return pending('ChipExplode: \u9700\u8981\u82af\u7247\u540d\u548c\u5c42\u6570 / chip label and layer count required');

  if ((text.match(/%/g) ?? []).length > 1 || /^(?:\u5360\u6bd4|\u4efd\u989d|shares?|split)\s*[:\uff1a]/i.test(text)) return shares(text);
  const metric = text.match(/^(.+?)\s*(?:\u8fbe\u5230|\u8fbe\u5230\u4e86|\u5347\u81f3|\u589e\u81f3|\u4e3a|\u8fbe\u5230\u76ee\u6807|reached|rose to|hit|is|[:\uff1a=])\s*(\d+(?:\.\d+)?)\s*(%|[\p{L}]{1,4})?$/iu)
    ?? text.match(/^([^\d%+\-.,\uff0c]+?)\s*(\d+(?:\.\d+)?)\s*(%)$/);
  if (metric && !/[\d%+\-.,\uff0c]$/.test(metric[1].trim()) && !/[<>≈~\u7ea6\u81f3\u5c11\u591a\u4e8e\u4f4e\u4e8e\u8d85\u8fc7]$/.test(metric[1].trim())
      && !/\b(?:almost|about|around|over|under|roughly|at least|at most)$/i.test(metric[1].trim())) {
    return choose('Rise', {label: metric[1].trim(), value: Number(metric[2]), unit: metric[3] ?? ''}, '\u5355\u9879\u6307\u6807 / metric');
  }
  return pending('\u5f85\u8865\uff1a\u672a\u8bc6\u522b\u6216\u4fe1\u606f\u4e0d\u8db3\uff0c\u8bf7\u6307\u5b9a\u5b8c\u6574\u9884\u8bbe / supply a complete preset');
}

function interview(input) {
  const text=input.replace(/[\u3002.!\uff01]$/,'').trim();
  const shot=(key,params)=>{
    const result=choose(key,params,'\u7eaa\u5f55\u7247\u53e3\u64ad / documentary · '+key);
    return {...result,key,...(result.preset?{}:{required:[result.reason]})};
  };
  const intro=text.match(/^(?:\u5927\u5bb6\u597d[\uff0c, ]*)?(?:\u6211\u53eb|\u6211\u7684\u540d\u5b57\u662f|my name is |i['’]m |i am )([^\uff0c,\u3002.!\uff01;\uff1b]+)(?:[\uff0c,]\s*(?:\u6211\u662f|\u62c5\u4efb|a |an )?([^\uff0c,;\uff1b]+))?(?:[\uff0c,;\uff1b]\s*(.+))?$/i);
  if(intro&&(!/^i(?:['’]m| am) /i.test(text)||/^[A-Z][\p{L}'’-]+(?: [A-Z][\p{L}'’-]+)+$/u.test(intro[1])))
    return shot('SpeakerProfile',{name:intro[1].trim(),role:intro[2]?.trim()??'',note:intro[3]?.trim()??''});
  const range=text.match(/^(.{1,28}?)(?:[\uff1a:]|\u7ea6\u4e3a|\u5927\u7ea6|\u7ea6| is | ranges? from )\s*(\d+(?:\.\d+)?)\s*(?:\u5230|\u81f3|[-–~]|to)\s*(\d+(?:\.\d+)?)\s*(\u5343\u7c73|\u516c\u91cc|\u82f1\u91cc|\u7c73|km|kilometers?|kilometres?|miles?|meters?|m)\s*[,\uff0c;\uff1b]\s*(\u6700\u8fdc(?:\u53ef\u8fbe|\u8fbe\u5230)?|\u6700\u591a|up to|as far as|maximum(?: of)?)\s*(\d+(?:\.\d+)?)\s*([a-z]+|[\u4e00-\u9fff]+)?$/i);
  if(range){
    const [,title,low,high,unit,caption,limit,last]=range;
    if(last&&last.toLowerCase()!==unit.toLowerCase())return {...pending('Check distance units'),key:'DistanceScale',required:['matching units']};
    return shot('DistanceScale',{title:title.trim(),low:+low,high:+high,unit,limit:+limit,caption,note:''});
  }
  const trip=text.match(/^(.{1,32}?)\u4ece(.{1,30}?)\u51fa\u53d1[\uff0c, ]*(?:\u524d\u5f80|\u5230\u8fbe|\u62b5\u8fbe|\u8fd4\u56de|\u98de\u5f80|\u9a76\u5411)(.{1,30})$/)
    ?? text.match(/^(.{1,32}?) (?:travels?|traveled|travelled|flies|flew|sails?|sailed|runs?|went|goes|returns?) from (.{1,30}?) to (.{1,30})$/i);
  if(trip)return shot('JourneyPath',{title:trip[1].trim(),from:trip[2].trim(),to:trip[3].trim()});
}

function recommend(raw, context) {
  const text = raw.trim().replace(/\s*\n\s*/g, ' ').replaceAll('\uff05','%');
  if (/^(?:\u4e0d\u8981|\u522b\u7528|\u65e0\u9700|\u4e0d\u7528|skip\b|do not\b|don't\b)/i.test(text))
    return {action:'skip',reason:'\u65e0\u9700\u753b\u9762 / explicitly skipped',preset:null};
  const documentary=interview(text);
  if(documentary)return documentary;
  const old = classic(text);
  const extra = select(text,context);
  if (extra && (!old.preset || extra.proposal || extra.preset || extra.key === 'StarGain')) return extra;
  if (old.preset) return {...old,key:old.preset.component};
  const key = old.reason.match(/^(\w+):/)?.[1];
  return key ? {...old,key,required:[old.reason]} : old;
}

export function match(raw, context = {}) {
  const prior = context.previousPreset;
  const tail = raw.trim().match(/^(?:\u968f\u540e|\u4e4b\u540e|\u63a5\u7740|then (?:it )?|later (?:it )?)(?:\u5347\u81f3|\u964d\u81f3|\u8fbe\u5230|rose to|fell to|reached)\s*(\d+(?:\.\d+)?)\s*(%|\uff05|[\p{L}]{1,4})?[\u3002.!\uff01]?$/iu);
  const result = tail && prior?.component === 'Rise'
    ? recommend(prior.params.label+'\u8fbe\u5230'+tail[1]+(tail[2]??prior.params.unit),context)
    : recommend(raw,context);
  if (!result.preset || result.action !== 'render') return result;
  const required = [];
  if (context.durationMs && context.durationMs < 250) required.push('longer cue (at least 250 ms)');
  if (/\u5b9e\u62cd|\u5f55\u5c4f|\u622a\u56fe|\u7167\u7247|\u539f\u89c6\u9891|\u539f\u7d20\u6750|\b(?:footage|screenshot|photos?|screen recording)\b/i.test(raw))
    required.push('source image or footage');
  if (required.length) return {...result,action:'pending',required,reason:result.reason+' · \u5f85\u8865 / required: '+required.join(', '),
    proposal:result.preset,preset:null};
  return result;
}
