## Current cumulative preview — P–R review

The authoritative [localhost:4300](http://127.0.0.1:4300/) artifact is built from `e411d5b7e74113b79d0385c7b4900db71084c7d4`. Artifact tree manifest SHA-256 `ed4f5382d0fdec10936212876a7923c7db8111955c3435f1876087fa12cda564`. All 19 P–R routes served exact validated HTML following atomic promotion. The 19 pages passed desktop and mobile viewport and interaction checks. Technical validation is complete; independent editorial acceptance remains pending. All ranks, SEC records, scientific admissions, recipes, patterns, S–U, V–Z and five Codex oils remain in the cumulative build. The Crab and Salmon Roe preparation checks are recorded PASS / PASS. No push or publication.

**29 November 2026 — BRS Hypothesis EXECs and start of PM scoring.** The owner approved the revised packet. The local review checkout implements the approved Stage 2A/2B guidance, the PM1-H1 Key Constraints render and all eight dispositions and Limitation updates. [Implementation verification](review/hypothesis-execs-2026-11-29/implementation.md) records admission and projection checks. [BRS1–FM1–PM1 scoring](review/hypothesis-execs-2026-11-29/pm-scoring-start.md) starts with F5. Existing scores, admissions and SEC registry history remain in force.

**16 November 2026 — PR246 caffeine governance and link repairs:** [report](review/circadian-caffeine-2026-11-16/governance-repair/report.md). 105/105 focused tests; 67 PM governance checks pass. PM8 label and PM1 same-origin audit link verified locally. QC suspended; no merge/deployment.

**16 November 2026 — PR246 PM8 test reconciliation:** [dispositions and validation](review/local-publication-2026-11-16/pm8-test-reconciliation/report.md). 55/55 affected checks pass; original historical tests preserved. Scientific records and QC suspension unchanged. Test/documentation-only update; no merge or deployment.

# BRAIN Diet — current handoff

**15 November 2026 — PM8 local association/Investigations pilot:** [report](review/pm8-association-pilot-2026-11-15/report.md). Scientific records preserved; 10/10 pilot tests pass. Desktop/mobile verification blocked by stalled local preview and critically low disk space. No publication or QC reactivation.

**Latest checkpoint — 3 November 2026:** branch `review/brs5-pm4-sec-assessment`, HEAD `f1607fe5`, pushed and verified on remote `github`. Earlier uncommitted/not-pushed statements below are dated history, not current release state. No main merge or deployment was performed by this workstream. Use the [current handoff index](project-knowledge/handoffs/INDEX.md); this document retains detailed historical checkpoints. Current task is documentation consolidation only, with no commit/push/merge/deploy authorised.

As inspected 3 November 2026. Draft knowledge-transfer entry for author review; uncommitted. Read [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md), then the relevant authoritative contracts. Recheck Git and manifests on resumption: this file is a dated checkpoint, not live state.

## Checkout and release state

- Worktree: `/Users/paulhouston/Documents/Codex/2026-10-22/we-x20/work/brain-diet-v1-quantitative`.
- Branch: `review/brs5-pm4-sec-assessment`; inspected HEAD: `510da220`.
- GitHub remote is **github** (`https://github.com/The-BRAIN-Diet/food-science.git`). **origin is a local checkout**, not GitHub.
- User reported PR #231 merged; cached `github/main` is `4eeca534`, titled “Merge pull request #231 …”. No fresh remote fetch in this documentation task; checkout has not been switched to main. Do not assume subsequent remote changes are present.
- Other worktrees exist. Their branch names do not prove incorporation; inspect commits/diffs before integrating. Do not overwrite concurrent work.
- Current instruction: prepare these documentation files for review. No commit, push, merge or deployment is authorised.

## Immediate priorities

1. Review these two new context files and AGENTS pointers.
2. Review/package the already authorised, locally implemented pathway-disclosure removal below; do not publish it without author approval.
3. When resuming scientific work, use the existing SOP/Lifestyle manifest and latest PM report additions. Do not restart dietary recovery or claim BRS1 is fully finished.

## Workstreams and exact status

### SOP and Lifestyle rollout — incomplete

Authority/status: [manifest](review/sequential-pm-interventions-2026-11-02/manifest.json), [prior Cursor handoff](review/sequential-pm-interventions-2026-11-02/CURSOR-HANDOFF.md), per-PM reports in that folder's `pms/`, and [Section 6 evidence register](review/sequential-pm-interventions-2026-11-02/Section-6-Intervention-Evidence-Register.md).

Current recorded queue: **BRS2-FM1-PM3**. The manifest contains 64 PM entries; 50 are `not-started` in this sequential review. That does not mean those PMs have no existing interventions or prior pilot work.

BRS1 outstanding items recorded in the manifest:
- PM2: original methods and direction-of-benefit adjudication for cerebral-exchange candidate.
- PM3: implemented with tracked appraisal limitations; bounded SEC exception has five provisional and two pending assessments per prior handoff.
- PM4: mechanism-vocabulary reconciliation.
- PM5: final browser validation pending in manifest; reconcile against latest appended report before repeating work.
- PM6: formulation identity/exposure adjudication.
- PM7: formulation-method retrieval unresolved.
- PM10: food-evidence reconciliation.
- PM11: experimental exercise exposure and magnesium-preparation appraisal.
- PM1 and PM9: complete with limitations; PM12 implemented with limitations. These labels do not certify framework-wide scoring completion.

BRS2 PM1 has blocked folic-acid protocol methods; PM2 has remaining protocol appraisal; PM3 is in food reuse/targeted discovery. Read individual records before choosing the next actionable task.

**Approved execution rule:** Pass 1 covers scientific eligibility, six atoms, ontology, presentation and paper extraction; new intervention SEC remains `Not yet assessed` unless valid assessment exists. Framework-wide intervention SEC is Pass 2. PM3's specific author-requested appraisal is a bounded exception, not general Pass 2 completion. Provisional assessment is not final scientific approval.

**Open wording/adjudication:** prior handoff says “Pilot-plant” → “Experimentally” was discussed but not applied. Verify current record before editing. LAT1 discussion does not establish a high-protein-breakfast attention benefit; plasma ratios are not demonstrated brain uptake or cognition. No SF2 edit was made at the checkpoint.

### Dietary pathway disclosure removal — implemented locally, not released

Explicit author request: remove the generated `Dietary pathway evidence` block from every PM six-atom disclosure, preserving data and approved presentation.

Local changes: `src/lib/pmInputFoodDisclosure.ts`, `src/components/PmDietaryLeverEnhancer.tsx`, `system/presentation-change-control.md`, `system/presentation-change-approvals.json`, new `scripts/pm-pathway-disclosure-removal.test.mjs`. Exclusive pathway argument/subscription and injection removed; no replacement. No canonical science changed. Approval recorded from the actual owner instruction; presentation baseline unchanged.

Validation from this execution:
- Removal/presentation tests: 6/6 pass.
- Wider pathway/mapping/presentation run: 54/56 pass. Existing failures: historical SEC-registry equality fixture and food-strategy expectation 33 versus actual 34. Fixtures and their input files unchanged by removal. Do not claim repository-wide green status or repair science to satisfy these expectations.
- `npm run presentation:check`: passes for 691 protected files. `git diff --check`: passes.
- Local PM9 B6 and PM3 B2: zero injected pathway blocks; expanded six atoms retained. PM9 Dietary Confidence and food disclosures verified. No production build performed for this removal.
- Local screenshot: `../../outputs/pm9-pathway-disclosure-removed.png` (not guaranteed available in another clone).
- Local preview was restarted at port 3145; recheck availability rather than assuming the process survives.

### Earlier dietary recovery — separate completed historical scope

[Recovery ledger](review/dietary-recovery-2026-10-26/progress.json) records `completed-targeted-recovery`, with a disposition for every canonical PM. Its qualification explicitly excludes exhaustive knowledge or admission of all pathways. Consult its continuation decisions and foodless-target review for provenance; do not confuse that completion with the unfinished SOP/Lifestyle rollout or use its baseline counts as current totals.

### Foundational training — unpublished concurrent drafts

Untracked `review/training-foundations-2026-11-03/` contains three lesson drafts and [review notes](review/training-foundations-2026-11-03/review-notes.md). Preserve separately. They are outside docs, not installed routes, and not approved scientific changes. Notes flag B6/PLP metadata, LAT1 translation and other questions for later review; these are questions, not decisions. Do not automatically add them to a commit for another task.

## Resumption and update discipline

- Run `git status --short`, `git branch --show-current`, `git worktree list`; read relevant manifest and latest dated report updates. Check remote state before any authorised push.
- Record approved decisions with their exact source/scope. Label proposals, implemented-but-unvalidated work, blockers and published changes separately.
- Update this handoff after a meaningful checkpoint: date, current task/queue, files changed, validations and remaining work. Keep research detail in existing manifests and reports.
- Do not convert stale completion labels into new claims. If reports disagree, record the discrepancy and reconcile against actual canonical records; do not silently alter them.

## Latest targeted correction — LAT1, 3 November 2026

Owner-authorised mission replacement and SF1 evidence consolidation implemented locally. See `review/lat1-mission-sf1-2026-11-03/assessment.md` and `validation.json`. Original SF1 proposition/ID and all SEC pins preserved; five primary transport/molecular sources added, Teff CSF observations attached to SF3 as supporting boundary evidence. No admission/SOP/Lifestyle/KC changes. Separate SF1 appraisal remains necessary; existing unscored v2 predates consolidation. Dietary validation now flags historical PM2-DIT-3 after the mission change; do not reset its historical exemption or change the admission without separate adjudication. No commit/push/deployment.

## LAT1 Stage 2B follow-up — 3 November 2026

See `review/lat1-mission-sf1-2026-11-03/stage2b-status.md` and `stage2b-completeness.json`. Locally added SF1 provisional SEC v3 (5/8), preserved SF2 5/8, tracked SF3/IC1 eligibility decisions in v3 Assessment gaps, enabled owner-confirmed Evidence Gaps/Open Issues through the existing tab contract, and recorded the scientific meal-translation gap. 110 prior snapshots retained; 113 total. Structurally complete is not scientifically complete: interpretive-record scoring applicability and PM2-DIT-3 classification remain unresolved. Browser validation remains incomplete owing to unresponsive localhost. No commit/push/deployment.

## Cursor integration — 3 November 2026

Owner authorised local checkpoint and integration only. Checkpoint 533409e1 preserves current LAT1, SEC, disclosure removal and handoff work. Merged Cursor 48ee6a93 from github/review/brs3-fm1-pm1-pilot; see review/cursor-integration-2026-11-03/validation.md. Approval ledger reconciled by exact-record union (24 records); no science conflict. Focused tests 36 pass/one pre-existing BRS3 count fixture failure. No push/PR/main merge/deployment authorised; unrelated training drafts remain outside the checkpoint. Earlier handoff release instructions are superseded only to this local integration scope.

## PM1 reference candidate — local, 3 November 2026

Owner-authorised F3 resolution, SEC appraisal, PM8 tabs and six-atom refinement implemented on `review/brs5-pm4-sec-assessment`, HEAD still `f1607fe5`. See [current report](review/pm1-reference-completion-2026-11-03/implementation-report.md). Six eligible Findings: five provisional numeric assessments, one Evidence Un-assessable (F7, B/P original-method access); two independent SOP assessments 4/8. All 113 prior SEC snapshots preserved; 118 total. Mission/admissions/KCs/Principles unchanged. Targeted 35 tests pass, presentation check passes, localhost tabs/disclosures/SEC links verified. Broader five baseline failures plus unrelated LAT1 dietary gate and two bibliography keys remain. No commit/push; concurrent knowledge-hub/training work preserved. Do not call PM1 a human-approved Gold Standard or initiate Stage 2C/refactor without agreement.

## PM1 assessment-family presentation — 4 November 2026, local only

Owner approved collapsed parent groups on PM1: Findings first, SOP scores beneath; summary remains visible. Existing CSS/behaviour reused; no empty Lifestyle group. Opt-in generator and explicit end boundary preserve SOP assessments on regeneration. Template, Stage 2A/2B and presentation contracts updated; no scores/admissions changed. Six focused tests pass, 64-PM Findings check and presentation check pass, 118 SEC snapshots valid. Browser verified parent toggles, keyboard collapse and assessment deep-link opening parent+child. See review/pm1-reference-completion-2026-11-03/assessment-groups-2026-11-04.md and assessment-groups-collapsed.png. No wider rollout, commit or push.

## PM source-audit annex removal — 4 November 2026

Owner requested removing, not relocating, PM-local source audit prose across all PMs. Eight affected PMs cleaned; 37 source entries reconciled to verified bibliography metadata with legacy anchors preserved. Source retrieval notes and duplicate historical reference narratives removed. Scores, scientific propositions and admissions unchanged. Stage 2A/2B and citation standard updated; reference sync rejects annex reintroduction. See review/pm-reference-cleanup-2026-11-04/report.md and inventory.json. Local only, no commit/push.

## PM1 Scientific Lesson placement — 4 November 2026

Owner clarified Scientific Lessons are permitted; relocated existing bottom-of-page lesson beneath F1 inside the Scientific Findings group using the GAD lesson disclosure, icon and CSS. Scientific wording preserved; descriptive links avoid obsolete SF numbers. Stage 2A/2B and PM schema updated. Six PM1 tests, 64-PM Findings consistency and presentation contract pass. Browser reconnection failed this turn; do not claim new visual verification. Local only, no commit/push. See review/pm1-reference-completion-2026-11-03/lesson-placement.md.

PM1 lesson placement superseded by latest owner instruction: above and separate from SFs. Now before §4.1, outside Findings parent; existing stable anchor and GAD styling retained. Instructions updated; six tests, regeneration dry run and presentation check pass. No commit/push.

Scientific Lesson rule finalised: immediately after Section 4 Summary prose, before mechanistic detail/Findings, separate sibling dropdowns. Existing PM1 and GAD/PM9 lessons moved; only two actual canonical lesson blocks found, other matches empty islands or historical calibration copies. Content preserved. Template and Stage 2A/2B updated; MDX/placement, 64-PM Findings and presentation checks pass. No commit/push.

## Priority SOP/Lifestyle appraisal — 4 November 2026 (local only)

Completed the requested seven-record appraisal batch on `review/brs5-pm4-sec-assessment`, base `f1607fe5`. See [report](review/priority-intervention-appraisal-2026-11-04/report.md) and [appraisals](review/priority-intervention-appraisal-2026-11-04/appraisals.json). Five new provisional review appraisals; two existing intervention-owned SEC pins reused unchanged. Three bounded admission recommendations (fermented-food pattern/BRS3-PM7, extracted potato RS2/BRS5-PM5, Sutton early feeding/BRS6-PM3); two PM2 candidates deferred for scope adjudication. Reynolds MAGE/CONGA/range and Wastyk primary cytokine-response outcomes were null and remain explicit. No automatic transfer to other PMs.

Only review records, Section 6 register and this handoff changed in this batch. All 118 existing SEC snapshots and 107 protected PM/approval/registry files match the batch-start state, including pre-existing local work. Sixteen focused tests pass; presentation check passes for 691 files; SEC integrity passes against HEAD. No new canonical ownership or presentation approval fabricated; Section 4 grouping remains PM1-only pending rollout approval. Proposed records have admission Unset and are not public scores. Next action is author review of the three admission recommendations and the two PM2 scope decisions before canonical integration. No commit, push, merge or deployment.

### Priority admission boundaries — 4 November 2026

Targeted follow-up completed without retrieval or rescoring: [boundary proposal](review/priority-intervention-appraisal-2026-11-04/admission-boundaries.md). No existing BRS6 PM more directly owns Shukla/Reynolds glucose exposure: appearance and disposal remain unmeasured, so both retain deferred PM admission rather than automatic reassignment. Wastyk, Baxter and Sutton retain three bounded proposals, with exact first lines and null/measurement boundaries. Baxter substrate wording clarified to extracted potato starch, not whole-potato flour. Active SOP/Lifestyle arrays checked for duplicates. Scores, canonical pages and approval records unchanged; local documentation only at f1607fe5. Await author decision; no further batch started.

### Phytate and oxalate — 5 November 2026

Created two canonical substance pages in existing Bioactive taxonomy; registered aliases/forms, linked existing Functional Properties, repaired amaranth qualitative identities and added three evidence-qualified food edges (amaranth ×2, spinach oxalate). [Report](review/phytate-oxalate-2026-11-05/report.md) records source-access limits and tests. 9/9 schema tests, substance and presentation checks pass; no new PM admissions/scores and all task-start PM/SEC hashes unchanged. Local only on review/brs5-pm4-sec-assessment at f1607fe5; no commit/push/deployment. Amaranth methods and comparable quantities remain unverified; no numeric composition added.

### 10 November 2026 — canonical scientific projections adopted locally

Checkout `/Users/paulhouston/Food Science/food-science`, branch `review/brs-x-hormones-pm7-circadian-pm3-2026-11-06`, HEAD `f8510da0`. Scoped transfer from the uncommitted Codex worktree `/Users/paulhouston/Documents/Codex/2026-10-22/we-x20/work/food-wheel-top-ten`, branch `audit/dietary-connectivity-2026-11-09`, HEAD `af13bec1`. Not committed, pushed, merged or deployed.

Author-approved contract: [system/canonical-scientific-projections.md](system/canonical-scientific-projections.md), linked from the PM schema and template, Stage 2A, Stage 2B, presentation change control, framework QC, the system index and AGENTS.md. Melatonin PM3 current mission is the approved precursor-and-enzyme sentence. The visible Mission uses CanonicalPmMission. The 6 November historical assessment mission remains the previous record. Public dietary prose keeps the depletion finding and the absence of an established benefit from additional intake. PM3-DIT-1 stays unresolved, with dietary input unset. The missing serotonin, N-acetylserotonin and melatonin identities remain an internal gap. No new identities, contextual food edges, admissions or SEC changes.

Concurrent uncommitted intervention food/substance work in this checkout was left in place. The 9 November dietary-connectivity amendments, food-wheel ledger, ranked-food snapshot and tyrosine animal-coverage food edits stay in the Codex worktree. Explorer missions here are derived from canonical PM frontmatter; ranked and documented food layers were not regenerated because those selectors are absent. Sixty-six Explorer missions already matched this checkout. PM3 was the only difference, and this transfer applies the approved mission. The MDX template file was not edited: its existing exact-hash approval is for the 6 November food/substance comment. The Mission rendering instruction is in the PM schema template section. Review: [review/circadian-pm3-identity-review-2026-11-10/REPORT.md](review/circadian-pm3-identity-review-2026-11-10/REPORT.md).

Validation on this checkout: 3/3 canonical projection tests pass, including mission equality for all 67 Explorer PM records, PM3 frontmatter rendering, and the unresolved PM3 food boundary. The compact Explorer and tyrosine coverage files do not load here; their food-wheel and ranked-source modules were not transferred. Re-run on the Codex worktree: 14/14 pass. No production build or browser publication check. Presentation gate accepts the new Mission component and the PM3 page. Remaining presentation failures were already outside this transfer.

## Neuroeshot evidence matrix — 15 November 2026, local review only

Approved recipe formulation and one-page ingredient evidence matrix implemented in the persistent `sync-recovery/phenome-preview-20261115` export. See [scoped report](review/neuroeshot-evidence-2026-11-15/report.md) for exact source keys, canonical admission checks, unresolved research-context rows, changed files and desktop/mobile verification. Four dedicated tests plus the existing focused roe/juice test pass. No scientific admission, ranking, QC or shared component changes; no commit/push/deployment. Preview remains on port 3201.

PM8 accepted-output reconstruction supersedes the earlier association pilot: 27 references (owner cap 30), seven unchanged retained Findings. See `review/pm8-accepted-reconstruction-2026-11-15/report.md`. Local only; QC suspended.

16 November: bounded disruptive caffeine Type B relationship added locally to circadian PM1; mission unchanged, timing SOP not admitted, caffeine registry identity unresolved. See review/circadian-caffeine-2026-11-16/report.md. Five tests pass; no ranking/SEC/QC changes or push.

Caffeine identity gap resolved under owner approval: registry/page and PM1-DIT-1 linked; six focused tests pass. Disruptive direction and separate unadmitted timing SOP preserved. See review/circadian-caffeine-2026-11-16/report.md. Local only.


16 November 2026 — BRS3 local analytical roll-up, same equations as BRS1/BRS2: 8 PMs, 14 eligible input identities; 48 PM-owned, 19 upstream/shared and 57 combined foods. Source corrections: none this pass. Twelve analytical checks and four selected existing regression tests pass; BRS1/BRS2 artifacts byte-preserved and 414 prior food/view results reproduced. See [BRS3 report](review/brs3-analytical-rollup-2026-11-16/report.md). Existing publication-pending records remain pending; frozen snapshot/manifest and QC suspension unchanged. No site generation, build, commit or push.


17 November 2026 — BRS4 analysis completed locally (folder dated start, 16 November): 10 PMs, 20 eligible relationships, 17 input identities; 44 PM-owned/0 upstream-shared/44 combined positive foods. Fifteen exact-source arginine observations added publication-pending. Thirteen analytical checks and three publication-contract tests pass; all 538 prior BRS1–3 food/view results reproduce and 51 prior artifacts remain byte-identical. Seven composite material profiles explicitly flagged. [Report](review/brs4-analytical-rollup-2026-11-16/report.md). No site regeneration/build, admissions/SEC/QC change, commit or push.


17 November 2026 — BRS5 local analytical report complete: 8 PMs, 20 eligible resolved relationships, 15 input identities; 31 PM-owned/0 upstream scored/31 combined foods. Three eligible upstream relationships remain documented but unscored. Only four inputs supply points; not a comprehensive gut-food ranking. Twelve analytical checks and three publication-contract tests pass. No new source corrections; BRS1–4 artifacts preserved. [Report](review/brs5-analytical-rollup-2026-11-17/report.md). Manifest/snapshot, source restrictions, admissions and QC suspension unchanged; no site generation, build, commit or push.


17 November 2026 — BRS6 local analytical report completed: 8 PMs examined, five admitted structured relationships across two PMs; magnesium and DHA provide 40 scored foods (40 PM-owned/0 upstream/40 combined). Resistant starch, ellagitannins and urolithin A remain unscored with qualifications; six PMs lack structured dietary admissions, not evidence of absent dietary biology. Twelve analytical checks and three publication-contract tests pass; intake rows/scores/ranks identical. BRS1–5 artifacts preserved. [Report](review/brs6-analytical-rollup-2026-11-17/report.md). No source corrections, site build/generation, admissions/SEC/QC changes, commit or push.


17 November 2026 — Separate BRS-X local analyses complete: Circadian 3 PMs/1 eligible caffeine relationship/0 scored foods; ECS 5 PMs/3 eligible relationships/9 scored foods; Hormones 7 PMs/1 eligible relationship/2 scored foods. Ownership views separate, no upstream points; unranked and non-admitted context retained. Thirteen analytical validation groups and three publication-contract tests pass; all 768 BRS1–6 results and 515 pinned files preserved. [Reports](review/brsx-analytical-rollup-2026-11-17/report.md). Vitamin K, scientific records, QC suspension, manifest/snapshot unchanged. Analysis-only; no site regeneration/build, commit or push.

## Bounded blueberry PM3 SOP — 17 November 2026, local only

Owner-approved PM3-SOP-BLUEBERRY-1 added with PM3-F6, Stull 2010 positive clamp trial and Curtis 2019 null. Independent provisional SEC 4/8 (D2/B1/P1/R0); no constituent admission, cognitive claim, ranking or QC changes. Four focused checks pass, 67-PM Findings and dietary governance pass, 151 immutable SEC snapshots validate. Local SOP disclosure verified. Evidence and protection baseline: `review/blueberry-pm3-sop-2026-11-17/implementation.json`. No commit, push, site-data regeneration or production build.
Broader SEC integration suite could not load `../../lib/pmAssociationPilot.mjs`; recorded as unavailable, not a passing suite or baseline-proven failure. Focused four tests remain passing.
