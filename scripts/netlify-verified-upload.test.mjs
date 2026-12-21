import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import test from 'node:test';
import {digest} from './lib/food-page-approval.mjs';
import {inspectBuild} from './lib/food-release-inventory.mjs';
import {submitIsolatedDraft, uploadVerifiedDraft} from './netlify-verified-upload.mjs';

test('verified files are handed off unchanged and a digest mismatch blocks every upload', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'brain-netlify-handoff-test-'));
  t.after(() => fs.rm(root, {recursive: true, force: true}));
  const directory = path.join(root, 'artifact');
  await fs.mkdir(directory);
  const candidateTree = 'a'.repeat(40);
  await fs.writeFile(path.join(directory, 'food-page-acceptance-build.json'), JSON.stringify({candidateTree}));
  const index = path.join(directory, 'index.html');
  await fs.writeFile(index, '<h1>Reviewed candidate</h1>');
  const rules = path.join(directory, '_redirects');
  await fs.writeFile(rules, '/old / 301!\n');
  const expectedDigest = inspectBuild(directory, candidateTree).digest;
  let calls = 0;
  const upload = async files => {
    calls++;
    const rows = [...files.keys()].sort().map(file => [file, digest(files.get(file))]);
    assert.equal(digest(JSON.stringify(rows)), expectedDigest);
    return {deployId: 'local-control'};
  };
  const options = {directory, candidateTree, expectedDigest, expectedRoutingDigest: digest(await fs.readFile(rules)), upload};
  await fs.writeFile(index, '<h1>Altered candidate</h1>');
  await assert.rejects(uploadVerifiedDraft(options), /digest mismatch.*Upload blocked/);
  assert.equal(calls, 0);
  await fs.writeFile(index, '<h1>Reviewed candidate</h1>');
  await assert.rejects(uploadVerifiedDraft({...options, expectedRoutingDigest: 'b'.repeat(64)}), /routing digest mismatch/);
  assert.equal(calls, 0);
  const result = await uploadVerifiedDraft(options);
  assert.deepEqual(result, {buildDigest: expectedDigest, routingDigest: options.expectedRoutingDigest, deployId: 'local-control'});
  assert.equal(calls, 1);
  await fs.rm(rules);
  await assert.rejects(uploadVerifiedDraft({...options, expectedDigest: inspectBuild(directory, candidateTree).digest}), /_redirects/);
  assert.equal(calls, 1);
});


test('documented draft manifest sends exact bytes and checks the published deploy ID', async () => {
  const site = '11111111-2222-3333-4444-555555555555';
  const siteName = 'food-science-gate-test';
  const deployId = 'a'.repeat(24);
  const productionDeployId = 'b'.repeat(24);
  const bytes = Buffer.from('reviewed');
  const hash = createHash('sha1').update(bytes).digest('hex');
  const file = 'docs/example.html';
  const methods = [];
  let productionChanged = false;
  let siteReads = 0;
  let wrongSite = false;
  const request = async (url, options) => {
    const method = options.method ?? 'GET';
    methods.push(method);
    assert.equal(url.origin, 'https://api.netlify.com');
    assert.equal(url.search, '');
    if (method === 'POST') {
      assert.equal(options.headers['Content-Type'], 'application/json');
      assert.deepEqual(JSON.parse(options.body), {draft: true, files: {'/docs/example.html': hash}});
      return Response.json({id: deployId, required: [hash]});
    }
    if (method === 'PUT') {
      assert.equal(url.pathname, '/api/v1/deploys/' + deployId + '/files/' + file);
      assert.deepEqual(options.body, bytes);
      return new Response(null, {status: 204});
    }
    if (url.pathname === '/api/v1/sites/' + site) {
      siteReads++;
      return Response.json({id: site, name: wrongSite ? 'food-science' : siteName,
        published_deploy: {id: productionChanged && siteReads > 1 ? 'changed' : productionDeployId}});
    }
    return Response.json({id: deployId, site_id: site, state: 'ready',
      deploy_ssl_url: 'https://isolated.example', published_at: null});
  };
  const options = {site, siteName, token: 'mock', files: new Map([[file, bytes]]), request};
  assert.deepEqual(await submitIsolatedDraft(options),
    {deployId, draftUrl: 'https://isolated.example', productionDeployId});
  assert.deepEqual(methods, ['GET', 'POST', 'PUT', 'GET', 'GET']);
  siteReads = 0;
  productionChanged = true;
  await assert.rejects(submitIsolatedDraft(options), /production deploy identity/);
  methods.length = 0;
  await assert.rejects(submitIsolatedDraft({...options, siteName: 'food-science'}), /isolated Netlify project/);
  assert.deepEqual(methods, []);
  wrongSite = true;
  await assert.rejects(submitIsolatedDraft(options), /expected isolated project/);
  assert.deepEqual(methods, ['GET']);
});
