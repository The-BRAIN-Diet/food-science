import {createHash, randomUUID} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {deserialize, serialize} from 'node:v8';
import matter from 'gray-matter';

const format = 1;
const sha256 = value => createHash('sha256').update(value).digest('hex');

function filesUnder(dir, include) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return filesUnder(file, include);
    return entry.isFile() && include(file) ? [file] : [];
  });
}

/** Scope joins use authored records, while publication checks still inspect current sources. */
function dependencies(root) {
  const relative = dir => path.join(root, dir);
  const documents = filesUnder(relative('docs'), file => /\.mdx?$/.test(file));
  const sources = [
    relative('package-lock.json'),
    relative('system/food-target-research.json'),
    ...filesUnder(relative('registry'), file => /\.json$/.test(file)),
    ...['scripts/lib', 'src/lib', 'src/data'].flatMap(dir =>
      filesUnder(relative(dir), file => /\.(?:mjs|cjs|js|ts)$/.test(file))),
  ];

  const hash = createHash('sha256');
  for (const file of [...documents, ...sources].sort()) {
    const bytes = fs.readFileSync(file);
    const input = /\.mdx?$/.test(file)
      ? JSON.stringify(matter(bytes.toString('utf8')).data)
      : bytes;
    hash.update(JSON.stringify([path.relative(root, file), sha256(input)]));
  }
  return hash.digest('hex');
}

function readArtifact(file, expected) {
  try {
    const blob = fs.readFileSync(file);
    const headerEnd = blob.indexOf(10);
    if (headerEnd < 0) return null;
    const manifest = JSON.parse(blob.subarray(0, headerEnd).toString('utf8'));
    const bytes = blob.subarray(headerEnd + 1);
    if (manifest.version !== format || manifest.dependencies !== expected ||
        manifest.content !== sha256(bytes)) return null;
    return deserialize(bytes);
  } catch (error) {
    if (error.code === 'ENOENT' || error instanceof SyntaxError) return null;
    throw error;
  }
}

export function reuseInputMappingArtifact(root, options, generate) {
  const start = performance.now();
  const report = event => {
    if (process.env.BRAIN_BUILD_PROFILE === '1') {
      console.log('[scope artifact]', JSON.stringify({
        scope: options.brs, event, milliseconds: Math.round(performance.now() - start),
      }));
    }
  };
  const inputs = dependencies(root);
  const runtime = process.versions.v8;
  const key = sha256(JSON.stringify([format, runtime, options]));
  const dir = path.join(root, 'node_modules/.cache/brain-input-mappings');
  const file = path.join(dir, key + '.artifact');
  const old = readArtifact(file, inputs);
  if (old) {
    // The historical selector uses the current source mtime in development.
    old.source_revision = Math.max(0, ...old.source_records.map(record =>
      fs.statSync(path.join(root, record), {throwIfNoEntry: false})?.mtimeMs ?? 0));
    report('reused');
    return old;
  }

  const result = generate();
  if (dependencies(root) !== inputs) {
    throw new Error('Scientific inputs changed while generating the mapping artifact.');
  }
  const bytes = serialize({...result, source_revision: 0});
  const manifest = {version: format, dependencies: inputs, content: sha256(bytes)};
  fs.mkdirSync(dir, {recursive: true});
  const temp = file + '.' + randomUUID();
  try {
    fs.writeFileSync(temp, Buffer.concat([Buffer.from(JSON.stringify(manifest) + '\n'), bytes]));
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, {force: true});
  }
  report('generated');
  return result;
}
