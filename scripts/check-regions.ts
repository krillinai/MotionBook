import assert from 'node:assert/strict';
import {studioCatalog,validate} from '../catalog';
import {defaults,importPreset,readLink} from '../website/preset';
import {changeRegion,readRegion,regionOf} from '../website/region';

const row={x:5,y:61.77,w:18.81,h:5.21};
const end={x:23.81,y:66.98};
assert.deepEqual(changeRegion(row,'draw',end,row),row);
assert.deepEqual(changeRegion(row,'move',row,{x:-30,y:120}),{...row,x:0,y:94.79});
assert.deepEqual(changeRegion(row,'se',end,{x:150,y:200}),{...row,w:95,h:38.23});
assert.deepEqual(changeRegion(row,'nw',row,end),{x:22.81,y:65.98,w:1,h:1});
assert.deepEqual(readRegion({...row,y:61.770833333333336,w:18.80859375,h:5.208333333333333}),row);
for(const invalid of [{x:-1},{y:99},{x:90},{w:0},{h:NaN},{w:'2'},{extra:1}]){
  assert.throws(()=>readRegion({...row,...invalid}));
}

for(const id of ['RegionLift','Focus','ScreenshotSpot','EvidenceBoundary']){
  const spec=studioCatalog.find(s=>s.id===id)!;
  const base=defaults(spec,id);
  const preset=importPreset(spec,base,row);
  assert.deepEqual(regionOf(preset.params),row);
  for(const format of ['16:9','1:1','9:16'] as const){
    const saved={...preset,format};
    assert.deepEqual(readLink(spec,id,encodeURIComponent(JSON.stringify(saved))).preset.params,saved.params);
    assert.equal(validate(importPreset(spec,base,saved)).id,id);
  }
  assert.throws(()=>importPreset(spec,base,{...preset,component:'Rise'}));
  assert.throws(()=>importPreset(spec,base,{...preset,params:{...preset.params,x:99}}));
  if(id==='Focus'||id==='ScreenshotSpot'){
    const {x,y,w,h,...params}=base.params;
    const legacy={...base,params};
    assert.equal(validate(legacy).id,id);
    assert.deepEqual(importPreset(spec,base,legacy).params,base.params);
  }
}
console.log('Validated region gestures, bounds, legacy settings and three-format preset round trips.');
