import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import matter from 'gray-matter';
import {familyFoodOccurrences} from '../src/data/foodSubstanceRelationships.mjs';
import {buildInputSubstanceFood} from './lib/input-substance-food.mjs';
import {buildSubstanceInputPages} from './lib/substance-input-pages.mjs';

const read = file => fs.readFileSync(file, 'utf8');
const registry = JSON.parse(read('registry/substances.json'));
const families = ['chlorogenic-acids', 'anthocyanins'];

test('registered families and members have stable matching standalone identities and routes', () => {
  const links = buildSubstanceInputPages();
  const publishedIndex = JSON.parse(read('src/data/substance-input-pages.json'));
  for (const id of families) {
    const family = registry[id];
    assert.equal(family.identity_type, 'substance-family');
    const page = matter(read('docs/substances/' + family.path)).data;
    assert.equal(page.id, id);
    assert.equal(page.identity_type, 'substance-family');
    assert.equal(links[family.title.toLowerCase()], publishedIndex[family.title.toLowerCase()]);
    for (const [memberId, relationship] of Object.entries(family.family_members)) {
      const member = registry[memberId];
      assert.ok(member && memberId !== id && member.identity_type !== 'substance-family');
      assert.ok(['member', 'glycoside-of'].includes(relationship));
      assert.equal(matter(read('docs/substances/' + member.path)).data.id, memberId);
    }
  }
});

test('families inherit presence and provenance while leaving quantities and PM claims at their source', () => {
  const data = buildInputSubstanceFood(process.cwd(), {brs: 'BRS4', analysisCompositionOnly: true,
    additionalSubstanceIds: [...families, 'chlorogenic-acid']});
  const foods = id => data.food_sources.filter(row => row.substance_id === id);
  const cqa = foods('chlorogenic-acids');
  assert.deepEqual(cqa.map(source => source.food_id).sort(), ['apples', 'aubergine', 'coffee', 'potatoes']);
  assert.ok(cqa.every(source => source.material && source.preparation && source.observations.length === 0 &&
    source.presence_records.every(record => record.constituent_substance_id === 'chlorogenic-acid' && record.source_url)));
  assert.equal(foods('chlorogenic-acid').length, 4);
  const blueberries = foods('anthocyanins').filter(source => source.food_id === 'blueberries');
  assert.ok(blueberries.every(source => source.observations.length === 0));
  const occurrences = blueberries.flatMap(source => source.presence_records);
  const inherited = occurrences.filter(record => record.constituent_substance_id);
  assert.equal(new Set(inherited.map(record => record.constituent_substance_id)).size, 5);
  assert.ok(inherited.every(record => record.constituent_relationship === 'glycoside-of'));
  assert.ok(occurrences.some(record => record.source_url === 'https://doi.org/10.5338/KJEA.2016.35.3.25'));
  assert.ok(!data.relationships.some(relationship => families.includes(relationship.substance_id)));
});

test('a tag, free anthocyanidin, hidden record or unsupported assertion cannot create family presence', () => {
  const edge = {substance: 'Cyanidin', relationship: 'contains', description: 'Free aglycone',
    evidence_status: 'supported', source_url: 'https://example.test/record'};
  const occurrences = row => familyFoodOccurrences({tags: ['Anthocyanins'], substance_relationships: [row]}, 'anthocyanins', registry);
  assert.equal(occurrences(edge).length, 0);
  const glycoside = {...edge, chemical_form: 'Cyanidin glycoside'};
  assert.equal(occurrences(glycoside).length, 1);
  assert.equal(occurrences({...glycoside, public_display: 'internal-only'}).length, 0);
  assert.equal(occurrences({...glycoside, evidence_status: 'rejected'}).length, 0);
});
