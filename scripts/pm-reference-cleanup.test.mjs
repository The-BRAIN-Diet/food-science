import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import matter from 'gray-matter';
import {compile} from '@mdx-js/mdx';
import {escapeMarkdownHeadingIds} from '@docusaurus/utils';
import {loadBibIndex} from './lib/bib-citation-format.mjs';
import {
  validatePmReferenceIntegrity,
  replacePmReferencesSection,
  renderNumberedPmReferencesSection,
} from './lib/pm-reference-index.mjs';

const inventory = JSON.parse(fs.readFileSync('review/pm-reference-cleanup-2026-11-04/inventory.json'));
const bibliography = loadBibIndex();

for (const {file} of inventory) {
  test(file, async () => {
    const {data, content} = matter(fs.readFileSync(file, 'utf8'));
    assert.doesNotMatch(content, /PM-local source records|Historical reference narrative, retained/);
    for (const reference of data.references) {
      assert.match(reference, /\/docs\/papers\/BRAIN-Diet-References#/);
      const key = reference.match(/#([^)]*)/)[1];
      assert.ok(bibliography.has(key), key);
    }
    await compile(escapeMarkdownHeadingIds(content));
    const issues = validatePmReferenceIntegrity(data.references, content)
      .filter(issue => !issue.code.startsWith('pm_body_citation'));
    assert.deepEqual(issues, []);

    const block = renderNumberedPmReferencesSection(data.references);
    assert.ok(replacePmReferencesSection(content, block));
    assert.throws(() => replacePmReferencesSection(content + '\n### PM-local source records\n', block), /withdrawn/);
  });
}
