# Owner-approved Hypothesis dispositions and implementation

Approved 29 November 2026. All eight PM-local records retain Unestablished status. Existing admissions, SEC ceilings and thresholds remain in force. The Hypothesis gate remains adjusted SEC ≥3/8 with D, B and P each ≥1. There is no independent replication minimum. Established admission is a separate decision.

The authorised presentation scope is BRS5–FM1–PM1 under Key Constraints. The other seven retain their existing presentation and stable local identifiers. An eligibility decision alone supplies no promotion, dietary relationship, causal edge or Food Wheel connection.

## Resistant starch · BRS5–FM1–PM1 / PM1-H1

Eligible at D1/B1/P1/R0, 3/8 raw and adjusted. The [Precision calibration](../../system/sec-assessments/README.md#worked-example-moderate-precision-with-incomplete-experimental-unit-reporting) records the contrast and unresolved experimental units. The canonical evidence atom links to the assessment and the Limitation atom retains the clustering uncertainty. Type B remains unadmitted.

## Plant-substrate variety · BRS5–FM2–PM4 / PM4-H1

Eligible. D1/B1/P1/R0. 3/8 raw and adjusted.

Patnode measured pea-fibre bead arabinose remaining at 26.1 ± 3.4% and 29.1 ± 0.7% of input (mean ± SD, 5–6 mice per group). Human dietary studies support a bridge. Greater processing breadth at matched total fermentable intake remains untested. [Patnode](https://doi.org/10.1016/j.cell.2019.08.011) · [Stanford](https://pmc.ncbi.nlm.nih.gov/articles/PMC12097182/) · [Wastyk](https://pubmed.ncbi.nlm.nih.gov/34256014/)

## Taurine and excitotoxic calcium stress · BRS1–FM4–PM11 / PM11-H1

Eligible. D1/B1/P1/R0. 3/8 raw and adjusted.

Calcium accumulation was lower at 15 minutes (p < 0.05, three separate experiments, SEM). Oral taurine increased regional brain staining in aged mice. A separate rat study found no increase in total brain taurine. Effective human neural exposure remains unestablished. [Calcium experiment](https://www.jneurosci.org/content/jneuro/19/21/9459.full.pdf) · [Oral mouse study](https://www.nature.com/articles/s41598-024-57973-4) · [Rat whole-brain null](https://pubmed.ncbi.nlm.nih.gov/17514497/)

## Soy genistein and neural anandamide clearance · BRS-X(ECS-PM3) / PM3-H1

Ineligible on current evidence. D0/B1/P1/R0. 2/8 diagnostic raw. Adjusted unassigned.

Cellular hydrolysis IC₅₀ was 3.6–5.4 µM (n = 3–4, SEM). Ordinary soy foods yielded about 0.0015–0.0022 µM unconjugated plasma genistein in 10 women. These measures differ, and evidence of active exposure at neural FAAH is lacking. B1/P1 reflect the laboratory assay. [Thors](https://pmc.ncbi.nlm.nih.gov/articles/PMC2190009/) · [Setchell](https://pmc.ncbi.nlm.nih.gov/articles/PMC3192476/#T2)

## Oral arginine and cerebral creatine · BRS4–FM1–PM3 / PM3-H1

Ineligible on current evidence. D0/R0. B and P unassigned. Raw and adjusted unassigned.

Arginine infusion raised rat renal guanidinoacetate production about 2.7-fold. A separate study administered guanidinoacetate itself. The effect of additional oral arginine on cerebral creatine availability remains unsupported. [Edison](https://doi.org/10.1152/ajprenal.00356.2007) · [Oral guanidinoacetate study](https://www.sciencedirect.com/science/article/pii/S0899900716300880)

## Dietary phosphatidylethanolamine and neural NAPE/NAE · BRS-X(ECS-PM1) / PM1-H1

Ineligible on current evidence. D0/R0. B and P unassigned. Raw and adjusted unassigned.

Rat-brain work established endogenous precursor biology. An 18-person oral crossover tested satiety and intake. A dietary contribution to neural precursor pools remains unverified. [Cadas](https://doi.org/10.1523/JNEUROSCI.17-04-01226.1997) · [Lithander](https://doi.org/10.1186/1476-511X-7-41)

## Glucose appearance and mitochondrial biogenesis · BRS4–FM4–PM9 / PM9-H1

Research context. Unscored. Not applicable.

The registered proposition specifies no intervention. In a six-person crossover, carbohydrate plus whey increased PGC-1α mRNA at six hours (p < 0.05). The study did not measure glucose appearance as a mediator or mitochondrial formation. [Hill](https://doi.org/10.1186/1550-2783-10-8)

## Microbial androgen deconjugation and systemic re-exposure · BRS-X(Hormones-PM6) / PM6-H1

Research context. Unscored. Not applicable.

The registered proposition specifies no intervention. Germ-free and conventional mice differed in local intestinal deconjugation. Serum testosterone and DHT showed no significant difference, and systemic re-entry was untraced. [Colldén](https://doi.org/10.1152/ajpendo.00338.2019)

## Methodological decisions

- [Stage 2A appraisal and worked examples](../../system/scientific-finding-schema.md#approved-hypothesis-appraisal-and-nutritional-optimisation).
- [Stage 2B presentation and safeguards](../../system/dietary-input-traceability-contract.md#approved-hypothesis-presentation-and-nutritional-optimisation).
- [Canonical Hypothesis records and display scope](../../system/scientific-hypotheses-schema.md#approved-exec-2-presentation-for-brs5fm1pm1).

The ordinary-soy genistein D0 applies to the registered proposition. B1 and P1 are diagnostic judgements on the laboratory assay. The biological relationship and possible targeted dietary or supplementary research retain their own exposure boundaries. No oral dose is established for this use.

## Verification record

- All eight PM-local records matched their reviewed identifiers, propositions, evidence provenance and Unestablished status. Each has a labelled Limitation entry. The four reference records retain separate evidence and research entries where supported.
- All non-Hypothesis frontmatter and body content on the eight PMs matched the reviewed checkout. The SEC registry, published history, scoring code and thresholds were unchanged.
- The cross-BRS graph, all BRS hub and Key Constraints rollups, seven full dietary and food mappings, and manuscript rows matched the reviewed baseline. The rollup generation timestamp was excluded from the comparison.
- Hypotheses structural check reported zero problems. Dietary governance checked 67 PMs. The SEC publication guard validated all 157 snapshots against the configured baseline.
- Six tests in `scripts/brs5-pm1-hypothesis.test.mjs` passed. They cover canonical identity and placement, evidence roles and Limitation, baseline field and body preservation, visible designation and SEC traceability, full page compilation, and causal/food/manuscript projection equivalence.
- The older cross-PM suites have nine failures reproduced on the unmodified checkout at `2b596494`. These include historical snapshot assertions, an independently reproduced MDX fixture error, and the legacy component loader. The historical snapshots were preserved.

PM scoring started with the [BRS1–FM1–PM1 baseline and F5 working appraisal](pm-scoring-start.md).

The first build attempt stopped at the Node heap limit during client compilation. With a 12 GiB Node heap, one local production build completed successfully. All eight compiled pages were checked for one Hypothesis disclosure, visible status and all canonical Limitation text. The compiled resistant-starch page also passed checks for Key Constraints placement, atom order, SEC anchor and relationship non-admission. Build-generated source changes outside the approved implementation were cleared from the review checkout. The built site remains separate from the running preview.

## Owner correction to the presentation

The owner identified that the original resistant-starch render mixed the Section 4 scientific record into the lever. The canonical Hypothesis, source evidence, methodological limitations and SEC assessment now appear in Section 4 before Scientific Findings. The Key Constraints entry contains a separate six-atom lever with a concise scientific explanation and a link to the Section 4 Hypothesis. The corrected browser rendering awaits owner visual review. The scientific dispositions and admissions were preserved.
