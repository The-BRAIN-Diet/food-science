import fs from 'node:fs';
import path from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import {execFileSync} from 'node:child_process';
import {inspectBuild,inspectHistoricalBuild,assertBuiltRoster} from './food-release-inventory.mjs';

import {historicalRevision} from './food-prior-production-provenance.mjs';

export const patternIdsProtected = [
  'antioxidant-network-support','fermented-foods--provisional','marine-foods',
  'mitochondrial-nutrient-complementarity','one-carbon-and-phospholipid-support',
  'plant-diversity','polyphenol-rich-foods','protein-diversity',
];

export function redirectRules(candidate, artifact, protectedRules) {
  const netlify = path.join(candidate,'netlify.toml');
  const text=protectedRules ?? (fs.existsSync(netlify) ? fs.readFileSync(netlify,'utf8') : '');
  const sections=text.split(/^\s*\[\[redirects\]\]\s*$/m).slice(1);
  const rules = sections.map(section=>{
    const block=section.split(/^\s*\[/m)[0];
    const value = key => block.match(new RegExp('^\\s*'+key+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','m'))?.[1];
    const from=value('from'), to=value('to');
    if (!from || !to) throw Error('FP-01: unsupported Netlify route rule');
    const extra=block.split('\n').map(line=>line.trim()).filter(line=>line && !line.startsWith('#') &&
      !/^(?:from|to|status|force)\s*=/.test(line));
    return [from,to,Number(block.match(/^\s*status\s*=\s*(\d+)/m)?.[1] ?? 301),
      /^\s*force\s*=\s*true\s*$/m.test(block),extra.length>0 || /^\s*\[redirects\./m.test(section)];
  });
  const redirects = path.join(artifact,'_redirects');
  if (fs.existsSync(redirects)) {
    for (const line of fs.readFileSync(redirects,'utf8').split('\n').map(line=>line.trim())) {
      if (!line || line.startsWith('#')) continue;
      const parts=line.split(/\s+/);
      rules.push([parts[0],parts[1],Number((parts[2]??'301').replace(/!$/,'')),String(parts[2]).endsWith('!'),parts.length>3]);
    }
  }
  return rules;
}

export function inspectEffectiveBuild(artifact, candidate, candidateTree, protectedRules) {
  return applyFoodRedirects(inspectBuild(artifact,candidateTree), candidate, artifact, protectedRules);
}

function applyFoodRedirects(build, candidate, artifact, protectedRules) {
  for (const [from,to,status,force,conditional] of redirectRules(candidate,artifact,protectedRules)) {
    const route=/^\/docs\/foods\/([a-z0-9-]+)\/?$/.exec(from);
    const fixedPrefix=from.split(/[*:]/,1)[0].replace(/\/$/,'');
    if (!route && (from.startsWith('/docs/foods') ||
        (/[*:]/.test(from) && '/docs/foods/'.startsWith(fixedPrefix)))) {
      throw Error('FP-01: unsupported food route rewrite or wildcard: ' + from);
    }
    if (!route) continue;
    if (conditional || (!force && build.routes.has(route[1]) && !build.redirects.has(route[1]))) {
      throw Error('FP-01: food redirect conditions or file precedence cannot be modelled: '+from);
    }
    if (![301,302,307,308].includes(status) || !/^\/docs\/foods\/[a-z0-9-]+\/?$/.test(to)) {
      throw Error('FP-01: unsupported food route redirect or rewrite: ' + from);
    }
    const normalized=to.replace(/\/$/,'');
    if (build.redirects.has(route[1]) && build.redirects.get(route[1]).replace(/\/$/,'') !== normalized) {
      throw Error('FP-01: conflicting effective food redirects: ' + from);
    }
    build.routes.add(route[1]);
    build.redirects.set(route[1],normalized);
  }
  return build;
}

export function inspectPreviousProduction(artifact, candidate, revision) {
  const tree = execFileSync('git', ['rev-parse', revision + '^{tree}'], {cwd: candidate, encoding: 'utf8'}).trim();
  const hostingRules = execFileSync('git', ['show', revision + ':netlify.toml'], {cwd: candidate, encoding: 'utf8'});
  if (revision !== historicalRevision) return inspectEffectiveBuild(artifact, candidate, tree, hostingRules);

  const {build, record} = inspectHistoricalBuild(artifact, tree, hostingRules);
  applyFoodRedirects(build, candidate, artifact, hostingRules);
  const normalizedRedirects = entries => Object.fromEntries(
    Array.from(entries, ([slug, target]) => [slug, target.replace(/\/$/, '')]));
  if (!isDeepStrictEqual([...build.routes].sort(), record.routes) ||
      !isDeepStrictEqual(normalizedRedirects(build.redirects), normalizedRedirects(Object.entries(record.redirects)))) {
    throw Error('FP-01: historical production route roster differs from signed provenance');
  }
  return build;
}

export function assertProductionScope({approval, candidate, artifact, build, previousArtifact, previousDigest, previousRevision}) {
  if (approval.scope !== 'production' || !previousArtifact || !previousDigest || !previousRevision) {
    throw Error('FP-01: protected published production baseline is required');
  }
  const old=inspectPreviousProduction(previousArtifact,candidate,previousRevision);
  if (old.digest !== previousDigest || approval.previousBuildDigest !== previousDigest) {
    throw Error('FP-01: previous published artifact does not match protected baseline');
  }
  const published=[...old.routes].sort();
  if (!isDeepStrictEqual(approval.previousRoutes?.slice().sort(),published)) {
    throw Error('FP-01: signed prior roster differs from published artifact');
  }
  for (const slug of old.routes) {
    const route=approval.roster[slug];
    const alreadyRedirected=old.redirects.has(slug) && route?.status === 'redirect' &&
      old.redirects.get(slug).replace(/\/$/,'') === '/docs/foods/'+route.replacement;
    if (!route || (route.status !== 'active' && !(route.status === 'utility' && build.routes.has(slug)) && !alreadyRedirected &&
        (!['retired','redirect'].includes(route.status) ||
         route.previousBuildDigest !== previousDigest || !route.approval?.trim()))) {
      throw Error('FP-01: published route removed without an exact retirement: ' + slug);
    }
  }
  const effective=inspectEffectiveBuild(artifact,candidate,approval.candidateTree);
  assertBuiltRoster(approval.roster,effective.routes,effective.redirects);
}
