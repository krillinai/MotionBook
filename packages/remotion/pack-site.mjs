import {execFileSync} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

// Build the same tarball as the local CLI, then inline it in the lazy project
// chunk. Its URL changes with the artwork, even without a package version bump.
const temp = await mkdtemp(join(tmpdir(), 'motionbook-package-'));
try {
  const name = execFileSync(process.execPath, [
    process.env.npm_execpath, 'pack', './packages/remotion', '--silent', '--pack-destination', temp,
  ], {encoding: 'utf8'}).trim();
  const archive = await readFile(join(temp, name), 'base64');
  await writeFile('packages/remotion/dist/project.txt', archive);
} finally {
  await rm(temp, {recursive: true, force: true});
}
