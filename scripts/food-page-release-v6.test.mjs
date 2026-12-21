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
import {foodDietaryRelationships} from '../src/lib/foodDietaryProjection.mjs';
import {sourceInventory,inventoryIssues} from './lib/food-release-inventory.mjs';
import {digest} from './lib/food-page-approval.mjs';
import {inspectEffectiveBuild} from './lib/food-artifact-policy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const run=promisify(execFile);
const cwd=process.env.FOOD_ACCEPTANCE_CATALOGUE_V6_ROOT;
const artifact=process.env.FOOD_ACCEPTANCE_CATALOGUE_V6_BUILD;
const check=(section,rowId,text,label)=>({section,rowId,text,...(label?{label}:{})});
const basis=['Fixture source, renderer and portion were reviewed independently for this integration run.'];

test('paired production run verifies selected relationship, imported study, exact quantity and authored citation locations',
  {skip:!cwd || !artifact || !process.env.FOOD_ACCEPTANCE_PLAYWRIGHT,timeout:240000},async t=>{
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
  const pm='/docs/biological-targets/brs3/fm3/brs3-fm3-pm8-eicosanoid-spm-balance';
  const importedDestination='/docs/papers/BRAIN-Diet-References#usda_sr_food_174217';
  const relationshipId='BRS3-FM3-PM8::PM8-DIT-1';
  const quantitative=(rowId,label,value,unit,decimals,suffix)=>({
    ...check('nutritional-composition',rowId,'',label),quantity:{cell:'td',value,unit,decimals,suffix},
  });
  const rawPanel=quantitative('raw-panel','Raw blue mussel',11.9,'g',1,'protein per 100 g edible');
  const rawEpa=quantitative('raw-epa','Raw blue mussel EPA',188,'mg',0,'EPA per 100 g edible');
  const cookedPanel=quantitative('cooked-panel','Cooked blue mussel',23.8,'g',1,'protein per 100 g edible');
  const servingPanel=quantitative('matched-serving','85 g cooked blue mussel',23.8*85/100,'g',1,'protein');
  const evidence={...check('biological-exploration','gate-mussel-evidence','Values apply only to the material analysed.'),
    hrefs:['#food-source-1',importedDestination]};
  const selected={...check('biological-exploration','food-supply-brs3-fm3-pm8-pm8-dit-1','specialised pro-resolving mediator synthesis'),
    hrefs:[pm]};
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
  const citations=[{from:'oyster-citation',to:'food-source-1',blockId:'oyster-highlight',occurrence:0},
    {from:'gate-mussel-detail',to:'food-source-1',blockId:'gate-mussel-detail',occurrence:0}];
  const algalSections=['overview','key-nutritional-highlights','dietary-pattern-contributions','substances','references'];
  const musselSections=['overview','key-nutritional-highlights','food-guidance-and-safety','food-benefit-summary','substances',
    'nutritional-composition','biological-exploration','references'];
  const contracts={
    'gate-algal':{sections:algalSections,populatedSections:algalSections,heroLinks:[],evidenceLinks:[],visibleText:[...algalClaims,pattern,refs]},
    'gate-mussel':{sections:musselSections,populatedSections:musselSections,heroLinks:['#food-benefit-summary','#nutritional-composition','#biological-exploration'],
      evidenceLinks:['#food-source-1',importedDestination,pm],citations,visibleText:[...musselClaims,rawPanel,rawEpa,cookedPanel,servingPanel,evidence,selected,musselRef]},
  };
  const request=path.join(dir,'contract.json');
  await fs.writeFile(request,JSON.stringify({candidateTree,buildDigest:build.digest,contracts}));
  try { await run(process.execPath,[path.join(root,'scripts/probe-food-page-acceptance.mjs'),'artifact:'+artifact,request,approvalDir]); }
  catch(error) { assert.fail(await fs.readFile(path.join(approvalDir,'render-probes.json'),'utf8').catch(()=>error.stderr)); }
  const parsed=selectionInventory(cwd,path.join(cwd,'docs/foods'),names);
  const patternIds=JSON.parse(await fs.readFile(path.join(cwd,'static/explore/food-wheel/two-ring/constituent-patterns.json'),'utf8'));
  const scopes=await Promise.all([1,2,3,4,5,6,'-x'].map(async scope=>
    JSON.parse(await fs.readFile(path.join(cwd,'src/data/brs'+scope+'InputMapping.generated.json'),'utf8'))));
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
        values:[{nutrient:'protein',sourceKey:'protein_g',unit:'g',amount:11.9,render:rawPanel},{nutrient:'epa',sourceKey:'epa_mg',unit:'mg',amount:188,render:rawEpa}]},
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
      citations:records.citations.map((location,index)=>({...location,interaction:citations[index]})),
      renderedRelationships:oyster?{[relationshipId]:{render:selected,basis}}:{},
      verifiedRelationships:foodDietaryRelationships(scopes,slug),requiresEvidence:oyster,panels,servings:serving};
    approvedFoods[slug]={sourceSha256:digest(raw),inventory,relationships:oyster?{[relationshipId]:{disposition:'principal',reason:'Preserve the verified raw EPA relationship without attributing it to the cooked protein serving.',basis}}:{},patterns:Object.fromEntries(patternIds.map(({id})=>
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
  const browserReport=JSON.parse(await fs.readFile(path.join(approvalDir,'render-probes.json'),'utf8'));
  const write=async (manifest,report=browserReport)=>{
    const rendered=Buffer.from(JSON.stringify(report));
    await fs.writeFile(path.join(approvalDir,'render-probes.json'),rendered);
    const bytes=Buffer.from(JSON.stringify({...manifest,artifacts:{...manifest.artifacts,'render-probes.json':digest(rendered)}}));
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
  const reuseSource = path.join(dir,'reuse-source');
  const reuseArtifact = path.join(dir,'reuse-artifact');
  const receiptDir = path.join(dir,'build-receipt');
  await run('git',['clone','--quiet','--shared',cwd,reuseSource]);
  const reuseGit = (...args) => execFileSync('git',args,{cwd:reuseSource,encoding:'utf8'}).trim();
  reuseGit('config','user.name','Review fixture');
  reuseGit('config','user.email','fixture@example.invalid');
  await fs.mkdir(path.join(reuseSource,'docs/recipes'),{recursive:true});
  await fs.writeFile(path.join(reuseSource,'docs/recipes/fixture.md'),'# Isolated recipe fixture\n');
  reuseGit('add','docs/recipes/fixture.md');
  reuseGit('commit','-qm','Recipe-only fixture');
  const firstSha = reuseGit('rev-parse','HEAD');
  const reuseTree = reuseGit('rev-parse','HEAD^{tree}');
  reuseGit('commit','--allow-empty','-qm','Refreshed merge SHA, identical tree');
  assert.notEqual(reuseGit('rev-parse','HEAD'),firstSha);
  assert.equal(reuseGit('rev-parse','HEAD^{tree}'),reuseTree);

  await fs.cp(artifact,reuseArtifact,{recursive:true});
  await fs.writeFile(path.join(reuseArtifact,'food-page-acceptance-build.json'),JSON.stringify({candidateTree:reuseTree}));
  await fs.mkdir(path.join(reuseArtifact,'docs/recipes/fixture'),{recursive:true});
  await fs.writeFile(path.join(reuseArtifact,'docs/recipes/fixture/index.html'),'<h1>Isolated recipe fixture</h1>');
  const reuseBuild = inspectEffectiveBuild(reuseArtifact,reuseSource,reuseTree);
  const builder = generateKeyPairSync('ed25519');
  const receipt = Buffer.from(JSON.stringify({version:1,purpose:'food-review-reuse-build',governance:'PASS',
    baselineRevision:revision,baselineDigest:build.digest,candidateTree:reuseTree,buildDigest:reuseBuild.digest}));
  await fs.mkdir(receiptDir);
  await fs.writeFile(path.join(receiptDir,'build.json'),receipt);
  await fs.writeFile(path.join(receiptDir,'build.sig'),sign(null,receipt,builder.privateKey));
  const reuseEnv = {...env,FOOD_ACCEPTANCE_REVIEW_MODE:'reuse',FOOD_ACCEPTANCE_BUILD_DIR:reuseArtifact,
    FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR:approvalDir,FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR:artifact,
    FOOD_ACCEPTANCE_RECEIPT_DIR:receiptDir,FOOD_ACCEPTANCE_BUILD_PUBLIC_KEY:builder.publicKey.export({format:'pem',type:'spki'})};
  for (const script of ['replay-food-publication.mjs','accept-food-pages.mjs']) {
    const {stdout} = await run(process.execPath,[path.join(root,'scripts',script)],{cwd:reuseSource,env:reuseEnv});
    assert.equal(JSON.parse(stdout).buildDigest,reuseBuild.digest);
  }
  t.diagnostic('Both production commands accepted unchanged food review on the refreshed recipe-only fixture and exact build '+reuseBuild.digest);

  assert.deepEqual(parsed['gate-mussel'].page.studyDestinations['gate-mussel-evidence'],[importedDestination,'#food-source-1']);
  assert(parsed['gate-mussel'].page.principals.includes(relationshipId));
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
  const alias=structuredClone(contracts);
  alias['gate-mussel'].visibleText.push({...servingPanel,rowId:undefined,selector:'#matched-serving'});
  const aliasReport=structuredClone(browserReport);
  aliasReport.contractDigest=digest(JSON.stringify(alias));
  for (const viewport of ['desktop','mobile']) aliasReport.pages['gate-mussel'][viewport].visibleText=alias['gate-mussel'].visibleText;
  await write({...approval,contracts:alias},aliasReport);
  await assert.rejects(command('replay-food-publication.mjs'),error=>/distinct rendered records/.test(error.stderr));

  const wrongCitation=structuredClone(contracts);
  wrongCitation['gate-mussel'].citations[1].from='oyster-citation';
  const wrongCitationReport=structuredClone(browserReport);
  wrongCitationReport.contractDigest=digest(JSON.stringify(wrongCitation));
  for (const viewport of ['desktop','mobile']) wrongCitationReport.pages['gate-mussel'][viewport].citations=wrongCitation['gate-mussel'].citations;
  await write({...approval,contracts:wrongCitation},wrongCitationReport);
  await assert.rejects(command('replay-food-publication.mjs'),error=>/distinct links in their authored blocks/.test(error.stderr));

  async function mutate(folder, replacements) {
    for (const entry of await fs.readdir(folder,{withFileTypes:true})) {
      const file=path.join(folder,entry.name);
      if (entry.isDirectory()) await mutate(file,replacements);
      else if (/\.(?:html|js)$/.test(file)) {
        const original=await fs.readFile(file,'utf8');
        const changed=replacements.reduce((source,[before,after])=>source.replaceAll(before,after),original);
        if (changed!==original) await fs.writeFile(file,changed);
      }
    }
  }
  for (const [name,replacements,expected] of [
    ['wrong-amount',[['20.2<!-- --> g protein','120.2<!-- --> g protein'],['.scaled.value.toFixed(1)," g protein"','.scaled.value.toFixed(1).replace(/^/,"1")," g protein"']],/Exact quantity mismatch.*120\.2/],
    ['imported-row',[['gate-mussel-evidence','missing-study-row']],/gate-mussel-evidence/],
    ['imported-destination',[[importedDestination,'/docs/papers/BRAIN-Diet-References#wrong-imported-source']],/Visible evidence destinations differ/],
    ['selected-row',[[relationshipId,'BRS3-FM3-PM8::REMOVED-FIXTURE'],['food-supply-brs3-fm3-pm8-pm8-dit-1','missing-selected-row']],/food-supply-brs3-fm3-pm8-pm8-dit-1/],
    ['selected-destination',[[pm,'/docs/biological-targets/missing-selected-pm']],/Visible evidence destinations differ/],
  ]) {
    const changed=path.join(dir,name);
    await fs.cp(artifact,changed,{recursive:true});
    await mutate(changed,replacements);
    const changedBuild=inspectEffectiveBuild(changed,cwd,candidateTree);
    assert.notEqual(changedBuild.digest,build.digest);
    await write({...approval,buildDigest:changedBuild.digest},{...browserReport,buildDigest:changedBuild.digest});
    await assert.rejects(run(process.execPath,[path.join(root,'scripts/replay-food-publication.mjs')],{
      cwd,env:{...env,FOOD_ACCEPTANCE_BUILD_DIR:changed},
    }),error=>/protected browser replay failed/.test(error.stderr) && expected.test(error.stderr));
    t.diagnostic('Rejected mutated artifact: '+name);
  }

});
