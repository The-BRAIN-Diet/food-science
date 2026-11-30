# PM Review — Execution Priorities and Lessons Learned

**Owner-approved operational guidance.** Read this file first for every PM review. It prioritises execution. [Stage 2A](scientific-finding-schema.md), [Stage 2B](dietary-input-traceability-contract.md) and their [governing contracts](INDEX.md) control scientific qualification, SEC, admission and implementation. Use explicit owner decisions and the applicable scope to resolve dated amendments and pilots.

## Execution sequence

1. Read this pre-file. Identify the PM, reviewed baseline and any owner-imposed stop or approval condition.
2. Load the canonical template, relevant rendering references and applicable presentation contracts below.
3. Confirm the canonical mission and boundaries. Inventory existing records and dependencies. Apply sufficiency and proportionality before opening new research.
4. Apply Stage 2A to classify and appraise the precise propositions. Reuse sufficient evidence and verified provenance. Record material gaps and stopping reasons.
5. Apply Stage 2B to qualify relationships, preserve valid admissions and evidence history, and implement approved placements through shared components.
6. Run the applicable checks below. Compare canonical and downstream outputs with the reviewed baseline, then inspect the actual localhost page.
7. Present the rendered PM, a concise change summary, validation exceptions and decisions requiring approval. Proceed to the next PM only when the owner’s review condition is met.

## Current priorities

| ID | Required behaviour |
|---|---|
| P01 · Mission and scope | Establish the PM mission first. Identify neighbouring mechanisms and keep their science with the owning PM. |
| P02 · Sufficiency and proportionality | Establish material relevance before new research or SEC appraisal. Reuse adequate evidence. Stop once the proposition is sufficiently adjudicated or a material gap and its consequence are explicit. |
| P03 · Finding retention | Retain Findings that materially advance biological understanding, intervention justification, a credible Hypothesis or a significant regulatory dependency. Preserve provenance when retiring a valid but immaterial Finding. |
| P04 · Principle creation | Apply the same retention test to Principles. Check the PM and appropriate connected PMs for an existing Principle. A retired Finding supplies no reason by itself to create one. |
| P05 · Direct database verification | Reuse canonical verified identities and provenance. An accepted mapping with evidence of dietary provision needs a separate Principle only when it adds distinct scientific value. Document provision independently of identity. |
| P06 · Capacity and regulation | Distinguish Type A capacity or resource provision from Type B regulation. A capacity relationship does not require benefit from additional intake. Distinguish provision, utilisation and downstream regulation. |
| P07 · Proposition-specific appraisal | Appraise the exact claim, exposure, comparator and measured endpoint. Require evidence for downstream effects only when the proposition asserts them. |
| P08 · Proposition deduplication | Reconcile against Findings, Principles, levers, KCs, SOPs and Hypotheses. Retain genuinely distinct roles for the same substance. Complementary presentations can point to one canonical record. |
| P09 · SEC integrity | Use Directness, Bias Protection, Precision and Replication for their separate purposes. Avoid charging indirectness again under Precision. Separate replication from complementary evidence and missing information from demonstrated weakness. Preserve thresholds and ceilings. |
| P10 · Hypothesis qualification | Track eligibility, scientific status and dietary admission separately. Use the approved scientific and intervention views of the canonical record. Check that unqualified relationships produce no admitted downstream edges. |
| P11 · Scientific interpretation | Use **What this means** as the Finding’s reader-facing explanation of what was learned and why it matters. Qualify practical implications at the measured scope. Keep detailed evidential limits with the evidence. |
| P12 · Narrative deduplication | Keep unique mechanism context, descriptive topic headings and boundaries in Section 4. Give each Finding its own scientific explanation, with no repeated summary or stand-alone “Mechanistic explanation” link. |
| P13 · Template first | Start from the canonical template and renderers. Reuse the standard disclosure styles and six atoms. Verify every intervention sits in its governed category, even when its underlying metadata is already correct. |
| P14 · Provenance and approval | Preserve canonical IDs, exact propositions, immutable SEC assessments, historical sources and valid admissions. Reconcile dependent links and projections before changing active presentation. Escalate material scientific or admission changes for owner approval. |
| P15 · Citation and assessment routes | Use the canonical author–year citation with a linked bracketed number. Verify both hops through PM References to the matching master bibliography entry. For scored Findings, verify the collapsed score and the exact Evidence & Audit target. Apply the citation hops to academic sources. Keep database records in the verification and audit route. See the [PM Emergency Repair EXEC](pm-emergency-repair-exec.md). |
| P16 · Review the served page | Verify the rendered page on localhost, including collapsed and expanded states, category nesting and deep links. Build in a separate directory and promote only a completed build. Report scoped failures and baseline failures separately. |

## Load these references

| Area | Canonical source |
|---|---|
| PM structure and mission | [PM template](templates/primary-mechanism-template.mdx), [PM schema](primary-mechanism-schema.md), [Section 4 prose](mechanism-page-section-prose.md), [canonical mission and projections](canonical-scientific-projections.md). |
| Reference implementations | [BRS1–FM1–PM1](../docs/biological-targets/brs1/fm1/brs1-fm1-pm1-amino-acid-availability-and-prioritisation.mdx) for sufficiency, direct database traceability and proposition deduplication. [BRS5–FM1–PM1](../docs/biological-targets/brs5/fm1/brs5-fm1-pm1-gut-barrier-tight-junction-integrity.mdx) for the eligible Hypothesis and separate scoped KC proposition. Use [PM8 SOP evidence](pm-evidence-tabs-contract.md#sop-science-and-sec-in-41) for the approved SOP evidence pattern, subject to its documented scope. |
| Scientific records and audit | [Stage 2A](scientific-finding-schema.md), [Principle validation](../src/lib/scientificPrinciples.mjs), [Hypothesis schema](scientific-hypotheses-schema.md), [Evidence & Audit contract](pm-evidence-tabs-contract.md) and [SEC registry contract](sec-assessments/README.md). |
| Intervention and citations | [Stage 2B](dietary-input-traceability-contract.md), [six-atom SOP/Lifestyle contract](sop-lifestyle-six-atom-presentation.md), [admission and database provenance](dietary-input-governance-v2.md), [KC qualification](dietary-input-traceability-contract.md#key-constraint-qualification-placement-and-replacement) and [citation standard](brs-citation-reference-standard.md). |
| Shared rendering and CSS | [ScientificFinding](../src/components/ScientificFinding.tsx), [ScientificHypothesis](../src/components/ScientificHypothesis.tsx), [SEC and Principles](../src/components/SecAssessment/index.tsx), [EvidenceAudit](../src/components/SecCalibrationPreview/EvidenceAudit.tsx), [PM citation](../src/components/PmStudyCitation.tsx), [dietary lever enhancer](../src/components/PmDietaryLeverEnhancer.tsx), [SOP disclosure](../src/components/PilotInterventionDisclosure.tsx) and [shared CSS](../src/css/custom.css). Follow the [presentation change-control contract](presentation-change-control.md) for departures. |

## Validate before handoff

- Run `npm run mechanisms:validate`, `npm run findings:check`, `npm run dietary-inputs:check`, `npm run sec:check`, `npm run presentation:check` and `npm run bib:validate` where applicable. For scoped SEC sign-off run `node scripts/check-sec-completeness.mjs --pm <PM-ID> --base <reviewed-git-ref> --check --require-appraised`. Compare the actual exit status and findings to the reviewed baseline.
- Choose the affected regression checks from [citation routes](../scripts/pm-reference-cleanup.test.mjs), [Finding presentation](../scripts/scientific-finding-presentation.test.mjs), [Hypothesis rendering](../scripts/brs5-pm1-hypothesis.test.mjs), [Evidence & Audit](../scripts/pm8-evidence-tabs.test.mjs) and [canonical projections](../scripts/canonical-scientific-projections.test.mjs). Run the relevant KC, food and relationship checks when those outputs change.
- Run the [rendered PM checker](../scripts/check-rendered-pm-review.mjs) with the PM source, built PM HTML and built master bibliography HTML. It checks SOP category ancestry, collapsed Finding score binding and numbered citation routes.
- On localhost, sample the affected disclosures and their closed/open scoring, category placement, both citation hops and audit deep links. Compare affected admissions, histories and downstream projections against the baseline. Automated structure and link checks support scientific review. Scientific sufficiency, proposition equivalence and interpretation require judgement.

## Major recurring PM error — Database records in academic references

**Failure.** Database accessions and curated records were assigned numbered PM references and added to the master academic bibliography. BRS1–FM1–PM1 references [30]–[34] were the reported example: four UniProtKB records and one Rhea reaction record.

**Required correction.** Reserve numbered PM References and the master bibliography for academic publications. Place database-only records in Database verification or Evidence & Audit. Link directly to the authoritative entry and preserve its accession or reaction ID, available version or retrieval date, and evidence annotations. Keep each academic citation's two-hop route and preserve existing SEC assessments and admissions.

**Review check.** Inspect both the rendered PM References and the master bibliography for database-only records. Verify that affected database links still resolve through the verification route. See [PM-002 in the Master Task Register](../project-knowledge/MASTER-TASK-REGISTER.md#pm-002-original-instructions) and the [Emergency Repair EXEC](pm-emergency-repair-exec.md).

## Maintain this file

During each of the next five PM reviews, record only significant or recurring execution errors. First refine an existing priority, then ask whether a template, schema, renderer or validator can reliably prevent recurrence. Keep source-specific history in the PM review record. Retire operational warnings once the failure mode is reliably prevented.
