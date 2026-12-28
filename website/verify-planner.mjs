// Run against an isolated checkout and its own preview. Playwright is a QA-only dependency.
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdtempSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {fixtureText} from '../script-to-motion/fixture-text.mjs';

const {chromium}=createRequire(resolve('package.json'))('playwright');
const [url,copy]=process.argv.slice(2);
const cwd=realpathSync(resolve(copy,'script-to-motion'));
const dir=mkdtempSync(join(cwd,'.build/web-check-'));
const file=name=>join(dir,name);
console.log(dir);
const rows=fixtureText(readFileSync(join(cwd,'test/briefs.txt'),'utf8')).trim().split(/\r?\n/).map(line=>line.split('|'));
const keys=rows.map(row=>row[0]);
function srt(lines){
  const time=i=>new Date(i*6000).toISOString().slice(11,23).replace('.',',');
  return lines.map((line,i)=>[i+1,time(i)+' --> '+time(i+1),line].join('\n')).join('\n\n');
}
const cases=[
  'Create a pulse for “Echo”','\u7528\u58f0\u6ce2\u6258\u8d77“\u6f6e\u6c50”','Use the terminal',
  'Extract the area “Price” at 10,15,20,25','A sunny morning','pulse ghost “Echo”','Skip',
];
function reference(name,input,ext='srt'){
  const source=file(name+'.'+ext);
  writeFileSync(source,input);
  const path=file(name+'.json');
  execFileSync(process.execPath,['cli.mjs','plan',source,path],{cwd});
  return {name,source,path,value:JSON.parse(readFileSync(path))};
}
const examples=['zh','en'].map((lang,i)=>reference(lang,srt(rows.map(row=>row[i+1]))));
const edge=reference('edge',srt(cases));
const txt=reference('script',cases.slice(0,2).join('\n'),'txt');
const variations=['paraphrases','holdout'].map(name=>{
  const expected=fixtureText(readFileSync(join(cwd,'test',name+'.txt'),'utf8')).trim().split(/\r?\n/).map(line=>line.split('|'));
  const run=reference(name,srt(expected.map(row=>row[2])));
  const misses=run.value.shots.flatMap(({action,key,text},i)=>{
    const [target,state]=expected[i];
    return (key??'-')===target&&action===state?[]:[{target,state,key,action,text}];
  });
  console.log(name,expected.length,misses.length,'differences from expected');
  writeFileSync(file(name+'-differences.json'),JSON.stringify(misses,null,2));
  return run;
});
const failures=[];
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
  for(const mobile of [false,true]){
    const page=await browser.newPage({isMobile:mobile,hasTouch:mobile,
      viewport:mobile?{width:390,height:844}:{width:1440,height:960}});
    page.setDefaultTimeout(8000);
    page.on('pageerror',e=>failures.push(e.message));
    const size=mobile?'mobile':'desktop';
    const el=s=>page.locator(s);
    const labels=el('.cueList small');
    const input=el('.scriptFiles input');
    const screenshot=name=>page.screenshot({path:file(size+'-'+name+'.png')});
    await page.goto(url);
    await input.waitFor({state:'attached'});
    const gallery=await el('.grid.signature .art').evaluateAll(as=>as.map(a=>a.hash.slice(1)));
    assert.deepEqual([...keys].sort(),gallery.sort());
    async function compare(run,readback=false){
      await input.setInputFiles(readback?run.path:run.source);
      await page.waitForFunction(([count,first])=>{
        const lines=document.querySelectorAll('.cueList button');
        return lines.length===count&&lines[0].textContent.includes(first);
      },[run.value.shots.length,run.value.shots[0].text]);
      if(readback)await el('.script p').first().filter({hasText:/Imported shot plan|\u5bfc\u5165\u7684\u914d\u955c\u65b9\u6848/}).waitFor();
      const download=page.waitForEvent('download');
      await el('.scriptFiles button').nth(1).click();
      const path=await (await download).path();
      const actual=JSON.parse(readFileSync(path));
      assert.deepEqual(actual,run.value);
      console.log(size,run.name,readback?'JSON':'automatic',actual.shots.length);
    }
    for(const run of examples){
      if(run.name==='zh')await el('.links .language').click();
      await compare(run);
      const {shots}=run.value;
      const misses=shots.flatMap((s,i)=>s.key===keys[i]?[]:[{expected:keys[i],got:s.key}]);
      const rendered=shots.filter(s=>s.action==='render');
      const pending=shots.filter(s=>s.action==='pending');
      const result={misses,rendered:rendered.length,pending:pending.map(s=>s.key)};
      if(misses.length)failures.push(result);
      console.log(run.name,JSON.stringify(result));
      writeFileSync(file(run.name+'-result.json'),JSON.stringify(result,null,2));
      const names=await labels.allTextContents();
      const variants=keys.flatMap((k,i)=>k.startsWith('ChapterMarker-')?[i]:[]);
      assert.equal(new Set(variants.map(i=>names[i])).size,3);
      for(const [i,s] of shots.entries()){
        if(mobile&&!variants.includes(i)&&i%10)continue;
        await el('.cueList button').nth(i).click();
        if(s.action==='render'){
          const a=el('.reelActions a');
          const hash=new URL(await a.getAttribute('href')).hash;
          assert.equal(hash.split('?')[0],'#'+s.key);
          assert.deepEqual(JSON.parse(decodeURIComponent(hash.split('?')[1])),s.preset);
          if(variants.includes(i)){
            await a.click();
            await el('dialog[open] .editor').waitFor();
            assert.equal(new URL(page.url()).hash,hash);
            await page.keyboard.press('Escape');
          }
        }else{
          assert.equal(await el('.picture .insert,.reelActions a').count(),0);
        }
      }
      await compare(run,true);
      if(run.name==='zh')await el('.links .language').click();
    }
    for(const run of variations)await compare(run);
    await compare(txt);
    await compare(edge);
    const text=await labels.allTextContents();
    assert.match(text[2],/More data/);
    assert.match(text[3],/Source media/);
    assert.match(text[4],/No matching/);
    assert.match(text[5],/Review match/);
    assert.match(text[6],/Skipped/);
    await el('.cueList button').nth(5).click();
    await screenshot('pending');
    await el('.links .language').click();
    await el('.cueList button').nth(1).click();
    await page.waitForFunction(()=>Number(document.querySelector('.reelControls input').value)>210);
    await el('.reelControls button').first().click();
    await screenshot('signal');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
  assert.deepEqual(failures,[]);
}finally{await browser.close()}
