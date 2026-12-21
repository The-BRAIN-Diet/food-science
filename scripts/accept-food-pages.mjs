import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {assertProductionScope, patternIdsProtected} from './lib/food-artifact-policy.mjs';
import {fileURLToPath} from 'node:url';
import {requiredReferences, inspectBuild, assertBuiltRoster, sourceInventory, historicalProseIssues, evidenceIdentity, inventoryIssues, renderedInventoryIssues} from './lib/food-release-inventory.mjs';
import {isDeepStrictEqual} from 'node:util';
import {digest, assertRendered, assertRoster, panelIssues} from './lib/food-page-approval.mjs';
import {readFoodApprovalForCandidate} from './lib/food-review-reuse.mjs';
import {foodRecord, acceptanceIssues} from './lib/food-page-acceptance.mjs';
import {runCanonicalValidation, runCitationIntegrityValidation, getFoodSlugs} from './lib/food-page-validation.mjs';
import {selectionInventory, runHealthBenefitSelectionValidation} from './lib/food-benefit-selection.mjs';
import {runProvenanceValidation} from './lib/composition-provenance.mjs';
import {foodDietaryRelationships} from '../src/lib/foodDietaryProjection.mjs';

const root = process.cwd();
const foodsDir = path.join(root, 'docs/foods');
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const git = args => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 128 * 1024 * 1024});
const trustedRoot = fileURLToPath(new URL('../',import.meta.url));
const trustedGit = args => execFileSync('git',args,{cwd:trustedRoot,encoding:'utf8',maxBuffer:128*1024*1024});
const pinned = (revision, file) => trustedGit(['show', revision + ':' + file]);
const hash = digest;
const config = read(fileURLToPath(new URL('../system/food-page-acceptance.json',import.meta.url)));
if (!isDeepStrictEqual(Object.keys(config.referenceRevisions).sort(),requiredReferences) ||
    !isDeepStrictEqual(Object.keys(config.referenceContracts).sort(),requiredReferences)) {
  throw Error('FP-01: protected policy must contain all eight approved references');
}
if (!isDeepStrictEqual(config,read('system/food-page-acceptance.json'))) {
  throw Error('FP-01: candidate policy differs from protected reference policy');
}
const patternIds = read('static/explore/food-wheel/two-ring/constituent-patterns.json').map(pattern => pattern.id);
if (!isDeepStrictEqual(patternIds.slice().sort(),patternIdsProtected)) throw Error('FP-03: candidate differs from the protected Blueprint identifiers');
const scopes = [1, 2, 3, 4, 5, 6, '-x'];
const scopeFile = scope => `src/data/brs${scope}InputMapping.generated.json`;
const currentMappings = scopes.map(scope => read(scopeFile(scope)));
const historicalMappings = scopes.map(scope => JSON.parse(pinned(config.historicalBaseline, scopeFile(scope))));
const historicalFiles = new Set(trustedGit(['ls-tree','-r','--name-only',config.historicalBaseline,'docs/foods']).trim().split('\n'));
const historicalDispositions = JSON.parse(pinned(config.historicalBaseline,'review/food-health-benefit-dispositions.json')).foods;
const accepted = JSON.parse(pinned(config.historicalBaseline,'review/food-health-benefit-accepted-principals.json')).foods;
const routeSlugs = files => new Set([...files].filter(file => /^docs\/foods\/[^/]+\.md$/.test(file))
  .map(file => path.basename(file,'.md')));
const historical = routeSlugs(historicalFiles);
const current = routeSlugs(fs.readdirSync(foodsDir).map(file => 'docs/foods/' + file));
const candidateTree = git(['rev-parse','HEAD^{tree}']).trim();
const diagnostics = process.argv.includes('--diagnostic');
const components = ['FoodOverview','FoodPageLeadSections','FoodNutrition','BiologicalContributions','FoodBenefitSummarySlot'];

for (const [slug, revision] of Object.entries(config.referenceRevisions)) {
  const file = 'docs/foods/' + slug + '.md';
  const raw = pinned(revision,file);
  const contract = config.referenceContracts[slug];
  const actual = {
    blob:trustedGit(['rev-parse',revision + ':' + file]).trim(),
    components:components.filter(name => new RegExp('^<' + name + '\\b','m').test(raw)),
    patterns:foodRecord(raw).patterns,
  };
  if (!isDeepStrictEqual(actual,contract)) throw Error('FP-01: approved reference pin mismatch: ' + slug);
}
if (!diagnostics && git(['status','--porcelain']).trim()) throw Error('FP-02: candidate checkout is not clean');
const bundle = diagnostics ? null : readFoodApprovalForCandidate({
  candidate: root, candidateTree, artifact: process.env.FOOD_ACCEPTANCE_BUILD_DIR,
  directory: process.env.FOOD_ACCEPTANCE_APPROVAL_DIR, key: process.env.FOOD_ACCEPTANCE_REVIEW_PUBLIC_KEY,
  fixture: process.argv.includes('--fixture'),
});
const review = bundle?.approval;
let build;
if (bundle) {
  assertRoster(review.roster, historical, current);
  build = inspectBuild(process.env.FOOD_ACCEPTANCE_BUILD_DIR,candidateTree);
  if (process.argv.includes('--fixture')) {
    if (review.scope !== 'fixture') throw Error('FP-01: fixture mode requires fixture-only approval');
    assertBuiltRoster(review.roster, build.routes, build.redirects);
  } else {
    if (bundle.mode !== 'inspected-artifact') throw Error('FP-12: URL-mode browser evidence is diagnostic only');
    assertProductionScope({approval:review, candidate:root, artifact:process.env.FOOD_ACCEPTANCE_BUILD_DIR,build,
      previousArtifact:process.env.FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIR,
      previousDigest:process.env.FOOD_ACCEPTANCE_PUBLISHED_BUILD_DIGEST,
      previousRevision:process.env.FOOD_ACCEPTANCE_PUBLISHED_REVISION});
  }
  if (review.buildDigest !== build.digest || bundle.buildDigest !== build.digest) {
    throw Error('FP-12: signed browser evidence does not match the publication artifact');
  }
  const active = Object.keys(review.roster).filter(slug => review.roster[slug].status === 'active').sort();
  if (!isDeepStrictEqual(active,Object.keys(review.contracts).sort()) ||
      !isDeepStrictEqual(active,Object.keys(review.foods ?? {}).sort())) {
    throw Error('FP-12: independent inventories and browser contracts must cover every active route');
  }
}
const slugs = [...new Set([...historical,...current])].sort()
  .filter(slug => !bundle || review.roster[slug].status === 'active');
const present = slugs.filter(slug => current.has(slug));
const eligibleSlugs = new Set(getFoodSlugs(foodsDir));
const inventory = selectionInventory(root, foodsDir, present.filter(slug => eligibleSlugs.has(slug)));
const issuesFrom = (entries, slug) => entries.find(row => row.slug === slug)?.issues ?? [];
const report = [];
const canonicalIssues = runCanonicalValidation(foodsDir,null,review?.foods);
const citationIssues = runCitationIntegrityValidation(foodsDir).hard;
const provenanceIssues = runProvenanceValidation(foodsDir);
for (const slug of slugs) {
  const file = 'docs/foods/' + slug + '.md';
  if (!present.includes(slug)) {
    report.push({slug,status:'FAIL',issues:[{slug,gate:'FP-10',reason:'Previously integrated food source is missing.'}]});
    continue;
  }
  const raw = fs.readFileSync(file, 'utf8');
  const current = foodRecord(raw);
  const referenceRevision = config.referenceRevisions[slug];
  const baseline = historicalFiles.has(file) ? foodRecord(pinned(config.historicalBaseline, file)) : null;
  const reference = config.referenceContracts[slug];
  const decision = review?.foods?.[slug];
  const exactReview = decision?.sourceSha256 === hash(raw) && decision.inventory;
  const baselineData = baseline?.data;
  const expected = baselineData ? {
    composition: baselineData.nutrition_per_100g,
    source: baselineData.nutrition_source,
    patterns: [...new Set([...(baseline?.patterns ?? []), ...(reference?.patterns ?? [])])],
    evidence: baseline?.evidence || reference?.components.includes('BiologicalContributions'),
    components: reference?.components,
    substance_relationships: baselineData.substance_relationships,
    nutrition_supplementary_sources: baselineData.nutrition_supplementary_sources,
    relationshipIds: foodDietaryRelationships(historicalMappings, baselineData.id).map(record => record.id),
    principalIds: accepted[slug],
  } : exactReview ? {...decision.inventory,patterns:decision.inventory.patterns.map(({id})=>id)} : null;
  const actual = inventory[slug];
  if (!actual) {
    report.push({slug,status:'FAIL',issues:[{slug,gate:'FP-01',reason:'Active route is not an eligible canonical food source.'}]});
    continue;
  }
  const principalIds = actual.contributions
    .filter(([, disposition]) => ['selected-nutrient','selected-study'].includes(disposition)).map(([id]) => id);
  const relationships = foodDietaryRelationships(currentMappings, current.data.id);
  const issues = acceptanceIssues({
    slug, raw, expected, patternIds,
    review: exactReview ? {...decision, signature: true, sourceBound: true} : undefined,
    render: exactReview ? bundle.renders[slug] : undefined,
    checks: {
      canonical: issuesFrom(canonicalIssues, slug),
      citations: issuesFrom(citationIssues, slug),
      provenance: issuesFrom(provenanceIssues, slug),
      selection: issuesFrom(runHealthBenefitSelectionValidation(foodsDir, slug, root), slug),
      principalIds,
      relationshipIds: relationships.map(record => record.id),
      dispositions: Object.fromEntries(actual.contributions),
      servingRequired: actual.contributions.some(([, reason]) =>
        ['selected-nutrient','selected-additional'].includes(reason)),
    },
  });
  if (exactReview) {
    const expectedInventory = decision.inventory;
    const historicalRaw = baseline ? pinned(config.historicalBaseline,file) : null;
    const sourceRecords = sourceInventory(raw,actual);
    const oldEvidence = historicalRaw && evidenceIdentity(historicalRaw);
    const meaningfulEvidence = actual.contributions.some(([id,classification]) =>
      id.startsWith('study:') || ['selected-nutrient','selected-additional'].includes(classification)) ||
      /<EvidencePresentation\b[^>]*\w+\s*=/.test(current.content);
    const sourceIssues = inventoryIssues(expectedInventory,sourceRecords,actual.page,relationships,
      oldEvidence,meaningfulEvidence,Object.fromEntries(actual.contributions),current.data);
    if (!process.argv.includes('--fixture')) {
      const prior = Object.fromEntries(Object.entries(historicalDispositions[slug] ?? {})
        .filter(([scope])=>['threshold-review','amino-acid-provision-review','assay-or-serving-gap'].includes(scope))
        .flatMap(([scope,ids])=>ids.map(id=>[id,scope])));
      if (!isDeepStrictEqual(prior,expectedInventory.priorCandidates ?? {})) {
        sourceIssues.push({gate:'FP-06',reason:'Previously anchored candidate inventory differs from the protected baseline.'});
      }
      if (oldEvidence && oldEvidence !== evidenceIdentity(raw) &&
          !(expectedInventory.removedEvidence?.sha256 === oldEvidence &&
          expectedInventory.removedEvidence.reason?.trim() && expectedInventory.removedEvidence.basis?.length)) {
        sourceIssues.push({gate:'FP-07',reason:'Historical evidence contents changed without a specific decision.'});
      }
    }
    issues.push(...sourceIssues.map(issue=>({slug,...issue})));
    if (historicalRaw) {
      for (const reason of historicalProseIssues(sourceInventory(historicalRaw,{contributions:[]}),
        sourceRecords,expectedInventory.historicalRemovals)) {
        issues.push({slug,gate:'FP-10',reason});
      }
    }
    const contract = review.contracts[slug];
    if (!process.argv.includes('--fixture')) {
      for (const reason of renderedInventoryIssues({inventory:expectedInventory,contract,source:sourceRecords,actual,relationships})) {
        issues.push({slug,gate:'FP-12',reason});
      }
    }
    const required = ['overview','references','substances'];
    if (/<FoodNutrition\b/.test(current.content)) required.push('nutritional-composition');
    if (/<FoodRecipes\b/.test(current.content) && !expectedInventory.unavailableRecipes?.basis?.length) required.push('recipes');
    if (/<NutritionalGuidanceAndSafety\b/.test(current.content)) required.push('food-guidance-and-safety');
    if (/<FoodKeyNutritionalHighlights\b/.test(current.content)) required.push('key-nutritional-highlights');
    if (expectedInventory.requiresEvidence) required.push('biological-exploration');
    if (current.patterns.length) required.push('dietary-pattern-contributions');
    if (principalIds.length) required.push('food-benefit-summary');
    if (!process.argv.includes('--fixture') && required.filter(id=>!['recipes','food-benefit-summary'].includes(id))
      .some(id=>!contract?.populatedSections?.includes(id))) {
      issues.push({slug,gate:'FP-12',reason:'Contract omits required populated sections.'});
    }
    const navigable = ['nutritional-composition','recipes','biological-exploration','food-benefit-summary'];
    if (required.some(id => !contract?.sections.includes(id) ||
        (navigable.includes(id) && !contract.heroLinks.includes('#'+id)))) {
      issues.push({slug,gate:'FP-12',reason:'Browser contract omits controls required by source decisions.'});
    }
    const display = expectedInventory.panels.flatMap(panel=>panel.values.map(value=>({check:value.render,value:value.amount,unit:value.unit})))
      .concat(expectedInventory.servings.flatMap(serving=>serving.observations.map(observation=>{
        const panel = expectedInventory.panels.find(panel=>panel.id===serving.panelId);
        const value = panel?.values.find(value=>value.sourceKey===(observation.mainKey ?? observation.sourceKey));
        return {check:observation.render,value:value && value.amount*serving.grams/100,unit:value?.unit};
      })));
    if (display.some(({check,value,unit})=>!check?.rowId || !check.label?.trim() ||
        (!process.argv.includes('--fixture') && (!check.quantity?.cell || check.quantity.unit!==unit ||
          !Number.isFinite(value) || Math.abs(check.quantity.value-value)>1e-9)) ||
        !contract?.visibleText?.some(item=>isDeepStrictEqual(item,check)))) {
      issues.push({slug,gate:'FP-12',reason:'Quantitative observations lack exact, preparation-specific rendered row checks.'});
    }
    for (const reason of panelIssues(expectedInventory.panels,expectedInventory.servings,current.data)) {
      issues.push({slug,gate:'FP-11',reason});
    }
    try {
      assertRendered(slug,review.contracts[slug],bundle.renders[slug],bundle.readArtifact);
    } catch (error) {
      issues.push({slug,gate:'FP-12',reason:error.message});
    }
  }
  const unresolved = issues.filter(issue => !exactReview || !decision.exceptions?.some(exception =>
    ['FP-02','FP-03','FP-08'].includes(issue.gate) &&
    exception.slug === slug && exception.gate === issue.gate && exception.finding === issue.reason &&
    exception.reason?.trim() && exception.basis?.length && exception.approval?.trim()));
  report.push({slug, status: unresolved.length ? 'FAIL' : 'PASS', referenceRevision,
    issues: unresolved, approvedExceptions: issues.filter(issue => !unresolved.includes(issue))});
}
console.log(JSON.stringify({candidateTree, buildDigest:build?.digest, pages: report}, null, 2));
process.exitCode = Number(diagnostics || !report.length || report.some(page => page.status === 'FAIL'));
