# BRS1-FM1-PM2 LAT1 Competitive Transport Modulation — Stage 2B Report

Re-run against the **2B — Dietary Input Traceability & Visibility Contract**,
including the state-regulation amendment (`relationship_mode`). No new
literature search. Evidence is the Stage 2A Findings and bibliography already
on this PM.

**PM-governed objective/state:** meal-level LAT1 competitive balance — which
large-neutral amino acids are favoured for blood–brain-barrier entry after a
meal. Not amino-acid pool sufficiency (PM1), not monoamine synthesis or
signalling (PM3–PM5), not a Phenome or ADHD outcome.

Page `dietary_addressability: direct`. Page `claim_ceiling: modulation-demonstrated`.

## Biological classification (before atoms)

| Claimed input | Type | Decision |
|---------------|------|----------|
| Meal carbohydrate-to-protein composition | **B. Regulatory / state** | **Admit** as Direct §3.1.1. Ordinary high-carbohydrate versus high-protein meals change plasma tryptophan- and tyrosine-to-LNAA ratios (Ashley 1985; Wurtman 2003). That endpoint is this PM’s competitive-balance state. |
| Tyrosine | **C. Biochemical inventory** | **Keep** §3.1.2 cargo substrate. Same-role reprint into §3.1.1 would be “eat more tyrosine.” |
| Tryptophan | **C. Biochemical inventory** | **Keep** §3.1.2 cargo substrate. Meal-ratio regulation is owned by the meal-composition atom, not by a tryptophan intake requirement. |
| Isolated carbohydrate or isolated protein as a nutrient | **B, rejected** | Pattern evidence is not attributable to one macronutrient as a constituent Dietary Requirement. |
| Eat more competing LNAAs | **Rejected** | LAT1 competition is not improved by “more LNAAs.” |
| Carbohydrate–protein meals as SOP | **Not used** | The relationship is admitted as a Dietary Requirement. Do not rewrite it as a System Optimisation Practice. |
| BRS1(KC1) quality arm | **D, unassessed** | Ownership on PM1 does not exclude this arm. Flagged `KC-CC-BRS1-FM1-PM2-02` / `FW027` for Type D retest. |
| BRS1(KC1) competitive-balance arm | **D, this PM** | Public mapping established: title plus competitive-arm relevance. No inherited constituents. |

## Type B high-bar (meal carbohydrate-to-protein composition)

| Check | Result |
|-------|--------|
| Exposure actually tested | Ordinary breakfast composition; ordinary high-carbohydrate versus high-protein meals |
| Population / model | Healthy lean young men; healthy adult volunteers |
| Human vs animal | Human meal studies plus transport review |
| Endpoint | Plasma tryptophan-to-LNAA and tyrosine-to-LNAA ratios |
| Endpoint = this PM state? | Yes — competitive precursor presentation at LAT1 |
| Direction | Carbohydrate-rich meals raise the tryptophan ratio; protein-rich meals lower it and raise the tyrosine ratio |
| Exposure context | Ordinary meals, not isolated amino-acid loads |
| Attribution | Meal macronutrient structure (the ratio), not a single nutrient |
| Claim ceiling | `modulation-demonstrated` — plasma-ratio change only |
| Limitation | Not brain LAT1 flux, monoamine synthesis, Phenome or ADHD |

## Admitted atoms

1. `PM2-DIT-3` — Meal carbohydrate-to-protein composition  
   Direct · dietary pattern · `state-regulation` · `modulation-demonstrated`  
   Findings: PM2-F2, PM2-F1.

2. `PM2-DIT-1` — Tyrosine  
   §3.1.2 biochemical cargo only.

3. `PM2-DIT-2` — Tryptophan  
   §3.1.2 biochemical cargo only.

## Schema-field decisions

| Field | Decision |
|-------|----------|
| `key_constraints` | Keep BRS1(KC1). |
| `pm_kc_relationships` | `BRS1-FM1-PM2-KCR-1` — competitive-arm relevance only. |
| `constituent_relationships` | None. |
| Public §3.1.3 | Linked KC title plus competitive-arm relevance. |
| SOP / lifestyle YAML | None. |

## Review & Corrections

Decision records `FW010`–`FW012` (`register_surface: pm-tab`) populate this PM’s
Review & Corrections tab. `FW027` flags the KC1 quality arm for Type D retest
(`KC-CC-BRS1-FM1-PM2-02`); ownership is not a reason to exclude it. The
competitive-arm mapping is unchanged. They are not published on the Framework
register.

## Validation

Passed:

- `node --test scripts/brs1-fm1-stage2b.test.mjs`
- `npm run test:dietary-lever-traceability` — 17 tests
- `npm run findings:check` — 6 Findings-owned PM pages, 0 problems

## Execution-priority review — 2026-11-30

The current canonical page supersedes the historical §4.1.1 meal-input disposition above. Its defined breakfast comparison appears once as PM2-SOP-MEAL-COMPOSITION-1, with PM2-DIT-3 as a historical source ID. Preserve the existing qualified admission, its independent appraisal status and the competitive-arm KC1 mapping. Tyrosine and tryptophan remain cargo in this PM. Their upstream dietary provision remains with PM1. No intervention is added and no Finding score is assigned to the protocol.

Placed the breakfast SOP under Dietary & Fasting Protocols, applied descriptive headings, and rewrote SF1 and SF2 interpretation while preserving their exact assessed propositions. The new rendered check detected two reproducible defects in the prior build: the SOP was outside its declared category and the Wurtman link wrapped author text instead of the bracketed number. Both are corrected in source. This is review 1 of 5 under the new pre-file. The key lesson is that a correctly classified source record can still produce a nonconforming reader surface. Use the existing P13 and P15 with rendered enforcement. A separate priority is unnecessary.

## Read-only owner reconciliation — 30 November 2026

**Baseline and status.** Owner-reviewed PM1 is the restart point. PM2's systematic implementation and revised Stage 2A/2B reports entered Git at `bf61823c`. PR #259 changed PM2's database-reference presentation at `9da680dd`. The current checkout `1b189dc9` includes the GitHub main baseline `5e081cee` and the separate local PM-003 verification record. All three verified merge commits for PRs #259, #260 and #261 are ancestors. The production-mode localhost artifact at `c6e93083` uses identical PM2 and presentation sources. This review edits the report and register only. No scientific records, admissions, assessments, projections or PM3–PM5 pages were changed.

**Authority applied.** Use AGENTS, Project Context, the Master Task Register, P01–P16, the Emergency Repair EXEC, PM1 and PM2 Stage 2A/2B reports and owner decisions, the applicable current Stage 2A/2B provisions, the immutable SEC registry, and the canonical PM template and shared evidence, Hypothesis and SOP contracts. The BRS2–FM3–PM7 example distinguishes bounded intervention qualification from principal-route selection. The PM1 report's later historical SP2/SP3 wording is superseded by the current Stage 2A reference implementation. The later SOP evidence placement and database citation amendments apply to PM2.

**Scientific disposition for review.** Retain SF1 for shared LAT1 transport and competition and SF2 for exposure-specific circulating ratios. Both are provisionally assessed at 5/8. The breakfast SOP is an existing, admitted, exact meal comparison at the plasma endpoint. Its own appraisal is marked Not yet assessed. PM1 owns precursor provision. PM3–PM5 own downstream transmitter synthesis and signalling. Tyrosine and tryptophan are cargo here. KC1's competitive arm is established in the existing governs mode. Its quality-arm follow-up remains separately recorded under FW027. The ordinary-meal brain transport and functional evidence gap remains. The reviewed corpus suffices for the bounded findings. No additional study retrieval or rescoring was needed for reconciliation.

### P01–P16 compliance

| Priority | Result |
|---|---|
| P01 Mission and scope | Satisfied. LAT1 competition is distinct from precursor supply and downstream signalling. |
| P02 Sufficiency and proportionality | Satisfied for recovery. Existing studies, nulls and limits support the bounded decisions. New research would require an identified material gap. |
| P03 Finding retention | SF1 and SF2 satisfy materiality. SF3's distinct contribution and the need for IC1 as a separate record remain owner decisions. |
| P04 Principle creation | No new Principle applies. Existing molecular provenance can support identity, while the shared transport proposition remains experimental. |
| P05 Direct database verification | Direct UniProt and EMDB provenance is retained. The main narrative still refers to these as numbered [11] and [12]. Apply the database-reference repair rule to those callouts while preserving legacy targets. |
| P06 Type A and Type B | Existing records distinguish cargo, the meal protocol's measured regulatory state and KC1 competitive applicability. The principal-route rationale still describes an admitted regulatory Dietary Requirement and needs reconciliation. |
| P07 Proposition-specific appraisal | Satisfied for retained bounded Findings. Acute blood ratios, brain uptake and function are separate. The older report's tyrosine-direction sentence conflicts with the later bounded breakfast record and is historical. |
| P08 Deduplication | The defined breakfast appears once as an SOP. PM2-DIT-3 is historical. A remaining mechanistic sentence calls meal composition an existing regulatory input, and the principal-route metadata carries the same old classification. |
| P09 SEC integrity | F1 v3 and F2 v2 are pinned and provisional. F3 and IC1 have separate eligibility Assessment Gaps. The scoped checker records 2 complete, 2 pending, no unexplained omissions, one linked Evidence Gap and no full-appraisal sign-off. |
| P10 Hypothesis qualification | No active canonical Hypothesis applies in the recovered PM2. The recorded evidence gap and pending dispositions do not establish an intervention or authorise a projection. |
| P11 Scientific interpretation | SF1/SF2 have separate What this means content and nested study evidence. Verify that reader-facing wording stays within the plasma and transport boundaries. |
| P12 Narrative deduplication | Section 4 has descriptive scientific subheadings and separate individual SF cards. Align the remaining old meal-input wording with the owner-adjudicated disposition. |
| P13 Template first | The breakfast SOP is inside Dietary & Fasting Protocols. The page promotes Diet-Dominant / Dietary Requirements at §1.1 although the recovered breakfast record is an SOP. The §4.1 heading reports three Findings but only two active mechanism Finding cards render. Reconcile count with the eventual SF3/IC1 disposition. Also check the scoped SOP science and pending-status presentation against the current §4.1 contract. |
| P14 Provenance and approval | Recovery preserved identifiers, immutable SEC history, admissions and source routes. Retain the existing projection boundaries while the owner adjudicates. |
| P15 Citation and assessment routes | All 17 academic reference rows and matching bibliography anchors resolve. The rendered checker flags database callouts [11]/[12]. SF1's pinned audit route was followed in the browser, and SF2's exact version target was checked in rendered markup. |
| P16 Served-page review | PM2 opened at localhost :4196. Confirmed collapsed scores, expanded SF1 interpretation, visible Section 4 content structure and SF1 audit navigation. Category membership was checked in rendered HTML. Mobile and independent Cursor QA are outstanding. |

**Validation.** Bibliography 1,088 cited keys, SEC integrity 159 immutable snapshots, dietary governance 67 PMs with zero issues, and legacy reference suite 8/8. The global Findings check flags an unrelated stale BRS5–FM2–PM4 section. An older FM1 Stage 2B fixture stops at PM1's KC adjudication assertion. The PM2-specific rendered checker fails on the [11]/[12] database callouts. No full scientific appraisal sign-off.

**Owner decisions.** Confirm the intended principal route separately from retaining the bounded, already-admitted breakfast SOP. Decide whether SF3 adds a distinct appraisable functional-translation proposition and whether IC1 needs a standalone record or a qualified interpretation. Preserve both records and pins pending that decision. Authorise a bounded presentation pass for the database callouts, stale wording, Finding count and SOP evidence routing after those decisions. Neither the Scientific Principle validator discrepancy, PM1 meal-protein distribution nor the unrelated baseline test backlog was reopened.

**Cursor QA handover — review only.** Use baseline `1b189dc9`, PM2 source at `9da680dd`, the Stage 2A/2B reports, P01–P16 and linked contracts, the BRS2–FM3–PM7 principal-route example, and the localhost PM2 artifact from `c6e93083`. Review the exact plasma-versus-later endpoints and null results, the SF3/IC1 distinctions, the separate SOP appraisal and admission, principal-route consistency, §4.1 card count, provenance and pinned audit links, and downstream projection boundaries. Return each finding with a source path or rendered anchor, severity, owner decision if needed and a minimal proposed correction to Codex through this report. Use a separate read-only checkout. No concurrent PM edits. Handover prepared. Independent Cursor results are pending.

**PM3 preparation.** Next in sequence after approval. Reuse its existing dopamine mission, 15 Finding records and five pinned SOP assessments as the starting inventory. Keep PM1 supply and PM2 transport out of PM3's scientific scope. Start with sufficiency and the current qualification and presentation contracts. PM4 and PM5 also have existing canonical scientific and intervention records, awaiting their sequential reviews.
