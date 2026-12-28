import test from 'node:test';
import assert from 'node:assert/strict';
import {plan} from '../timeline.mjs';
import {match} from '../match.mjs';
import {corpus} from './corpus.mjs';
import {evaluate} from './coverage.mjs';

test('all 99 gallery keys in both languages and both input formats',()=>{
  const rows = corpus();
  assert.equal(rows.length,198);
  assert.equal(rows.filter(r=>r.shot.action==='pending').length,32);
  assert.equal(new Set(rows.map(({shot})=>(shot.preset??shot.proposal).component)).size,97);
});
for (const name of ['paraphrases','holdout']) test(name,()=>{
  assert.deepEqual(evaluate(name).filter(row=>!row.correct),[]);
});
test('carry explicit references only across adjacent metrics; preserve skipped time',()=>{
  const result = plan('\u53c2\u4e0e\u7387\u8fbe\u523040%\n\u968f\u540e\u5347\u81f355%\n\u968f\u540e\u5347\u81f355%',false);
  assert.equal(result.shots[1].preset.params.label,'\u53c2\u4e0e\u7387');
  assert.equal(result.shots[1].preset.params.value,55);
  assert.equal(result.shots[2].action,'skip');
  assert.equal(result.shots[2].endMs,9000);
});
test('require assets, reject ambiguity and incomplete numbers',()=>{
  for(const text of ['\u8ba9“\u6f6e\u6c34”\u7528\u58f0\u6ce2\u6216\u8005\u62d6\u5f71','\u53f0\u8d26“\u56fe\u4e66”\u4ee5“\u672c”\u8ba1','\u7167\u7247\u4e0a\u6709\u58f0\u6ce2“\u4f60\u597d”','\u6709\u4e00\u7b14\u4f63\u91d1']) {
    const shot = match(text);
    assert.equal(shot.action,'pending',text);
    assert.ok(shot.required?.length);
  }
  assert.equal(match('\u53c2\u4e0e\u7387\u8fbe\u523040%',{durationMs:100}).action,'pending');
});
test('extract values in the supplied order, never fill demo facts',()=>{
  assert.deepEqual(match('\u6bd4\u8f83\u901f\u5ea6\uff1a\u5317\u7ebf70\u516c\u91cc\uff0c\u5357\u7ebf85\u516c\u91cc').preset.params,
    {title:'\u901f\u5ea6',unit:'\u516c\u91cc',first:'\u5317\u7ebf',second:'\u5357\u7ebf',a:70,b:85});
  assert.equal(match('\u6bcf\u5929\u80fd\u770b15\u9875\uff0c\u8981\u770b\u5b8c300\u9875\u5f97\u591a\u4e45').preset.params.total,300);
  assert.equal(match('\u6846\u51fa\u622a\u56fe\u4e2d\u7684“\u5408\u8ba1”\uff0c\u533a\u57df12,8,60,30').proposal.params.x,12);
  assert.equal(match('“\u53e5\u5b50”\u540e\u9762\u7559\u4e0b\u4e00\u4e32\u62d6\u5f71').preset.params.title,'\u53e5\u5b50');
});
