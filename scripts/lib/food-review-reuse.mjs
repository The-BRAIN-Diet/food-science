import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {readApproval} from './food-page-approval.mjs';
import {inspectEffectiveBuild} from './food-artifact-policy.mjs';

const nonFoodSource = /^docs\/(?:recipes|therapeutic-areas)\/[a-zA-Z0-9_/-]+\.mdx?$/;
const nonFoodOutput = /^docs\/(?:recipes|therapeutic-areas)\/[a-zA-Z0-9_/-]+(?:\/index)?\.html$/;

export function assertFoodReviewReusable({sourceChanges, baseline, candidate}) {
  const relevant = sourceChanges.find(file => file !== 'README.md' && !nonFoodSource.test(file));
  if (relevant) throw Error('Fresh food review required for source change: ' + relevant);
  if (!isDeepStrictEqual([...baseline.routes].sort(), [...candidate.routes].sort()) ||
      !isDeepStrictEqual(baseline.redirects, candidate.redirects)) {
    throw Error('Fresh food review required for food route or redirect changes');
  }
  for (const file of new Set([...baseline.fileDigests.keys(), ...candidate.fileDigests.keys()])) {
    if (file === 'food-page-acceptance-build.json' || baseline.fileDigests.get(file) === candidate.fileDigests.get(file)) continue;
    if (!nonFoodOutput.test(file)) throw Error('Fresh food review required for output change: ' + file);
  }
}

export function readCandidateBuildReceipt(directory, key, candidateTree) {
  if (!directory || !key) throw Error('Protected build receipt is required for food review reuse');
  const bytes = fs.readFileSync(path.join(directory, 'build.json'));
  const signature = fs.readFileSync(path.join(directory, 'build.sig'));
  if (!verify(null, bytes, key, signature)) throw Error('Protected build receipt signature is invalid');
  const receipt = JSON.parse(bytes);
  if (receipt.version !== 1 || receipt.purpose !== 'food-review-reuse-build' ||
      receipt.governance !== "PASS" || receipt.candidateTree !== candidateTree || !/^[a-f0-9]{64}$/.test(receipt.buildDigest ?? '') ||
      !/^[a-f0-9]{40}$/.test(receipt.baselineRevision ?? '') ||
      !/^[a-f0-9]{64}$/.test(receipt.baselineDigest ?? '')) {
    throw Error('Protected build receipt does not identify this exact candidate and review baseline');
  }
  return receipt;
}

export function readFoodApprovalForCandidate({candidate, candidateTree, artifact, directory, key, fixture, env = process.env}) {
  if (env.FOOD_ACCEPTANCE_REVIEW_MODE !== 'reuse') return readApproval(directory, key, candidateTree);
  if (fixture || !env.FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR || !env.FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR) {
    throw Error('A protected production review baseline is required for food review reuse');
  }
  const receipt = readCandidateBuildReceipt(env.FOOD_ACCEPTANCE_RECEIPT_DIR, env.FOOD_ACCEPTANCE_BUILD_PUBLIC_KEY, candidateTree);
  const git = (...args) => execFileSync('git', args, {cwd: candidate, encoding: 'utf8'});
  const baselineTree = git('rev-parse', receipt.baselineRevision + '^{tree}').trim();
  const baselineReview = readApproval(env.FOOD_ACCEPTANCE_BASELINE_APPROVAL_DIR, key, baselineTree);
  const baseline = inspectEffectiveBuild(env.FOOD_ACCEPTANCE_BASELINE_ARTIFACT_DIR, candidate, baselineTree,
    git('show', receipt.baselineRevision + ':netlify.toml'));
  const actual = inspectEffectiveBuild(artifact, candidate, candidateTree);
  if (receipt.baselineDigest !== baseline.digest || baselineReview.buildDigest !== baseline.digest ||
      baselineReview.approval.buildDigest !== baseline.digest || baselineReview.approval.scope !== 'production' ||
      baselineReview.mode !== 'inspected-artifact' || receipt.buildDigest !== actual.digest) {
    throw Error('Protected receipt or previous food approval differs from the exact artifacts');
  }

  const sourceChanges = git('diff', '--name-only', '--no-renames', '-z', baselineTree, candidateTree, '--')
    .split('\0').filter(Boolean);
  assertFoodReviewReusable({sourceChanges, baseline, candidate: actual});
  return {
    ...baselineReview,
    buildDigest: actual.digest,
    approval: {...baselineReview.approval, candidateTree, buildDigest: actual.digest},
  };
}
