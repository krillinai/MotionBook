import {strToU8, zipSync} from 'fflate';
import type {Preset} from '../catalog';
import license from '../LICENSE?raw';
import threeLicense from '../packages/remotion/dist/THREE-LICENSE.txt?raw';
import pkg from '../packages/remotion/package.json';
import {devDependencies} from '../package.json';
import archive from '../packages/remotion/dist/project.txt?raw';
import {projectReadme} from './zh-CN.json';

const entry = `import React from 'react';
import {registerRoot} from 'remotion';
import {MotionBookScene, readPreset} from '@krillinai/motionbook-remotion';
import settings from './preset.json';

const preset = readPreset(settings);

function Root() {
  return <MotionBookScene preset={preset} />;
}

registerRoot(Root);
`;

export function projectZip(preset: Preset) {
  const {component} = preset;
  if (!pkg.motionIds.includes(component)) throw Error('Unsupported project');
  const bytes = Uint8Array.from(atob(archive), c => c.charCodeAt(0));

  // The user's text only enters a JSON data file. Paths and scripts are fixed.
  const manifest = {
    name: 'motionbook-project',
    version: '1.0.0',
    private: true,
    scripts: {
      start: 'remotion studio src/index.tsx',
      check: 'tsc --noEmit',
      render: 'remotion render src/index.tsx ' + component + ' out/video.mp4 --muted',
    },
    dependencies: {...pkg.peerDependencies, [pkg.name]: 'file:./motionbook.tgz'},
    devDependencies: {
      '@remotion/cli': pkg.peerDependencies.remotion,
      typescript: devDependencies.typescript,
      '@types/react': devDependencies['@types/react'],
      '@types/react-dom': devDependencies['@types/react-dom'],
    },
  };
  const json = (value: unknown) => strToU8(JSON.stringify(value, null, 2) + '\n');
  const files = zipSync({
    'package.json': json(manifest),
    'motionbook.tgz': [bytes, {level: 0}],
    'src/index.tsx': strToU8(entry),
    'src/preset.json': json(preset),
    'tsconfig.json': json({
      compilerOptions: {
        target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx',
        strict: true, skipLibCheck: true, resolveJsonModule: true, noEmit: true,
      },
      include: ['src'],
    }),
    'README.md': strToU8(projectReadme),
    'LICENSE': strToU8(license),
    'THREE-LICENSE.txt': strToU8(threeLicense),
  });
  return new Blob([files.slice()], {type:'application/zip'});
}
