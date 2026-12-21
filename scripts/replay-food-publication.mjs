import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {assertRendered} from './lib/food-page-approval.mjs';
import {inspectEffectiveBuild,assertProductionScope} from './lib/food-artifact-policy.mjs';
import {readFoodApprovalForCandidate} from './lib/food-review-reuse.mjs';
import {assertBuiltRoster} from './lib/food-release-inventory.mjs';

const fixture = process.argv.includes('--fixture');
const candidateTree=execFileSync('git',['rev-parse','HEAD^{tree}'],{encoding:'utf8'}).trim();
const {FOOD_ACCEPTANCE_APPROVAL_DIR:directory,FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY:key,
  FOOD_ACCEPTANCE_BUILD_DIR:artifact}=process.env;
const bundle=readFoodApprovalForCandidate({candidate:process.cwd(),candidateTree,artifact,directory,key,fixture});
const {approval}=bundle;
if (approval.scope !== (fixture ? 'fixture' : 'production')) throw Error('FP-01: approval scope does not match the protected invocation');
if (bundle.mode !== 'inspected-artifact') throw Error('FP-12: URL-mode browser evidence is diagnostic only');
const active = Object.keys(approval.roster ?? {}).filter(slug=>approval.roster[slug].status==='active').sort();
if (!active.length || JSON.stringify(active) !== JSON.stringify(Object.keys(approval.contracts).sort())) {
  throw Error('FP-12: browser contracts must cover every active build route');
}
const build=inspectEffectiveBuild(artifact,process.cwd(),candidateTree);
if (approval.buildDigest !== build.digest || bundle.buildDigest !== build.digest) {
  throw Error('FP-12: artifact bytes differ from the signed review');
}
if (fixture) assertBuiltRoster(approval.roster,build.routes,build.redirects);
else assertProductionScope({approval,candidate:process.cwd(),artifact,build,
  previousArtifact:process.env.FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIR,
  previousDigest:process.env.FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIGEST,
  previousRevision:process.env.FOOD_ACCEPTANCE_PUBLISHED_REVISION});
for (const [slug,contract] of Object.entries(approval.contracts)) {
  assertRendered(slug,contract,bundle.renders[slug],bundle.readArtifact);
}
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'food-protected-replay-'));
try {
  const request=path.join(temp,'request.json');
  await fs.writeFile(request,JSON.stringify({candidateTree,buildDigest:build.digest,contracts:approval.contracts}));
  const probe=fileURLToPath(new URL('./probe-food-page-acceptance.mjs',import.meta.url));
  try {
    execFileSync(process.execPath,[probe,'artifact:'+artifact,request,temp],{stdio:['ignore','pipe','pipe']});
  } catch (error) {
    const report=await fs.readFile(path.join(temp,'render-probes.json'),'utf8').then(JSON.parse,()=>null);
    const failures=report && Object.entries(report.pages).flatMap(([slug,views]) =>
      Object.entries(views).filter(([,view])=>!view.passed).map(([name,view])=>slug+' '+name+': '+view.failure));
    throw Error('FP-12: protected browser replay failed\n'+(failures?.join('\n') || String(error.stderr)));
  }
  const report=JSON.parse(await fs.readFile(path.join(temp,'render-probes.json'),'utf8'));
  for (const [slug,contract] of Object.entries(approval.contracts)) {
    const captures = Object.fromEntries(await Promise.all(['desktop','mobile'].map(async viewport=>{
      const file=slug+'-'+viewport+'.png';
      return [file,await fs.readFile(path.join(temp,file))];
    })));
    assertRendered(slug,contract,report.pages[slug],file=>captures[file]);
  }
  if (inspectEffectiveBuild(artifact,process.cwd(),candidateTree).digest !== build.digest) {
    throw Error('FP-12: publication artifact changed during protected verification');
  }
  console.log(JSON.stringify({candidateTree,buildDigest:build.digest,scope:approval.scope,protectedReplay:'PASS'}));
} finally {
  await fs.rm(temp,{recursive:true,force:true});
}
