import {spawnSync} from 'node:child_process';
const preview = process.argv.includes('--skip-ranked-food-wheel');
const env = preview ? process.env : {...process.env, BRAIN_REUSE_INPUT_MAPPING_ARTIFACTS: '1'};
for(const brs of ['BRS1','BRS2','BRS3','BRS4','BRS5','BRS6','BRS-X']) {
 const r=spawnSync(process.execPath,['scripts/generate-input-substance-food.mjs','--brs',brs],{stdio:'inherit',env});
 if(r.status!==0)process.exit(r.status||1);
}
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
