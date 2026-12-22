import {createHash, randomUUID} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {deserialize, serialize} from 'node:v8';
import matter from 'gray-matter';

const format = 2;
const sha256 = value => createHash('sha256').update(value).digest('hex');

function filesUnder(dir, include) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return filesUnder(file, include);
    return entry.isFile() && include(file) ? [file] : [];
  });
}

function codeDependencies(root, entries) {
  const seen = new Set();
  function visit(file) {
    if (seen.has(file) || !fs.existsSync(file)) return;
    seen.add(file);
    const code = fs.readFileSync(file, 'utf8');
    for (const match of code.matchAll(/(?:from\s*|import\s*\(\s*)['"](\.[^'"]+)['"]/g)) {
      const resolved = path.resolve(path.dirname(file), match[1]);
      visit(resolved);
    }
  }
  entries.forEach(entry => visit(path.join(root, entry)));
  return [...seen];
}

/** Scope joins use authored records, while publication checks still inspect current sources. */
function dependencies(root) {
  const relative = dir => path.join(root, dir);
  const documents = ['foods', 'substances', 'biological-targets'].flatMap(dir =>
    filesUnder(relative('docs/' + dir), file => /\.mdx?$/.test(file)));
  const sources = [
    relative('package-lock.json'),
    relative('scripts/generate-ranked-food-sources.mjs'),
    relative('system/food-target-research.json'),
    relative('system/reviewed-food-targets.json'),
    relative('system/dietary-input-historical-baseline.json'),
    relative('system/dietary-input-identity-reconciliations.json'),
    relative('system/ranked-food-publication-sources.json'),
    relative('system/ranked-food-source-policy.json'),
    ...filesUnder(relative('system/sec-assessments'), file => /\.json$/.test(file)),
    ...filesUnder(relative('registry'), file => /\.json$/.test(file)),
    ...codeDependencies(root, ['scripts/lib/input-substance-food.mjs',
      'scripts/generate-ranked-food-sources.mjs', 'src/data/nutritionTableMapping.ts']),
  ];

  const hash = createHash('sha256');
  for (const file of [...documents, ...sources].sort()) {
    const bytes = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.from('absent');
    let input = bytes;
    if (path.relative(root, file).startsWith('docs/foods/') && /\.mdx?$/.test(file)) {
      const {data} = matter(bytes.toString('utf8'));
      const {description, food_page_layout, list_image, safety_priority, ...scientific} = data;
      input = JSON.stringify(scientific);
    }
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
    if (manifest?.version !== format || manifest.dependencies !== expected ||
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
  const dir = path.join(root, '.brain-build-cache/scientific');
  const file = path.join(dir, key + '.artifact');
  const old = readArtifact(file, inputs);
  if (old) {
    report('reused');
    return old;
  }

  const result = {...generate(), source_revision: 0};
  if (dependencies(root) !== inputs) {
    throw new Error('Scientific inputs changed while generating the mapping artifact.');
  }
  const bytes = serialize(result);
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
