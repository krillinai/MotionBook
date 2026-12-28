import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {plan, timeline} from '../timeline.mjs';
import {match} from '../match.mjs';
import * as library from '../.build/library.mjs';

const fixture = name => readFileSync('examples/' + name, 'utf8');
const zh = plan(fixture('zh.srt'), true);
const en = plan(fixture('en.txt'), false);

test('Skill 2.0: extract four pairs without sorting; reject ties and missing rows',
  {skip: !library.describeMotion}, () => {
    const shots = timeline(plan(fixture('rank.srt'), true));
    assert.deepEqual(shots.map(s => [s.start,s.stop]), [[12,147],[153,273]]);
    for (const {text,preset} of shots) {
      assert.equal(preset.component, 'RankShift');
      assert.equal(preset.params.before,'32,41,29,25');
      assert.equal(preset.params.after,'46,31,38,27');
      assert.equal(match(text.replace('46','31')).action, 'pending');
      assert.equal(match(text.slice(0,-6)).action, 'pending');
    }
  });

test('Bilingual scripts use six real presets, never illustrative media', () => {
  for (const script of [zh, en]) {
    const shots = timeline(script);
    assert.deepEqual(shots.map(s => s.preset?.component), ['Rise','ChipExplode','Folio','Orbit','Traverse','Relief',undefined]);
    assert.deepEqual(shots[0].preset.params, {label: script === zh ? '\u5b8c\u6210\u7387' : 'Completion', value: 87.5, unit: '%', roll: 1550});
    assert.deepEqual(shots[1].preset.params, {label: 'HBM', layers: 7, showNotes: 0, detail: 'HBM'});
    assert.equal(shots[2].preset.params.rank, 2);
    assert.equal(shots[3].preset.params.pick, 1);
    assert.equal(shots[6].action, 'pending');
    assert.equal(shots[6].preset, null);
  }
  assert.equal(match('\u4e03\u5c42 HBM').preset.params.layers, 7);
  assert.equal(timeline(en).at(-1).stop, 831);
});

test('SRT retains multiline copy, gaps and overlaps without drift', () => {
  const shots = timeline(plan('\uFEFF' + fixture('zh.srt').replaceAll('\n','\r\n'), true));
  assert.equal(shots[1].text, '\u4e03\u5c42\nHBM');
  assert.deepEqual(shots.map(s => s.frames), [72,108,63,90,60,81,24]);
  assert.equal(shots[1].gap, 9);
  assert.equal(shots[2].overlap, 9);
  assert.equal(shots.at(-1).stop, 504);
  const thirds = timeline(plan('00:00:00.000 --> 00:00:00.333\nA\n\n00:00:00.333 --> 00:00:00.666\nB\n\n00:00:00.666 --> 00:00:01.000\nC', true));
  assert.deepEqual(thirds.map(s => s.frames), [10,10,10]);
});

test('Reject malformed, reversed, empty, sub-frame and unseparated cues', () => {
  for (const raw of ['', fixture('bad.srt'), 'bad --> bad\nx', '00:00:02,000 --> 00:00:01,000\nx',
    '00:00:02,000 --> 00:00:03,000', '00:00:00,000 --> 00:00:00,001\nx',
    '00:00:00,000 --> 00:00:01,000\nx\n2\n00:00:01,000 --> 00:00:02,000\ny']) {
    assert.throws(() => plan(raw, true));
  }
});

test('Never substitute demo facts for incomplete or invalid claims', () => {
  for (const t of ['No visual here', 'Show a screenshot', 'HBM', '\u4e03\u5c42', '12 HBM layers',
    'Chapter 8 of 5: Start', 'A 40%, B 40%, C 40%, highlight A', 'A 50%, B 25%, C 25%',
    'A 25%, B 25%, C 25%, D 25%, highlight A', 'Completion reached -10%', '\u5b8c\u6210\u7387\u8fbe\u523087.555%']) {
    assert.equal(match(t).action, 'pending', t);
  }
});

test('Reject invalid edits before rendering', () => {
  for (const edit of [{id:'../'}, {action:'maybe'}, {startMs:-1}, {endMs:1},
    {preset:'Rise'}, {preset:{...zh.shots[0].preset, params:{}}}, {preset:{...zh.shots[0].preset, speed:4}}]) {
    const copy = structuredClone(zh);
    Object.assign(copy.shots[0], edit);
    assert.throws(() => timeline(copy), /Shot 1/);
  }
});
