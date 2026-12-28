import {build} from 'esbuild';

// Same entry point as motionbook add; never write to packages/remotion/dist.
await build({
  stdin: {
    contents: `export * from '../packages/remotion/index.tsx';
      export {Composition, studioCatalog, fps} from '../catalog';`,
    resolveDir: import.meta.dirname,
  },
  bundle: true,
  packages: 'external',
  format: 'esm',
  jsx: 'automatic',
  outfile: '.build/library.mjs',
});
