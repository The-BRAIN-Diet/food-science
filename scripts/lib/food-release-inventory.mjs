import fs from 'node:fs';
import path from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import {digest} from './food-page-approval.mjs';
import {resolveServingSupplementary, portionSourceMatches} from './food-benefit-selection.mjs';
import {foodRecord} from './food-page-acceptance.mjs';

import {SKIP_SLUGS} from './food-page-validation.mjs';
import {readHistoricalProvenance} from './food-prior-production-provenance.mjs';

export const requiredReferences = [
  'algal-oil','almonds','anchovies','bananas','blueberries','brussels-sprouts','kimchi','rice',
];

function inspectBuildFiles(directory, candidateTree, historical) {
  if (!directory) throw Error('FP-12: exact publication artifact is missing');
  const files = [];
  function walk(relative) {
    for (const entry of fs.readdirSync(path.join(directory,relative),{withFileTypes:true})) {
      const file = path.join(relative,entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.isFile()) files.push(file);
      else throw Error('FP-12: publication artifact contains a non-regular file: ' + file);
    }
  }
  walk('');
  const read = file => fs.readFileSync(path.join(directory,file));
  if (!historical) {
    const marker = JSON.parse(read('food-page-acceptance-build.json'));
    if (marker.candidateTree !== candidateTree) throw Error('FP-12: publication artifact is for the wrong candidate');
  }
  const routes = new Set();
  const redirects = new Map();
  for (const file of files) {
    const route = /^docs\/foods\/([^/]+)(?:\/index\.html|\.html)$/.exec(file);
    if (!route) continue;
    if (routes.has(route[1])) throw Error('FP-01: duplicate built route: ' + route[1]);
    routes.add(route[1]);
    const html = read(file).toString('utf8');
    const refresh = /<meta(?=[^>]*\bhttp-equiv=["']refresh["'])[^>]*\bcontent=["']\s*0\s*;\s*url=([^"']+)["'][^>]*>/i.exec(html);
    if (refresh) redirects.set(route[1],refresh[1].trim());
  }
  const fileDigests = new Map(files.sort().map(file => [file, digest(read(file))]));
  return {routes, redirects, fileDigests, fileCount: files.length, digest: digest(JSON.stringify([...fileDigests]))};
}

export function inspectBuild(directory, candidateTree) {
  return inspectBuildFiles(directory, candidateTree, false);
}

export function inspectHistoricalBuild(directory, candidateTree, hostingRules) {
  const record = readHistoricalProvenance();
  if (candidateTree !== record.gitTree || digest(hostingRules) !== record.netlifyConfigSha256) {
    throw Error('FP-01: historical production tree or hosting rules differ from signed provenance');
  }
  const build = inspectBuildFiles(directory, candidateTree, true);
  if (build.digest !== record.exportFileTreeSha256 || build.fileCount !== record.fileCount) {
    throw Error('FP-01: historical production export differs from signed provenance');
  }
  return {build, record};
}

export function assertBuiltRoster(roster, routes, redirects = new Map()) {
  for (const slug of new Set([...Object.keys(roster),...routes])) {
    const status = roster[slug]?.status;
    if (status === 'utility' && !SKIP_SLUGS.has(slug)) {
      throw Error('FP-01: an active food cannot be classified as a utility: ' + slug);
    }
    if (SKIP_SLUGS.has(slug) && status === 'active') {
      throw Error('FP-01: non-food utility cannot be audited as an active food: ' + slug);
    }
    if (status === 'utility' && redirects.has(slug)) {
      throw Error('FP-01: retained utility is a redirect: ' + slug);
    }
    const served = status === 'active' || status === 'utility' || status === 'redirect';
    if (status === 'redirect' && redirects.get(slug)?.replace(/\/$/,'') !== '/docs/foods/' + roster[slug].replacement) {
      throw Error('FP-01: declared redirect does not resolve to its approved food: ' + slug);
    }
    if (status === 'active' && redirects.has(slug)) throw Error('FP-01: active food is a redirect: ' + slug);
    if (routes.has(slug) !== served) throw Error('FP-01: signed roster disagrees with built route: ' + slug);
  }
}

const citationParser = unified().use(remarkParse).use(remarkMdx);
function authoredCitations(prose) {
  const links = [];
  const literal = (node,key) => node.attributes?.find(attribute=>attribute.name===key && typeof attribute.value==='string')?.value;
  const text = node => typeof node.value === 'string' && node.type === 'text' ? node.value :
    (node.children ?? []).map(text).join('');
  function walk(node, ancestors = []) {
    const href=node.type==='link' ? node.url : node.name==='a' ? literal(node,'href') : undefined;
    const target=/^#food-source-(\d+)$/.exec(href ?? '');
    if (target) {
      const parent=[...ancestors].reverse().find(item=>literal(item,'id') || ['paragraph','tableCell'].includes(item.type));
      const block=[...ancestors].reverse().find(item=>literal(item,'id')) ?? parent;
      const blockId=literal(block ?? {},'id');
      const blockText=blockId ? undefined : text(block ?? node).replace(/\s+/g,' ').trim();
      links.push({id:target[1],blockId,blockText,occurrence:links.filter(entry=>
        entry.id===target[1] && entry.blockId===blockId && entry.blockText===blockText).length});
    }
    for (const child of node.children ?? []) walk(child,[...ancestors,node]);
  }
  walk(citationParser.parse(prose));
  return links.map(entry=>Object.fromEntries(Object.entries(entry).filter(([,value])=>value!==undefined)));
}

export function sourceInventory(raw, actual) {
  const {content,patterns} = foodRecord(raw);
  const marker = /^##\s+References\s*$/m.exec(content);
  const prose = marker ? content.slice(0,marker.index) : content;
  const references = marker ? content.slice(marker.index + marker[0].length) : '';
  const proseBlocks = prose.trim().split(/\n\s*\n/).filter(Boolean);
  return {
    claims:proseBlocks.map(text => digest(text)),
    visibleClaimDigests:proseBlocks.filter(text=>/^(?:<p\b|[-*]\s|[A-Z][^{}<>]*[.!?])/m.test(text)).map(text=>digest(text)),
    references:[...references.matchAll(/^\[(\d+)\][^\n]*(?:\n(?!\s*\n|\[\d+\])[^\n]+)*/gm)]
      .map(item => ({id:item[1],sha256:digest(item[0])})),
    citations:authoredCitations(prose),
    studies:actual.contributions.filter(([id]) => id.startsWith('study:')).map(([id,scope]) => ({id,scope})),
    patterns:[...new Set(patterns)].sort(),
  };
}

export function historicalProseIssues(historical,current,decisions) {
  const issues = [];
  for (const key of ['claims','references']) {
    const currentHashes = new Set(current[key].map(record=>typeof record === 'string' ? record : record.sha256));
    for (const record of historical[key]) {
      const sha256 = typeof record === 'string' ? record : record.sha256;
      if (!currentHashes.has(sha256) && !decisions?.some(row=>row.kind === key && row.sha256 === sha256 &&
          row.reason?.trim() && row.basis?.length)) {
        issues.push('Changed historical ' + key + ' record lacks a signed disposition: ' + sha256);
      }
    }
  }
  return issues;
}

export function evidenceIdentity(raw) {
  const section = /^<BiologicalContributions\b[\s\S]*?(?:^##\s+References\s*$|$(?![\s\S]))/m.exec(foodRecord(raw).content);
  return section && /(?:\b(?:rows|pmStudies|principalRelationshipIds|additionalRelationshipIds|studySummaries)\s*=|<EvidencePresentation\b)/.test(section[0])
    ? digest(section[0]) : null;
}

export function inventoryIssues(expected, current, page, relationships, historicalEvidence, hasEvidence, dispositions, materialData) {
  const issues = [];
  const fail = (gate, reason) => issues.push({gate,reason});
  for (const key of ['claims','references','studies','patterns']) {
    const entries = expected[key];
    const records = Array.isArray(entries) ? entries.map(({basis,render,display,reason,...record}) =>
      key === 'claims' ? record.sha256 : key === 'patterns' ? record.id : record) : null;
    if (!isDeepStrictEqual(current[key],records) || entries?.some(entry =>
      !Array.isArray(entry.basis) || !entry.basis.some(value=>typeof value === 'string' && value.trim()))) {
      fail('FP-10','Reviewed ' + key + ' do not match the candidate source inventory.');
    }
  }
  if (!isDeepStrictEqual(expected.verifiedRelationships,relationships)) {
    fail('FP-04','Verified relationship record differs from the signed source inventory.');
  }
  if (typeof expected.requiresEvidence !== 'boolean' || (expected.requiresEvidence && !hasEvidence) ||
      (!hasEvidence && historicalEvidence && !(expected.removedEvidence?.sha256 === historicalEvidence &&
        expected.removedEvidence.reason?.trim() && expected.removedEvidence.basis?.length))) {
    fail('FP-07','Historical or required evidence lacks an exact disposition.');
  }
  for (const [id, scope] of Object.entries(dispositions)) {
    if (!['threshold-review','amino-acid-provision-review','assay-or-serving-gap'].includes(scope)) continue;
    const decision = expected.unselectedCandidates?.[id];
    if (decision?.scope !== scope || !decision.reason?.trim() || !decision.basis?.length) {
      fail('FP-06','Independently disposition this unselected candidate: ' + id);
    }
  }
  for (const [id, scope] of Object.entries(expected.priorCandidates ?? {})) {
    if (dispositions[id] === scope) continue;
    const change = expected.candidateChanges?.[id];
    if (change?.previous !== scope || change?.current !== (dispositions[id] ?? 'removed') ||
        !change.reason?.trim() || !change.basis?.length) {
      fail('FP-06','Previously anchored candidate changed without a specific decision: ' + id);
    }
  }
  const observations = [...page.servingValues].map(([input,value])=>
    Object.fromEntries(Object.entries({input,...value}).filter(([,entry])=>entry !== undefined)));
  if (page.hasAuthoredServing) {
    const [serving] = expected.servings ?? [];
    const portion = page.portionSource;
    const sourceIdentity = portion?.kind === 'source-derived' && portion.record && portion.portionId
      ? portion.record + '#' + portion.portionId : portion?.kind === 'illustrative' ? 'illustrative' : null;
    if (expected.servings?.length !== 1 || serving.grams !== page.grams ||
        !sourceIdentity || serving.portionRecord !== sourceIdentity ||
        serving.preparation !== page.preparation || !isDeepStrictEqual(serving.source,page.portionSource) ||
        !isDeepStrictEqual(serving.observations?.map(({render,...observation})=>observation),observations) ||
        observations.some(value => {
          const panel = expected.panels?.find(panel => panel.id === serving.panelId);
          const key = value.mainKey ?? value.sourceKey;
          const used = value.mainKey ? materialData?.nutrition_source :
            resolveServingSupplementary(materialData?.nutrition_supplementary_sources,value);
          const identity = used?.fdc_id ? 'FDC ' + used.fdc_id : used?.source_url ?? used?.record_id;
          const unit = value.mainKey ? key.split('_').at(-1) : used?.unit;
          const amount = value.mainKey ? value.value : used?.value;
          const scale = {g:1000,mg:1,ug:0.001,'µg':0.001};
          const same = entry => unit === entry.unit ? amount === entry.amount :
            Boolean(scale[unit] && scale[entry.unit] &&
              Math.abs(amount*scale[unit]-entry.amount*scale[entry.unit]) < 1e-9);
          return !used || !identity || !portionSourceMatches(page,materialData?.id,used,
              used.evidence_material ?? used.material ?? used.food_name) || panel?.record !== identity || panel?.basis !== used.basis ||
            (used.material ?? used.food_name) !== panel?.material ||
            (!value.mainKey && panel.preparation !== used.preparation) ||
            !panel.values.some(entry => entry.sourceKey === key && same(entry));
        })) fail('FP-08','Reviewed portion or observations differ from the actual calculation inputs.');
  } else if (expected.servings?.length) {
    fail('FP-08','Reviewed serving is not connected to the page calculation.');
  }
  return issues;
}

export function renderedInventoryIssues({inventory, contract, source, actual, relationships = []}) {
  const errors = [];
  const checked = contract?.visibleText ?? [];
  const bindings = new Set();
  function requireBinding(record, section, label, destinations = []) {
    if (record?.display === 'not-shown' && record.reason?.trim() && record.basis?.length) return;
    const check = record?.render;
    const key = check && [check.section,check.rowId,check.selector].join('|');
    if (!key || bindings.has(key) || (section && check.section !== section) ||
        !(check.rowId || check.selector) || !check.text?.trim() ||
        destinations.some(href=>!(check.hrefs ?? []).includes(href)) ||
        !checked.some(candidate=>isDeepStrictEqual(candidate,check))) {
      errors.push('Missing or reused rendered record binding: '+label);
    } else bindings.add(key);
  }
  for (const claim of inventory.claims ?? []) {
    const authored = source.visibleClaimDigests.includes(claim.sha256);
    if (authored || claim.published || claim.display) requireBinding(claim,null,claim.sha256);
  }
  for (const pattern of inventory.patterns ?? []) requireBinding(pattern,'dietary-pattern-contributions',pattern.id);
  for (const study of inventory.studies ?? []) {
    const id=study.id.replace(/^study:/,'');
    if (study.display !== 'not-shown' && study.render?.rowId !== id) {
      errors.push('Rendered study does not identify its catalogue evidence row: '+study.id);
    }
    requireBinding(study,'biological-exploration',study.id,actual.page.studyDestinations?.[id]);
  }
  for (const [id, scope] of actual.contributions) {
    if (['selected-nutrient','selected-additional'].includes(scope)) {
      const row=relationships.find(relationship=>relationship.id===id);
      const pm=row?.pm_page;
      requireBinding(inventory.renderedRelationships?.[id],'biological-exploration',id,
        typeof pm==='string' && pm.startsWith('/') ? [pm] : []);

    }
  }
  for (const ref of inventory.references ?? []) requireBinding(ref,'references',ref.id);
  const links = contract?.citations ?? [];
  const citationBindings = inventory.citations ?? [];
  if (!isDeepStrictEqual(citationBindings.map(({interaction,display,reason,basis,...location})=>location),source.citations) ||
      citationBindings.some(citation=>citation.display === 'not-shown'
        ? !citation.reason?.trim() || !citation.basis?.length
        : !links.some(link=>isDeepStrictEqual(link,citation.interaction)) ||
          citation.interaction.to !== 'food-source-'+citation.id ||
          citation.interaction.blockId !== citation.blockId || citation.interaction.blockText !== citation.blockText ||
          citation.interaction.occurrence !== citation.occurrence) ||
      new Set(citationBindings.filter(row=>row.interaction).map(row=>JSON.stringify(row.interaction))).size !==
        citationBindings.filter(row=>row.interaction).length) {
    errors.push('Numbered citations lack an exact, unique interaction or signed non-display decision.');
  }
  return errors;
}
