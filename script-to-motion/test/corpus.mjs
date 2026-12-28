import {readFileSync} from 'node:fs';
import {fixtureText} from '../fixture-text.mjs';
import {plan} from '../timeline.mjs';
import {readPreset,describeMotion,listMotions} from '../.build/library.mjs';
import assert from 'node:assert/strict';

export function corpus() {
  const data = fixtureText(readFileSync('test/briefs.txt','utf8')).trim().split('\n').map(line=>line.split('|'));
  assert.deepEqual(data.map(([k])=>k).sort(), listMotions().map(m=>m.key).sort());
  return data.flatMap(([key,...sentences])=>sentences.map((text,i)=>{
    const spec = describeMotion(key);
    for (const label of [key,spec.component,spec.name,spec.zh])
      assert.ok(!text.toLowerCase().includes(label.toLowerCase()),'Remove gallery name: '+label+' in '+text);
    const lang = i ? 'en' : 'zh';
    const plain = plan(text,false);
    assert.equal(plain.shots.length,1,text);
    const shot = plain.shots[0];
    const srt = plan('1\n00:00:00,300 --> 00:00:05,000\n'+text,true).shots[0];
    for (const result of [shot,srt]) {
      assert.equal(result.key,key,text);
      assert.equal(result.action,spec.media==='demo'?'pending':'render',text);
      const p = readPreset(result.preset ?? result.proposal);
      assert.equal(p.component,spec.component);
      if (key.startsWith('ChapterMarker')) assert.equal(p.params.variant,+key.at(-1));
      assert.notDeepEqual(p.params,spec.preset.params,text);
      if (!result.preset) assert.ok(result.required.length);
    }
    return {lang,key,text,shot,frame:spec.posterFrame};
  }));
}
