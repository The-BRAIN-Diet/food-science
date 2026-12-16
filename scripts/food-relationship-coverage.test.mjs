import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import {foodDietaryRelationships} from '../src/lib/foodDietaryProjection.mjs';

const scopes = fs.readdirSync('src/data').filter(name => name.endsWith('InputMapping.generated.json'))
  .map(name => JSON.parse(fs.readFileSync('src/data/' + name, 'utf8')));
const foodPage = id => fs.readFileSync('docs/foods/' + id + '.md', 'utf8');

test('each public composition row is part of the complete verified inventory', () => {
  for (const id of ['salmon', 'liver', 'kimchi', 'blueberries']) {
    const complete = foodDietaryRelationships(scopes, id);
    const selection = foodPage(id).match(/principalRelationshipIds=\{\[([\s\S]*?)\]\}/)?.[1] ?? '';
    const selected = [...selection.matchAll(/'([^']+)'/g)].map(match => match[1]);
    const verified = new Set(complete.map(relationship => relationship.id));
    assert.equal(verified.size, complete.length, id);
    assert.ok(selected.length <= 6, id);
    assert.ok(selected.every(id => verified.has(id)), id);
  }
});
