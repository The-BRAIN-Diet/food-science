import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {generateKeyPairSync,sign} from 'node:crypto';
import {execFile,execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {digest} from './lib/food-page-approval.mjs';
import {inspectEffectiveBuild,assertProductionScope} from './lib/food-artifact-policy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const run=promisify(execFile);
const cwd=process.env.FOOD_ACCEPTANCE_E2E_ROOT;
const probe=path.join(root,'scripts/probe-food-page-acceptance.mjs');
const replay=path.join(root,'scripts/replay-food-publication.mjs');

test('protected workflow entry point accepts signed multi-route Docusaurus artifact and rejects incomplete or substituted output',
  {skip:!cwd || !process.env.FOOD_ACCEPTANCE_PLAYWRIGHT,timeout:180000},async t=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'food-docusaurus-v4-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const site=path.join(dir,'site'), artifact=path.join(dir,'built'), approvalDir=path.join(dir,'review');
  await fs.cp(path.join(root,'scripts/fixtures/food-acceptance-docusaurus'),site,{recursive:true});
  await fs.symlink(path.join(root,'node_modules'),path.join(site,'node_modules'),'dir');
  await run(process.execPath,[path.join(root,'node_modules/@docusaurus/core/bin/docusaurus.mjs'),'build',site,'--out-dir',artifact],
    {cwd:root,env:{...process.env,DOCUSAURUS_NO_UPDATE_CHECK:'1'}});
  const git=(...args)=>execFileSync('git',args,{cwd:site,encoding:'utf8'}).trim();
  git('init','-q');
  git('add','docusaurus.config.js','src');
  git('-c','user.name=Acceptance Fixture','-c','user.email=fixture@example.invalid',
    '-c','core.hooksPath=/dev/null','commit','-qm','Reviewed Docusaurus fixture source');
  const candidateTree=git('rev-parse','HEAD^{tree}');
  await fs.writeFile(path.join(artifact,'food-page-acceptance-build.json'),JSON.stringify({candidateTree}));
  const build=inspectEffectiveBuild(artifact,site,candidateTree);
  assert.deepEqual([...build.routes].sort(),['algal-oil','oysters']);
  const sections=['overview','key-nutritional-highlights','food-guidance-and-safety','dietary-pattern-contributions',
    'substances','nutritional-composition','biological-exploration','references'];
  const check=(section,rowId,text)=>({section,rowId,text});
  const common={
    sections, populatedSections:sections, heroLinks:['#nutritional-composition','#biological-exploration'],
    evidenceLinks:['#food-source-1','/docs/biological-targets/fixture-pm#finding'],
    citations:[{from:'reviewed-highlight',to:'food-source-1'}],
  };
  const page=(claim,pattern,guidance,nutrition)=>({...common,visibleText:[
    check('overview','reviewed-claim',claim),check('key-nutritional-highlights','reviewed-highlight',claim),
    check('food-guidance-and-safety','reviewed-guidance',guidance),
    check('dietary-pattern-contributions','reviewed-pattern',pattern),
    check('substances','reviewed-substance','DHA and EPA'),...nutrition,
    check('biological-exploration','reviewed-study','Composition identifies provision for the named material.'),
    check('references','food-source-1','Matched preparation and formulation source.'),
  ]});
  const contracts={
    'algal-oil':page('Preformed DHA provision varies by formulation.','Marine Foods: alternative DHA provision.',
      'Check the formulation before comparing amounts.',[check('nutritional-composition','algal-panel','Formulation-specific DHA provision.')]),
    oysters:page('Raw Eastern and cooked Pacific composition are separate records.','Marine Foods: shellfish diversity.',
      'Use the cooked portion when comparing dietary provision.',[
        check('nutritional-composition','raw-panel','177 mg EPA per 100 g edible'),
        check('nutritional-composition','cooked-panel','876 mg EPA per 100 g edible'),
        {...check('nutritional-composition','matched-serving','744.6 mg EPA'),label:'85 g cooked Pacific oyster'},
      ]),
  };
  const request=path.join(dir,'contract.json');
  await fs.writeFile(request,JSON.stringify({candidateTree,buildDigest:build.digest,contracts}));
  try { await run(process.execPath,[probe,'artifact:'+artifact,request,approvalDir]); }
  catch(error) { assert.fail(await fs.readFile(path.join(approvalDir,'render-probes.json'),'utf8').catch(()=>error.stderr)); }
  const browserReport=JSON.parse(await fs.readFile(path.join(approvalDir,'render-probes.json'),'utf8'));
  const keys=generateKeyPairSync('ed25519');
  const approval={version:3,scope:'fixture',candidateTree,buildDigest:build.digest,contracts,
    roster:{'algal-oil':{status:'active'},oysters:{status:'active'}}};
  const write=async (value,report)=>{
    await fs.writeFile(path.join(approvalDir,'render-probes.json'),JSON.stringify(report));
    const artifacts={};
    for (const file of (await fs.readdir(approvalDir)).filter(file=>file.endsWith('.png') || file==='render-probes.json')) {
      artifacts[file]=digest(await fs.readFile(path.join(approvalDir,file)));
    }
    const signed=Buffer.from(JSON.stringify({...value,artifacts}));
    await fs.writeFile(path.join(approvalDir,'approval.json'),signed);
    await fs.writeFile(path.join(approvalDir,'approval.sig'),sign(null,signed,keys.privateKey));
  };
  const env={...process.env,FOOD_ACCEPTANCE_APPROVAL_DIR:approvalDir,FOOD_ACCEPTANCE_BUILD_DIR:artifact,
    FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:keys.publicKey.export({format:'pem',type:'spki'})};
  const verify=(...args)=>run(process.execPath,[replay,...args],{cwd:site,env});
  await write(approval,browserReport);
  const passed=await verify('--fixture');
  assert.equal(JSON.parse(passed.stdout).protectedReplay,'PASS');
  await assert.rejects(verify(),error=>/approval scope does not match/.test(error.stderr));
  await write(approval,{...browserReport,mode:'diagnostic-url'});
  await assert.rejects(verify('--fixture'),error=>/URL-mode browser evidence is diagnostic only/.test(error.stderr));

  // Re-sign a receipt against a wrong visible contract so protected replay, not an earlier digest check, rejects it.
  for (const rowId of ['reviewed-claim','reviewed-pattern','food-source-1','reviewed-study','matched-serving']) {
    const changed=structuredClone(contracts);
    changed.oysters.visibleText.find(check=>check.rowId===rowId).text='Missing or mismatched content for '+rowId;
    const report=structuredClone(browserReport);
    report.contractDigest=digest(JSON.stringify(changed));
    for (const view of ['desktop','mobile']) report.pages.oysters[view].visibleText=changed.oysters.visibleText;
    await write({...approval,contracts:changed},report);
    await assert.rejects(verify('--fixture'),error=>/protected browser replay failed/.test(error.stderr) &&
      error.stderr.includes('Missing or mismatched content for '+rowId));
  }
  const changedArtifact=path.join(dir,'changed-artifact');
  await fs.cp(artifact,changedArtifact,{recursive:true});
  async function removeRenderedClaim(folder) {
    for (const entry of await fs.readdir(folder,{withFileTypes:true})) {
      const file=path.join(folder,entry.name);
      if (entry.isDirectory()) await removeRenderedClaim(file);
      else if (/\.(?:html|js)$/.test(file)) {
        const original=await fs.readFile(file,'utf8');
        const changed=original.replaceAll('Marine Foods: shellfish diversity.','');
        if (changed !== original) await fs.writeFile(file,changed);
      }
    }
  }
  await removeRenderedClaim(changedArtifact);
  const changedBuild=inspectEffectiveBuild(changedArtifact,site,candidateTree);
  await write({...approval,buildDigest:changedBuild.digest},{...browserReport,buildDigest:changedBuild.digest});
  await assert.rejects(run(process.execPath,[replay,'--fixture'],{
    cwd:site,env:{...env,FOOD_ACCEPTANCE_BUILD_DIR:changedArtifact},
  }),error=>/protected browser replay failed/.test(error.stderr) &&
    /dietary-pattern-contributions|reviewed-pattern|Marine Foods: shellfish diversity/.test(error.stderr));

  await write(approval,browserReport);
  await fs.rename(path.join(artifact,'docs/foods/oysters.html'),path.join(dir,'removed-oysters.html'));
  await assert.rejects(verify('--fixture'),error=>/artifact bytes differ/.test(error.stderr));
});

test('protected production scope rejects a partial approval and food-affecting wildcard rewrites',async t=>{
  if (!cwd) return t.skip('requires isolated candidate');
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'food-policy-v4-'));
  t.after(()=>fs.rm(dir,{recursive:true,force:true}));
  const revision=execFileSync('git',['rev-parse','HEAD'],{cwd,encoding:'utf8'}).trim();
  const candidateTree=execFileSync('git',['rev-parse','HEAD^{tree}'],{cwd,encoding:'utf8'}).trim();
  await fs.mkdir(path.join(dir,'docs/foods'),{recursive:true});
  await fs.writeFile(path.join(dir,'food-page-acceptance-build.json'),JSON.stringify({candidateTree}));
  await fs.writeFile(path.join(dir,'docs/foods/rice.html'),'<main>Published food</main>');
  const previous=inspectEffectiveBuild(dir,cwd,candidateTree);
  assert.throws(()=>assertProductionScope({approval:{scope:'production',candidateTree,previousBuildDigest:previous.digest,
    previousRoutes:[...previous.routes],roster:{rice:{status:'excluded'},'lupin-beans':{status:'redirect',replacement:'lupins'}}},candidate:cwd,artifact:dir,build:{routes:new Set()},
    previousArtifact:dir,previousDigest:previous.digest,previousRevision:revision}),/published route removed/);
  await fs.writeFile(path.join(dir,'_redirects'),'/docs/foods/* /hidden 200\n');
  assert.throws(()=>inspectEffectiveBuild(dir,cwd,candidateTree),/unsupported food route rewrite/);
});
