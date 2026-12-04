# System authority index

Start with [project orientation](../project-knowledge/START-HERE.md). The hierarchy below gives shared objectives and points to the contracts that govern each domain. Read the relevant document and its dated amendments before implementation. Reports, proposals, generated data and historical copies under `system/` are not automatically current governing rules.

## Project instruction hierarchy

This index is the proposed authoritative entry point for Levels 1 and 2. Read and apply both before authoring or reviewing a domain. The domain contracts below retain authority over their scientific records, evidence gates and implementation requirements. This hierarchy is proposed for calibration in the food-page pilot before broader adoption.

### Level 1 — Mission and objectives

Make accurate nutritional and biological knowledge about brain health accessible to the public while retaining the depth needed by nutritionists, biologists, clinicians and researchers. Explain how food contributes to cognitive function, emotional regulation and brain health through interconnected biological systems. Help readers make sense of the evidence and find its scientific basis. This consolidates the published [BRAIN Diet mission](../src/pages/about-us.md#our-mission) and [editorial purpose](../src/pages/editorial-team.md).

### Level 2 — Research and editorial methodology

- Apply **Scientific Sufficiency and Proportionality**. Start from the existing verified corpus, identify material unanswered questions and search proportionately. Stop when the evidence is sufficient for the scoped decision or the remaining uncertainty has been described after a bounded search. Preserve relevant null results and limits. Use the detailed [Stage 2A appraisal](scientific-finding-schema.md) and [Stage 2B qualification and traceability](dietary-input-traceability-contract.md) rules where applicable.
- Select strong, relevant and distinct insights. Explain nutritional complementarity and relationships between biological systems where the evidence supports them. Consolidate repetitive explanations and preserve the distinction between observed effects, plausible mechanisms, dietary provision and admission. Retain one canonical record per proposition and reuse its provenance through the [projection contract](canonical-scientific-projections.md).
- Apply **progressive scientific disclosure**. Support public understanding, advanced nutritional and biological understanding, and professional examination of methods, evidence and limitations. These are levels of access to the same knowledge. Explain unfamiliar terms in context and preserve the scientific meaning and uncertainty at each depth.
- Apply domain-specific research rules within their own scope. The food-page editorial allocation belongs to the food-page contract.

### Level 3 — Domain templates and implementation

Each domain inherits Levels 1 and 2 and defines its default reading experience, pathways to deeper evidence, canonical data contracts and implementation. Food and recipe pages are public-facing by default. Substance pages provide an accessible entry point and more detailed scientific exploration. BRS, FM and PM pages increase depth as needed to explain and appraise mechanisms. Reuse existing tabs, disclosures, canonical links and data. The [food-page schema](food-page-schema.md) is the first implementation. Other domain contracts continue under their existing arrangements during the pilot.

### Level 4 — Post-implementation acceptance

Each domain closes with separate structural, scientific and editorial checks. Use existing validators for deterministic requirements, then review the finished output for audience fit, educational value, accuracy and traceability. Correct material failures and rerun affected checks. The [food-page acceptance section](food-page-schema.md#level-4--post-implementation-acceptance) is the pilot example.

| Task | Authoritative contracts / templates |
|---|---|
| PM review entry point | Read [Execution Priorities and Lessons Learned](pm-review-execution-priorities.md) first. |
| Pre-launch reconciliation and baseline protection | [Canonical launch baseline](sec-assessments/README.md#canonical-launch-baseline) |
| Scientific ownership and projection consistency | [Canonical projections and five checkpoints](canonical-scientific-projections.md) |
| Scientific discovery and propositions | [Stage 2A](scientific-finding-schema.md); [scientific hypotheses](scientific-hypotheses-schema.md) |
| Dietary applicability, admissions and food traceability | [Stage 2B](dietary-input-traceability-contract.md); [admission governance](dietary-input-governance-v2.md) |
| PM structure, mission and intervention placement | [PM schema](primary-mechanism-schema.md) |
| FM / BRS architecture | [FM schema](functional-mechanism-schema.md); [BRS pages](brs-page-schema.md); [BRS hub levers](brs-hub-levers-schema.md) |
| Cross-system mechanisms and dependencies | [Cross-BRS schema](brs-x-schema.md); [dependency pages](cross-brs-dependency-page-schema.md) |
| Shared dietary pools | [KC schema](key-constraint-schema.md); [KC review contract](kc-page-evidence-review-contract.md) |
| SOPs and Lifestyle Levers | [Six-atom presentation and two-pass instruction](sop-lifestyle-six-atom-presentation.md), plus Stage 2A/2B |
| Findings, Principles, tabs and stable history | [Evidence-tab contract](pm-evidence-tabs-contract.md), plus Stage 2A |
| SEC scoring and Assessment gaps | [Versioned SEC/completeness contract](sec-assessments/README.md); [existing D/B/P/R rubric](reviews/sec-calibration/SEC-calibration-rubric-proposal.html); [immutable registry](sec-assessments/registry.json). Rubric filename says proposal; current SEC contract explicitly uses its anchors. No new formula is implied. |
| Dietary Confidence | [Confidence schema](dietary-confidence-schema.md) |
| Ontology, identity and source mapping | [Ontology rules](brain-diet-ontology-rules.md); [input/substance/food mapping](input-substance-food-mapping.md); [nutrient names](nutrient-naming-conventions.md) |
| Food / substance / recipe records | [Food pages](food-page-schema.md); [food composition](food-nutrition-schema.md); [substance pages](substance-page-schema.md); [recipe ingredients](recipe-ingredient-schema.md) |
| References and phenotype relationships | [Citation standard](brs-citation-reference-standard.md); [Phenome relationships](phenome-relationship-schema.md) |
| Roll-ups and manuscript | [Food strategy roll-up](food-strategy-rollup-schema.md); [BRS manuscript summaries](brs-adhd-manuscript-summary-schema.md) |
| Presentation permission | [Change-control contract](presentation-change-control.md); [approval ledger](presentation-change-approvals.json). Approval requires actual author consent; baseline regeneration is not approval. |
| Local training and QA | [Training guidance](training-pm-to-brs-dietary-guidance.md); [local-only policy](../INTERNAL-DOCS.md); [framework QC](framework-qc-schema.md) |

**Stage 2C is proposed, not activated.** No separate authoritative Stage 2C contract is established by this index. Gold Standard PM work and Stage 2A/2B refactoring require a separate task.

For research history use [review/INDEX.md](../review/INDEX.md). Resolve conflicts by checking current canonical records, explicit author decisions and contract scope; do not assume a report overrides a contract or a summary grants permission.
