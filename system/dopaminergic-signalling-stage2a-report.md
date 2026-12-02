# BRS1-FM1-PM3 Dopaminergic Signalling — Stage 2A Report

## Scope and canonical references

Stage 2A used the Profile A PM contract in `system/primary-mechanism-schema.md`
and the bounded Scientific Finding contract in
`system/scientific-finding-schema.md`. The implementation follows the production
patterns on BRS1-FM4-PM9 GABA Synthesis Capacity and BRS5-FM1-PM1 Gut Barrier
Integrity. The branch-verified target is BRS1-FM1-PM3.

Repository-reviewed evidence was used first. Bounded external follow-up was
limited to propositions that the repository corpus could not adjudicate:
nonlinear cognitive control, cognitive effort, flexibility, healthy aging and
ADHD transporter heterogeneity. A subsequent bounded lever search assessed
food preparation and delivery practices for the provisional cofactor candidates
and direct human evidence for dopamine-related lifestyle relationships.

## Supported claims

- Dopamine regulation is a sequence of synthesis, vesicular handling, release,
  receptor signalling, transporter-mediated reuptake and enzymatic metabolism.
  Concentration, synthesis capacity, release, receptor availability,
  transporter binding and metabolites are not interchangeable measures.
- Dopaminergic effects on working memory and cognitive control are nonlinear
  and depend on baseline state, region and task. Neither lower nor higher
  signalling is uniformly beneficial.
- Human mechanistic evidence supports dopamine involvement in cognitive-effort
  allocation through benefit-versus-cost weighting.
- D2-receptor signalling contributes to cognitive flexibility, with
  task- and baseline-dependent effects.
- Healthy aging affects dopamine targets differently: receptor and transporter
  measures decline on average, while synthesis capacity was not significantly
  reduced in the assessed meta-analysis.
- Dopamine biology is relevant to ADHD, but ADHD evidence is heterogeneous
  across process, region, age, method and medication history. A uniform global
  dopamine-deficiency account is not supported.
- Controlled human meal studies support ascorbic-acid pairing and validated
  dephytinisation as matrix-dependent ways to improve non-haem iron absorption.
- Acute human PET evidence supports voluntary cardiovascular exercise as a
  state-dependent stimulus for dorsal-striatal dopamine release.
- One night of total sleep deprivation reduces ventral-striatal D2/D3 receptor
  availability and alertness in healthy adults.

## Constrained claims

- Iron, tetrahydrobiopterin and PLP are reaction-level requirements. This does
  not establish that additional intake raises dopamine when status is adequate.
- Medication target engagement establishes pharmacological relevance, not a
  dietary route to the same target or outcome.
- Cognitive effort is not equivalent to sustained performance or resistance to
  fatigue.
- Receptor or transporter change in aging is not a global dopamine
  concentration change and does not by itself establish cognitive mediation.
- BRS2 methyl-donor availability, BRS3 redox handling, BRS4 bioenergetics and
  BRS6 metabolic/stress/circadian context remain constrained dependencies,
  not PM3 roll-ups or dietary claims.
- The two food-preparation relationships optimise provision of the provisional
  iron cofactor candidate only. They do not establish brain iron delivery,
  increased dopamine synthesis or functional benefit.
- Exercise and sleep-deprivation findings are acute human mechanistic evidence,
  not chronic programmes, dose prescriptions or clinical recommendations.

## Rejected claims

- “More dopamine is better.”
- ADHD is a uniform dopamine-deficiency disorder.
- Dietary tyrosine provision demonstrates increased brain dopamine.
- Dopamine target engagement demonstrates symptom or clinical benefit.
- The small open L-tyrosine trial supports sustained ADHD treatment; its initial
  response disappeared and no dopamine process was measured.
- Pharmacological dopamine manipulation can be translated directly into a
  food, nutrient or supplement recommendation.
- Vitamin B6 cooking-retention evidence was too limited to establish a PM3
  System Optimisation Practice.
- Stress-management and circadian-regularity practices were not added because
  the bounded evidence did not directly show that those interventions modify a
  PM3 dopamine process.

## Unresolved claims

- A dopamine-specific mechanism for sustained cognitive performance or fatigue
  decline was not established.
- Direct human dietary modification of dopamine synthesis, release, receptor
  signalling, transporter activity or metabolism remains insufficiently
  demonstrated. Mission-coverage dietary candidates beyond synthesis
  (MAO/FAD/riboflavin; COMT/SAM/magnesium and BRS2; other
  storage/release/receptor/reuptake routes) are parked as
  `CC-BRS1-FM1-PM3-01` / `FW017` — **Deferred — evidence assessment pending**,
  unresolved rather than rejected. See
  `system/mechanism-change-control-queue.md` and
  `system/dopaminergic-signalling-stage2b-report.md`.
- Whether meal-level iron-absorption improvements change longer-term iron
  status or any human brain dopamine process remains unresolved.
- Whether repeated exercise or ordinary sleep improvement causes durable
  dopamine adaptation or clinical benefit remains unresolved.
- Depression- and anxiety-specific dopamine findings were not strong enough in
  this bounded pass to receive TA003 or TA002 tags.
- End-to-end mediation from the BRS2, BRS3, BRS4 or BRS6 dependencies to a PM3
  functional outcome remains untested.
- A dedicated Cognitive Flexibility Phenome does not exist in the current
  registry, so the supported flexibility finding remains in §4.1 rather than
  creating a non-canonical Phenome relationship.

## Condition tags

The Scientific Finding schema now accepts optional
`therapeutic_area_ids`, validated against the canonical Therapeutic Area
registry. PM3-F6 and PM3-F7 carry `TA001` because they directly assess ADHD.
No tags are inferred from general Phenome relevance.

## Candidate dietary atoms for the later Dietary Levers pass

1. `PM3-DIT-1` — Iron: direct tyrosine-hydroxylase cofactor candidate.
   Human intake responsiveness at adequate status and clinical mediation are
   unresolved.
2. `PM3-DIT-2` — Pyridoxal-5′-phosphate: direct aromatic
   L-amino-acid-decarboxylase cofactor candidate. Dietary PLP provision and
   human brain responsiveness are not established.
3. `PM3-DIT-3` — Vitamin B6: derived candidate because B6 vitamers provide PLP
   precursors. No dopamine-specific dose, timing, recommendation strength or
   scoreability is authorised.

The later Dietary Levers pass must decide whether each candidate is retained,
revised, merged, relocated or deleted. It must preserve the finding and
citation provenance and report material changes.

**Ownership correction (2026-09-30):** this Stage 2A pass wrongly treated
tyrosine as non-duplicable on PM3 because PM1 owns precursor-pool availability
and PM2 owns LAT1 competition. Those are upstream *assessments*. PM3 owns
conversion of tyrosine to L-DOPA. Meal LNAA composition remains PM2’s
relationship, not a PM3 Dietary Requirement. The shared contract now states
that upstream supply/transport ownership does not erase a downstream
reaction-level substrate. Tyrosine is admitted on PM3 in Stage 2B as
`PM3-DIT-5` at biological-dependency, citing Fanet (2021) / PM3-F1, without
copying PM1’s pool assessment. Stage 2A identifies the PM1 precursor-pool
relationship as a supported upstream supply dependency for that atom
(`upstream_pm_relationships`). Stage 2B displays it beside the dietary-entry
label. Ownership and deduplication language stay in this audit.

## Five-atom lever architecture amendment

The three dopamine candidates now carry the complete PM-owned evidence record:
Input, Input Type, Biological Role, Evidence Source and Limitation. Iron and PLP
remain Direct relationships; vitamin B6 remains Derived and points to the Direct
PLP atom. Direct/Derived, Derived Target, addressability and claim ceiling remain
relationship metadata rather than additional atoms.

The shared contract also accepts `system_optimisation_practices` and
`lifestyle_priorities`. Each record uses the same five atoms, resolves its
Scientific Finding and PM-bibliography citations, and derives §3.2 or §3.3
placement from the containing collection. These PM-owned relationships are not
provisional dietary candidates. System Optimisation records also carry one of
the five hub-aligned category identifiers as relationship metadata; PM pages
render nested dropdowns only for categories with substantive records.

Reader disclosures render Evidence Source as linked PM reference numbers such as
`[1]`; citation keys, Finding ids and atom ids remain internal.

## Evidence-qualified §3.2 and §3.3 relationships

The bounded external search added four System Optimisation Practices in two
populated categories:

**Food Preparation & Delivery**
1. Pair non-haem iron-containing meals with an ascorbic-acid source.
2. Use validated phytate-reducing preparation methods for high-phytate cereals.

Both are capped at dietary provision of the provisional iron cofactor candidate.
They do not claim dopamine modulation. A third vitamin B6 cooking practice was
rejected because the available small meal-retention study did not provide a
strong enough evidence base for durable PM ownership.

**Dietary & Fasting Protocols**
1. Short-term selective dietary-fat restriction in adults with obesity under controlled conditions.
2. Short-term very-low-calorie dieting in adults with obesity.

Both are population-specific mechanistic relationships based on regional D2/D3
receptor binding potential. They are not general weight-loss recommendations,
and the imaging measure does not uniquely distinguish receptor regulation from
endogenous dopamine occupancy.

The search also added two Lifestyle Priorities:

1. Acute voluntary cardiovascular exercise, supported by a small human PET
   experiment measuring dorsal-striatal dopamine release.
2. Avoid acute total sleep deprivation, supported by a within-person human PET
   experiment measuring ventral-striatal D2/D3 receptor availability.

No PM3 dropdown is rendered for the other three optimisation categories:

- **Conditional Supplementation:** acute calcitriol altered
  amphetamine-stimulated dopamine imaging in vitamin-D-sufficient adults, but
  active calcitriol is a prescription hormone challenge rather than a qualified
  supplement practice; iron PET supplementation evidence was not available as
  a completed published result.
- **Light & Circadian Optimisation:** seasonal and sunlight associations were
  observational, while controlled light-therapy imaging measured serotonin
  rather than dopamine.
- **Stress & Autonomic Regulation:** a very small Yoga Nidra PET study measured
  ventral-striatal dopamine release in expert practitioners but did not test
  stress recovery or autonomic regulation; stress-provocation studies do not
  establish an optimisation practice.

## GABA evidence-placement repair

No edit was required. After branch renumbering, GABA Synthesis Capacity is
BRS1-FM4-PM9. Its canonical `PM9-F3` already represents ADHD GABA-concentration
evidence as a Phenome-linked Scientific Finding and states explicitly that
measured GABA concentration does not establish GABA synthesis capacity.
`findings:check` confirms the generated placement is fresh.

## Validation

Passed:

- `npm run findings:check`
- `npm run test:scientific-findings` — 25 tests
- `npm run test:brs1-dopamine-stage1` — 5 tests; command name retained for branch compatibility
- `npm run test:dietary-lever-traceability` — 16 tests
- `npm run test:pm-dietary-requirements-headings` — 6 tests
- `npm run phenome:validate` — 159/159 relationship edges mapped
- `npm run bib:validate` — all cited keys resolved
- PM contract, PM Mechanistic Basis, Phenome index/mapping and Scientific
  Findings portions of `npm run mechanisms:validate`
- IDE lint diagnostics for the edited PM, validator and tests
- `npm run build` — production build passed

The §3.2/§3.3 lever-search amendment was subsequently revalidated against the
same gates. Synthesis-path Stage 2A/2B work is not a close-out of
mission-coverage dietary candidates beyond synthesis (`CC-BRS1-FM1-PM3-01` /
`FW017`).

Existing baseline failure not changed:

- `npm run mechanisms:validate` still exits non-zero for four pre-existing
  Specific Mechanism §6.2/§6.3 heading-contract failures. PM validation and all
  Stage 2A-specific gates pass.
- `npm run typecheck` still exits non-zero on pre-existing repository-wide
  React/Docusaurus typing and DOM-iterability errors; no edited file has an IDE
  lint diagnostic.

## Overview evidence rerun (2026-09-30)

The Overview now retains the supported multi-stage dopamine sequence and the
region-, receptor-, baseline- and task-dependent interpretation. It separates
dopamine process measures and confines dietary/ADHD treatment limits to the
final relevance bullet. Existing Findings and references (Cools and D'Esposito;
Westbrook; Karrer; MacDonald) were sufficient, so no retrieval was performed.
Stopping rationale: every retained Overview claim maps to an adjudicated
Finding or explicit boundary. Unresolved: direct dietary modification of a
human dopamine process and clinical benefit.

## Systematic review reconciliation — 1 December 2026

PM3 owns dopamine synthesis, storage, release, receptors, reuptake and metabolism. PM1 owns peripheral precursor provision and PM2 owns LAT1 competition. Tyrosine conversion to L-DOPA remains the distinct local substrate relationship. SF13 and SF14 mainly explain upstream presentation and conversion. Propose replacing their active PM3 cards with scoped dependencies after their KC and intervention references can resolve through the owning records. SF14 also preserves an animal DOPA observation with a distinct endpoint. Keep its provenance and endpoint boundary in any approved migration. While the existing dependencies still point to SF14, its evidence disclosure now explicitly includes the already cited Møller tracer study and Reference 31.

- **SF1:** Retain the local synthesis explanation and its intervention dependencies. Review whether verified reaction provenance and dietary provision evidence can cover the identity claims separately from the experimental iron-dependent biology. No standalone Principle is needed solely to represent accepted dietary mappings.
- **SF2–SF4:** Retain provisionally as distinct control, effort and flexibility propositions. Nonlinear performance, willingness to exercise cognitive effort and task-switching performance are separate endpoints.
- **SF5–SF7:** Keep the existing records. Challenge active retention of the healthy-aging summary and the small open tyrosine trial unless their local material value survives appraisal. Preserve the ADHD heterogeneity boundary and the negative trial provenance. No treatment or dietary effect inferred.
- **SF8–SF11:** Retain the iron absorption, exercise release signal, acute sleep and restricted-diet receptor binding evidence at their measured endpoints. Separate SF appraisal from each exact intervention assessment. Diet-protocol binding potential cannot distinguish occupancy and receptor availability. Verify the non-admitted lifestyle records as evidence context during presentation review.
- **SF12 and SF15:** Retain for their distinct metabolism dependencies. Separate COMT substrate provision from regional clearance and riboflavin depletion effects on the rat MAO assay from human dopamine regulation. Do not treat cross-PM reuse of the same experiment as replication.
- **SEC:** 15 active Findings carry legacy pending statuses. No Finding has completed dimension-level appraisal or a tracked Assessment Gap in the required architecture. The strict completion check reports 60 unexplained dimensions. The five SOP and two lifestyle records have their own pins. These cannot fill the Finding gap. No scores or thresholds were changed. Complete retention adjudication before commissioning additional research or scoring records proposed for contextual presentation.
