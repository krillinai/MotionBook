import {copyFile, readFile, writeFile} from 'node:fs/promises';
import {build} from 'vite';
import ts from 'typescript';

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
  publicDir: false,
  logLevel: 'warn',
  build: {
    lib: {entry, formats: ['es'], fileName: () => 'index.js'},
    rollupOptions: {external: [/^react($|\/)/, /^three($|\/)/, 'remotion']},
  },
});
await writeFile('dist/index.d.ts', types.outputText);
await copyFile('../../LICENSE', 'dist/LICENSE');
await copyFile('../../node_modules/three/LICENSE', 'dist/THREE-LICENSE.txt');
