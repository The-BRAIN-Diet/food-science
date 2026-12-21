import assert from 'node:assert/strict';
import {generateKeyPairSync, sign} from 'node:crypto';
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import yaml from 'js-yaml';
import {digest} from './lib/food-page-approval.mjs';
import {inspectBuild} from './lib/food-release-inventory.mjs';
import {assertFoodReviewReusable, readFoodApprovalForCandidate} from './lib/food-review-reuse.mjs';

test('scope is conservative for mixed, scientific, shared assets and changed food output', () => {
  const food = 'docs/foods/apples/index.html';
  const recipe = 'docs/recipes/lunch/example/index.html';
  const baseline = {routes: new Set(['apples']), redirects: new Map(),
    fileDigests: new Map([[food, 'same'], [recipe, 'old']])};
  const candidate = {...baseline, fileDigests: new Map([[food, 'same'], [recipe, 'new']])};
  const recipeSource = 'docs/recipes/lunch/example.md';
  const check = (sourceChanges, build = candidate) =>
    assertFoodReviewReusable({sourceChanges, baseline, candidate: build});
  assert.doesNotThrow(() => check([recipeSource, 'README.md'], baseline));
  assert.throws(() => check([recipeSource]), /linked HTML unavailable/);
  assert.throws(() => check([recipeSource, 'docs/foods/apples.md']), /source change/);
  assert.throws(() => check([recipeSource, 'docs/biological-targets/brs1/pm.md']), /source change/);
  assert.throws(() => check([recipeSource, 'src/components/RecipeCard.tsx']), /source change/);
  assert.throws(() => check([recipeSource], {...candidate, fileDigests: new Map([[food, 'changed']])}), /output change/);
  assert.throws(() => check([recipeSource], {...candidate, fileDigests: new Map([[food, 'same'], ['assets/js/runtime.js', 'new']])}), /output change/);
  assert.throws(() => check([recipeSource], {...candidate, redirects: new Map([['alias', '/docs/foods/apples']])}), /redirect changes/);
});

test('protected receipt and prior food approval carry forward across identical merge trees', t => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-review-reuse-'));
  t.after(() => fs.rmSync(temp, {recursive: true, force: true}));
  const candidate = path.join(temp, 'repo');
  fs.mkdirSync(candidate);
  const git = (...args) => execFileSync('git', args, {cwd: candidate, encoding: 'utf8'}).trim();
  const write = (dir, filename, content) => {
    fs.mkdirSync(path.dirname(path.join(dir, filename)), {recursive: true});
    fs.writeFileSync(path.join(dir, filename), content);
  };
  git('init', '-q');
  git('config', 'user.email', 'fixture@example.invalid');
  git('config', 'user.name', 'Fixture');
  write(candidate, 'netlify.toml', '');
  write(candidate, 'docs/foods/apples.md', 'unchanged');
  write(candidate, 'docs/recipes/lunch/example.md', 'old');
  git('add', '.');
  git('commit', '-qm', 'Accepted baseline');
  const baselineRevision = git('rev-parse', 'HEAD');
  const baselineTree = git('rev-parse', 'HEAD^{tree}');
  write(candidate, 'docs/recipes/lunch/example.md', 'new');
  git('add', '.');
  git('commit', '-qm', 'Recipe edit');
  const initialSha = git('rev-parse', 'HEAD');
  const candidateTree = git('rev-parse', 'HEAD^{tree}');

  const artifact = path.join(temp, 'candidate');
  const baselineArtifact = path.join(temp, 'baseline');
  for (const [dir, tree, html] of [[artifact, candidateTree, 'new'], [baselineArtifact, baselineTree, 'old']]) {
    write(dir, 'food-page-acceptance-build.json', JSON.stringify({candidateTree: tree}));
    write(dir, 'docs/foods/apples/index.html', '<a href="/docs/recipes/lunch/example/#preparation">Recipe</a>');
    write(dir, 'docs/recipes/lunch/example/index.html', '<h2 id="preparation">' + html + '</h2>');
  }
  const baselineDigest = inspectBuild(baselineArtifact, baselineTree).digest;
  const buildDigest = inspectBuild(artifact, candidateTree).digest;
  const builder = generateKeyPairSync('ed25519');
  const reviewer = generateKeyPairSync('ed25519');
  const approvalDir = path.join(temp, 'approval');
  const receiptDir = path.join(temp, 'receipt');
  const signRecord = (dir, name, record, key) => {
    const bytes = Buffer.from(JSON.stringify(record));
    write(dir, name + '.json', bytes);
    write(dir, name + '.sig', sign(null, bytes, key));
  };
  const renders = JSON.stringify({candidateTree: baselineTree, buildDigest: baselineDigest, pages: {}, mode: 'inspected-artifact',
    contractDigest: digest('{}')});
  write(approvalDir, 'render-probes.json', renders);
  signRecord(approvalDir, 'approval', {version: 3, candidateTree: baselineTree, scope: 'production',
    buildDigest: baselineDigest, contracts: {}, artifacts: {'render-probes.json': digest(renders)}}, reviewer.privateKey);

  const receipt = {version: 1, purpose: 'food-review-reuse-build', governance: 'PASS',
    baselineRevision, baselineDigest, candidateTree, buildDigest};
  signRecord(receiptDir, 'build', receipt, builder.privateKey);
  const reuse = () => readFoodApprovalForCandidate({candidate, candidateTree: git('rev-parse','HEAD^{tree}'), artifact,
    key: reviewer.publicKey, env: {FOOD_ACCEPTANCE_REVIEW_MODE: 'reuse', FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR: approvalDir,
      FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR: baselineArtifact, FOOD_ACCEPTANCE_RECEIPT_DIR: receiptDir,
      FOOD_ACCEPTANCE_BUILD_PUBLIC_KEY: builder.publicKey}});
  assert.equal(reuse().approval.buildDigest, buildDigest);
  git('commit', '--allow-empty', '-qm', 'Refreshed merge SHA, identical tree');
  assert.notEqual(git('rev-parse', 'HEAD'), initialSha);
  assert.equal(reuse().approval.candidateTree, candidateTree);

  const recipePage = 'docs/recipes/lunch/example/index.html';
  const signCurrentBuild = () => signRecord(receiptDir, 'build',
    {...receipt, buildDigest: inspectBuild(artifact, candidateTree).digest}, builder.privateKey);
  fs.rmSync(path.join(artifact, recipePage));
  signCurrentBuild();
  assert.throws(reuse, /Fresh food review required: linked page is missing/);
  write(artifact, recipePage, '<h2 id="different">Changed anchor</h2>');
  signCurrentBuild();
  assert.throws(reuse, /Fresh food review required: linked anchor is missing/);
  write(artifact, recipePage, '<meta http-equiv="refresh" content="0; url=/other/"><h2 id="preparation">Moved</h2>');
  signCurrentBuild();
  assert.throws(reuse, /Fresh food review required: linked page identity cannot be verified/);
  write(artifact, recipePage, '<h2 id="preparation">new</h2>');
  signRecord(receiptDir, 'build', receipt, builder.privateKey);
  assert.equal(reuse().approval.buildDigest, buildDigest);


  const workflow = yaml.load(fs.readFileSync(new URL('../review/food-page-required-merge-check.yml', import.meta.url), 'utf8'));
  const output = path.join(temp, 'output');
  const resolve = (sha, runs) => spawnSync('bash', ['-c', workflow.jobs.resolve.steps.at(-1).run], {cwd: candidate,
    env: {...process.env, EVENT_SHA: sha, RUNS: JSON.stringify(runs), GITHUB_OUTPUT: output}});
  const runs = {[candidateTree]: {runId: '123', mode: 'reuse'}};
  const refreshed = git('rev-parse', 'HEAD');
  const lookup = resolve(refreshed, runs);
  assert.equal(lookup.status, 0, lookup.stderr.toString());
  assert.match(fs.readFileSync(output,'utf8'), new RegExp('candidate-sha=' + refreshed));
  assert.notEqual(resolve(initialSha, runs).status, 0);
  assert.notEqual(resolve(refreshed, {}).status, 0);

  write(artifact, 'docs/recipes/lunch/example/index.html', 'unverified swap');
  assert.throws(reuse, /exact artifacts/);
  signRecord(receiptDir, 'build', receipt, reviewer.privateKey);
  assert.throws(reuse, /signature is invalid/);
  write(candidate, 'docs/foods/apples.md', 'mixed change');
  git('add', '.');
  git('commit', '-qm', 'Refreshed merge SHA, mixed tree');
  signRecord(receiptDir, 'build', receipt, builder.privateKey);
  assert.throws(reuse, /does not identify this exact candidate/);
});
