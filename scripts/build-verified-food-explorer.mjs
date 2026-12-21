import fs from 'node:fs';
import {foodDietaryRelationships} from '../src/lib/foodDietaryProjection.mjs';

const scopes = Object.fromEntries(['brs1', 'brs2', 'brs3', 'brs4', 'brs5', 'brs6', 'brs-x'].map(scope => [
  scope,
  JSON.parse(fs.readFileSync(`src/data/${scope}InputMapping.generated.json`, 'utf8')),
]));
const foods = new Map(Object.values(scopes).flatMap(scope => scope.relationships.flatMap(
  relationship => (relationship.food_targets ?? []).filter(target =>
    target.mapping_status === 'verified' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(target.food_id),
  ).map(target => [target.food_id, target.food_title]),
)));

const output = 'static/explore/pm-explorer/generated/verified-foods';
fs.mkdirSync(output, {recursive: true});
const stale = new Set(fs.readdirSync(output).filter(file => /^[a-z0-9-]+\.json$/.test(file)));
for (const [id, title] of [...foods].sort(([first], [second]) => first.localeCompare(second))) {
  const relationships = foodDietaryRelationships(scopes, id).map(row => {
    const {foods: targets, ...relationship} = row;
    return {
      ...relationship,
      targets: targets.map(target => ({
        id: target.id,
        material: target.material ?? target.food_material,
        preparation: target.preparation,
        chemicalForm: target.chemical_form,
        qualification: target.qualification,
        limitations: target.food_delivery_notes || target.limitations,
        evidence: target.evidence ?? target.food_evidence,
        presence: target.presence_records,
        observations: target.observations,
      })),
    };
  });
  if (relationships.length) {
    const filename = id + '.json';
    fs.writeFileSync(output + '/' + filename, JSON.stringify({id, title, relationships}) + '\n');
    stale.delete(filename);
  }
}
for (const filename of stale) fs.unlinkSync(output + '/' + filename);
