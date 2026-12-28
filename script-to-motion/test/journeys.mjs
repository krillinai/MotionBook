import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const out = process.argv[2] ?? 'out/journeys';
const run = (...args)=>execFileSync(process.execPath,['cli.mjs',...args],{stdio:'inherit'});
for (const lang of ['zh','en']) {
  run('plan','examples/journey-'+lang+'.srt',out+'/'+lang+'.json');
  run('render',out+'/'+lang+'.json',out+'/'+lang);
}
run('edit',out+'/zh.json',out+'/edit.json','--skip','004','--replace','001=examples/journey-edit.json');
run('render',out+'/edit.json',out+'/edit');
execFileSync(process.execPath,['test/verify.mjs',resolve(out),'journeys'],{stdio:'inherit'});
