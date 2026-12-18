import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const customOutput = args.length === 2 && args[0] === '--out-dir';
const output = path.resolve(customOutput ? args[1] : 'build');
const cache = path.resolve('.brain-build-cache/website');
const artifact = path.join(cache, 'output');
const manifest = path.join(cache, 'manifest.json');
const env = {...process.env, DOCUSAURUS_GENERATED_FILES_DIR_NAME: '.docusaurus-build'};
const hash = data => createHash('sha256').update(data).digest('hex');

function inventory(root) {
  function walk(dir) {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(file);
      if (!entry.isFile()) {
        const error = new Error('Unsupported website artifact entry: ' + file);
        error.code = 'BRAIN_WEBSITE_ENTRY';
        throw error;
      }
      return [[path.relative(root, file), hash(fs.readFileSync(file))]];
    });
  }
  return walk(root).sort(([a], [b]) => a.localeCompare(b));
}

function dependencies() {
  const sources = ['docs', 'src', 'static', 'blog', 'i18n', 'system', 'registry', 'scripts', 'plugins',
    'package.json', 'package-lock.json', 'docusaurus.config.ts', 'babel.config.js', 'tsconfig.json',
    '.browserslistrc', '.env', '.env.local', '.env.production', '.env.production.local', 'netlify.toml'];
  const files = sources.filter(file => fs.existsSync(file)).map(file =>
    [file, fs.statSync(file).isDirectory() ? inventory(file) : hash(fs.readFileSync(file))]);
  const settings = Object.fromEntries(Object.entries(env)
    .filter(([name]) => /^(?:BRAIN_|DOCUSAURUS_|NETLIFY$|CONTEXT$|INCLUDE_INTERNAL_DOCS$|NODE_ENV$|NODE_OPTIONS$|BROWSERSLIST|TERSER_PARALLEL$|TZ$|LANG$|SEC_CALIBRATION_PREVIEW$|SEC_BASE_REF$)/.test(name))
    .sort(([a], [b]) => a.localeCompare(b)));
  return hash(JSON.stringify([1, process.version, process.platform, process.arch, output, settings, files]));
}

function compile() {
  const cli = path.resolve('node_modules/@docusaurus/core/bin/docusaurus.mjs');
  const result = spawnSync(process.execPath, [cli, 'build', ...args], {env, stdio: 'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if ((args.length !== 0 && !customOutput) ||
    !['production', 'deploy-preview'].includes(env.CONTEXT) ||
    env.BRAIN_DISABLE_WEBSITE_CACHE === '1') {
  compile();
} else {
  const key = dependencies();
  let hit = false;
  let contentHash;
  try {
    const saved = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    contentHash = saved?.content;
    hit = saved?.key === key && typeof contentHash === 'string' &&
      contentHash === hash(JSON.stringify(inventory(artifact)));
  } catch (error) {
    if (!['ENOENT', 'ENOTDIR', 'EISDIR', 'BRAIN_WEBSITE_ENTRY'].includes(error.code) &&
        !(error instanceof SyntaxError)) throw error;
  }

  if (hit && output !== cache && !output.startsWith(cache + path.sep)) {
    // Restore into a new directory before replacing the Docusaurus output.
    fs.mkdirSync(path.dirname(output), {recursive: true});
    const temp = fs.mkdtempSync(path.join(path.dirname(output), '.brain-restore-'));
    try {
      fs.cpSync(artifact, temp, {recursive: true});
      if (hash(JSON.stringify(inventory(temp))) !== contentHash || dependencies() !== key) {
        throw new Error('Website inputs or cache changed during restoration.');
      }
      fs.rmSync(output, {recursive: true, force: true});
      fs.renameSync(temp, output);
    } finally {
      fs.rmSync(temp, {recursive: true, force: true});
    }
    console.log('[website artifact] reused');
  } else {
    console.log('[website artifact] generated');
    compile();
    if (dependencies() !== key) throw new Error('Website dependencies changed during compilation.');
    fs.mkdirSync(cache, {recursive: true});
    const temp = fs.mkdtempSync(path.join(cache, 'work-'));
    try {
      fs.cpSync(output, temp, {recursive: true});
      const content = hash(JSON.stringify(inventory(temp)));
      fs.rmSync(manifest, {force: true, recursive: true});
      fs.rmSync(artifact, {recursive: true, force: true});
      fs.renameSync(temp, artifact);
      fs.writeFileSync(manifest, JSON.stringify({key, content}));
    } finally {
      fs.rmSync(temp, {recursive: true, force: true});
    }
  }
}
