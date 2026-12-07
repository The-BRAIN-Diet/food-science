import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {loadBibIndex} from './bib-citation-format.mjs';

const legacyAnchors = new Map([
  ['BRS3-FM1-PM1::PM1-SOP-DEFERRED-1', 'brs3-pm1-sop-meal-nfkb-1'],
]);

export function projectInterventionWheel(root, records) {
  const projection = {sop: [], lifestyle: []};
  const seen = new Set();
  const bibliography = loadBibIndex(path.join(root, 'static/bibtex/BRAIN-diet.bib'));
  for (const record of records) {
    if (!/^BRS[1-6]$/.test(record.brs)) continue;
    const [file, locator] = record.source_record.split('#');
    const doc = matter(fs.readFileSync(path.resolve(root, file), 'utf8'));
    const atom = doc.data[record.field]?.find(item => item.atom_id === record.atom_id);
    if (!atom || doc.data.pm_id !== record.pm || locator !== record.field + '/' + record.atom_id || seen.has(record.id)) {
      throw new Error('Invalid intervention source: ' + record.id);
    }
    const ids = [...doc.content.matchAll(/(?:id="|\{#)([^"}]+)["}]/g)].map(match => match[1]);
    const id = record.atom_id.toLowerCase();
    const matching = ids.includes(id) ? [id] : ids.filter(value => value.endsWith('-' + id) && !value.startsWith('sec-'));
    const anchor = legacyAnchors.get(record.id) ?? matching[0] ?? id + '-evidence';
    if (matching.length > 1 || ids.filter(value => value === anchor).length !== 1) {
      throw new Error('Missing or ambiguous wheel anchor: ' + record.id + ' #' + anchor);
    }
    seen.add(record.id);
    const kind = record.field === 'system_optimisation_practices' ? 'sop' : 'lifestyle';
    const citations = [...new Set((record.evidence?.citation_keys ?? []).flatMap(key => {
      const entry = bibliography.get(key);
      if (!entry?.year || entry.authorLabel === entry.year) return [];
      const author = entry.authorLabel.slice(0, -entry.year.length).trim().split(/ et al\.| & /)[0];
      return author ? [author + ' ' + entry.year] : [];
    }))];
    projection[kind].push({
      id: record.id,
      brs: record.brs,
      name: record.label,
      citations,
      intervention: atom.input,
      finding: atom.biologicalRelationship?.measuredEffect || atom.biological_role,
      context: [atom.biological_role, record.limitation].filter(Boolean).join(' '),
      source: '/' + file.replace(/\.mdx?$/, '') + '/#' + anchor,
      citation: record.pm + ' · ' + record.atom_id,
    });
  }
  return projection;
}
