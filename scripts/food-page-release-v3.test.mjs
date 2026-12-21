import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {execFile,execFileSync} from 'node:child_process';
import {generateKeyPairSync,sign} from 'node:crypto';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {sourceInventory,inspectBuild,assertBuiltRoster,inventoryIssues} from './lib/food-release-inventory.mjs';
import {digest,panelIssues} from './lib/food-page-approval.mjs';
import {selectionInventory} from './lib/food-benefit-selection.mjs';
import {foodDietaryRelationships} from '../src/lib/foodDietaryProjection.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const run=promisify(execFile);
const cwd=process.env.FOOD_ACCEPTANCE_E2E_ROOT;
const cli=path.join(root,'scripts/accept-food-pages.mjs');
const probe=path.join(root,'scripts/probe-food-page-acceptance.mjs');

test('trusted verifier accepts a complete signed exact-tree fixture after real browser probes and rejects revised blocker cases',
  {skip:!cwd || !process.env.FOOD_ACCEPTANCE_PLAYWRIGHT,timeout:120000},async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'food-release-v3-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const output=path.join(dir,'build'), bundle=path.join(dir,'approval'), slug='algal-oil';
  const pageFile=path.join(cwd,'docs/foods',slug+'.md');
  const raw=await fs.readFile(pageFile,'utf8');
  const candidateTree=execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd,encoding:'utf8'}).trim();
  const actual=selectionInventory(cwd,path.join(cwd,'docs/foods'),[slug])[slug];
  const read=async file=>JSON.parse(await fs.readFile(path.join(cwd,file),'utf8'));
  const mappings=await Promise.all([1,2,3,4,5,6,'-x'].map(scope=>read('src/data/brs'+scope+'InputMapping.generated.json')));
  const snapshots=sourceInventory(raw,actual);
  const basis=['fixture reviewer inspected the exact source'];
  const inventory={
    claims:snapshots.claims.map(sha256=>({sha256,basis})),
    references:snapshots.references.map(entry=>({...entry,basis})),
    studies:snapshots.studies.map(entry=>({...entry,basis})),
    patterns:snapshots.patterns.map(id=>({id,basis})),
    verifiedRelationships:foodDietaryRelationships(mappings,slug),requiresEvidence:false,panels:[],servings:[],
    unselectedCandidates:Object.fromEntries(actual.contributions.map(([id,scope])=>[id,{scope,basis,reason:'Product-specific serving evidence is unavailable in this fixture.'}])),
    unavailableRecipes:{basis},
  };
  const ids=(await read('static/explore/food-wheel/two-ring/constituent-patterns.json')).map(row=>row.id);
  const patterns=Object.fromEntries(ids.map(id=>[id,{disposition:snapshots.patterns.includes(id)?'visible':'none',reason:'Food-specific fixture decision for '+id,basis}]));
  const relationships=Object.fromEntries(inventory.verifiedRelationships.map(row=>[row.id,{disposition:'advanced',reason:'Available in source evidence with qualified product boundaries.',basis}]));
  const food={sourceSha256:digest(raw),inventory,patterns,relationships};
  const sections=['overview','key-nutritional-highlights','food-guidance-and-safety','dietary-pattern-contributions','substances','nutritional-composition','references'];
  const contracts={[slug]:{sections,heroLinks:['#nutritional-composition'],evidenceLinks:[],visibleText:[]}};
  const route=path.join(output,'docs/foods',slug,'index.html');
  await fs.mkdir(path.dirname(route),{recursive:true});
  await fs.mkdir(bundle,{recursive:true});
  await fs.writeFile(path.join(output,'food-page-acceptance-build.json'),JSON.stringify({candidateTree}));
  // A protected miniature HTML build fixture, served byte for byte from the artifact directory.
  const testHtml='<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><main>'+
    '<section class="food-layout-food-hero" id="overview"><h1>Algal Oil</h1><nav><a href="#nutritional-composition">Nutrition</a></nav></section>'+
    sections.slice(1).map(id=>'<section id="'+id+'"><h2>'+id+'</h2></section>').join('')+'</main>';
  await fs.writeFile(route,testHtml);
  const buildDigest=inspectBuild(output,candidateTree).digest;
  const contractFile=path.join(dir,'contract.json');
  await fs.writeFile(contractFile,JSON.stringify({candidateTree,buildDigest,contracts}));
  await run(process.execPath,[probe,'artifact:'+output,contractFile,bundle]);
  const roster=Object.fromEntries((await fs.readdir(path.join(cwd,'docs/foods'))).filter(name=>name.endsWith('.md')).map(name=>[
    name.slice(0,-3),name===slug+'.md'?{status:'active'}:{status:'excluded',reason:'Outside this isolated one-route build fixture',basis},
  ]));
  const artifacts={};
  for (const file of await fs.readdir(bundle)) artifacts[file]=digest(await fs.readFile(path.join(bundle,file)));
  const key=generateKeyPairSync('ed25519');
  const approval={version:3,scope:"fixture",candidateTree,buildDigest,contracts,roster,artifacts,foods:{[slug]:food}};
  const write=async value=>{
    const bytes=Buffer.from(JSON.stringify(value));
    await fs.writeFile(path.join(bundle,'approval.json'),bytes);
    await fs.writeFile(path.join(bundle,'approval.sig'),sign(null,bytes,key.privateKey));
  };
  const env={...process.env,FOOD_ACCEPTANCE_APPROVAL_DIR:bundle,FOOD_ACCEPTANCE_BUILD_DIR:output,
    FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:key.publicKey.export({format:'pem',type:'spki'})};
  const release=()=>run(process.execPath,[cli,"--fixture"],{cwd,env});
  await write(approval);
  try {
    const {stdout}=await release();
    assert.equal(JSON.parse(stdout).pages[0].status,'PASS');
  } catch(error) {
    assert.fail(error.stdout+'\n'+error.stderr);
  }
  await write({...approval,roster:{...roster,[slug]:{status:'retired',reason:'Fixture mutation',basis}}});
  await assert.rejects(release(),error=>/signed roster disagrees with built route/.test(error.stderr));
  await write({...approval,foods:{[slug]:{...food,inventory:{...inventory,claims:[],references:[]}}}});
  await assert.rejects(release(),error=>/Reviewed claims do not match/.test(error.stdout) && /Reviewed references do not match/.test(error.stdout));
  await write(approval);
  await fs.appendFile(route,'<!-- Unapproved artifact mutation -->');
  await assert.rejects(release(),error=>/does not match the publication artifact/.test(error.stderr));
});

test('historic evidence omission and eligible unselected candidates require exact decisions',()=>{
  const result=inventoryIssues({claims:[],references:[],studies:[],patterns:[],verifiedRelationships:[],requiresEvidence:false},
    {claims:[],references:[],studies:[],patterns:[]},{servingValues:new Map()},[],'old-evidence-digest',false,
    {'verified-input':'threshold-review'});
  assert.deepEqual(result.map(issue=>issue.gate),['FP-07','FP-06']);
});

test('retirement without a replacement is compatible with a removed built route',()=>{
  assert.doesNotThrow(()=>assertBuiltRoster({old:{status:'retired'}},new Set()));
});

test('swapped preparation and missing provenance fail quantitative panel checks; equivalent units pass',()=>{
  const raw={id:'raw',role:'primary',record:'FDC 171978',material:'Eastern oyster, raw',preparation:'raw',basis:'per 100 g edible portion',
    values:[{nutrient:'epa',sourceKey:'epa_mg',amount:0.177,unit:'g'}]};
  const cooked={id:'cooked',role:'supplementary',record:'usda-cooked',material:'Pacific oyster',preparation:'cooked',basis:raw.basis,
    values:[{nutrient:'epa',sourceKey:'epa_mg',amount:876,unit:'mg'}]};
  const source={nutrition_source:{fdc_id:171978,food_name:raw.material,basis:raw.basis},nutrition_per_100g:{epa_mg:177},
    nutrition_supplementary_sources:[{source_url:cooked.record,material:cooked.material,preparation:'cooked',basis:raw.basis,key:'epa_mg',value:876,unit:'mg'}]};
  assert.deepEqual(panelIssues([raw,cooked],[],source),[]);
  assert.equal(panelIssues([{...raw,preparation:'cooked'},cooked],[],source).length,1);
  delete source.nutrition_supplementary_sources[0].source_url;
  assert.equal(panelIssues([raw,cooked],[],source).length,1);
});
