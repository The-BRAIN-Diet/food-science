import {readFileSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import {spawnSync} from 'node:child_process';
const preview = process.argv.includes('--skip-ranked-food-wheel');
const env = preview ? process.env : {...process.env, BRAIN_REUSE_INPUT_MAPPING_ARTIFACTS: '1'};
const scopes = ['BRS1','BRS2','BRS3','BRS4','BRS5','BRS6','BRS-X'];
for(const brs of scopes) {
 const r=spawnSync(process.execPath,['scripts/generate-input-substance-food.mjs','--brs',brs],{stdio:'inherit',env});
 if(r.status!==0)process.exit(r.status||1);
}
const reviewed = JSON.parse(readFileSync('system/reviewed-food-targets.json', 'utf8'));
const relationships = new Map(scopes.flatMap(scope => {
 const file = 'src/data/' + scope.toLowerCase() + 'InputMapping.generated.json';
 return JSON.parse(readFileSync(file, 'utf8')).relationships.map(relationship => [relationship.id, relationship]);
}));
let verifiedAuthorityKeys = 0;
for (const [foodId, review] of Object.entries(reviewed)) {
 for (const [inputId, expected] of Object.entries(review.bindings)) {
  const relationship = relationships.get(inputId);
  const projected = relationship?.food_targets?.filter(target =>
   target.food_id === foodId && target.mapping_status === 'verified') ?? [];
  if (relationship?.scientific_admission !== 'admitted' || relationship.dietary_input !== true ||
      !expected.length || projected.length !== expected.length ||
      expected.some(target => !projected.some(({substance_title, ...actual}) => {
       const {substance_title: reviewedTitle, ...binding} = target;
       return isDeepStrictEqual(actual, binding);
      }))) {
   throw new Error('Reviewed food binding did not survive projection: ' + foodId + ' ' + inputId);
  }
  verifiedAuthorityKeys++;
 }
}
console.log('Verified reviewed food-binding authority keys:', verifiedAuthorityKeys);
const verifiedFoodExplorer = spawnSync(process.execPath, ['scripts/build-verified-food-explorer.mjs'], {stdio:'inherit'});
if (verifiedFoodExplorer.status !== 0) process.exit(verifiedFoodExplorer.status || 1);
const s=spawnSync(process.execPath,['scripts/generate-food-strategy-rollup.mjs'],{stdio:'inherit',env});
if(s.status!==0)process.exit(s.status||1);

const targets=spawnSync(process.execPath,["scripts/generate-dietary-food-targets.mjs"],{stdio:"inherit"});
if(targets.status!==0)process.exit(targets.status||1);

const pathways=spawnSync(process.execPath,["scripts/generate-dietary-pathways.mjs"],{stdio:"inherit"});
if(pathways.status!==0)process.exit(pathways.status||1);

// Local startup keeps the existing ranked snapshot and Food Wheel; regenerate them deliberately.
if(preview)process.exit(0);
for (const script of ['scripts/generate-ranked-food-sources.mjs','scripts/build-food-wheel-top-ten.mjs','scripts/build-pm-explorer-sources.mjs','scripts/build-food-wheel-unranked.mjs','scripts/build-food-intelligence.mjs','scripts/validate-ranked-viewer-sync.mjs']) {
 const r=spawnSync(process.execPath,[script],{stdio:'inherit',env});if(r.status!==0)process.exit(r.status||1);
}
