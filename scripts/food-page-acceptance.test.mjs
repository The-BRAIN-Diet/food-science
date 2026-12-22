import test from 'node:test';
import assert from 'node:assert/strict';
import {acceptanceIssues} from './lib/food-page-acceptance.mjs';

const patternIds = ['marine-foods','protein-diversity','plant-diversity','one-carbon-and-phospholipid-support',
  'antioxidant-network-support','mitochondrial-nutrient-complementarity','polyphenol-rich-foods','fermented-foods'];

function control() {
  const raw = `---
id: seafood
food_page_layout: integrated
nutrition_source:
  food_name: Oyster, eastern, raw
nutrition_per_100g:
  epa_mg: 177
---
<FoodOverview>
Provides EPA.
</FoodOverview>
<FoodPageLeadSections>
</FoodPageLeadSections>
<FoodPatternSummary contributions={[{pattern: "marine-foods"}]} />
<BiologicalContributions serving={portion} />
[Source](#food-source-1)
<div id="food-source-1"></div>
`;
  return {slug: 'seafood', raw, patternIds,
    expected: {composition: {epa_mg: 177}, patterns: ['marine-foods'], evidence: true,
      relationshipIds: ['pm-epa'], principalIds: ['pm-epa']},
    checks: {relationshipIds: ['pm-epa'], principalIds: ['pm-epa'], servingRequired: true},
    review: {signature: 'fixture', sourceBound: true,
      relationships: {'pm-epa': {disposition:'principal', reason:'Verified EPA provision', basis:['source-1']}},
      patterns: Object.fromEntries(patternIds.map(id => [id, {
        reason: 'Reviewed separately for ' + id, disposition: id === 'marine-foods' ? 'visible' : 'none', basis:['source-1'],
      }]))},
    render: {mobile: {passed: true}, desktop: {passed: true}}};
}

function rejects(name, gate, mutate) {
  test(name, () => {
    const candidate = control();
    mutate(candidate);
    assert.ok(acceptanceIssues(candidate).some(issue => issue.gate === gate));
  });
}

test('complete control', () => assert.deepEqual(acceptanceIssues(control()), []));
test('control with no qualifying biological benefit', () => {
  const candidate = control();
  candidate.raw = candidate.raw.replace(/^<BiologicalContributions.*$/m, '');
  candidate.expected = {composition: {epa_mg: 177}, patterns: ['marine-foods']};
  candidate.checks = {};
  assert.deepEqual(acceptanceIssues(candidate), []);
});
rejects('removed evidence component even with disposition coverage', 'FP-07', c => {
  c.raw = c.raw.replace(/^<BiologicalContributions.*$/m, '');
});
rejects('omitted Marine Foods', 'FP-03', c => {
  c.raw = c.raw.replace(/^<FoodPatternSummary.*$/m, '');
});
rejects('generic eight-pattern exclusions', 'FP-03', c => {
  for (const decision of Object.values(c.review.patterns)) Object.assign(decision, {disposition:'none',reason:'Not applicable'});
});
rejects('removed verified relationship', 'FP-04', c => { c.checks.relationshipIds = []; });
rejects('removed accepted principal', 'FP-06', c => { c.checks.principalIds = []; });
rejects('removed composition while claim remains', 'FP-02', c => { c.raw = c.raw.replace('  epa_mg: 177','  other: 1'); });
rejects('unlabelled cooked Pacific oyster added to raw panel', 'FP-11', c => {
  c.raw = c.raw.replace('  epa_mg: 177','  epa_mg: 177\nnutrition_supplementary_sources:\n  - key: epa_mg\n    value: 876\n    source_note: Pacific oyster cooked moist heat');
});
rejects('broken citation anchor despite visible link', 'FP-09', c => { c.raw = c.raw.replace('id="food-source-1"','id="other"'); });
rejects('serving removed while eligible rows are deferred', 'FP-08', c => {
  c.raw = c.raw.replace(' serving={portion}', '');
  c.review.relationships['pm-epa'].disposition = 'deferred';
});
rejects('new integrated page cannot inherit a historical waiver', 'FP-02', c => {
  c.slug = 'z-new-food';
  c.expected = null;
  c.review = null;
});
rejects('missing mobile interaction proof', 'FP-12', c => { delete c.render.mobile; });

test('cooked household measure cannot support a raw oyster observation', async () => {
  const {servingPreparationMatches} = await import('./lib/food-benefit-selection.mjs');
  assert.equal(servingPreparationMatches('cooked, moist heat','Mollusks, oyster, eastern, wild, raw'), false);
  assert.equal(servingPreparationMatches('raw','Mollusks, oyster, eastern, wild, raw'), true);
});

test('render acceptance requires reviewed evidence counterpart and Substance destinations', async () => {
  const {assertRendered, viewports} = await import('./lib/food-page-approval.mjs');
  const contract = {
    sections: ['overview', 'biological-exploration'],
    heroLinks: ['#biological-exploration'],
    evidenceLinks: [],
    evidenceCounterparts: ['food-supply-example'],
    substanceLinks: ['/docs/substances/nutrients/example'],
  };
  const rendered = Object.fromEntries(Object.entries(viewports).map(([view, viewport]) => [view, {
    passed: true,
    capture: 'food-' + view + '.png',
    viewport,
    sections: contract.sections,
    heroLinks: contract.heroLinks,
    evidenceLinks: [],
    evidenceCounterparts: contract.evidenceCounterparts,
    substanceLinks: contract.substanceLinks,
    visibleText: [],
  }]));
  const capture = () => Buffer.from('89504e470d0a1a0a', 'hex');
  assertRendered('food', contract, rendered, capture);
  assert.throws(() => assertRendered('food', contract, {
    ...rendered, mobile: {...rendered.mobile, substanceLinks: []},
  }, capture), /failed functional acceptance/);
  assert.throws(() => assertRendered('food', contract, {
    ...rendered, desktop: {...rendered.desktop, evidenceCounterparts: ['food-supply-other']},
  }, capture), /failed functional acceptance/);
});
