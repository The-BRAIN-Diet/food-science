import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {parse} from 'parse5';
import {digest, readApproval} from './food-page-approval.mjs';
import {inspectEffectiveBuild, redirectRules} from './food-artifact-policy.mjs';

const nonFoodSource = /^docs\/(?:recipes|therapeutic-areas)\/[a-zA-Z0-9_/-]+\.mdx?$/;
const nonFoodOutput = /^docs\/(?:recipes|therapeutic-areas)\/[a-zA-Z0-9_/-]+(?:\/index)?\.html$/;

const foodOutput = /^docs\/foods\/.+\.html$/;
const siteOrigin = 'https://thebraindiet.org';
const siteHosts = new Set(['thebraindiet.org', 'www.thebraindiet.org', 'food-science.netlify.app']);

function routeKey(pathname) {
  return pathname.replace(/\/{2,}/g, '/').replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '') || '/';
}

function readPage(directory, files, file) {
  const bytes = fs.readFileSync(path.join(directory, file));
  if (digest(bytes) !== files.get(file)) throw Error('Fresh food review required: linked HTML changed during inspection');
  const page = {links: [], anchors: new Map(), canonicals: [], refresh: false, base: false};
  function scan(node) {
    const attributes = Object.fromEntries((node.attrs ?? []).map(({name, value}) => [name, value]));
    const names = new Set([attributes.id]);
    if (node.tagName === 'a' || node.tagName === 'area') names.add(attributes.name);
    for (const name of names) if (name) page.anchors.set(name, (page.anchors.get(name) ?? 0) + 1);
    if (node.tagName === 'a' || node.tagName === 'area') {
      if (attributes.href) page.links.push(attributes.href);
    }
    if (node.tagName === 'base' && attributes.href !== undefined) page.base = true;
    if (node.tagName === 'meta' && attributes['http-equiv']?.trim().toLowerCase() === 'refresh') page.refresh = true;
    if (node.tagName === 'link' && attributes.rel?.toLowerCase().split(/\s+/).includes('canonical')) {
      page.canonicals.push(attributes.href ?? '');
    }
    for (const child of node.childNodes ?? []) scan(child);
  }
  scan(parse(bytes.toString('utf8')));
  return page;
}

// Only direct static destinations are eligible here. An overlapping hosting
// rule can change the response independently of the HTML at that path.
function potentiallyMatches(pattern, route) {
  const wildcard = pattern.search(/[*:]/);
  if (wildcard < 0) return routeKey(pattern) === route;
  return route.startsWith(pattern.slice(0, wildcard));
}

function assertChangedLinkTargets({changed, baseline, candidate, baselineDirectory, candidateDirectory, hostingRules}) {
  if (!changed.length) return;
  if (!baselineDirectory || !candidateDirectory) throw Error('Fresh food review required: linked HTML unavailable');
  const changedRoutes = new Set(changed.map(file => routeKey('/' + file)));
  const lookup = files => {
    const routes = new Map();
    for (const file of files.keys()) {
      if (!nonFoodOutput.test(file)) continue;
      const key = routeKey('/' + file);
      routes.set(key, [...(routes.get(key) ?? []), file]);
    }
    return routes;
  };
  const oldRoutes = lookup(baseline.fileDigests);
  const newRoutes = lookup(candidate.fileDigests);
  const checkedPages = new Map();
  const checkedAliases = new Set();
  for (const file of baseline.fileDigests.keys()) {
    if (!foodOutput.test(file)) continue;
    const source = readPage(baselineDirectory, baseline.fileDigests, file);
    if (source.base) throw Error('Fresh food review required: unresolved HTML base on ' + file);
    const baseRoute = routeKey('/' + file);
    const basePaths = ['/' + file, baseRoute, baseRoute + '/'];
    for (const href of source.links) {
      let targets;
      try {
        targets = basePaths.map(base => new URL(href, siteOrigin + base))
          .filter(url => /^https?:$/.test(url.protocol) && siteHosts.has(url.hostname))
          .map(url => {
            const pathname = decodeURIComponent(url.pathname);
            return {pathname, route: routeKey(pathname), anchor: decodeURIComponent(url.hash.slice(1))};
          });
      } catch {
        throw Error('Fresh food review required: cannot resolve a link on ' + file);
      }
      const target = targets.find(({route}) => changedRoutes.has(route));
      const fail = reason => {
        throw Error('Fresh food review required: ' + reason + ' for ' + href + ' on ' + file);
      };
      for (const {route} of targets) {
        const overlapping = hostingRules.some(([from, to]) => potentiallyMatches(from, route) &&
          (changedRoutes.has(route) || (to.startsWith('/') && !to.startsWith('//') &&
            [...changedRoutes].some(changedRoute => potentiallyMatches(to.split(/[?#]/, 1)[0], changedRoute)))));
        if (overlapping) fail('hosting redirect prevents direct verification');
        if (target || checkedAliases.has(route)) continue;
        checkedAliases.add(route);
        for (const alias of oldRoutes.get(route) ?? []) {
          if (readPage(baselineDirectory, baseline.fileDigests, alias).refresh) {
            fail('HTML alias prevents direct verification');
          }
        }
      }
      if (!target) continue;
      if (targets.some(({route, anchor}) => route !== target.route || anchor !== target.anchor)) fail('ambiguous relative link');
      const oldFiles = oldRoutes.get(target.route) ?? [];
      const newFiles = newRoutes.get(target.route) ?? [];
      if (oldFiles.length !== 1 || newFiles.length !== 1 || oldFiles[0] !== newFiles[0] ||
          target.pathname.includes('//') ||
          (target.pathname.endsWith('.html') && target.pathname !== '/' + newFiles[0])) {
        fail('linked page is missing or moved');
      }
      if (!checkedPages.has(target.route)) {
        const previous = readPage(baselineDirectory, baseline.fileDigests, oldFiles[0]);
        const current = readPage(candidateDirectory, candidate.fileDigests, newFiles[0]);
        if (previous.refresh || current.refresh || !isDeepStrictEqual(previous.canonicals, current.canonicals)) {
          fail('linked page identity cannot be verified');
        }
        checkedPages.set(target.route, {previous, current});
      }
      const {previous, current} = checkedPages.get(target.route);
      if (target.anchor && (previous.anchors.get(target.anchor) !== 1 || current.anchors.get(target.anchor) !== 1)) {
        fail('linked anchor is missing or ambiguous');
      }
    }
  }
}

export function assertFoodReviewReusable({sourceChanges, baseline, candidate, baselineDirectory, candidateDirectory, hostingRules = []}) {
  const relevant = sourceChanges.find(file => file !== 'README.md' && !nonFoodSource.test(file));
  if (relevant) throw Error('Fresh food review required for source change: ' + relevant);
  if (!isDeepStrictEqual([...baseline.routes].sort(), [...candidate.routes].sort()) ||
      !isDeepStrictEqual(baseline.redirects, candidate.redirects)) {
    throw Error('Fresh food review required for food route or redirect changes');
  }
  const changed = [];
  for (const file of new Set([...baseline.fileDigests.keys(), ...candidate.fileDigests.keys()])) {
    if (file === 'food-page-acceptance-build.json' || baseline.fileDigests.get(file) === candidate.fileDigests.get(file)) continue;
    if (!nonFoodOutput.test(file)) throw Error('Fresh food review required for output change: ' + file);
    changed.push(file);
  }
  assertChangedLinkTargets({changed, baseline, candidate, baselineDirectory, candidateDirectory, hostingRules});
}

export function readCandidateBuildReceipt(directory, key, candidateTree) {
  if (!directory || !key) throw Error('Protected build receipt is required for food review reuse');
  const bytes = fs.readFileSync(path.join(directory, 'build.json'));
  const signature = fs.readFileSync(path.join(directory, 'build.sig'));
  if (!verify(null, bytes, key, signature)) throw Error('Protected build receipt signature is invalid');
  const receipt = JSON.parse(bytes);
  if (receipt.version !== 1 || receipt.purpose !== 'food-review-reuse-build' ||
      receipt.governance !== "PASS" || receipt.candidateTree !== candidateTree || !/^[a-f0-9]{64}$/.test(receipt.buildDigest ?? '') ||
      !/^[a-f0-9]{40}$/.test(receipt.baselineRevision ?? '') ||
      !/^[a-f0-9]{64}$/.test(receipt.baselineDigest ?? '')) {
    throw Error('Protected build receipt does not identify this exact candidate and review baseline');
  }
  return receipt;
}

export function readFoodApprovalForCandidate({candidate, candidateTree, artifact, directory, key, fixture, env = process.env}) {
  if (env.FOOD_ACCEPTANCE_REVIEW_MODE !== 'reuse') return readApproval(directory, key, candidateTree);
  if (fixture || !env.FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR || !env.FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR) {
    throw Error('A protected production review baseline is required for food review reuse');
  }
  const receipt = readCandidateBuildReceipt(env.FOOD_ACCEPTANCE_RECEIPT_DIR, env.FOOD_ACCEPTANCE_BUILD_PUBLIC_KEY, candidateTree);
  const git = (...args) => execFileSync('git', args, {cwd: candidate, encoding: 'utf8'});
  const baselineTree = git('rev-parse', receipt.baselineRevision + '^{tree}').trim();
  const baselineReview = readApproval(env.FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR, key, baselineTree);
  const baseline = inspectEffectiveBuild(env.FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR, candidate, baselineTree,
    git('show', receipt.baselineRevision + ':netlify.toml'));
  const actual = inspectEffectiveBuild(artifact, candidate, candidateTree);
  if (receipt.baselineDigest !== baseline.digest || baselineReview.buildDigest !== baseline.digest ||
      baselineReview.approval.buildDigest !== baseline.digest || baselineReview.approval.scope !== 'production' ||
      baselineReview.mode !== 'inspected-artifact' || receipt.buildDigest !== actual.digest) {
    throw Error('Protected receipt or previous food approval differs from the exact artifacts');
  }

  const sourceChanges = git('diff', '--name-only', '--no-renames', '-z', baselineTree, candidateTree, '--')
    .split('\0').filter(Boolean);
  assertFoodReviewReusable({sourceChanges, baseline, candidate: actual,
    baselineDirectory: env.FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR, candidateDirectory: artifact,
    hostingRules: redirectRules(candidate, artifact)});
  return {
    ...baselineReview,
    buildDigest: actual.digest,
    approval: {...baselineReview.approval, candidateTree, buildDigest: actual.digest},
  };
}
