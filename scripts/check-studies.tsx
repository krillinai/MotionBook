import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {formats, studies, studyPreset, type Format} from '../src/studies';
import {StudyArt} from '../src/StudyArt';
import {validate} from '../catalog';
import {readLink, snippet} from '../website/preset';

for (const study of studies) {
  for (const format of Object.keys(formats) as Format[]) {
    const preset = {...studyPreset(study), format};
    const spec = validate(preset);
    const encoded = encodeURIComponent(JSON.stringify(preset));
    assert.deepEqual(readLink(spec, spec.id, encoded).preset, preset);
    const [width,height] = formats[format];
    assert.ok(snippet(preset,spec.seconds,30).includes(`width={${width}} height={${height}}`));
    const render = (progress:number) => renderToStaticMarkup(<StudyArt preset={preset} progress={progress}/>);
    const middle = render(.38);
    const end = render(1);
    assert.doesNotMatch(middle+end, /NaN|Infinity|undefined/);
    assert.notEqual(middle,end,`${study.id} ${format} should move`);
    assert.ok(end.includes(`viewBox="0 0 1000 ${1000*height/width}"`));
    if (study.id==='Rise') assert.match(end,/98\.6/);
    if (study.id==='Folio') assert.match(end,/New perspectives/);
    if (study.id==='Orbit') {
      assert.match(end,/52%/);
      assert.throws(()=>validate({...preset,params:{...preset.params,a:80,b:39}}),/third share/);
    }
  }
}
console.log(`Validated ${studies.length} studies in three formats, including preset round trips and frame renders.`);
