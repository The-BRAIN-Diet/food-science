import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {createServer} from 'node:http';
import {execFile, execFileSync} from 'node:child_process';
import {generateKeyPairSync, sign} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {digest, panelIssues} from './lib/food-page-approval.mjs';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../',import.meta.url));
const cli = path.join(root,'scripts/accept-food-pages.mjs');
const probe = path.join(root,'scripts/probe-food-page-acceptance.mjs');
const worktree = process.env.FOOD_ACCEPTANCE_E2E_ROOT;
const git = (cwd,...args) => execFileSync('git',args,{cwd,encoding:'utf8'}).trim();

test('normal release command rejects missing, stale and unauthenticated approval and a dropped route',
  {skip:!worktree},async t => {
  const bundleDir = await fs.mkdtemp(path.join(os.tmpdir(),'food-approval-'));
  t.after(() => fs.rm(bundleDir,{recursive:true,force:true}));
  const keys = generateKeyPairSync('ed25519');
  const unrelated = generateKeyPairSync('ed25519');
  const env = {...process.env,FOOD_ACCEPTANCE_APPROVAL_DIR:bundleDir,
    FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:keys.publicKey.export({format:'pem',type:'spki'})};
  const tree = git(worktree,'rev-parse','HEAD^{tree}');
  const render = {candidateTree:tree,contractDigest:digest(JSON.stringify({})),pages:{}};
  const report = Buffer.from(JSON.stringify(render));
  await fs.writeFile(path.join(bundleDir,'render-probes.json'),report);
  const approval = {version:3,candidateTree:tree,contracts:{},roster:{},
    artifacts:{'render-probes.json':digest(report)}};
  const write = async (value,privateKey=keys.privateKey) => {
    const bytes=Buffer.from(JSON.stringify(value));
    await fs.writeFile(path.join(bundleDir,'approval.json'),bytes);
    await fs.writeFile(path.join(bundleDir,'approval.sig'),sign(null,bytes,privateKey));
  };
  const rejects = (pattern,environment=env) => assert.rejects(
    exec(process.execPath,[cli],{cwd:worktree,env:environment}), error => pattern.test(error.stderr));
  await rejects(/protected reviewer approval is unavailable/,{...env,FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:''});
  await write({...approval,candidateTree:'0'.repeat(40)});
  await rejects(/stale approval/);
  await write(approval,unrelated.privateKey);
  await rejects(/signature is invalid/);
  await write(approval);
  await rejects(/missing or invalid route disposition/);
  await fs.appendFile(path.join(bundleDir,'render-probes.json'),' ');
  await rejects(/artifact digest mismatch/);

  const policyFile=path.join(worktree,'system/food-page-acceptance.json');
  const original=await fs.readFile(policyFile);
  try {
    const corrupt=JSON.parse(original);
    corrupt.referenceContracts.blueberries.blob='0'.repeat(40);
    await fs.writeFile(policyFile,JSON.stringify(corrupt));
    await rejects(/candidate policy differs from protected reference policy/);
  } finally {
    await fs.writeFile(policyFile,original);
  }
});

test('headless browser command rejects empty, mobile-only omission and wrong destination; accepts an intentionally empty benefits section',
  {skip:!process.env.FOOD_ACCEPTANCE_PLAYWRIGHT,timeout:120000},async t => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(),'food-browser-'));
  t.after(() => fs.rm(dir,{recursive:true,force:true}));
  const server=createServer((req,res)=>{
    if (req.url === '/food-page-acceptance-build.json') {
      res.setHeader('content-type','application/json');
      res.end(JSON.stringify({candidateTree:'a'.repeat(40)}));
      return;
    }
    if (req.url === '/docs/biological-targets/expected/') {
      res.writeHead(302,{location:'/docs/biological-targets/wrong/'});
      res.end();
      return;
    }
    const emptyEvidence=req.url.includes('/empty-evidence/');
    const orphan=req.url.includes('/orphan/');
    const prose=req.url.includes('/orphan-prose/');
    const evidence=emptyEvidence || orphan || prose || req.url.includes('/unlisted/') || req.url.includes('/redirected/');
    const redirected=req.url.includes('/redirected/');
    const bad=req.url.includes('/mobile-missing/');
    const wrong=req.url.includes('/wrong/');
    res.setHeader('content-type','text/html');
    res.end(`<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1">
      <style>@media(max-width:500px){${bad?'nav{display:none}':''}}</style>
      <main><section class="food-layout-food-hero" id="overview"><h1>Food</h1>
      <nav><a href="${wrong?'#incorrect':'#nutritional-composition'}">Nutrition</a>${evidence?'<a href="#biological-exploration">Evidence</a>':''}</nav></section>
      <section id="nutritional-composition">Preparation: raw</section>
      ${evidence?`<details id="biological-exploration" open><summary>Evidence</summary>${emptyEvidence ? '' : prose ? '<div class="food-layout-disclosure-panel"><div><p><strong>Unsupported</strong> preparation narrative.</p></div></div>' : orphan ? '<div class="food-layout-matrix-row" id="orphan-evidence">Unsupported standalone row</div>' : `<a href="${redirected?'/docs/biological-targets/expected/':'#unlisted-broken'}">PM</a>`}</details>`:''}</main>`);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base='http://127.0.0.1:'+server.address().port;
  const contract={sections:['overview','nutritional-composition'],heroLinks:['#nutritional-composition'],
    evidenceLinks:[],visibleText:[{section:'nutritional-composition',text:'Preparation: raw'}]};
  const run=async (name,contracts,candidateTree='a'.repeat(40))=>{
    const file=path.join(dir,name+'.json'), output=path.join(dir,name);
    await fs.writeFile(file,JSON.stringify({candidateTree,contracts}));
    let success=true;
    try { await exec(process.execPath,[probe,base,file,output]); } catch { success=false; }
    const report=await fs.readFile(path.join(output,'render-probes.json'),'utf8').then(JSON.parse,()=>null);
    return {success,pages:report?.pages};
  };
  assert.equal((await run('empty',{})).success,false);
  assert.equal((await run('wrong-build',{plain:contract},'b'.repeat(40))).success,false);
  const valid=await run('valid',{plain:contract});
  assert.equal(valid.success,true);
  const missing=await run('mobile',{['mobile-missing']:contract});
  assert.equal(missing.success,false);
  assert.equal(missing.pages['mobile-missing'].desktop.passed,true);
  assert.equal(missing.pages['mobile-missing'].mobile.passed,false);
  const wrong=await run('destination',{wrong:contract});
  assert.equal(wrong.success,false);
  assert.equal(wrong.pages.wrong.desktop.passed,false);
  const study={...contract,sections:[...contract.sections,'biological-exploration'],
    heroLinks:[...contract.heroLinks,'#biological-exploration']};
  const orphan=await run('orphan',{orphan:study});
  assert.equal(orphan.success,false);
  for (const result of Object.values(orphan.pages.orphan)) {
    assert.match(result.failure,/Orphan evidence .*: orphan-evidence/);
  }
  const prose=await run('orphan-prose',{'orphan-prose':study});
  assert.equal(prose.success,false);
  for (const result of Object.values(prose.pages['orphan-prose'])) {
    assert.match(result.failure,/Unsupported standalone evidence prose: Unsupported preparation narrative/);
  }
  const emptyEvidence=await run('empty-evidence',{'empty-evidence':study});
  assert.equal(emptyEvidence.success,false);
  for (const result of Object.values(emptyEvidence.pages['empty-evidence'])) {
    assert.match(result.failure,/Explore the Evidence has no eligible public contribution/);
  }
  const unlisted=await run('unlisted',{unlisted:study});
  assert.equal(unlisted.success,false);
  assert.match(unlisted.pages.unlisted.desktop.failure,/Visible evidence destinations differ/);
  const redirected=await run('redirected',{redirected:{...study,evidenceLinks:['/docs/biological-targets/expected/']}});
  assert.equal(redirected.success,false);
  assert.match(redirected.pages.redirected.desktop.failure,/wrong route or anchor/);
});

test('structured preparations reject both crossing directions and allow separate panels without a serving',()=>{
  const raw={id:'eastern',record:'FDC 171978',material:'Eastern oyster',preparation:'raw',basis:'100 g edible',
    values:[{nutrient:'epa',amount:177,unit:'mg'}]};
  const cooked={id:'pacific',record:'FDC 174250',material:'Pacific oyster',preparation:'cooked',basis:'100 g edible',
    values:[{nutrient:'epa',amount:0.876,unit:'g'}]};
  const portion={grams:84,basis:'edible weight',portionRecord:'FDC household portion'};
  assert.deepEqual(panelIssues([raw,cooked],[]),[]);
  assert.deepEqual(panelIssues([raw,cooked],[{...raw,...portion,panelId:raw.id}]),[]);
  assert.equal(panelIssues([raw,cooked],[{...raw,...portion,panelId:cooked.id}]).length,1);
  assert.equal(panelIssues([raw,cooked],[{...cooked,...portion,panelId:raw.id}]).length,1);
  assert.equal(panelIssues([{...raw,values:[{nutrient:'epa',amount:177,unit:'lb'}]}],[]).length,1);
});
