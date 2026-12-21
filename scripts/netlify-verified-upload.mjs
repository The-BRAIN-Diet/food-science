import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import {digest} from './lib/food-page-approval.mjs';
import {inspectBuild} from './lib/food-release-inventory.mjs';

export async function uploadVerifiedDraft({directory, candidateTree, expectedDigest, expectedRoutingDigest, upload}) {
  if (!/^[a-f0-9]{64}$/.test(expectedDigest ?? '') || !/^[a-f0-9]{40}$/.test(candidateTree ?? '')) {
    throw Error('A protected digest and candidate tree are required');
  }
  if (!/^[a-f0-9]{64}$/.test(expectedRoutingDigest ?? '')) {
    throw Error('A protected routing digest is required');
  }
  if (inspectBuild(directory, candidateTree).digest !== expectedDigest) {
    throw Error('Publication digest mismatch. Upload blocked.');
  }

  const files = new Map();
  async function collect(parent = '') {
    for (const entry of await fs.readdir(path.join(directory, parent), {withFileTypes: true})) {
      const file = path.posix.join(parent, entry.name);
      if (entry.isDirectory()) await collect(file);
      else if (entry.isFile()) files.set(file, await fs.readFile(path.join(directory, file)));
      else throw Error('Non-regular publication file: ' + file);
    }
  }
  await collect();
  const actual = digest(JSON.stringify([...files.keys()].sort().map(file => [file, digest(files.get(file))])));
  if (actual !== expectedDigest) throw Error('Publication digest mismatch. Upload blocked.');

  const rules = files.get('_redirects');
  if (!rules?.toString('utf8').split('\n').some(line => line.trim() && !line.trimStart().startsWith('#'))) {
    throw Error('Verified artifact must contain its effective _redirects file');
  }
  if (digest(rules) !== expectedRoutingDigest) throw Error('Effective routing digest mismatch. Upload blocked.');
  return {buildDigest: actual, routingDigest: expectedRoutingDigest, ...await upload(files)};
}

export async function submitIsolatedDraft({site, siteName, token, files, request = fetch, pause = delay}) {
  if (!/^[a-f0-9-]{36}$/i.test(site ?? '') || !token ||
      siteName !== 'food-science-gate-test') {
    throw Error('An isolated Netlify project and protected credential are required');
  }
  async function api(endpoint, options = {}) {
    const response = await request(new URL('/api/v1' + endpoint, 'https://api.netlify.com'), {
      ...options, redirect: 'error',
      headers: {Authorization: 'Bearer ' + token, ...options.headers},
    });
    if (!response.ok) throw Error('Netlify draft API failed with HTTP ' + response.status);
    return response.status === 204 || options.method === 'PUT' ? undefined : response.json();
  }
  const projectPath = '/sites/' + site;
  const before = await api(projectPath);
  if (before.id !== site || before.name !== siteName || before.custom_domain || before.domain_aliases?.length || before.build_settings?.repo_url) {
    throw Error('Netlify project is not the expected isolated project');
  }
  const productionDeployId = before.published_deploy?.id ?? null;

  // SHA-1 is the file identifier required by Netlify. SHA-256 above binds the verified bytes.
  const hashToFile = new Map();
  const manifest = Object.fromEntries([...files].map(([file, bytes]) => {
    const fileHash = createHash('sha1').update(bytes).digest('hex');
    const existing = hashToFile.get(fileHash);
    if (existing && !files.get(existing).equals(bytes)) throw Error('Conflicting file identifiers in Netlify manifest');
    hashToFile.set(fileHash, file);
    return ['/' + file, fileHash];
  }));
  const draft = await api(projectPath + '/deploys', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({draft: true, files: manifest}),
  });
  if (!/^[a-f0-9]{24}$/i.test(draft.id ?? '') || !Array.isArray(draft.required) ||
      draft.required.some(hash => !hashToFile.has(hash))) {
    throw Error('Netlify returned an unexpected draft or file request');
  }
  const deployPath = '/deploys/' + draft.id;
  for (const hash of new Set(draft.required)) {
    const file = hashToFile.get(hash);
    await api(deployPath + '/files/' + file.split('/').map(encodeURIComponent).join('/'), {
      method: 'PUT', headers: {'Content-Type': 'application/octet-stream'}, body: files.get(file),
    });
  }
  for (let attempt = 0; attempt < 30; attempt++) {
    const deploy = await api(deployPath);
    if (deploy.state === 'error') throw Error('Netlify draft processing failed');
    if (deploy.state === 'ready') {
      const after = await api(projectPath);
      if ((after.published_deploy?.id ?? null) !== productionDeployId ||
          deploy.id !== draft.id || deploy.site_id !== site ||
          deploy.published_at || !deploy.deploy_ssl_url) {
        throw Error('Netlify draft or production deploy identity check failed');
      }
      return {deployId: deploy.id, draftUrl: deploy.deploy_ssl_url, productionDeployId};
    }
    await pause(2000);
  }
  throw Error('Netlify draft did not become ready in time');
}

async function main() {
  const {NETLIFY_SITE_ID: site, NETLIFY_ISOLATED_SITE_NAME: siteName, NETLIFY_AUTH_TOKEN: token,
    VERIFIED_BUILD_DIGEST: expectedDigest, FOOD_UPLOAD_DIRECTORY: directory,
    FOOD_UPLOAD_CANDIDATE_TREE: candidateTree, FOOD_UPLOAD_ROUTING_DIGEST: expectedRoutingDigest} = process.env;
  const result = await uploadVerifiedDraft({directory, candidateTree, expectedDigest, expectedRoutingDigest,
    upload: files => submitIsolatedDraft({site, siteName, token, files})});
  console.log(JSON.stringify(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
