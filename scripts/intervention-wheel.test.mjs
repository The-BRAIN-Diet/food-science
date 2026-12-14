import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {buildInterventionFoodSubstance} from './lib/intervention-food-substance.mjs';
import {projectInterventionWheel} from './lib/intervention-wheel.mjs';

test('SOP wheel follows the approved numbered-system shortlist', () => {
  const root = process.cwd();
  const records = buildInterventionFoodSubstance(root).records;
  const actual = JSON.parse(fs.readFileSync('static/explore/food-wheel/two-ring/interventions.generated.json', 'utf8'));
  assert.deepEqual(actual, projectInterventionWheel(root, records));
  const {wheel_shortlist: shortlist, practices} = JSON.parse(fs.readFileSync('registry/dietary-optimisation-practices.json', 'utf8'));
  const selected = practices.filter(practice => shortlist.includes(practice.id));
  const links = selected.flatMap(practice => [
    ...practice.protocol_links.map(link => link.pm + '::' + link.atom_id),
    ...(practice.contextual_pm_links ?? []).map(file => {
      const pm = fs.readFileSync(file, 'utf8').match(/^pm_id: (.+)$/m)[1];
      return practice.protocol_links.some(link => link.pm === pm) ? null : pm + '::' + practice.id;
    }).filter(Boolean),
  ]);
  assert.equal(actual.sop.length, 23);
  assert.deepEqual(actual.sop.map(record => record.id).sort(), links.sort());
  assert.equal(new Set(actual.sop.map(record => record.id)).size, actual.sop.length);
  assert.ok(actual.sop.every(record => record.source && record.context));
  for (const id of ['PM1-SOP-6', 'PM1-SOP-10']) {
    assert.ok(!actual.sop.some(record => record.id === 'BRS6-FM1-PM1::' + id));
  }
  assert.ok(actual.lifestyle.every(item => records.find(record => record.id === item.id)?.field === 'lifestyle_priorities'));
});
