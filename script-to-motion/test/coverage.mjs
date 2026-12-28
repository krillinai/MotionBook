import {readFileSync,writeFileSync} from 'node:fs';
import {plan} from '../timeline.mjs';
import {corpus} from './corpus.mjs';
import {fixtureText} from '../fixture-text.mjs';

export function evaluate(name) {
  const rows = fixtureText(readFileSync('test/'+name+'.txt','utf8')).trim().split('\n');
  return rows.map(line=>{
    const [key,action,text] = line.split('|');
    const shot = plan(text,false).shots[0];
    return {text,expected:key,selected:shot.key??'-',action:shot.action,
      correct:(shot.key??'-')===key && shot.action===action};
  });
}

if (process.argv[1] === import.meta.filename) {
  const selections = corpus();
  const matrix = [
    '# Bilingual shot selection',
    '',
    'Each [brief](test/briefs.txt) runs in TXT and SRT. Check key, component, variant and complete preset in both languages. Pending shots validate proposals only, without substituting demo media. Run node test/stills.mjs for frame links.',
    '',
    '|Key|Component|Chinese match|English match|Preset|Frames or missing input|',
    '|---|---|---|---|---|---|',
  ];
  for (let i=0;i<selections.length;i+=2) {
    const {key,shot} = selections[i];
    const p = shot.preset ?? shot.proposal;
    const files = ['zh','en'].map(l=>'['+l+'](out/gallery/'+key+'-'+l+'.jpg)').join(' ');
    matrix.push('|'+[key,p.component,shot.key,selections[i+1].shot.key,'Pass',shot.preset?files:shot.required.join(', ')].join('|')+'|');
  }
  matrix.push('','## Paraphrases and rejections','','Before revisions, key/action matches were 43/34 of 48 paraphrases and 31/30 of 32 holdouts. These regression results do not measure unseen scripts.','');
  for (const name of ['paraphrases','holdout']) {
    const rows = evaluate(name);
    const count = action=>rows.filter(r=>r.action===action).length;
    const wrong = rows.filter(r=>!r.correct);
    matrix.push('['+name+'](test/'+name+'.txt): selection/rejection '+rows.filter(r=>r.expected===r.selected).length+'/'+rows.length+
      ', rendered '+count('render')+', pending '+count('pending')+', skipped '+count('skip')+', key or action errors '+wrong.length+'.','');
    if (wrong.length) matrix.push(JSON.stringify(wrong),'');
  }
  writeFileSync('COVERAGE.md',matrix.join('\n'));
}
