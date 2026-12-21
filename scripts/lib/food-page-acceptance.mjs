import matter from 'gray-matter';
import {isDeepStrictEqual} from 'node:util';

export function foodRecord(raw) {
  const {data, content} = matter(raw);
  return {data, content,
    patterns: [...content.matchAll(/(?:\bpattern|["']pattern["'])\s*:\s*['"]([a-z0-9-]+)['"]/g)].map(match => match[1]),
    evidence: /^<BiologicalContributions\b/m.test(content)};
}

function localReferences(content) {
  return [...content.matchAll(/(?:\]\(|href=["'])(#(?:food-source-|food-supply-)[\w-]+)/g)]
    .map(match => match[1].slice(1));
}

function structuredServing(content) {
  return /\b(?:serving\s*=|export\s+const\s+benefitServing\b)/.test(content);
}

export function acceptanceIssues({slug, raw, expected, review, render, patternIds, checks = {}}) {
  const {data, content, patterns, evidence} = foodRecord(raw);
  const issues = [];
  const fail = (gate, reason) => issues.push({slug, gate, reason});
  if (data.food_page_layout !== 'integrated' || !/^<FoodOverview>/m.test(content) ||
      !/^<FoodPageLeadSections>/m.test(content)) {
    fail('FP-01', 'Canonical integrated layout or its required shared components are missing.');
  }
  for (const issue of checks.canonical ?? []) fail('FP-01', issue);
  if (!expected) {
    fail('FP-02', 'No independently anchored source inventory exists for this active food.');
    expected = {};
  }
  for (const component of expected.components ?? []) {
    if (!new RegExp('^<' + component + '\\b','m').test(content)) {
      fail('FP-01', 'Approved reference component is missing: ' + component);
    }
  }
  for (const [key, value] of Object.entries(expected.composition ?? {})) {
    if (!isDeepStrictEqual(data.nutrition_per_100g?.[key], value)) {
      fail('FP-02', 'Baseline composition differs for ' + key + '. Resolve against the source in independent review.');
    }
  }
  if (expected.source && !isDeepStrictEqual(data.nutrition_source, expected.source)) {
    fail('FP-08', 'The primary composition source differs from the inventoried material.');
  }
  for (const issue of checks.provenance ?? []) fail('FP-08', issue);

  const decisions = review?.patterns ?? {};
  const reasons = new Set();
  for (const pattern of patternIds) {
    const decision = decisions[pattern];
    if (!decision?.reason?.trim() || !decision?.basis?.length ||
        !['visible', 'covered', 'gap', 'none'].includes(decision?.disposition)) {
      fail('FP-03', 'Missing independent, evidence-based decision for ' + pattern);
    } else {
      const reason = decision.reason.trim().toLowerCase();
      if (reasons.has(reason)) fail('FP-03', 'Repeated generic reasoning for ' + pattern);
      reasons.add(reason);
      if ((decision.disposition === 'visible') !== patterns.includes(pattern)) {
        fail('FP-03', 'Authored pattern conflicts with its independent decision: ' + pattern);
      }
    }
  }
  for (const pattern of expected.patterns ?? []) {
    if (!patterns.includes(pattern)) fail('FP-03', 'Previously displayed pattern removed: ' + pattern);
  }
  const currentRelationships = new Set(checks.relationshipIds ?? []);
  for (const id of expected.relationshipIds ?? []) {
    if (!currentRelationships.has(id)) fail('FP-04', 'Previously verified relationship missing from the current inventory: ' + id);
  }
  const dispositions = review?.relationships ?? {};
  for (const id of currentRelationships) {
    const decision = dispositions[id];
    if (!['principal', 'additional', 'advanced', 'composition-only', 'deferred'].includes(decision?.disposition) ||
        !decision?.reason?.trim() || !decision?.basis?.length) {
      fail('FP-05', 'Relationship requires an independently reviewed disposition: ' + id);
    } else {
      const shown = {'selected-nutrient':'principal','selected-additional':'additional'}[checks.dispositions?.[id]];
      if ((shown && shown !== decision.disposition) ||
          (!shown && checks.dispositions && ['principal','additional'].includes(decision.disposition))) {
        fail('FP-05', 'Reviewed disposition conflicts with the published selection: ' + id);
      }
    }
  }
  for (const issue of checks.selection ?? []) fail('FP-06', issue);
  for (const id of expected.principalIds ?? []) {
    if (!(checks.principalIds ?? []).includes(id)) fail('FP-06', 'Accepted principal contribution removed: ' + id);
  }
  const evidenceRequired = typeof review?.inventory?.requiresEvidence === 'boolean' ? review.inventory.requiresEvidence : expected.evidence || currentRelationships.size > 0;
  if (evidenceRequired && !evidence &&
      !(review?.evidenceAbsence?.reason && review.evidenceAbsence.basis?.length)) {
    fail('FP-07', 'Canonical evidence component is absent despite inventoried evidence or verified relationships.');
  }
  if (!structuredServing(content) && checks.servingRequired) {
    fail('FP-08', 'A preparation-specific serving is required by the independently screened nutrient inventory.');
  }
  for (const issue of checks.citations ?? []) fail('FP-09', issue);
  for (const anchor of localReferences(content)) {
    if (anchor.startsWith('food-source-') && !content.includes(`id="${anchor}"`) && !content.includes(`id='${anchor}'`)) {
      fail('FP-09', 'Missing local reference anchor: ' + anchor);
    }
  }
  for (const key of ['substance_relationships', 'nutrition_supplementary_sources']) {
    for (const record of expected[key] ?? []) {
      if (!(data[key] ?? []).some(row => isDeepStrictEqual(row, record))) {
        fail('FP-10', 'Inventoried record changed or removed: ' + (record.key ?? record.substance ?? key));
      }
    }
  }
  for (const record of data.nutrition_supplementary_sources ?? []) {
    if (!Object.hasOwn(data.nutrition_per_100g ?? {}, record.key) || !Number.isFinite(record.value)) continue;
    const raw = /\braw\b/i.test(data.nutrition_source?.food_name ?? '');
    const other = [record.preparation, record.material, record.source_note, record.source_url].join(' ');
    if (raw && /\b(?:cooked|moist heat)\b/i.test(other) &&
        !(record.preparation && record.material && record.basis && record.source_url)) {
      fail('FP-11', 'Raw and cooked values for ' + record.key + ' lack independently identified panel metadata.');
    }
  }

  if (!review?.signature || !review?.sourceBound) {
    fail('FP-02', 'Missing independent composition, claim and applicability review bound to this source.');
  }
  for (const viewport of ['desktop', 'mobile']) {
    if (!render?.[viewport]?.passed) fail('FP-12', 'Missing functional acceptance at ' + viewport + ' width.');
  }
  return issues;
}
