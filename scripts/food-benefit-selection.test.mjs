import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';
import {acceptedPrincipalIssues, selectionInventory} from './lib/food-benefit-selection.mjs';
import {foodServingProjection} from '../src/utils/foodServingProjection.mjs';

const root = new URL('../', import.meta.url);
const baseline = JSON.parse(fs.readFileSync(new URL('review/food-health-benefit-accepted-principals.json', root)));
const foodsDir = new URL('docs/foods/', root).pathname;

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
  const inventory = selectionInventory(root.pathname, foodsDir, Object.keys(cases));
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
    herring: [['composition:creatine', 'same-substance']],
  };
  const inventory = selectionInventory(root.pathname, foodsDir, Object.keys(cases));
  for (const [food, pairs] of Object.entries(cases)) {
    const actual = new Map(inventory[food].contributions);
    for (const [id, reason] of pairs) assert.equal(actual.get(id), reason, food + ': ' + id);
  }
});
