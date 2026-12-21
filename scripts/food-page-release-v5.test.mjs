import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {generateKeyPairSync,sign} from 'node:crypto';
import {execFile,execFileSync} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {selectionInventory} from './lib/food-benefit-selection.mjs';
import {sourceInventory,inventoryIssues} from './lib/food-release-inventory.mjs';
import {digest} from './lib/food-page-approval.mjs';
import {inspectEffectiveBuild} from './lib/food-artifact-policy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const run=promisify(execFile);
const cwd=process.env.FOOD_ACCEPTANCE_CATALOGUE_ROOT;
const artifact=process.env.FOOD_ACCEPTANCE_CATALOGUE_BUILD;
const check=(section,rowId,text,label)=>({section,rowId,text,...(label?{label}:{})});
const basis=['Fixture source, renderer and portion were reviewed independently for this integration run.'];

test('same signed catalogue component build passes both protected commands in production mode',
  {skip:!cwd || !artifact || !process.env.FOOD_ACCEPTANCE_PLAYWRIGHT,timeout:180000},async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'food-catalogue-production-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const approvalDir=path.join(dir,'review');
  const revision=execFileSync('git',['rev-parse','HEAD'],{cwd,encoding:'utf8'}).trim();
  const candidateTree=execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd,encoding:'utf8'}).trim();
  await fs.writeFile(path.join(artifact,'food-page-acceptance-build.json'),JSON.stringify({candidateTree}));
  const build=inspectEffectiveBuild(artifact,cwd,candidateTree);
  const names=['gate-algal','gate-mussel'];
  assert.deepEqual([...build.routes].sort(),names);
  const refs={section:'references',selector:'#food-source-1 + p',text:'Compared DHA availability'};
  const musselRef={...refs,text:'The USDA source identifies cooked blue mussel.'};
  const pattern={section:'dietary-pattern-contributions',selector:'.food-benefit-pattern-block li',text:'alternative to fish for preformed DHA'};
  const rawPanel=check('nutritional-composition','raw-panel','11.9 g protein','Raw blue mussel');
  const cookedPanel=check('nutritional-composition','cooked-panel','23.8 g protein','Cooked blue mussel');
  const servingPanel=check('nutritional-composition','matched-serving','20.2 g protein','85 g cooked blue mussel');
  const evidence={...check('biological-exploration','gate-mussel-evidence','Values apply only to the material analysed.'),hrefs:['#food-source-1']};
  const algalClaims=[
    check('overview','algal-claim','Algal oil can provide preformed DHA.'),
    check('key-nutritional-highlights','algal-highlight','Provision varies by formulation.'),
    check('substances','algal-substance','DHA.'),
  ];
  const musselClaims=[
    check('overview','oyster-claim','Raw and cooked blue mussels have separate composition records.'),
    check('key-nutritional-highlights','oyster-highlight','Compare only the named preparations.'),
    check('food-guidance-and-safety','oyster-guidance','The cooked portion is 85 g edible weight.'),
    check('substances','mussel-substance','Protein.'),
    check('biological-exploration','gate-mussel-detail','The cooked source and raw source are separate observations.'),
  ];
  const citations=[{from:'oyster-citation',to:'food-source-1'},{from:'gate-mussel-detail',to:'food-source-1'}];
  const algalSections=['overview','key-nutritional-highlights','dietary-pattern-contributions','substances','references'];
  const musselSections=['overview','key-nutritional-highlights','food-guidance-and-safety','substances',
    'nutritional-composition','biological-exploration','references'];
  const contracts={
    'gate-algal':{sections:algalSections,populatedSections:algalSections,heroLinks:[],evidenceLinks:[],visibleText:[...algalClaims,pattern,refs]},
    'gate-mussel':{sections:musselSections,populatedSections:musselSections,heroLinks:['#nutritional-composition','#biological-exploration'],
      evidenceLinks:['#food-source-1'],citations,visibleText:[...musselClaims,rawPanel,cookedPanel,servingPanel,evidence,musselRef]},
  };
  const request=path.join(dir,'contract.json');
  await fs.writeFile(request,JSON.stringify({candidateTree,buildDigest:build.digest,contracts}));
  try { await run(process.execPath,[path.join(root,'scripts/probe-food-page-acceptance.mjs'),'artifact:'+artifact,request,approvalDir]); }
  catch(error) { assert.fail(await fs.readFile(path.join(approvalDir,'render-probes.json'),'utf8').catch(()=>error.stderr)); }
  const parsed=selectionInventory(cwd,path.join(cwd,'docs/foods'),names);
  const patternIds=JSON.parse(await fs.readFile(path.join(cwd,'static/explore/food-wheel/two-ring/constituent-patterns.json'),'utf8'));
  const approvedFoods={};
  for (const slug of names) {
    const raw=await fs.readFile(path.join(cwd,'docs/foods',slug+'.md'),'utf8');
    const actual=parsed[slug], oyster=slug==='gate-mussel';
    const rows=oyster?musselClaims:algalClaims;
    const records=sourceInventory(raw,actual);
    const blocks=raw.replace(/^---[\s\S]*?---\s*/,'').split(/^## References\s*$/m)[0].trim().split(/\n\s*\n/);
    const claims=records.claims.map((sha256,index)=>{
      const render=rows.find(row=>blocks[index]?.includes('id="'+row.rowId+'"'));
      return render ? {sha256,render,published:true,basis} :
        {sha256,display:'not-shown',reason:'Fixture technical markup or separate evidence/panel record.',basis};
    });
    const data=actual.page.data;
    const panels=oyster?[
      {id:'primary',role:'primary',record:'FDC 174216',material:data.nutrition_source.food_name,preparation:'raw',basis:data.nutrition_source.basis,
        values:[{nutrient:'protein',sourceKey:'protein_g',unit:'g',amount:11.9,render:rawPanel}]},
      ...data.nutrition_supplementary_sources.map(row=>({id:row.preparation==='raw'?'raw':'cooked',role:'supplementary',record:row.source_url,
        material:row.material,preparation:row.preparation,basis:row.basis,values:[{nutrient:'protein',sourceKey:'protein_g',unit:'g',amount:row.value,
          render:row.preparation==='raw'?rawPanel:cookedPanel}]})),
    ]:[];
    const serving=oyster?[{panelId:'cooked',record:panels[2].record,material:panels[2].material,preparation:actual.page.preparation,
      basis:'edible weight',grams:85,portionRecord:'usda-fdc:174217#93960',source:actual.page.portionSource,
      observations:[...actual.page.servingValues].map(([input,value])=>({input,...value,render:servingPanel}))}]:[];
    const inventory={claims,references:records.references.map(ref=>({...ref,render:oyster?musselRef:refs,basis})),
      studies:records.studies.map(record=>({...record,render:evidence,basis})),
      patterns:records.patterns.map(id=>({id,render:pattern,basis})),
      citations:records.citations.map((id,index)=>({id,interaction:citations[index]})),
      verifiedRelationships:[],requiresEvidence:oyster,panels,servings:serving};
    approvedFoods[slug]={sourceSha256:digest(raw),inventory,relationships:{},patterns:Object.fromEntries(patternIds.map(({id})=>
      [id,{disposition:records.patterns.includes(id)?'visible':'none',reason:'Source-specific integration fixture disposition for '+id,basis}]))};
  }
  const roster=Object.fromEntries(names.map(slug=>[slug,{status:'active'}]));
  const historical=execFileSync('git',['ls-tree','-r','--name-only','c55b3e6d','docs/foods'],{cwd:root,encoding:'utf8'}).trim().split('\n');
  for (const file of historical.filter(file=>file.endsWith('.md'))) {
    roster[path.basename(file,'.md')] ??= {status:'excluded',reason:'Outside the protected two-route test baseline.',basis};
  }
  const artifacts={};
  for (const file of await fs.readdir(approvalDir)) artifacts[file]=digest(await fs.readFile(path.join(approvalDir,file)));
  const approval={version:3,scope:'production',candidateTree,buildDigest:build.digest,previousBuildDigest:build.digest,
    previousRoutes:names,roster,contracts,foods:approvedFoods,artifacts};
  const key=generateKeyPairSync('ed25519');
  const write=async manifest=>{
    const bytes=Buffer.from(JSON.stringify(manifest));
    await fs.writeFile(path.join(approvalDir,'approval.json'),bytes);
    await fs.writeFile(path.join(approvalDir,'approval.sig'),sign(null,bytes,key.privateKey));
  };
  await write(approval);
  const env={...process.env,FOOD_ACCEPTANCE_APPROVAL_DIR:approvalDir,FOOD_ACCEPTANCE_BUILD_DIR:artifact,
    FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIR:artifact,FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIGEST:build.digest,
    FOOD_ACCEPTANCE_PUBLISHED_REVISION:revision,FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:key.publicKey.export({format:'pem',type:'spki'})};
  const command=name=>run(process.execPath,[path.join(root,'scripts',name)],{cwd,env});
  const replayResult=JSON.parse((await command('replay-food-publication.mjs')).stdout);
  assert.equal(replayResult.protectedReplay,'PASS');
  let verdict;
  try {verdict=JSON.parse((await command('accept-food-pages.mjs')).stdout);}
  catch(error){assert.fail(error.stdout+'\n'+error.stderr);}
  assert.deepEqual(verdict.pages.map(page=>page.status),['PASS','PASS']);
  assert.equal(verdict.buildDigest,replayResult.buildDigest);
  t.diagnostic(JSON.stringify({replay:replayResult,source:verdict}));
  const actual=parsed['gate-mussel'], signed=approvedFoods['gate-mussel'].inventory;
  const source=sourceInventory(actual.page.content,actual);
  for (const [sourceUrl,prep] of [
    ['https://fdc.nal.usda.gov/food-details/174216/nutrients','raw'],
    ['https://fdc.nal.usda.gov/food-details/174217/nutrients','cooked, moist heat'],
  ]) {
    const page={...actual.page,preparation:prep==='raw'?'cooked, moist heat':'raw',
      servingValues:new Map([['Protein',{sourceKey:'protein_g',sourceSelector:{key:'protein_g',source_url:sourceUrl,preparation:prep}}]])};
    assert(inventoryIssues(signed,source,page,[],null,true,{},actual.page.data).some(issue=>issue.gate==='FP-08'));
  }
  const omitted=structuredClone(approval);
  omitted.foods['gate-mussel'].inventory.citations.pop();
  await write(omitted);
  await assert.rejects(command('accept-food-pages.mjs'),error=>/Numbered citations lack an exact/.test(error.stdout));
});
