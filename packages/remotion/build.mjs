import {copyFile, readFile, writeFile} from 'node:fs/promises';
import {build} from 'vite';
import ts from 'typescript';
import {tsImport} from 'tsx/esm/api';

const {studioCatalog} = await tsImport('../../catalog.tsx', import.meta.url);
const {motionIds} = JSON.parse(await readFile('package.json', 'utf8'));
if (JSON.stringify(motionIds) !== JSON.stringify(studioCatalog.map(s => s.id))) {
  throw Error('Sync package.json motionIds with studioCatalog before packing.');
}
// Derive the discriminated union from the same fields validate() checks.
const variants = studioCatalog.map(({id, fields}) => {
  const params = Object.entries(fields).map(([key, f]) => {
    const type = f.options || (f.min === 0 && f.max === 1 && !f.decimals)
      ? Array.from({length: f.max - f.min + 1}, (_, i) => i + f.min).join(' | ')
      : typeof f.value;
    return JSON.stringify(key) + ': ' + type;
  });
  return '  | {component: ' + JSON.stringify(id) + '; params: {' + params.join('; ') + '}}';
});

// Use the checkout's pinned build tools and original artwork. Consumer projects
// receive an ESM bundle with their own React and Remotion instances.
const entry = 'index.tsx';
const types = ts.transpileDeclaration(await readFile(entry, 'utf8'), {
  fileName: entry,
  compilerOptions: {jsx: ts.JsxEmit.ReactJSX, isolatedDeclarations: true},
});
if (types.diagnostics?.length) {
  throw Error(types.diagnostics.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
}
await build({
  configFile: false,
  esbuild: {charset: 'ascii'},
  publicDir: false,
  logLevel: 'warn',
  build: {
    lib: {entry, formats: ['es'], fileName: () => 'index.js'},
    rollupOptions: {external: [/^react($|\/)/, /^three($|\/)/, 'remotion']},
  },
});
await writeFile('dist/motions.d.ts', 'export type CatalogPreset =\n' + variants.join('\n') + ';\n');
await writeFile('dist/index.d.ts', types.outputText.replace('./dist/motions', './motions'));
await copyFile('../../LICENSE', 'dist/LICENSE');
await copyFile('../../node_modules/three/LICENSE', 'dist/THREE-LICENSE.txt');
