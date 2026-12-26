import {execSync} from 'node:child_process';
import {copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

function pack(source, output) {
  // prepack rebuilds dist. Keep the checkout and any running playground untouched.
  const cwd = mkdtempSync(join(tmpdir(), 'motionbook-build-'));
  try {
    // Preset defaults import editor helpers as well as the gallery data.
    const inputs = dir => readdirSync(join(source, dir))
      .filter(name => /\.(tsx?|json)$/.test(name) && name !== 'gallery.json')
      .map(name => join(dir, name));
    for (const file of ['LICENSE', 'src', 'packages/remotion', ...inputs('.'), ...inputs('website')]) {
      cpSync(join(source, file), join(cwd, file), {
        recursive: true, filter: path => !/[/\\](node_modules|dist)$/.test(path),
      });
    }
    execSync('npm ci --include=dev --no-audit --no-fund', {cwd, stdio: 'inherit'});
    execSync('npm pack ./packages/remotion --silent', {cwd, stdio: 'inherit'});
    const archive = readdirSync(cwd).find(name => name.endsWith('.tgz'));
    copyFileSync(join(cwd, archive), output);
  } finally {
    rmSync(cwd, {recursive: true, force: true});
  }
}

function prepare([directory, input, ...extra]) {
  if (!directory || extra.length) throw Error('Usage: node prepare.mjs <new-host> [MotionBook-checkout|motionbook.tgz]');
  const source = input ? resolve(input) : fileURLToPath(new URL('../../../', import.meta.url));
  const archive = source.endsWith('.tgz');
  if (!existsSync(archive ? source : join(source, 'packages/remotion/build.mjs'))) {
    throw Error('Supply a MotionBook source checkout or the motionbook.tgz from a Remotion project ZIP.');
  }
  const host = resolve(directory);
  if (existsSync(host)) throw Error('Choose a new host directory. Existing projects are not modified.');
  mkdirSync(host);
  const output = join(host, 'motionbook.tgz');
  if (archive) copyFileSync(source, output);
  else pack(source, output);

  const manifest = {
    name: 'motionbook-host', private: true,
    dependencies: {
      '@krillinai/motionbook-remotion': 'file:./motionbook.tgz',
      react: '19.2.4', 'react-dom': '19.2.4', remotion: '4.0.515',
    },
    devDependencies: {
      '@remotion/cli': '4.0.515', typescript: '5.9.3',
      '@types/react': '19.2.17', '@types/react-dom': '19.2.7',
    },
  };
  writeFileSync(join(host, 'package.json'), JSON.stringify(manifest, null, 2) + '\n', {flag: 'wx'});
  execSync('npm install --include=dev --no-audit --no-fund', {cwd: host, stdio: 'inherit'});
  console.log('Ready:', host);
}

try {
  prepare(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
