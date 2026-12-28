import {execFileSync} from 'node:child_process';
import {readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {checked} from '../timeline.mjs';

function probe(file, frames) {
  const {streams} = JSON.parse(execFileSync('ffprobe', ['-v','error','-show_streams','-of','json',file]));
  assert.equal(streams.length, 1);
  const {codec_name,width,height,r_frame_rate,nb_frames,duration} = streams[0];
  assert.deepEqual([codec_name,width,height,r_frame_rate,+nb_frames], ['h264',1920,1080,'30/1',frames], file);
  assert.ok(Math.abs(Number(duration) - frames/30) < 0.00001);
}

// Decode thumbnails, including the first and last frames around edits.
function pixels(file) {
  const size = 96 * 54 * 3;
  const data = execFileSync('ffmpeg', ['-v','error','-i',file,'-vf','scale=96:54','-f','rawvideo','-pix_fmt','rgb24','-'],
    {maxBuffer: 32*1024*1024});
  return i => data.subarray(i*size,(i+1)*size);
}
function diff(a,b) {
  assert.ok(a.length && a.length === b.length);
  return a.reduce((sum,v,i) => sum + Math.abs(v - b[i]),0)/a.length;
}

const journeys = process.argv[3] === 'journeys';
const versions = journeys ? [['zh',453],['en',453],['edit',453]]
  : [['zh',504],['revised',504],['en',831],['rank',273],['rank-edit',273]];
for (const [version,total] of versions) {
  const dir = (process.argv[2] ?? 'out') + '/' + version + '/';
  const {shots,frames} = JSON.parse(readFileSync(dir+'manifest.json'));
  assert.equal(frames,total);
  if (journeys) {
    assert.deepEqual(shots.map(s=>[s.start,s.stop]),[[6,72],[72,153],[150,234],[243,342],[342,432],[432,453]]);
    assert.equal(shots[0].preset.params.variant,{zh:3,en:2,edit:1}[version]);
    assert.equal(shots[5].action,'pending');
    if (version==='edit') {
      assert.equal(shots[3].action,'skip');
      assert.ok([1,2,4].every(i=>shots[i].reused));
    }
  }
  if (version.startsWith('rank')) {
    assert.deepEqual(shots.map(s=>[s.start,s.stop]), [[12,147],[153,273]]);
    assert.equal(shots[0].preset.params.showResult, version === 'rank' ? 1 : 0);
    if (version === 'rank-edit') assert.equal(shots[1].reused,true);
  }
  probe(dir+'demo.mp4',total);
  const demo = pixels(dir+'demo.mp4');
  const black = Buffer.alloc(96*54*3);
  const expected = Array(total).fill(black);
  for (const shot of shots) {
    if (!shot.file) {
      assert.ok(!existsSync(dir+'clips/'+shot.id+'.mp4'));
      continue;
    }
    assert.deepEqual(checked(JSON.parse(readFileSync(dir+shot.json))),shot.preset);
    probe(dir+shot.file,shot.frames);
    const clip = pixels(dir+shot.file);
    assert.ok(diff(clip(1),clip(Math.floor(shot.frames/2))) > 0.5, shot.file+' static');
    for (let i=shot.start; i<shot.stop; i++) {
      const frame = clip(i-shot.start);
      expected[i] = frame;
      if (shot.preset.component === 'ChipExplode') {
        // The left-hand HBM label is fixed while the stack separates on the right.
        const row = 96*3;
        const label = frame.subarray(18*row,26*row);
        const reference = clip(Math.floor(shot.frames/2)).subarray(18*row,26*row);
        for (let y=0; y<8; y++) {
          assert.ok(diff(label.subarray(y*row,y*row+90),reference.subarray(y*row,y*row+90)) < 4,
            version + ' HBM label mismatch at ' + i);
        }
      }
    }
  }
  if (version === 'revised') {
    assert.equal(shots[2].preset.component,'Relief');
    assert.equal(shots[4].action,'skip');
    assert.ok([0,1,3,5].every(i => shots[i].reused));
  }
  const errors = expected.map((ref,i) => diff(demo(i),ref));
  const worst = Math.max(...errors);
  assert.ok(worst < 4, version+' mismatch at frame '+errors.indexOf(worst)+': '+worst);
  console.log(version, total, 'frames;', shots.filter(s => s.file).length, 'clips; max frame MAE', worst.toFixed(2));
}
