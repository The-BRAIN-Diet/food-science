import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {buildInterventionFoodSubstance} from './lib/intervention-food-substance.mjs';
import {projectInterventionWheel} from './lib/intervention-wheel.mjs';

test('SOP wheel contains all canonical numbered-system SOPs with unique owning record links', () => {
  const root = process.cwd();
  const records = buildInterventionFoodSubstance(root).records;
  const expected = records.filter(record => /^BRS[1-6]$/.test(record.brs) && record.field === 'system_optimisation_practices');
  const actual = JSON.parse(fs.readFileSync('static/explore/food-wheel/two-ring/interventions.generated.json', 'utf8'));
  assert.deepEqual(actual, projectInterventionWheel(root, records));
  assert.deepEqual(actual.sop.map(record => record.id), expected.map(record => record.id));
  assert.equal(new Set(actual.sop.map(record => record.source)).size, actual.sop.length);
  for (const id of ['PM1-SOP-6', 'PM1-SOP-10']) {
    assert.ok(!actual.sop.some(record => record.id === 'BRS6-FM1-PM1::' + id));
  }
  assert.ok(actual.lifestyle.every(item => records.find(record => record.id === item.id)?.field === 'lifestyle_priorities'));
});
