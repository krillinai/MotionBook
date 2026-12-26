import assert from 'node:assert/strict';
import {catalog,initial,motionMeta,studioCatalog,validate} from '../catalog';
import {componentCards,findComponents} from '../discovery';
import {suggestMotion} from '../recommend';
import {entries,collections,categories,matchesCategory} from '../website/library';
import {defaults,snippet} from '../website/preset';
import {formats,reflows,type Format} from '../src/studies';

const retired=["FocusSequence","ProjectRoundup","SourceNote","InterviewCut","StabilityTest","SkydiveEmailQuestion","SkydiveReplyReveal","MoveToGrid","DocumentOpen","FundingPartition","EquityIssue","Pointer","AgentReroute","SkydiveTaskFlow","SkydiveInterfaceDemo","GitHubRepoEvidence","PaperStack","BootRace","ChipFlyover","SiliconStory","GovernanceBridge"];
for (const id of retired) {
  assert.ok(!studioCatalog.some(s=>s.id===id),id);
  assert.ok(!Object.hasOwn(motionMeta,id),id);
  assert.ok(!entries.some(e=>e.key===id||e.id===id||e.family===id),id);
  assert.ok(!findComponents(catalog,new Map(),id,'All').some(s=>s.id===id));
  assert.notEqual(suggestMotion(id,new Map(),true).component,id);
  assert.throws(()=>validate({...initial(catalog[0]),component:id}));
}
assert.ok(!suggestMotion('Cup Stability').component);
assert.equal(suggestMotion('approval request').component,'PhoneApproval');
assert.equal(suggestMotion('exploded view',new Map(),true).component,'ChipExplode');
const independent = [
  'PhoneApproval','ChipExplode','KeywordCaption','FactorDeck','TokenPrice','ShareRing',
  'AllocationShift','TokenSteps','GitHubStarDifference','CardMerge','EvidenceBoundary',
  'LogoGroups','RegionLift','RenaissanceTurn','KeywordReveal','StarGain','ChapterMarker-3','ChapterMarker-2',
];
const grouped = {
  'ChapterMarker-1':'Folio',Aftertype:'Typeset',Signal:'Relief',Aperture:'Traverse',
  Focus:'RegionLift',EvidenceDates:'EvidenceBoundary',InterviewHook:'RenaissanceTurn',
  RecordFocus:'ListExpand',HorizonRuler:'HorizonSteps',WindowStack:'MediaWall',RequestFork:'RouteDetour',
  ChapterWindow:'Typeset',ScreenshotSpot:'RegionLift',
};
for (const key of independent) assert.equal(entries.find(e=>e.key===key)?.family,key,key);
for (const [key,parent] of Object.entries(grouped)) assert.equal(entries.find(e=>e.key===key)?.family,parent,key);
assert.equal(new Set(entries.map(e=>e.family)).size,70);
const {Signature:featured,Essentials,Library,All}=collections;
for (const item of All) {
  assert(categories.some(c=>c!=='All'&&matchesCategory(item.key,c)), 'Missing gallery category: '+item.key);
}
assert.deepEqual([featured.length,Essentials.length,Library.length],[5,48,43]);
assert.deepEqual(All.map(e=>e.key).sort(),entries.map(e=>e.key).sort(),'Each style must appear in exactly one tier');
for (const variant of [1,2,3]) {
  const chapter=studioCatalog.find(s=>s.id==='ChapterMarker')!;
  assert.equal(defaults(chapter,'ChapterMarker-'+variant).params.variant,variant);
}
const chip=initial(studioCatalog.find(s=>s.id==='ChipExplode')!);
Object.assign(chip.params,{layers:5,label:'OLED',detail:'DISPLAY'});
assert.equal(validate(chip).id,'ChipExplode');
assert.throws(()=>validate({...chip,params:{...chip.params,layers:2}}));
const phone=initial(studioCatalog.find(s=>s.id==='PhoneApproval')!);
Object.assign(phone.params,{brand:'Studio',question:'Share draft?',reply:'Share',result:'Draft shared'});
assert.equal(validate(phone).id,'PhoneApproval');
assert.equal(new Set(entries.map(e=>e.key)).size,entries.length);
for(const item of entries){
  assert.ok(entries.some(e=>e.key===item.family&&e.key===e.family),item.key);
  const spec=studioCatalog.find(s=>s.id===item.id)!;
  assert.equal(validate(defaults(spec,item.key)).id,item.id);
  assert.ok(reflows(item.id),item.key);
  for(const format of Object.keys(formats) as Format[]){
    const preset={...defaults(spec,item.key),format};
    assert.equal(validate(JSON.parse(JSON.stringify(preset))).id,item.id);
    const [width,height]=formats[format];
    assert.ok(snippet(preset,spec.seconds,30).includes(`width={${width}} height={${height}}`),item.key);
  }
}
assert.equal(new Set(featured.map(e=>e.key)).size,featured.length);
assert.deepEqual(new Set(entries.map(e=>e.id)),new Set(studioCatalog.map(s=>s.id)));
console.log('Admission:',catalog.length,'core IDs,',componentCards(catalog,new Map(),'','All').length,'core cards,',entries.length,'styles,',new Set(entries.map(e=>e.family)).size,'website families,',featured.length,'featured.');
