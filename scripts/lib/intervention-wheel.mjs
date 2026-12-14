import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import {loadBibIndex} from './bib-citation-format.mjs';

const legacyAnchors = new Map([
  ['BRS3-FM1-PM1::PM1-SOP-DEFERRED-1', 'brs3-pm1-sop-meal-nfkb-1'],
]);

export function projectInterventionWheel(root, records) {
  const projection = {sop: [], lifestyle: []};
  const { practices, wheel_shortlist: shortlist } = JSON.parse(
    fs.readFileSync(path.join(root, 'registry/dietary-optimisation-practices.json'), 'utf8'),
  );
  const practicesById = new Map(practices.map(practice => [practice.id, practice]));
  const protocolRecords = new Map(records.map(record => [record.id, record]));
  const selected = shortlist.map(id => {
    const practice = practicesById.get(id);
    if (practice?.status !== 'admitted') throw new Error('Wheel practice must be admitted: ' + id);
    return practice;
  });
  const selectedProtocols = selected.flatMap(practice => practice.protocol_links.map(link => {
    const id = link.pm + '::' + link.atom_id;
    const record = protocolRecords.get(id);
    if (record?.field !== 'system_optimisation_practices') throw new Error('Missing Wheel SOP: ' + id);
    return record;
  }));
  const seen = new Set();
  const bibliography = loadBibIndex(path.join(root, 'static/bibtex/BRAIN-diet.bib'));
  for (const record of [...selectedProtocols, ...records.filter(item => item.field === 'lifestyle_priorities')]) {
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
    const admission = atom.admission_decision?.status ?? atom.status;
    if (selectedProtocols.includes(record) && (['provisional', 'unestablished', 'not-admitted', 'pending'].includes(admission) ||
        ['No', 'Unset'].includes(atom.intervention_admitted))) {
      throw new Error('Wheel SOP has a conflicting protocol admission: ' + record.id);
    }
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
  for (const practice of selected) {
    const protocolPms = new Set(practice.protocol_links.map(link => link.pm));
    for (const file of practice.contextual_pm_links ?? []) {
      const { pm_id: pm } = matter(fs.readFileSync(path.join(root, file), 'utf8')).data;
      const brs = /^BRS[1-6](?=-)/.exec(pm)?.[0];
      if (!brs || protocolPms.has(pm)) continue;
      const owner = practice.owners?.[0];
      if (!owner || !fs.existsSync(path.join(root, owner))) throw new Error('Missing Wheel practice owner: ' + practice.id);
      projection.sop.push({
        id: pm + '::' + practice.id,
        brs,
        name: practice.title,
        citations: [],
        intervention: practice.title,
        finding: practice.assessment?.proposition_and_sources,
        context: practice.assessment?.application_boundary,
        source: '/' + owner.replace(/\.mdx?$/, '') + '/',
        citation: pm + ' · Contextual practice',
      });
    }
  }
  return projection;
}
