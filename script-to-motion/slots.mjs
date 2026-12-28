// Extract quoted screen copy separately from quantities. Numbers in a quoted
// name such as “Q1” or “Model 7” must never be used as observations.
const quotes = /“([^”]+)”|\u300c([^\u300d]+)\u300d|\u300a([^\u300b]+)\u300b|"([^"]+)"|‘([^’]+)’/gu;
export function slots(text) {
  const words = [];
  const prose = text.replace(quotes, (_, ...parts) => {
    words.push(parts.slice(0,5).find(Boolean).trim());
    return ' • ';
  });
  const nums = Array.from(prose.matchAll(/(?<![A-Za-z0-9.])[-+]?\d+(?:\.\d+)?/g), m => m[0]);
  if (!words.length) words.push(...plainCopy(text));
  return {words, nums, prose, text};
}

function plainCopy(raw) {
  const text = raw.replace(/[\u3002.!\uff01]$/,'');
  const quote = text.match(/^(.+?)\s*(?:\u8bf4|\u8868\u793a|said|says)\s*[:\uff1a]\s*(.+)$/i);
  if (quote) return quote.slice(1);
  const steps = text.match(/^(?:To\s+)?(.+?)(?:\u5206\u4e09\u6b65|\u7684\u6b65\u9aa4)?\s*[,\uff0c:\uff1a]\s*(?:\u5148|first )(.+?)[,\uff0c]\s*(?:\u518d|then )(.+?)[,\uff0c]\s*(?:\u6700\u540e|finally )(.+)$/i);
  if (steps) return steps.slice(1).map(s=>s.trim());
  const check = text.match(/^(?:\u9010\u9879\u786e\u8ba4|\u9010\u9879\u6838\u5bf9|(?:\u9010\u9879)?\u6253\u52fe(?:\u786e\u8ba4)?|check off|tick off)\s*[:\uff1a]?\s*(.+)$/i);
  if (check) return check[1].split(/\s*[,\uff0c\u3001]\s*|\s+and\s+|\u4ee5\u53ca/i);
  const pair = text.match(/^(?:\u5bf9\u6bd4|\u6bd4\u8f83|compare )(.+?)[:\uff1a]\s*(.+?)\s*\d+(?:\.\d+)?\s*([\p{L}]+?)\s*(?:[,\uff0c\u3001]|versus|vs\.?)\s*(.+?)\s*\d+(?:\.\d+)?\s*\3$/iu);
  if (pair) return [pair[1],pair[3],pair[2],pair[4]];
  return [];
}

export function bind(shape, input) {
  const {words, nums} = input;
  const [labels, measures=''] = shape.split('|');
  const params = {};
  let w = 0, n = 0;
  // :N joins a fixed-size vector, :* consumes the remaining observations.
  function take(spec, source, index) {
    const [field, size] = spec.split(':');
    const count = size === '*' ? source.length-index : Number(size ?? 1);
    if (count < 1 || index + count > source.length) {
      params[field] = undefined;
    } else {
      params[field] = source.slice(index, index+count).join(',');
    }
    return index + count;
  }
  for (const spec of labels.split(' ').filter(Boolean)) w = take(spec, words, w);
  for (const spec of measures.split(' ').filter(Boolean)) n = take(spec, nums, n);
  if (w < words.length || n < nums.length) params.unassigned = true;
  return params;
}

export function transform(key, p, {words, nums, text}) {
  const require = (ok, msg) => { if (!ok) throw Error(msg); };
  switch (key) {
    case 'ChapterMarker-1': case 'ChapterMarker-2': case 'ChapterMarker-3':
      p.variant = Number(key.at(-1)); break;
    case 'StarGain':
      p.star = /stars?\b|\u661f\u6807|\u83b7\u661f|\u6536\u85cf/i.test(text) ? 1 : 0;
      p.prefix = text.match(/[$¥€£]/)?.[0] ?? '';
      p.unit ??= text.includes('%') ? '%' : ''; break;
    case 'GitHubTrendOpening': {
      require(words.length === nums.length+2 && nums.length >= 2,'Need matching names and counts');
      p.rows = nums.map((v,i)=>words[i+2]+'\t'+v).join('\n');
      p.ascending = /\u5347\u5e8f|\u4ece\u4f4e\u5230\u9ad8|ascending|lowest first/i.test(text) ? 1 : 0;
      p.note = '';
      delete p.unassigned;
      break;
    }
    case 'AreaLayers': case 'CapRace': case 'ColumnArc': case 'LedgerReveal': case 'LedgerRelay':
      // The final fixed-size row must be complete, not padded.
      require(!p.unassigned,'Unexpected extra row or value'); break;
    case 'Orbit': case 'ShareRing': case 'AllocationShift': {
      const total = nums.reduce((a,b)=>a+Number(b),0);
      require(nums.length === 3 && total === 100 && nums.every(n=>Number(n)>0 && Number.isInteger(+n)),
        'Need three positive integer shares totalling 100%');
      require(new Set([p.one,p.two,p.three]).size === 3,'Need distinct categories');
      delete p.third;
      if (key !== 'AllocationShift') {
        const index = [p.one,p.two,p.three].indexOf(p.focus);
        require(index >= 0 && p.focus, 'Name the category to highlight');
        p.pick = index + (key === 'Orbit' ? 0 : 1);
        delete p.focus;
      }
      break;
    }
    case 'CrowdLedger':
      require(+p.a + +p.b + +p.count === 10,'Groups must total ten');
      delete p.count; break;
    case 'RankReveal':
      require(+p.x > +p.y && +p.y > +p.z,'List three descending scores'); break;
    case 'KeywordCaption': case 'KeywordReveal': case 'ChapterWindow':
      if (p.lead && /^[a-z]/i.test(p.keyword) && /[a-z]$/i.test(p.lead)) p.lead += ' ';
      break;
    case 'OneChange': p.context = 1; p.explain = 1; break;
    case 'AgentGrid': {
      const side = Math.sqrt(Number(p.count));
      require(Number.isInteger(side), 'Need a square group count');
      p.side = side; delete p.count; break;
    }
    case 'InterviewHook':
      if (/said|says|\u8bf4\u9053|\u8bf4[:\uff1a]|\u8868\u793a/i.test(text) && !/\u8bf4\u8bdd\u8005/.test(text)) {
        [p.speaker,p.title] = words;
      }
      break;
  }
  return p;
}
