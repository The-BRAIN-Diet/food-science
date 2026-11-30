#!/usr/bin/env node
import fs from 'node:fs';
import {load} from 'cheerio';
import matter from 'gray-matter';
import {buildPmReferenceRecords} from './lib/pm-reference-index.mjs';
import {loadSecRegistry} from './lib/sec-assessments.mjs';
import {resolveSecAssessment, secAssessmentView, secAuditAnchor} from '../src/lib/secAssessments.mjs';

const [source, rendered, bibliography] = process.argv.slice(2);
if (!source || !rendered || !bibliography) {
  throw Error('Usage: node scripts/check-rendered-pm-review.mjs <PM source> <rendered PM index.html> <rendered bibliography index.html>');
}
const {data} = matter(fs.readFileSync(source, 'utf8'));
const $ = load(fs.readFileSync(rendered, 'utf8'));
const bib = load(fs.readFileSync(bibliography, 'utf8'));
const registry = loadSecRegistry();
const refs = new Map(buildPmReferenceRecords(data.references).map(ref => [ref.number, ref]));
const issues = [];
const report = (condition, message) => { if (!condition) issues.push(message); };
const byId = (root, id) => root(`[id="${id}"]`);
const origin = 'http://preview.invalid';
const pathOf = href => new URL(href, origin).pathname.replace(/\/$/, '');
const pmPath = pathOf($('link[rel=canonical]').attr('href') || '/' + source.replace(/\.mdx?$/, ''));
const bibliographyPath = '/docs/papers/BRAIN-Diet-References';

for (const sop of data.system_optimisation_practices || []) {
  if (sop.intervention_admitted !== 'Yes') continue;
  const row = byId($, sop.atom_id.toLowerCase());
  const actual = row.closest('[data-brs-sop-category]').attr('data-brs-sop-category');
  report(row.length === 1 && !!sop.optimisation_category && actual === sop.optimisation_category,
    `${sop.atom_id}: expected one row in ${sop.optimisation_category}, found ${row.length} in ${actual || 'no category'}`);
}
for (const finding of data.scientific_findings || []) {
  if ((finding.presentation || 'mechanistic-basis') !== 'mechanistic-basis' ||
      data.scientific_principle_ids?.includes(finding.id) || !finding.sec_assessment_ref) continue;
  const resolved = resolveSecAssessment(registry, {pmId: data.pm_id, finding});
  if (!resolved.record) {
    issues.push(`${finding.id}: ${resolved.errors.map(error => error.message).join(', ')}`);
    continue;
  }
  const {score} = secAssessmentView(resolved.record);
  if (score === null) continue;
  const row = byId($, finding.id.toLowerCase());
  const collapsed = row.children('.brain-sf-finding').children('.brs-fm-hub-shell').children('.brain-sf-confidence-compact');
  const audit = '?review=1#' + secAuditAnchor(resolved.record);
  report(row.length === 1 && collapsed.find(`a[href="${audit}"]`).length === 1 &&
    collapsed.text().includes(`${score}/8`), `${finding.id}: collapsed score must be ${score}/8 and link to ${audit}`);
}

const article = $('#pm-main-content');
const main = article.length ? article : $('article');
for (const link of main.find('a[href], [data-pm-study-key]').get()) {
  const node = $(link);
  const href = node.attr('href') || '';
  const key = node.attr('data-pm-study-key');
  if (href && pathOf(href) === bibliographyPath) {
    report(node.prev('[id^="pm-ref-"]').length === 1, `Direct bibliography link outside a numbered PM reference: ${href}`);
  }
  const match = href.match(/#pm-ref-(\d+)$/);
  if (!match && !key) continue;
  if (match && !key && !href.startsWith('#') && !href.startsWith('?') && pathOf(href) !== pmPath) continue;
  if (!match) {
    issues.push(`${key}: missing a numbered PM reference link`);
    continue;
  }
  const number = Number(match[1]);
  const ref = refs.get(number);
  const target = byId($, `pm-ref-${number}`);
  const bibliographyHref = target.next('a').attr('href');
  report((href.startsWith('#') || href.startsWith('?') || pathOf(href) === pmPath) && ref && (!key || key === ref.citationKey) && node.text().trim() === `[${number}]`,
    `${key || href}: expected a bracketed link to the intended numbered PM reference`);
  report(target.length === 1 && bibliographyHref && pathOf(bibliographyHref) === bibliographyPath &&
    new URL(bibliographyHref, origin).hash === `#${ref?.citationKey}` &&
    byId(bib, ref?.citationKey).length === 1,
    `Reference ${number}: expected the master bibliography record ${ref?.citationKey}`);
}
if (issues.length) {
  console.error(issues.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${data.pm_id}: rendered SOP categories, pinned Finding scores and citation routes passed.`);
}
