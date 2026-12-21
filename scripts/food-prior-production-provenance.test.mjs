import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {execFileSync} from 'node:child_process';
import {assertBuiltRoster, inspectBuild, inspectHistoricalBuild} from './lib/food-release-inventory.mjs';
import {assertProductionScope, inspectPreviousProduction} from './lib/food-artifact-policy.mjs';
import {assertRoster, digest} from './lib/food-page-approval.mjs';
import {historicalRevision, readHistoricalProvenance} from './lib/food-prior-production-provenance.mjs';

const record = readHistoricalProvenance();
const archive = process.env.FOOD_HISTORICAL_NETLIFY_ZIP;
const indexUtility = {status: 'utility', basis: 'Published Foods Index', reason: 'Catalogue navigation'};

test('Foods Index is a retained utility and ordinary foods cannot use that classification', () => {
  assert.doesNotThrow(() => assertBuiltRoster({index: indexUtility}, new Set(['index'])));
  assert.throws(() => assertBuiltRoster({index: {status: 'active'}}, new Set(['index'])), /cannot be audited/);
  assert.throws(() => assertBuiltRoster({index: indexUtility}, new Set(['index']), new Map([['index', '/docs/foods/lupins']])), /utility is a redirect/);
  assert.throws(() => assertBuiltRoster({lupins: indexUtility}, new Set(['lupins'])), /cannot be classified as a utility/);
});

test('detached provenance rejects modified payload and signature', () => {
  const envelope = JSON.parse(fs.readFileSync(new URL('../system/food-prior-production-provenance.json', import.meta.url)));
  assert.throws(() => readHistoricalProvenance({...envelope, payload: envelope.payload.replace('lupins', 'other')}), /signature is invalid/);
  assert.throws(() => readHistoricalProvenance({...envelope, signature: Buffer.alloc(64).toString('base64')}), /signature is invalid/);
});

test('the original export verifies only as the pinned prior production artifact', {skip: !archive}, t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'brain-prior-netlify-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  assert.equal(digest(fs.readFileSync(archive)), record.zipSha256);
  execFileSync('unzip', ['-q', archive, '-d', dir]);
  const root = process.cwd();
  const build = inspectPreviousProduction(dir, root, historicalRevision);
  assert.equal(build.fileCount, 3049);
  assert.equal(build.digest, record.exportFileTreeSha256);
  assert.equal(build.routes.size, 187);
  assert.equal(build.redirects.size, 10);
  assert.equal(build.redirects.get('lupin-beans'), '/docs/foods/lupins');
  assert.throws(() => inspectBuild(dir, record.gitTree), /food-page-acceptance-build.json/);
  assert.throws(() => inspectPreviousProduction(dir, root, historicalRevision.slice(0, 8)), /food-page-acceptance-build.json/);
  assert.throws(() => inspectHistoricalBuild(dir, record.gitTree, ''), /tree or hosting rules differ/);
  const candidateArtifact = fs.mkdtempSync(path.join(os.tmpdir(), 'brain-candidate-roster-'));
  t.after(() => fs.rmSync(candidateArtifact, {recursive: true, force: true}));
  fs.cpSync(path.join(dir, 'docs/foods'), path.join(candidateArtifact, 'docs/foods'), {recursive: true});
  // The marker is only in the disposable candidate control.
  fs.writeFileSync(path.join(candidateArtifact, 'food-page-acceptance-build.json'),
    JSON.stringify({candidateTree: record.gitTree}));
  const roster = Object.fromEntries([...build.routes].map(slug => {
    const destination = build.redirects.get(slug);
    if (slug === 'index') return [slug, indexUtility];
    if (slug === 'shopping-list') return [slug, {status: 'utility', basis: 'Published shopping list', reason: 'Planning tool'}];
    if (destination) return [slug, {status: 'redirect', basis: 'Published export',
      reason: 'Retained alias', replacement: destination.replace(/\/$/, '').split('/').at(-1)}];
    return [slug, {status: 'active'}];
  }));
  const current = new Set(Object.keys(roster));
  assertRoster(roster, current, current);
  assert.equal(Object.values(roster).filter(route => route.status === 'active').length, 175);
  assert.equal(Object.values(roster).filter(route => route.status === 'retired').length, 0);
  const scope = {
    approval: {scope: 'production', roster, candidateTree: record.gitTree,
      previousBuildDigest: build.digest, previousRoutes: record.routes},
    candidate: root, artifact: candidateArtifact, build: inspectBuild(candidateArtifact, record.gitTree),
    previousArtifact: dir, previousDigest: build.digest, previousRevision: historicalRevision,
  };
  assert.doesNotThrow(() => assertProductionScope(scope));
  scope.build.routes.delete('index');
  assert.throws(() => assertProductionScope(scope), /previously published|published route removed.*index/);
  fs.rmSync(path.join(dir, 'docs/foods/lupin-beans/index.html'));
  assert.throws(() => inspectPreviousProduction(dir, root, historicalRevision), /export differs from signed provenance/);
});
