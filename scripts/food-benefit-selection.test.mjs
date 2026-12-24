import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {acceptedPrincipalIssues, selectionInventory, runHealthBenefitSelectionValidation, servingPreparationMatches} from './lib/food-benefit-selection.mjs';
import {patternDispositionIssues, runCanonicalValidation} from './lib/food-page-validation.mjs';
import {foodServingProjection, foodServingAssessment} from '../src/utils/foodServingProjection.mjs';

const root = new URL('../', import.meta.url);
const baseline = JSON.parse(fs.readFileSync(new URL('review/food-health-benefit-accepted-principals.json', root)));
const foodsDir = fileURLToPath(new URL('docs/foods/', root));

test('accepted sulforaphane, creatine, epicatechin and zinc retain their scope and placement', () => {
  const cases = {
    'broccoli-sprouts': ['study:broccoli-sprouts-sulforaphane-airway', 'selected-study'],
    broccoli: ['study:broccoli-mustard-sulforaphane', 'selected-study'],
    beef: ['study:beef-creatine-energy-buffering', 'selected-study'],
    chicken: ['study:chicken-creatine-provision', 'selected-study'],
    heart: ['study:heart-creatine-provision', 'selected-study'],
    herring: ['study:herring-creatine-provision', 'selected-study'],
    cocoa: ['study:cocoa-epicatechin-provision', 'selected-study'],
    'cacao-powder': ['study:cacao-powder-epicatechin-provision', 'selected-study'],
    'cacao-nibs-raw': ['study:cacao-nibs-raw-epicatechin-provision', 'selected-study'],
    'dark-chocolate': ['study:dark-chocolate-epicatechin-provision', 'selected-study'],
  };
  const inventory = selectionInventory(fileURLToPath(root), foodsDir, Object.keys(cases));
  for (const [food, [id, reason]] of Object.entries(cases)) {
    assert.equal(new Map(inventory[food].contributions).get(id), reason, food);
    assert.deepEqual(inventory[food].unverifiedProvision, [], food);
  }
  assert.equal(new Map(inventory.beef.contributions).get('BRS5-FM1-PM1::PM1-DIT-5'), 'selected-nutrient');
  assert.equal(foodServingProjection('Zinc', {value: 4.48}, 100).percent, 27);
});

test('regenerating a ledger cannot silently demote an accepted principal row', () => {
  const food = 'broccoli-sprouts';
  const id = 'study:broccoli-sprouts-sulforaphane-airway';
  const regeneratedSelection = baseline.foods[food].filter(entry => entry !== id);
  assert.match(acceptedPrincipalIssues(food, regeneratedSelection, baseline)[0], /without recorded owner approval/);
  const approved = {...baseline, approvedDemotions: {[food]: {[id]: {
    reason: 'Example approved correction', approvalReference: 'reviewed owner decision',
  }}}};
  assert.deepEqual(acceptedPrincipalIssues(food, regeneratedSelection, approved), []);
});

test('distinctive composition and evidence gaps receive dispositions', () => {
  const cases = {
    garlic: [['composition:fructans', 'composition-no-pm']],
    ginger: [['candidate:gingerols', 'distinctive-evidence-gap']],
    grapes: [['composition:malvidin', 'composition-quantity-gap'], ['composition:petunidin', 'composition-quantity-gap']],
    herring: [['BRS4-FM1-PM3::PM3-DIT-1', 'same-substance']],
  };
  const inventory = selectionInventory(fileURLToPath(root), foodsDir, Object.keys(cases));
  for (const [food, pairs] of Object.entries(cases)) {
    const actual = new Map(inventory[food].contributions);
    for (const [id, reason] of pairs) assert.equal(actual.get(id), reason, food + ': ' + id);
  }
});

test('verified amino-acid provision and Chickpea potassium recover overflow without displacing accepted rows', () => {
  const aminoAcidId = 'BRS1-FM1-PM1::PM1-DIT-1';
  const potassiumId = 'BRS1-FM4-PM10::PM10-DIT-RECOVERY-POTASSIUM';
  const inventory = selectionInventory(fileURLToPath(root), foodsDir, ['beef', 'chickpeas', 'eggs', 'butter']);
  const phosphorusId = 'BRS4-FM1-PM1::PM1-DIT-6';
  assert.deepEqual(inventory.beef.page.additional, [aminoAcidId, phosphorusId]);
  assert.deepEqual(inventory.chickpeas.page.additional, [aminoAcidId, potassiumId, phosphorusId]);
  for (const {contributions, invalidAdditional} of [inventory.beef, inventory.chickpeas]) {
    assert.equal(new Map(contributions).get(aminoAcidId), 'selected-additional');
    assert.deepEqual(invalidAdditional, []);
  }
  assert.equal(new Map(inventory.eggs.contributions).get(aminoAcidId), 'selected-nutrient');
  assert.deepEqual(inventory.butter.page.additional, []);
  assert.equal(foodServingProjection('Indispensable amino-acid supply', {value: 18.59}, 100).percent, null);
});

test('food pages leave benefit and pattern section placement to the renderer', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-layout-validation-'));
  try {
    const source = fs.readFileSync(path.join(foodsDir, 'algal-oil.md'), 'utf8');
    const page = path.join(temp, 'algal-oil.md');
    fs.writeFileSync(page, source);
    assert.deepEqual(runCanonicalValidation(temp, 'algal-oil'), []);

    fs.writeFileSync(page, source.replace('<BiologicalContributions\n',
      '<BiologicalContributions\n  patternsBelowTable\n') +
      '\n## Dietary Pattern Contributions\n');
    const [{issues}] = runCanonicalValidation(temp, 'algal-oil');
    assert(issues.some(issue => issue.includes('obsolete patternsBelowTable')));
    assert(issues.some(issue => issue.includes('Use the shared renderer for Health Benefits')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('serving eligibility uses unrounded EFSA percentages while the display rounds', () => {
  const below = {value: 54.99};
  assert.equal(foodServingProjection('Phosphorus', below, 100).percent, 10);
  assert.equal(foodServingAssessment('Phosphorus', below, 100).eligibility, 'below-ten');
  assert.equal(foodServingAssessment('Phosphorus', {value: 55}, 100).eligibility, 'threshold-review');
  assert.equal(foodServingAssessment('Phosphorus', undefined, 100).eligibility, null);
  const c = foodServingAssessment('Vitamin C', {value: 10}, 100);
  assert.equal(c.basis, 'PRI');
  assert.equal(c.eligibility, 'below-ten');
});

test('a selected cooked serving cannot borrow a raw panel value', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-serving-validation-'));
  try {
    const slug = 'broccoli';
    const source = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
    assert.match(source, /preparation: 'raw broccoli'/);
    fs.writeFileSync(path.join(temp, slug + '.md'), source.replace("preparation: 'raw broccoli'", "preparation: 'cooked broccoli'"));
    const [{issues}] = runHealthBenefitSelectionValidation(temp, slug, fileURLToPath(root));
    assert(issues.some(issue => issue.includes('lacks a preparation-matched serving observation')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('the canonical validator catches long heroes and missing summary slots', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-hero-validation-'));
  try {
    const slug = 'algal-oil';
    const source = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
    fs.writeFileSync(path.join(temp, slug + '.md'), source
      .replace(/(<FoodOverview\b[^>]*>)[\s\S]*?<\/FoodOverview>/, '$1\n' + 'word '.repeat(101) + '\n</FoodOverview>')
      .replace('<FoodBenefitSummarySlot />', ''));
    const [{issues}] = runCanonicalValidation(temp, slug);
    assert(issues.some(issue => issue.includes('1–100 words')));
    assert(issues.some(issue => issue.includes('one shared summary slot')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('parallel authored explanations retain quantified anchovy rows without promoting rice study context', () => {
  const {anchovies, rice} = selectionInventory(fileURLToPath(root), foodsDir, ['anchovies', 'rice']);
  assert(anchovies.page.principals.every(id => anchovies.page.benefitIds.includes(id)));
  assert(!rice.page.benefitIds.includes('BRS5-FM2-PM5::PM5-DIT-1'));
});

test('unknown and incompatible preparations do not pass the serving gate', () => {
  assert.equal(servingPreparationMatches('plain food', 'unspecified food'), false);
  assert.equal(servingPreparationMatches('dry powder', 'raw root'), false);
  assert.equal(servingPreparationMatches('plain toasted wheat germ', 'Cereals ready-to-eat, wheat germ, toasted, plain'), true);
  assert.equal(servingPreparationMatches('crude wheat germ', 'Cereals ready-to-eat, wheat germ, toasted, plain'), false);
  assert.equal(servingPreparationMatches('roasted wheat germ', 'Cereals ready-to-eat, wheat germ, toasted, plain'), false);
  assert.equal(servingPreparationMatches('dry-heat cooked salmon', 'Fish, salmon, Atlantic, farmed, cooked, dry heat'), true);
  assert.equal(servingPreparationMatches('dried salmon', 'Fish, salmon, Atlantic, farmed, cooked, dry heat'), false);
  assert.equal(servingPreparationMatches('steamed broccoli', 'roasted broccoli'), false);
  assert.equal(servingPreparationMatches('boiled, drained sprouts', 'cooked, boiled, drained sprouts'), true);
});

test('Milk whole fortified serving binds to the matching USDA food and cup', () => {
  const whole = 'Milk, whole, 3.25% milkfat, with added vitamin D';
  assert.equal(servingPreparationMatches(whole, whole), true);
  assert.equal(servingPreparationMatches(whole, 'Milk, reduced fat, with added vitamin D'), false);
  assert.equal(servingPreparationMatches(whole, 'Milk, whole, 3.25% milkfat, without added vitamin D'), false);
  assert.equal(servingPreparationMatches(whole, 'raw milk'), false);
  const {milk} = selectionInventory(fileURLToPath(root), foodsDir, ['milk']);
  assert.deepEqual(milk.principalServingGaps, []);
  assert.equal(milk.contributions.filter(([,status]) => status === 'selected-nutrient').length, 4);
});

test('Oats provision accepts matched cooked protein and rejects borrowed or misidentified observations', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'oats-cooked-protein-'));
  const src = fs.readFileSync(path.join(foodsDir, 'oats.md'), 'utf8');
  try {
    const file = path.join(temp, 'oats.md');
    for (const [label, raw] of [
      ['matching cooked protein', src],
      ['wrong nutrient', src.replace('nutrient_id: "1003"', 'nutrient_id: "1219"')],
      ['wrong household measure', src.replace("portionId: '93456'", "portionId: '85379'")],
      ['conflicting raw preparation state', src.replace('preparation_state: cooked', 'preparation_state: raw')],
      ['missing preparation state', src.replace('    preparation_state: cooked\n', '')],
      ['non-protein row with cooked portion', src.replace("record.key === 'protein_cooked_usda_173905'", 'record.key === "cystine_cooked_mg"')],
      ['nonexistent supplementary key', src.replace("record.key === 'protein_cooked_usda_173905'", 'record.key === "missing"')],
    ]) {
      fs.writeFileSync(file, raw);
      const issues = runHealthBenefitSelectionValidation(temp, 'oats', fileURLToPath(root));
      assert.equal(issues.length === 0, label === 'matching cooked protein', label);
    }
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('Mussels protein serving must resolve the cooked profile and its exact household record', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'mussels-cooked-protein-'));
  const src = fs.readFileSync(path.join(foodsDir, 'mussels.md'), 'utf8');
  try {
    const file = path.join(temp, 'mussels.md');
    for (const [label, raw] of [
      ['matching cooked profile', src],
      ['same weight from the raw panel', src.replace("record: 'usda-fdc:174217', portionId: '93960'",
        "record: 'usda-fdc:174216', portionId: '93959'")],
      ['missing profile', src.replace("profile.id === 'usda-sr-174217'", "profile.id === 'missing'")],
      ['contradictory preparation', src.replace('    preparation: cooked', '    preparation: raw')],
      ['missing amino acid observation', src.replace('value: 0.267', 'value: null')],
    ]) {
      fs.writeFileSync(file, raw);
      const issues = runHealthBenefitSelectionValidation(temp, 'mussels', fileURLToPath(root));
      assert.equal(issues.length === 0, label === 'matching cooked profile', label);
    }
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('new foods cannot bypass layout and pattern review by omitting the declaration', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-layout-bypass-'));
  try {
    const slug = 'new-test-food';
    const page = path.join(temp, slug + '.md');
    const source = fs.readFileSync(path.join(foodsDir, 'algal-oil.md'), 'utf8');
    fs.writeFileSync(page, source.replace(/^food_page_layout: integrated\n/m, ''));
    assert(runCanonicalValidation(temp, slug)[0].issues.some(issue => issue.includes('must use the integrated')));
    fs.writeFileSync(page, source);
    assert(runCanonicalValidation(temp, slug)[0].issues.some(issue => issue.includes('eight canonical dietary patterns')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('Chicory Root preserves Plant Diversity and rejects a generic mechanism list', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'chicory-pattern-omission-'));
  try {
    const slug = 'chicory-root';
    const page = path.join(temp, slug + '.md');
    const source = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
    fs.writeFileSync(page, source.replace("pattern: 'plant-diversity'", "pattern: 'protein-diversity'") +
      '\n<details><summary>Related mechanism records</summary></details>\n');
    const [{issues}] = runCanonicalValidation(temp, slug);
    assert(issues.some(issue => issue.includes('reviewed disposition: plant-diversity')));
    assert(issues.some(issue => issue.includes('without a generic mechanism list')));
    const inventory = selectionInventory(fileURLToPath(root), foodsDir, [slug]);
    assert.equal(new Map(inventory[slug].contributions).get('composition:fructans'), 'composition-no-pm');
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('removing a verified anchovy contribution fails the omission gate', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-principal-removal-'));
  try {
    const slug = 'anchovies';
    const source = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
    fs.writeFileSync(path.join(temp, slug + '.md'),
      source.replace("principalRelationshipIds={['BRS1-FM3-PM7::PM7-DIT-1', ", 'principalRelationshipIds={['));
    const [{issues}] = runHealthBenefitSelectionValidation(temp, slug, fileURLToPath(root));
    assert(issues.some(issue => issue.includes('Accepted principal contribution removed') && issue.includes('PM7-DIT-1')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('pattern review requires a resolved disposition and a written reason', () => {
  const unknown = patternDispositionIssues('test-food', '', {
    'plant-diversity': {disposition: 'retained-for-review', reason: 'Unresolved'},
  });
  assert(unknown.some(issue => issue.endsWith('disposition: plant-diversity')));

  const missingReason = patternDispositionIssues('test-food', '', {
    'plant-diversity': {disposition: 'deferred', reason: ' '},
  });
  assert(missingReason.some(issue => issue.endsWith('disposition: plant-diversity')));

  const boundedDeferral = patternDispositionIssues('test-food', '', {
    'plant-diversity': {disposition: 'deferred', reason: 'Confirm fibre in the prepared drink.'},
  });
  assert(!boundedDeferral.some(issue => issue.endsWith('disposition: plant-diversity')));
});

test('serving preparation distinguishes frozen, ground, packed and weighed forms', () => {
  const incompatible = [
    ['raw edamame', 'frozen, unprepared edamame'],
    ['dried whole root', 'dry powder'],
    ['canned fish in water', 'canned fish in oil'],
    ['raw broccoli, weighed after cooking', 'raw broccoli'],
    ['raw fish', 'raw smoked fish'],
    ['canned fish', 'canned fish'],
  ];
  for (const [serving, material] of incompatible) {
    assert.equal(servingPreparationMatches(serving, material), false, serving + ' / ' + material);
  }
  assert.equal(servingPreparationMatches('shelled edamame, weighed frozen before cooking', 'Edamame, frozen, unprepared'), true);
  assert.equal(servingPreparationMatches('beef heart, weighed raw before cooking', 'Beef, heart, raw'), true);
  assert.equal(servingPreparationMatches('canned fish in water', 'fish, canned in water'), true);
});

test('selected nutrient cannot borrow a different canonical panel or portion weight', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-serving-source-'));
  try {
    const slug = 'heart';
    const source = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
    const invalid = [
      source.replace('fdc_id: 168625', 'fdc_id: 168626'),
      source.replace('grams: 100, preparation:', 'grams: 75, preparation:'),
      source.replace('serving={benefitServing}', 'serving={{grams: 100, preparation: "raw beef heart"}}'),
    ];
    for (const candidate of invalid) {
      assert.notEqual(candidate, source);
      fs.writeFileSync(path.join(temp, slug + '.md'), candidate);
      const inventory = selectionInventory(fileURLToPath(root), temp, [slug]);
      assert(inventory[slug].principalServingGaps.some(row => row.id === 'BRS4-FM1-PM1::PM1-DIT-1'));
    }
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('pattern register rejects noncanonical keys', () => {
  const issues = patternDispositionIssues('test-food', '', {
    'intact-matrices': {disposition: 'deferred', reason: 'Confirm the food matrix.'},
  });
  assert(issues.includes('Unknown dietary pattern disposition: intact-matrices'));
});

test('Mussels cannot use a cooked FDC household portion to scale a raw nutrient record', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'mussels-portion-source-'));
  try {
    const slug = 'mussels';
    // Replace the page's cooked provision fixture before injecting the raw iron case.
    const raw = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8')
      .replace(/^export const benefitServing = \{[\s\S]*?^\}\n/m, '')
      .replace(/^<BiologicalContributions\b[\s\S]*?^\/>\n/m, '');
    const page = path.join(temp, slug + '.md');
    const iron = 'BRS4-FM1-PM1::PM1-DIT-1';
    function fixture(source, portionMetadata = {}, servingGrams = 85) {
      const portion = {id: '93959', measure: '3 oz', grams: 85, preparation: 'raw blue mussels',
        basis: 'edible portion', source_reference: 'https://fdc.nal.usda.gov/food-details/174216/nutrients',
        ...portionMetadata};
      const yaml = Object.entries(portion).map(([field, value], i) =>
        `${i ? '      ' : '    - '}${field}: ${JSON.stringify(value)}`).join('\n');
      const integrated = /^food_page_layout: integrated$/m.test(raw)
        ? raw
        : raw.replace('---\n', '---\nfood_page_layout: integrated\n');
      return integrated.replace('  fdc_id: 174216', `  fdc_id: 174216\n  portions:\n${yaml}`) + `

export const benefitServing = {
  grams: ${servingGrams},
  preparation: 'raw blue mussels',
  ${source === undefined ? '' : `portionSource: ${JSON.stringify(source)},`}
  observations: {Iron: {value: frontMatter.nutrition_per_100g.iron_mg, unit: 'mg'}},
}

<BiologicalContributions
  serving={benefitServing}
  principalRelationshipIds={['${iron}']}
  summaryBenefits={{'${iron}': 'Provides iron.'}}
/>
`;
    }
    const rawPortion = {kind: 'source-derived', record: 'usda-fdc:174216', portionId: '93959'};
    const cases = [
      ['85 g from cooked FDC 174217', {...rawPortion, record: 'usda-fdc:174217', portionId: '93960'}, {}, false],
      ['cooked row relabelled as raw', {...rawPortion, portionId: '93960'}, {id: '93960'}, false],
      ['invented measure with a valid FDC citation', {...rawPortion, portionId: '99999999'}, {id: '99999999'}, false],
      ['invented label for a real row', rawPortion, {measure: '1 serving'}, false],
      ['invented weight repeated in record and serving', rawPortion, {grams: 86}, false, 86],
      ['authentic row cited to the wrong record', rawPortion,
        {source_reference: 'https://fdc.nal.usda.gov/food-details/174217/nutrients'}, false],
      ['missing provenance on a future migration', undefined, {}, false],
      ['unknown USDA measure', {...rawPortion, portionId: 'unknown'}, {}, false],
      ['weight differs from source measure', rawPortion, {grams: 86}, false],
      ['source measure is cooked', rawPortion, {preparation: 'boiled mussels'}, false],
      ['source measure includes shell', rawPortion, {basis: 'whole with shell'}, false],
      ['source measure has no citation', rawPortion, {source_reference: ''}, false],
      ['matching raw source record and edible portion', rawPortion, {}, true],
      ['illustrative raw edible weight', {kind: 'illustrative'}, {}, true],
    ];
    for (const [label, portionSource, metadata, accepted, servingGrams] of cases) {
      fs.writeFileSync(page, fixture(portionSource, metadata, servingGrams));
      const [issue] = selectionInventory(fileURLToPath(root), temp, [slug])[slug].principalServingGaps;
      assert.equal(issue?.id, accepted ? undefined : iron, label);
      const failures = runHealthBenefitSelectionValidation(temp, slug, fileURLToPath(root));
      assert.equal(failures[0].issues.some(message => message.includes('preparation-matched serving observation')), !accepted, label);
    }
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('salted chum roe serving requires the reviewed MEXT food and source', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'ikura-serving-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'salmon-roe';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const b12 = 'BRS2-FM1-PM1::PM1-DIT-4';
  const check = () => selectionInventory(fileURLToPath(root), cases, [slug])[slug];
  fs.writeFileSync(file, original);
  assert.deepEqual(check().principalServingGaps, []);
  for (const mutation of [
    original.replace("preparation: 'Chum salmon (Oncorhynchus keta), salted roe (ikura)'", "preparation: 'trout roe, raw'"),
    original.replace('source_url: https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7', 'source_url: https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_8'),
    original.replace('  vitamin_b12_ug: 47\n', '  vitamin_b12_ug: 48\n'),
  ]) {
    assert.notEqual(mutation, original);
    fs.writeFileSync(file, mutation);
    assert(check().principalServingGaps.some(row => row.id === b12));
  }
});

test('fresh parsley garnish uses the matched USDA fresh-leaf record without promoting a sub-threshold row', () => {
  const {parsley} = selectionInventory(fileURLToPath(root), foodsDir, ['parsley']);
  assert.equal(parsley.page.grams, 5);
  const rows = new Map(parsley.contributions);
  assert.equal(rows.get('BRS3-FM2-PM6::PM6-DIT-1'), 'below-ten');
  assert.equal(rows.get('BRS2-FM1-PM1::PM1-DIT-2'), 'below-five');
  assert.equal(servingPreparationMatches('dried parsley', 'Parsley, fresh'), false);
});

test('vitamin A EFSA percentages require RE or a reviewed source for converting USDA RAE', () => {
  assert.equal(foodServingProjection('Vitamin A', {value: 436, unit: 'µg RAE'}, 60).percent, null);
  const romaine = {value: 436, unit: 'µg RAE', vitaminAReferenceFdcId: 169247};
  const result = foodServingProjection('Vitamin A', romaine, 60);
  assert.equal(result.scaled.value, 261.6);
  assert.equal(result.percent, '70–80');
  assert.equal(foodServingProjection('Vitamin A', {...romaine, value: 437}, 60).percent, null);
  assert.equal(foodServingProjection('Vitamin A', {...romaine, vitaminAReferenceFdcId: 168421}, 60).percent, null);
  assert.equal(foodServingProjection('Vitamin A', {value: 241, vitaminAReferenceFdcId: 168421}, 50).percent, '32–37');
  assert.equal(foodServingProjection('Vitamin A', {value: 3296, vitaminAReferenceFdcId: 171060}, 44).percent, '194–223');
  assert.equal(foodServingProjection('Vitamin A', {value: 4948, vitaminAForm: 'retinol'}, 30).percent, '198–228');
});

test('Romaine vitamin A cannot use a different food’s conversion', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'romaine-vitamin-a-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'romaine-lettuce';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const check = () => selectionInventory(fileURLToPath(root), cases, [slug])[slug];
  fs.writeFileSync(file, original);
  assert.deepEqual(check().principalServingGaps, []);
  for (const mutation of [
    original.replace('vitaminAReferenceFdcId: 169247', 'vitaminAReferenceFdcId: 168421'),
    original.replace('vitaminAReferenceFdcId: 169247', 'vitaminAReferenceFdcId: 169247, vitaminAForm: "retinol"'),
  ]) {
    assert.notEqual(mutation, original);
    fs.writeFileSync(file, mutation);
    assert(check().principalServingGaps.some(row => row.id === 'BRS5-FM1-PM1::PM1-DIT-4'));
  }
});

test('matched beta-carotene amounts are composition records, not quantity gaps', () => {
  const cases = ['romaine-lettuce', 'watercress', 'avocado', 'bell-peppers', 'carrots', 'kale'];
  for (const [slug, entry] of Object.entries(selectionInventory(fileURLToPath(root), foodsDir, cases))) {
    assert.equal(new Map(entry.contributions).get('composition:betacarotene'), 'composition-no-pm', slug);
  }
});

test('measured lycopene needs a preparation-matched composition panel', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'lycopene-panel-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'watermelon';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const disposition = () => new Map(selectionInventory(fileURLToPath(root), cases, [slug])[slug].contributions)
    .get('composition:lycopene');
  fs.writeFileSync(file, original);
  assert.equal(disposition(), 'composition-no-pm');
  const material = 'evidence_material: Watermelon, raw';
  assert.ok(original.includes(material));
  fs.writeFileSync(file, original.replace(material, material + '\n    preparation_state: raw'));
  assert.equal(disposition(), 'composition-no-pm');
  for (const mismatch of [
    'evidence_material: Watermelon juice',
    material + '\n    preparation_state: juice',
    material + '\n    preparation_state: raw juice',
    material + '\n    quantity_citation_pending: true',
    material + '\n    pending: true',
  ]) {
    fs.writeFileSync(file, original.replace(material, mismatch));
    assert.equal(disposition(), 'composition-quantity-gap', mismatch);
  }
});

test('English walnut portions stay bound to the exact USDA material', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'walnut-serving-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'walnuts';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const gaps = () => selectionInventory(fileURLToPath(root), cases, [slug])[slug].principalServingGaps;
  fs.writeFileSync(file, original);
  assert.deepEqual(gaps(), []);
  for (const mutation of [
    original.replace("preparation: 'English walnut kernels (USDA 170187)'", "preparation: 'roasted walnut kernels'"),
    original.replace('  fdc_id: 170187', '  fdc_id: 170188'),
  ]) {
    assert.notEqual(mutation, original);
    fs.writeFileSync(file, mutation);
    assert.ok(gaps().some(row => row.input === 'Magnesium'));
  }
});

test('Quinoa protein uses the verified cooked cup and rejects a dry or mislabelled portion', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'quinoa-serving-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'quinoa';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const issues = () => runHealthBenefitSelectionValidation(cases, slug, fileURLToPath(root));
  fs.writeFileSync(file, original);
  assert.deepEqual(issues(), []);
  for (const mutation of [
    original.replace("preparation: 'Quinoa, cooked'", "preparation: 'Quinoa, uncooked'"),
    original.replace('label: 1 cup', 'label: 1 tablespoon'),
  ]) {
    assert.notEqual(mutation, original);
    fs.writeFileSync(file, mutation);
    assert.ok(issues().some(row => row.issues.some(issue => issue.includes('Indispensable amino-acid provision'))));
  }
});

test('Tempeh serving stays bound to the named USDA panel, separate from cooked tempeh', t => {
  const cases = fs.mkdtempSync(path.join(os.tmpdir(), 'tempeh-serving-'));
  t.after(() => fs.rmSync(cases, {recursive: true, force: true}));
  const slug = 'tempeh';
  const file = path.join(cases, slug + '.md');
  const original = fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8');
  const gaps = () => selectionInventory(fileURLToPath(root), cases, [slug])[slug].principalServingGaps;
  fs.writeFileSync(file, original);
  assert.deepEqual(gaps(), []);
  for (const mutation of [
    original.replace("preparation: 'Tempeh (USDA 174272)'", "preparation: 'Tempeh, cooked'"),
    original.replace('  fdc_id: 174272', '  fdc_id: 172467'),
  ]) {
    assert.notEqual(mutation, original);
    fs.writeFileSync(file, mutation);
    assert.ok(gaps().some(row => row.input === 'Magnesium'));
  }
});

test('explicit additional contributions stay in Advanced even with fewer than six principal rows', async () => {
  const {partitionFoodBenefits} = await import('../src/utils/dietaryPatternNavigation.mjs');
  const iron = {relationship: {id: 'iron'}};
  const magnesium = {relationship: {id: 'magnesium'}};
  const study = {study: {id: 'scoped-study'}};
  assert.deepEqual(partitionFoodBenefits([iron, magnesium], [study], ['magnesium']), {
    principal: [iron, study], overflow: [magnesium],
  });
});

test('excess authored study selections fail the six-row principal limit', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'food-study-count-'));
  try {
    const studies = Array.from({length: 7}, (_, index) => ({id: `test-study-${index}`}));
    const summaries = Object.fromEntries(studies.map(row => [row.id, 'Scoped educational explanation.']));
    fs.writeFileSync(path.join(temp, 'rice.md'), `---\nid: rice\nfood_page_layout: integrated\n---\n<BiologicalContributions rows={${JSON.stringify(studies)}} studySummaries={${JSON.stringify(summaries)}} />\n`);
    const result = runHealthBenefitSelectionValidation(temp, 'rice');
    assert.ok(result[0].issues.some(issue => issue.includes('at most six distinct principal')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('EFSA calcium compares both adult age groups while sodium remains safe-and-adequate context', async () => {
  const {efsaAdultReference, efsaAdultComparison, referenceFor} = await import('../src/utils/nutrientReference.mjs');
  const calcium = efsaAdultReference('calcium_mg');
  assert.deepEqual(calcium.targets, [1000, 950]);
  assert.deepEqual(calcium.populations, ['adults aged 18–24', 'adults aged 25 and over']);
  assert.deepEqual(efsaAdultComparison('calcium_mg', 177.6), {
    basis: 'pri',
    percentages: [177.6 / 1000 * 100, 177.6 / 950 * 100],
  });
  const sodium = efsaAdultReference('sodium_mg');
  assert.equal(sodium.basis, 'safe-and-adequate');
  assert.equal(sodium.safeAndAdequate, 2000);
  assert.equal(sodium.ul, undefined);
  assert.equal(efsaAdultComparison('sodium_mg', 176.25), null);
  assert.equal(referenceFor('calcium_mg').basis, 'rda');
});
test('C1 accepted selections retain exact placement and verified serving observations', () => {
  const phosphorus = 'BRS4-FM1-PM1::PM1-DIT-6';
  const iron = 'BRS1-FM1-PM3::PM3-DIT-1';
  const expected = {
    almonds: [phosphorus],
    cashews: [phosphorus],
    'chia-seeds': [phosphorus],
    chicken: [phosphorus],
    'dark-chocolate': [iron],
    edamame: [iron],
    'flax-seeds': ['BRS3-FM2-PM4::PM4-DIT-4'],
    'nutritional-yeast': [
      'BRS2-FM1-PM1::PM1-DIT-4', 'BRS4-FM1-PM1::PM1-DIT-3',
      'BRS1-FM1-PM3::PM3-DIT-3', 'BRS3-FM2-PM4::PM4-DIT-2',
    ],
  };
  const inventory = selectionInventory(fileURLToPath(root), foodsDir, Object.keys(expected));
  for (const [food, ids] of Object.entries(expected)) {
    const {contributions, invalidAdditional, principalServingGaps} = inventory[food];
    const dispositions = new Map(contributions);
    for (const id of ids) {
      assert.equal(dispositions.get(id), food === 'almonds' ? 'selected-additional' : 'selected-nutrient');
    }
    assert.deepEqual(invalidAdditional, []);
    assert.deepEqual(principalServingGaps, []);
    assert.deepEqual(runHealthBenefitSelectionValidation(foodsDir, food), []);
  }
});
