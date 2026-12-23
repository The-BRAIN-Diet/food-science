# P–R closure register

**Status: scientific scope accepted; final independent editorial decision pending.** The original HOLD was raised against `e411d5b7e74113b79d0385c7b4900db71084c7d4`. The accepted scientific continuity baseline is `9557a3e0e04ef4a873bcd5c660cdab02f0f37740`. [Independent reviewer thread](https://chatgpt.com/c/6b2aa2ac-7784-83ed-9958-5038e12ca23b). Exact received reviewer instructions and notes are in the appendix. The original issue table records receipt of the HOLD. The corrected candidate section records current dispositions. The corrected artifact is live on [localhost:4300](http://127.0.0.1:4300/) for owner review.

Artifact references below are filenames in the local `scientific-baseline-pr/` review workspace. Source paths are relative to the repository. Local technical checks and independent editorial acceptance are separate.

## Corrected candidate and scientific decision

The original HOLD inventory below is preserved as the receipt of instructions. The current corrective source is `e0f1d7e0394161c4d87a65299bc634e8155b53ff`. Final independent editorial verification is a separate outcome.

| Requirements | Current outcome | Source or verification |
|---|---|---|
| E1–E4 | Source and rendered evidence corrections passed across all 19 foods. | `docs/foods/`, existing `scripts/probe-food-page-acceptance.mjs`, `scripts/food-page-acceptance-e2e.test.mjs`. Composition and study context moved to applicable sections. The two Rice exceptions were resolved without changing scientific records. |
| N1–N3 | Scoped editorial corrections complete. | Serving context for all six named foods. Peanuts source-derived amino-acid profile distinguished from raw composition. Parmesan profile in Key Nutritional Highlights. |
| P1 | Pattern decisions reconciled. | `review/food-pattern-completeness-dispositions.json`. Romaine’s distinct complementarity is retained. Parmesan’s mitochondrial disposition now reflects phosphorus. Reviewed eight patterns for each of the six coverage foods. |
| S1–S3 | Six independent scope assessments complete. 40 exact food–material–PM bindings approved and integrated locally. | `PR-SIX-FOOD-COVERAGE.md`, `PR-SIX-FOOD-INDEPENDENT-VERDICT.md`, `pr-integrated-40-binding-identities.json`, `system/reviewed-food-targets.json`. Mr Nosey’s verdict `be23598b-b721-57a1-a7a8-625c4e28479e` approves the exact source-matched bindings with qualifications. |
| BASE / PREP | PASS for source and projection continuity. | All 1,815 previously verified target payloads across the seven mappings retained exactly. 40 approved material-specific targets added. 995 ranked connections, ranking holds, admissions and 188 SEC snapshots preserved. Crab and Salmon Roe retain their previously reviewed correction. |
| GATE | Local technical and independent editorial outcomes remain separate. | 19/19 canonical and serving-selection checks, 38/38 layout and 38/38 interaction runs, and 12/12 exact binding navigation runs passed. Final independent editorial verdict is pending on the corrected candidate. |

## Requirements and implementation status

| ID | Exact requirement or governing instruction | Acceptance criterion | Status | Changes and supporting verification |
|---|---|---|---|---|
| BASE | “Preserve the accepted scientific regeneration baseline and the complete Parmesan scientific recovery.” | Preserve the 62 dispositions, Apple PM5 authority, 995 exact ranks and holds, PM admissions, 188 SEC snapshots and Parmesan’s 5 verified bindings, 3 principal contributions, 9 Substance cards, quantified MK-4 and amino-acid profile. | Completed at reviewed pin | Mr Nosey scientific PASS. `pr-final-62-record-closure.tsv`, `pr-validation-build.log`, `pr-browser.json`. These checks must be repeated for a corrected candidate. |
| PREP | Verify Salmon Roe and Crab preparation against published `dd17a7dc`, with exact sources, quantities, reciprocal links, verified identities, ranks and admissions. | PASS / HOLD for each, with explicit before/after differences. | Completed | PASS / PASS recorded at `b60e160d`; `SEAFOOD-PREPARATION-VERIFICATION.md` and `seafood-identity-register.tsv`. All 67 exact PM input identities retained. |
| INITIAL | “Finish P–R. Verify all 19 pages on desktop and mobile, then promote the validated cumulative preview to localhost:4300 and give me one review package for Mr Nosey.” | Exact source pin, full local artifact, both widths and one review package. | Completed for the initial candidate; corrected candidate recheck outstanding | `93f65f4d` records promotion. `pr-promotion.json`, `pr-browser.json`, `pr-interactions.json`, `P-R-independent-review-e411d5b7.zip`. 38/38 viewports and 38/38 interactions passed the earlier checks, which did not prove content belonged in its section. |
| E1 | “Reconcile all 19 pages against the mandatory two-way evidence correspondence and conditional hero rules.” | Eligible principal/Advanced rows and supporting evidence correspond in both directions. Contextual science and full Biology Explorer access remain available. | Outstanding | Eleven confirmed inappropriate hero links in `pr-interactions.json`: Parsley, Pears, Peas, Peppermint, Pistachios, Pomegranates, Potatoes, Psyllium Husk, Radicchio, Reishi and Rosemary. Test eligible, ineligible, Advanced-only and contextual cases. |
| E2 | “Move composition-only material to its proper section.” | Move Peanuts’ raw/roasted and phosphatidylcholine provenance to Nutritional Composition. Inspect the remaining P–R pages for the same issue. | Outstanding | Peanuts captures and `docs/foods/peanuts.md`. Pinned Pork source also has standalone creatine/carnitine and cystine prose inside `BiologicalContributions`. Preserve the exact qualified evidence and place composition where it belongs. |
| E3 | “Resolve Rice’s two historical presentation exceptions explicitly.” | Reconcile four evidence rows with two eligible public rows. Preserve the science and remove the unsupported placement or document exact justified handling under the current contract. | Outstanding | `docs/foods/rice.md`; `pr-browser.mjs` explicitly allows `rice-cooling-glycaemia` and `food-supply-brs5-fm2-pm5-pm5-dit-1`. Its empty orphan result does not adjudicate those exceptions. Inherited source-note validation repair is already complete. |
| E4 | “Add regression checks that detect orphan prose, evidence-only rows and inappropriate hero links, not merely valid matrix anchors.” | Strengthen existing checks with positive and negative controls for all three failures. Miso is the orphan-prose example only. | Outstanding | Previous browser logs and source checks establish anchor integrity but miss content eligibility. No new framework, Miso edit or A–O audit is authorised. |
| N1 | “Correct the identified editorial deficiencies in Parsley, Romaine, Peanuts, Pistachios, Radicchio and Pumpkin Seeds.” | Realistic preparation-matched portions, meaningful significance and appropriate reference context. | Outstanding | Earlier edits at `dcb34ee1` are partial. Parsley 5 g and 82 µg vitamin K is about 117% of 70 µg adult AI. Romaine 60 g and 61.5 µg is about 88%. Improve Peanuts practical guidance, add meaningful raw Pistachios and raw Radicchio servings, and surface Pumpkin Seeds phosphorus and manganese. No new guidance since the HOLD. |
| N2 | “Correct the Peanuts amino-acid source mismatch.” | The dry-roasted, unsalted FDC 173806 profile and raw FDC 172430 panel, comparison and citations stay distinct. | Outstanding | `docs/foods/peanuts.md` and reviewer screenshot. No post-review correction. |
| N3 | “Move Parmesan’s standalone amino-acid profile into Key Nutritional Highlights.” | Profile leaves Food Context → Synergies and retains its exact source and links; no scientific recovery redo. | Outstanding | `docs/foods/parmesan-cheese.md`; profile was restored, location still flagged in reviewed pin. |
| P1 | “Reconcile affected dietary pattern dispositions, including Parmesan’s mitochondrial rationale and Romaine’s authored but unrendered Plant Diversity contribution.” | Reassess phosphorus rationale separately from tyrosine; verify Romaine’s decision and actual section at both widths. Recheck all eight decisions for Pumpkin Seeds and Pork on the recovered profile. | Outstanding | `review/food-pattern-completeness-dispositions.json`, `pr-editorial-evidence.json` and `pr-interactions.json` (Romaine pattern links empty). |
| S1 | “Conduct focused scientific coverage assessments of Pumpkin Seeds, Pistachios, Pork, Quinoa, Peas and Potatoes using the same methodology as Parmesan and Wheat Germ.” | Reconcile complete composition, serving and preparation, reciprocal Substance coverage, exact admitted PMs, historic ranking discrepancies and eight patterns. Submit new bindings independently before implementing. | Outstanding | Scope and starting evidence below. Pistachios: raw nutrient candidates. Quinoa: cooked FDC 168917, 185 g, reported magnesium ~118 mg and phosphorus ~281 mg to verify before binding. Peas: recover matched cooked source for 80 g example. Potatoes: recover matched boiled form and edible portion; keep assay-specific resistant starch separate. No reviewed new binding among these was located for the candidate. |
| S2 | “Treat Pumpkin Seeds and Pork as full scientific coverage recovery cases.” | Full case record, exact source material and binding dispositions, historic rank-link check, eight patterns, controlled principal/Advanced selection and independent review of new bindings. | Outstanding | Both source baselines and coverage leads are inventoried below. Exact proposed source-to-input acceptance, historical rank decisions and revised pattern dispositions remain open. |
| S3 | “Group related PMs by substance. Retain the 10% quantitative threshold, a maximum of six principal contributions and qualifying spillover in Advanced.” | Keep accepted principal rows unless reviewed reprioritisation warrants change. Evidence first, no promotions from nutrients or totals alone. Pumpkin Seeds 6+1 and Pork 6+4 or more are provisional expectations, not quotas. | Outstanding | Current artifact has 4+0 and 1+0. New rows blocked on scientific review and preparation-matched eligibility. Preserve current ranks and PM admissions. |
| GATE | “Verify the complete corrected P–R batch on cumulative localhost:4300.” “Show me the consolidated register before requesting final acceptance.” | After closure, regenerate exactly and verify all 19 at desktop/mobile; obtain final independent review only after the owner has seen this register. | Blocked | Await E1–E4, N1–N3, P1 and S1–S3. No final acceptance request, no restarting completed work, no A–O, push, merge, publication or protected activation. Follow the cumulative preview instruction at promotion. |

## Full scientific coverage cases

The tables distinguish source-derived provision from a verified food–PM binding. The appended source inventories were extracted from the candidate itself. They are the starting point for the required assessments, not evidence that the full assessments or independent decisions have already happened.

### Pumpkin Seeds — USDA FDC 170556, 30 g dried kernels

| Nutrient or class | Evidence at portion | Binding or decision still required |
|---|---|---|
| Protein and indispensable amino acids | 9.069 g total protein | Existing principal and exact PM1 EAA binding. Preserve the separate indispensable-amino-acid profile and never equate total protein with EAA mass. |
| Phosphorus | 369.9 mg, 67% AI | Missing food binding to admitted `BRS4-FM1-PM1::PM1-DIT-6`. Review dried kernel source and phytate qualification. Preserve unranked PM1 policy. |
| Magnesium | 177.6 mg, 51–59% AI | Existing principal and grouped PM bindings. Retain exact matches. |
| Manganese | 1.3629 mg, 45% AI | Missing food binding. Review `BRS3-FM2-PM4::PM4-DIT-4` and `BRS4-FM2-PM5::PM5-DIT-MN` under one contribution if approved. |
| Copper | 0.4029 mg, 25–31% AI | No verified food binding. Check `BRS3-FM2-PM4::PM4-DIT-3`, `BRS4-FM1-PM1::PM1-DIT-5`, `BRS1-FM1-PM4::PM4-DIT-4` against their exact proposition. |
| Zinc | 2.343 mg, ~14% on the shared conservative comparison | Existing principal. Reviewer’s wider phytate-dependent comparison is contextual. Apply shared unrounded eligibility and retain the phytate limitation. |
| Iron | 2.646 mg, 17–24% PRI | Already principal. Reviewer proposed Advanced as an option, conditional on explicit reprioritisation. |
| Remaining profile | Full values and supplementary provenance from pinned source below | Screen before excluding. Keep individual amino acids and separate literature materials from inflating distinct contributions. |

### Pork — USDA FDC 167818, 120 g fresh whole loin with separable lean and fat, weighed raw

| Nutrient or class | Evidence at portion | Binding or decision still required |
|---|---|---|
| Protein and indispensable amino acids | 23.688 g total protein, body-weight reference | No verified EAA food binding to `BRS1-FM1-PM1::PM1-DIT-1`. Review the retained amino-acid profile and exact source before binding. Existing tyrosine links are a different substance. |
| Selenium | 39.84 µg, 57% AI | Review existing admitted `BRS3-FM2-PM4::PM4-DIT-1` and supporting PM5/PM6 selenium inputs. |
| Phosphorus | 236.4 mg, 43% AI | Review food binding to admitted `BRS4-FM1-PM1::PM1-DIT-6`, keeping rankings held. |
| Vitamin B6 | 0.5664 mg, 33–35% PRI | Review the admitted BRS1/BRS2 inputs in the roster. Confirm exact fit and group by this substance. |
| Choline | 83.64 mg, 21% AI | Review admitted BRS1/BRS2 inputs against the total-choline record. Do not treat it as measured phosphatidylcholine. |
| Zinc | 2.088 mg, ~13% on the shared conservative comparison | Existing principal and five mapped inputs. Preserve it unless accepted reprioritisation warrants change. |
| Riboflavin, pantothenic acid, B12, potassium | 0.2976 mg (19% PRI), 0.8676 mg (17% AI), 0.636 µg (16% AI), 427.2 mg (12% AI) | Advanced candidates only after exact food binding review. No admitted canonical pantothenic-acid input was found by current roster screen, so that row remains blocked unless an applicable authority is established. |
| Thiamine and niacin | 1.0812 mg and 5.496 mg | Energy-basis EFSA references require separate eligibility assessment. Thiamine remains an editorial priority. No admitted canonical thiamine or niacin input found in this screen. |
| Creatine and L-carnitine | 351.82 mg creatine per 100 g raw longissimus muscle; 12.76 mg free L-carnitine per 100 g Japanese grocery ground pork | Both verified links already exist. Preserve Mora and Furusho sample specificity, evidence status and unranked observations. Do not scale either result to the 120 g whole-loin portion. |
| Remaining profile | Full values and supplementary provenance from pinned source below | Screen all nutrients including exact cystine, resolved versus unresolved lipid identity, source-specific evidence, and hold where the material or admission cannot be matched. |

For both cases, the closure record still needs a decision for each proposed binding, reconciliation of reciprocal occurrence gaps and historical rank discrepancies, and an evidence-led decision on each of the eight patterns. The prior candidate and all retained accepted selections stand pending that review.

## Instruction provenance and verbatim reviewer notes

Owner follow-up in the reviewer thread asks whether Pumpkin Seeds and Pork deserve the same full coverage review as Wheat Germ and Parmesan, and asks expected row counts under the six-principal limit. The current owner instruction adopts the expanded scope and directs a register-only handoff before final acceptance.

### Independent HOLD and corrective EXEC

[Reviewer message](https://chatgpt.com/c/6b2aa2ac-7784-83ed-9958-5038e12ca23b#04e30eb9-bce2-51ea-b42b-9b33414d5acf)

~~~~text
# P–R independent review — HOLD

**Candidate `e411d5b7`**

I've inspected the 19 food sources, governing standards, scientific reconciliation records, browser reports and representative screenshots in the ZIP.

The scientific baseline recovery looks sound. However, the candidate has passed technical validation without fully satisfying our editorial and presentation standards. There are several material findings.

## 1. Parmesan scientific recovery — preserved

(PASS — scientific representation)

| Requirement | Result |
|--------|--------|
| Principal BRS contributions | 3 |
| Verified PM relationships | 5 |
| Reciprocal Substance cards | 9 |
| Indispensable amino-acid profile | Restored |
| Quantified MK-4 | Restored |
| Calcium and phosphorus reference context | Corrected |

The screenshot confirms the restored canonical matrix.

Two editorial points remain:

- The standalone amino-acid profile is incorrectly placed under Food Context → Synergies. The schema places it under Key Nutritional Highlights unless it explains a specific dietary synergy.
- The mitochondrial pattern disposition still relies on the earlier tyrosine-only assessment. It needs reconsideration following the phosphorus recovery.

**Do not redo Parmesan's scientific recovery.**

## 2. Explore the Evidence — recurring architecture failure

(HOLD)

The browser report confirms that all these foods display an Explore the Evidence hero link despite having no principal or Advanced contributions:

Parsley, Pears, Peas, Peppermint, Pistachios, Pomegranates, Potatoes, Psyllium Husk, Radicchio, Reishi and Rosemary.

That conflicts with the canonical schema's conditional presentation rule.

The Peanuts screenshot also confirms that raw-versus-roasted composition and phosphatidylcholine provenance remain as standalone prose underneath the evidence matrix. These belong in Nutritional Composition.

Rice has two public Health Benefits rows but four evidence rows. The two previously reviewed technical exceptions need reconciliation with the subsequently established two-way correspondence rule. Preserve their scientific evidence; correct their presentation.

The automated `unpaired: []` results have therefore **not detected all orphan evidence**.

## 3. Nutritional editorial standard — incomplete

These are particularly clear examples from the supplied composition records.

| Food | Finding |
|--------|--------|
| Parsley | A 5 g garnish provides 82 µg vitamin K, approximately **117%** of EFSA's adult AI. The guidance contextualises the relatively modest vitamin C instead of explaining this remarkable vitamin K contribution. |
| Romaine | The 60 g portion provides approximately **88%** of adult vitamin K AI. This is left as an unexplained quantity. |
| Peanuts | Excellent nutrient profile and seven qualifying contributions, but Guidance offers little beyond a handful suggestion and preparation qualification. |
| Pistachios | No meaningful portion-specific nutritional guidance, despite substantial B6, copper, phosphorus and protein provision. |
| Radicchio | No portion guidance despite its exceptionally concentrated vitamin K and combined carotenoid profile. |
| Pumpkin Seeds | Strong magnesium guidance, but significant phosphorus and manganese contributions are overlooked. |

The EFSA adult vitamin K AI is 70 µg.

There is also a provenance correction required for **Peanuts**: its amino-acid disclosure uses FDC 173806 (dry-roasted, unsalted peanuts), while the surrounding text cites the raw FDC 172430 record.

## 4. Significant scientific coverage opportunities

This is not a request for new PM admissions. It is the same preparation-matched food-binding and editorial assessment we performed for Parmesan and Wheat Germ.

| Food | Current principal rows | Material finding |
|--------|--------|--------|
| Pumpkin Seeds | 4 | 30 g provides approximately 370 mg phosphorus (**67% AI**) and 1.36 mg manganese (**45% AI**). Neither appears in its verified PM inventory. |
| Pistachios | 0 | Existing raw composition supports several substantial nutritional contributions deserving scoped binding review. |
| Pork | 1 | The 120 g reference portion provides substantial phosphorus, selenium, B vitamins and protein. One zinc row warrants a coverage review. |
| Quinoa | 1 | The already cited cooked USDA record also contains magnesium and phosphorus. The 185 g portion provides approximately **118 mg magnesium** and **281 mg phosphorus**. |
| Peas | 0 | A preparation-matched cooked USDA composition record exists. |
| Potatoes | 0 | Preparation-matched boiled potato records exist. |

The EFSA phosphorus and manganese references support these calculated comparisons. USDA also provides cooked records for quinoa, peas and potatoes, so the current serving-basis gaps are recoverable rather than fundamental evidence limitations.

These findings justify targeted assessment, not automatic promotion into the matrix.

## 5. Scientific governance

(Preserve the recovered baseline)

The supplied records account for all 62 original discrepancies, including our Apple decision. The production build log reports:

- 41 reviewed authority keys consumed.
- 995 approved rankings preserved.
- 188 SEC snapshots preserved.
- 89 targeted tests passed.

I found no reason to reopen that reconciliation. I have inspected the supplied records and screenshots, but have not independently rebuilt the complete repository or accessed your local server.

## Corrective EXEC for Codex

```text
Resolve the independent P–R HOLD at candidate e411d5b7.

Preserve the accepted scientific regeneration baseline and the
complete Parmesan scientific recovery.

1. Reconcile all 19 pages against the mandatory two-way evidence
   correspondence and conditional hero rules. Move composition-only
   material to its proper section. Preserve contextual science and
   complete Biology Explorer access. Resolve Rice's two historical
   presentation exceptions explicitly.

2. Correct the identified editorial deficiencies in Parsley, Romaine,
   Peanuts, Pistachios, Radicchio and Pumpkin Seeds. Contextualise
   significant provision at realistic preparation-matched portions.

3. Correct the Peanuts amino-acid source mismatch. Move Parmesan's
   standalone amino-acid profile into Key Nutritional Highlights.

4. Conduct focused scientific coverage assessments of Pumpkin Seeds,
   Pistachios, Pork, Quinoa, Peas and Potatoes using the same methodology
   as Parmesan and Wheat Germ. Recover available preparation-matched
   composition. Submit genuinely new food-binding decisions for review;
   do not automatically admit them.

5. Reconcile affected dietary pattern dispositions, including Parmesan's
   mitochondrial rationale and Romaine's authored but unrendered
   Plant Diversity contribution.

6. Add regression checks that detect orphan prose, evidence-only rows
   and inappropriate hero links, not merely valid matrix anchors.

Verify the complete corrected P–R batch on cumulative localhost:4300.
Preserve all accepted relationship identities, rankings and SEC
snapshots through production regeneration.

Return one focused closure package. Do not reopen compliant foods,
start A–O, push or publish.
```

**We are much closer, Paul.** The underlying scientific recovery is now substantially better protected. What remains is ensuring the public food pages actually communicate that science consistently.
~~~~

### Pumpkin Seeds and Pork expanded scope

[Reviewer message](https://chatgpt.com/c/6b2aa2ac-7784-83ed-9958-5038e12ca23b#6f30f883-4396-5066-83e3-936aceeb2be0)

~~~~text
**Absolutely. Pumpkin Seeds and Pork should be priority scientific recovery foods**, not merely editorial corrections.

Their current representation is disproportionate to their documented nutritional profiles.

| Nutrient | Pumpkin seeds, 30 g dried | Pork loin, 120 g raw |
|--------|--------|--------|
| Protein | 9.1 g | 23.7 g |
| Phosphorus | 370 mg | 236 mg |
| Magnesium | 178 mg | 25 mg |
| Manganese | 1.36 mg | 0.013 mg |
| Selenium | 2.8 µg | 39.8 µg |
| Thiamine | 0.082 mg | 1.08 mg |
| Current principal rows | **4** | **1** |

Calculated from the composition records in the P–R review package.

Send Codex this supplementary instruction:

```text
Treat Pumpkin Seeds and Pork as full scientific coverage recovery
cases, following the independently reviewed Parmesan and Wheat
Germ methodology.

Audit complete source composition, reciprocal Substance coverage,
historical rankings and existing admitted PM target rosters.

Prioritise:
- Pumpkin Seeds: phosphorus, manganese, copper, magnesium, zinc,
  iron and indispensable amino acids.
- Pork: phosphorus, selenium, B vitamins, indispensable amino acids,
  creatine and carnitine, preserving exact cut and preparation scope.

Distinguish existing verified bindings, missing eligible bindings,
historical ranked-link discrepancies and evidence gaps.

Review all eight dietary patterns again against the recovered profile.

Group related PMs by substance. Retain the 10% quantitative threshold,
a maximum of six principal contributions and qualifying spillover
in Advanced.

Submit new food-binding decisions for independent scientific review.
Do not change existing PM admissions or approved rankings.

Integrate accepted recovery work into the cumulative P–R preview
before final closure.
```

I'd expect both foods to warrant substantially richer representation, particularly across **mitochondrial function, neurotransmitter regulation and antioxidant defence**. The precise number of rows must follow the scientific assessment, rather than a predetermined quota.
~~~~

### Provisional principal and Advanced coverage targets

[Reviewer message](https://chatgpt.com/c/6b2aa2ac-7784-83ed-9958-5038e12ca23b#952481c7-3935-5e3f-8ccf-f8aaf49d6ab9)

~~~~text
I would give Codex the following **provisional scientific coverage targets**, subject to verified food–PM bindings and independent acceptance.

| Food | Current principal | Expected principal | Expected Advanced |
|--------|--------|--------|--------|
| Pumpkin Seeds | 4 | 6 | 1 |
| Pork | 1 | 6 | 4, potentially more |

## Pumpkin Seeds — 30 g dried kernels

| Proposed contribution | Per serving | EFSA adult reference |
|--------|--------|--------|
| Protein and indispensable amino acids | 9.1 g protein | Body-weight based |
| Phosphorus | 370 mg | 67% |
| Magnesium | 178 mg | 51–59% |
| Manganese | 1.36 mg | 45% |
| Copper | 0.40 mg | 25–31% |
| Zinc | 2.34 mg | 14–31% |
| Iron — Advanced candidate | 2.65 mg | 17–24% |

**Seven distinct contributions**, without duplicating individual magnesium, zinc or phosphorus mechanisms across multiple rows.

## Pork — 120 g fresh loin, weighed raw

| Proposed contribution | Per serving | EFSA adult reference |
|--------|--------|--------|
| Protein and indispensable amino acids | 23.7 g protein | Body-weight based |
| Selenium | 39.8 µg | 57% |
| Phosphorus | 236 mg | 43% |
| Vitamin B6 | 0.57 mg | 33–35% |
| Choline | 84 mg | 21% |
| Zinc | 2.09 mg | 13–28% |
| Riboflavin — Advanced candidate | 0.30 mg | 19% |
| Pantothenic acid — Advanced candidate | 0.87 mg | 17% |
| Vitamin B12 — Advanced candidate | 0.64 µg | 16% |
| Potassium — Advanced candidate | 427 mg | 12% |

Percentages use the existing composition records and EFSA adult dietary references, including applicable variation by sex and phytate intake.

**Thiamine is particularly important for Pork:** its 1.08 mg provision deserves prioritisation if an admissible relationship is established. Thiamine and niacin have energy-based EFSA references and need separate eligibility assessment. Creatine and carnitine likewise require their own source-specific assessment.

I'd tell Codex to aim for **7 distinct contributions for Pumpkin Seeds and around 10–12 for Pork**, but not treat those numbers as quotas. Preserve already accepted principal selections unless explicitly approved for reprioritisation, and send every qualifying additional contribution to Advanced.
~~~~

### Clarification of the three regression checks

[Reviewer message](https://chatgpt.com/c/6b2aa2ac-7784-83ed-9958-5038e12ca23b#10e3467f-7aba-53a9-967d-c0fd655f2bd0)

~~~~text
It means strengthening the **existing automated checks** to detect three problems we've repeatedly encountered:

| Problem | Example |
|--------|--------|
| Orphan prose | Miso's standalone mechanism explanations outside the canonical evidence matrix. |
| Evidence-only rows | Rice has four evidence rows but only two Health Benefits rows. |
| Inappropriate hero links | An Explore the Evidence hero link appears even when no eligible evidence matrix exists. |

Previously, a page could pass validation simply because its links worked, without checking whether the content belonged there in the first place.

**I'm not proposing another validation framework.** Just correcting the gaps in the existing checks so these particular defects cannot repeatedly pass unnoticed.
~~~~


## Pinned scientific assessment inputs

The full available canonical source panels, exact verified PM inventories and ranked projections below were inspected against the retained candidate. Full food-specific evidence assessment and independent acceptance of any newly proposed binding are outstanding.

### Pumpkin Seeds

- [Canonical food source](../docs/foods/pumpkin-seeds.md) and [reviewed preview](http://127.0.0.1:4300/docs/foods/pumpkin-seeds/).
- Full canonical primary panel per 100 g, keys retain units: `ala_mg=120`, `beta_carotene_ug=9`, `calcium_mg=46`, `capric_g=0.003`, `caproic_g=0.001`, `carbs_g=10.71`, `choline_mg=63`, `copper_mg=1.343`, `fat_g=49.05`, `fibre_g=6`, `folate_ug=58`, `iron_mg=8.82`, `kcal=559`, `linoleic_g=20.667`, `lutein_zeaxanthin_ug=74`, `magnesium_mg=592`, `manganese_mg=4.543`, `omega3_mg=120`, `phosphorus_mg=1233`, `potassium_mg=809`, `protein_g=30.23`, `sat_fat_g=8.659`, `selenium_ug=9.4`, `sodium_mg=7`, `sugar_g=1.4`, `tryptophan_g=0.576`, `tyrosine_g=1.093`, `vitamin_a_rae_ug=1`, `vitamin_b1_mg=0.273`, `vitamin_b2_mg=0.153`, `vitamin_b3_mg=4.987`, `vitamin_b5_mg=0.75`, `vitamin_b6_mg=0.143`, `vitamin_c_mg=1.9`, `vitamin_e_mg=2.18`, `vitamin_k_ug=7.3`, `zinc_mg=7.81`.
- Supplemental observations: `glycine_usda_review01_170556`, `arginine_usda_170556`, `serine_usda_170556`. Retain their distinct source materials and denominators.
- Projected supported occurrence IDs: `arginine`, `glycine`, `indispensable-amino-acids`, `iron`, `magnesium`, `serine`, `tryptophan`, `tyrosine`, `zinc`. Full reciprocal gap assessment remains outstanding.
- Verified primary roster (25): `BRS1-FM1-PM1::PM1-DIT-1`, `BRS1-FM1-PM1::PM1-DIT-4`, `BRS1-FM1-PM1::PM1-DIT-5`, `BRS1-FM1-PM3::PM3-DIT-1`, `BRS1-FM1-PM3::PM3-DIT-5`, `BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM`, `BRS1-FM1-PM4::PM4-DIT-1`, `BRS1-FM1-PM4::PM4-DIT-RECOVERY-MAGNESIUM`, `BRS1-FM1-PM5::PM5-DIT-1`, `BRS1-FM1-PM5::PM5-DIT-5`, `BRS1-FM4-PM11::PM11-DIT-RECOVERY-MAGNESIUM`, `BRS2-FM1-PM2::PM2-DIT-4`, `BRS2-FM1-PM3::PM3-DIT-3`, `BRS2-FM2-PM6::PM6-DIT-5`, `BRS3-FM2-PM4::PM4-DIT-2`, `BRS3-FM2-PM4::PM4-DIT-RECOVERY-IRON`, `BRS4-FM1-PM1::PM1-DIT-1`, `BRS4-FM1-PM10::PM10-DIT-1`, `BRS4-FM1-PM10::PM10-DIT-4`, `BRS4-FM1-PM2::PM2-DIT-3`, `BRS5-FM1-PM1::PM1-DIT-5`, `BRS5-FM3-PM8::PM8-DIT-1`, `BRS6-FM1-PM3::PM3-DIT-1`, `BRS-X(ECS-PM1)::PM1-DIT-3`, `BRS-X(Hormones-PM5)::PM5-DIT-RECOVERY-ZINC-RECEPTOR`.
- Approved rank entries in published `dd17a7dc` and candidate match exactly (39): `BRS-X(ECS-PM1)|zinc` #3, `BRS-X(Hormones-PM5)|zinc` #3, `BRS1-FM1-PM1|indispensable-amino-acids` #2, `BRS1-FM1-PM1|tryptophan` #2, `BRS1-FM1-PM1|tyrosine` #4, `BRS1-FM1-PM2|tryptophan` #2, `BRS1-FM1-PM2|tyrosine` #4, `BRS1-FM1-PM3|magnesium` #1, `BRS1-FM1-PM3|phenylalanine` #1, `BRS1-FM1-PM3|tyrosine` #4, `BRS1-FM1-PM4|magnesium` #1, `BRS1-FM1-PM4|phenylalanine` #1, `BRS1-FM1-PM4|tyrosine` #4, `BRS1-FM1-PM5|tryptophan` #2, `BRS1-FM4-PM11|magnesium` #1, `BRS2-FM1-PM2|zinc` #3, `BRS2-FM1-PM3|magnesium` #1, `BRS2-FM1-PM3|methionine` #6, `BRS2-FM1-PM4|glycine` #1, `BRS2-FM1-PM4|methionine` #6, `BRS2-FM2-PM5|methionine` #6, `BRS2-FM2-PM5|serine` #3, `BRS2-FM2-PM6|glycine` #1, `BRS2-FM2-PM6|magnesium` #1, `BRS2-FM2-PM6|methionine` #6, `BRS2-FM3-PM7|methionine` #6, `BRS3-FM1-PM1|glycine` #1, `BRS3-FM1-PM2|glycine` #1, `BRS3-FM2-PM4|zinc` #3, `BRS4-FM1-PM10|methionine` #6, `BRS4-FM1-PM10|tyrosine` #4, `BRS4-FM1-PM2|tryptophan` #2, `BRS4-FM1-PM3|arginine` #1, `BRS4-FM1-PM3|glycine` #1, `BRS4-FM1-PM3|methionine` #6, `BRS5-FM1-PM1|zinc` #3, `BRS5-FM3-PM7|linoleic-acid` #5, `BRS5-FM3-PM8|tryptophan` #2, `BRS6-FM1-PM3|magnesium` #1. Earlier historical roster/hold discrepancies still require source-by-source review.

| Pattern | Pinned disposition and reason to reassess |
|---|---|
| protein-diversity | covered · The indispensable amino-acid row describes protein provision and Food Context identifies pulses as a complementary protein source. |
| marine-foods | no-distinct-basis · The dried kernel panel includes plant ALA but no verified marine EPA or DHA. |
| plant-diversity | authored · Pumpkin seed kernels add a seed food alongside the different plant foods in pulses, grains and vegetables. |
| one-carbon-and-phospholipid-support | no-distinct-basis · The 30 g dried kernel portion has no distinctive verified combination of choline, folate or other one-carbon nutrients. |
| antioxidant-network-support | covered · The zinc row explains structural support for the antioxidant enzyme; the portion is not a distinctive vitamin E source. |
| mitochondrial-nutrient-complementarity | covered · The selected iron row and the magnesium provision explain the main relevant minerals at this portion. |
| polyphenol-rich-foods | no-distinct-basis · The verified dried-kernel records do not establish dietary polyphenol provision distinctive enough for this pattern. |
| fermented-foods | no-distinct-basis · The kernels are dried; no fermentation is documented. |

### Pork

- [Canonical food source](../docs/foods/pork.md) and [reviewed preview](http://127.0.0.1:4300/docs/foods/pork/).
- Full canonical primary panel per 100 g, keys retain units: `calcium_mg=18`, `capric_g=0.01`, `choline_mg=69.7`, `copper_mg=0.056`, `cystine_mg=248`, `fat_g=12.58`, `folate_ug=1`, `iron_mg=0.79`, `kcal=198`, `linoleic_g=1.11`, `magnesium_mg=21`, `manganese_mg=0.011`, `phosphorus_mg=197`, `potassium_mg=356`, `protein_g=19.74`, `pufa_18_3_unresolved_mg=90`, `sat_fat_g=4.36`, `selenium_ug=33.2`, `sodium_mg=50`, `tyrosine_g=0.676`, `vitamin_a_rae_ug=2`, `vitamin_b12_ug=0.53`, `vitamin_b1_mg=0.901`, `vitamin_b2_mg=0.248`, `vitamin_b3_mg=4.58`, `vitamin_b5_mg=0.723`, `vitamin_b6_mg=0.472`, `vitamin_c_mg=0.6`, `vitamin_d_ug=0.5`, `vitamin_e_mg=0.21`, `zinc_mg=1.74`.
- Supplemental observations: `creatine_mora_longissimus`, `creatine_qual`, `arginine_usda_167818`, `serine_usda_167818`, `l_carnitine_furusho_2026`. Retain their distinct source materials and denominators.
- Projected supported occurrence IDs: `arginine`, `creatine`, `cysteine`, `l-carnitine`, `serine`, `tyrosine`, `zinc`. Full reciprocal gap assessment remains outstanding.
- Verified primary roster (10): `BRS1-FM1-PM1::PM1-DIT-4`, `BRS1-FM1-PM3::PM3-DIT-5`, `BRS2-FM1-PM2::PM2-DIT-4`, `BRS3-FM2-PM4::PM4-DIT-2`, `BRS4-FM1-PM10::PM10-DIT-1`, `BRS4-FM1-PM3::PM3-DIT-1`, `BRS4-FM3-PM6::PM6-DIT-CARNITINE-1`, `BRS5-FM1-PM1::PM1-DIT-5`, `BRS-X(ECS-PM1)::PM1-DIT-3`, `BRS-X(Hormones-PM5)::PM5-DIT-RECOVERY-ZINC-RECEPTOR`.
- Approved rank entries in published `dd17a7dc` and candidate match exactly (0): none. Earlier historical roster/hold discrepancies still require source-by-source review.

| Pattern | Pinned disposition and reason to reassess |
|---|---|
| protein-diversity | authored · Pork adds a different animal protein alongside fish, eggs and legumes in a varied diet. |
| marine-foods | no-distinct-basis · The represented terrestrial meat does not fulfil the marine-food role. |
| plant-diversity | no-distinct-basis · The represented food is animal muscle. |
| one-carbon-and-phospholipid-support | deferred · A distinctive combination is not established by the available preparation-matched serving evidence. |
| antioxidant-network-support | covered · The selected zinc row describes antioxidant capacity; the distinct muscle bioactive assays remain qualified. |
| mitochondrial-nutrient-complementarity | covered · The overview explains thiamine; the cut-specific creatine and carnitine records are kept separate. |
| polyphenol-rich-foods | no-distinct-basis · No distinctive food polyphenol contribution is established. |
| fermented-foods | no-distinct-basis · The cut represented here is neither fermented nor cured. |

### Current admitted input inventory for candidate substances

Admission of an input is a separate decision from validating the named food and preparation.

- **indispensable-amino-acids** · `BRS1-FM1-PM1::PM1-DIT-1`
- **phosphorus** · `BRS4-FM1-PM1::PM1-DIT-6`
- **manganese** · `BRS3-FM2-PM4::PM4-DIT-4`, `BRS4-FM2-PM5::PM5-DIT-MN`
- **magnesium** · `BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM`, `BRS1-FM1-PM4::PM4-DIT-RECOVERY-MAGNESIUM`, `BRS1-FM4-PM11::PM11-DIT-RECOVERY-MAGNESIUM`, `BRS2-FM1-PM3::PM3-DIT-3`, `BRS2-FM2-PM6::PM6-DIT-5`, `BRS6-FM1-PM3::PM3-DIT-1`
- **copper** · `BRS1-FM1-PM4::PM4-DIT-4`, `BRS3-FM2-PM4::PM4-DIT-3`, `BRS4-FM1-PM1::PM1-DIT-5`
- **zinc** · `BRS-X(ECS-PM1)::PM1-DIT-3`, `BRS-X(Hormones-PM5)::PM5-DIT-RECOVERY-ZINC-RECEPTOR`, `BRS2-FM1-PM2::PM2-DIT-4`, `BRS3-FM2-PM4::PM4-DIT-2`, `BRS5-FM1-PM1::PM1-DIT-5`
- **iron** · `BRS1-FM1-PM3::PM3-DIT-1`, `BRS1-FM1-PM4::PM4-DIT-1`, `BRS1-FM1-PM5::PM5-DIT-5`, `BRS3-FM2-PM4::PM4-DIT-RECOVERY-IRON`, `BRS4-FM1-PM10::PM10-DIT-4`, `BRS4-FM1-PM1::PM1-DIT-1`
- **selenium** · `BRS3-FM2-PM4::PM4-DIT-1`, `BRS3-FM2-PM5::PM5-DIT-RECOVERY-SELENIUM`, `BRS3-FM2-PM6::PM6-DIT-RECOVERY-SELENIUM`
- **vitamin-b1** · No exact admitted canonical input found in the pinned export.
- **vitamin-b2** · `BRS1-FM1-PM3::PM3-DIT-RECOVERY-VITAMIN-B2`, `BRS1-FM1-PM4::PM4-DIT-RECOVERY-VITAMIN-B2`, `BRS1-FM1-PM5::PM5-DIT-RECOVERY-VITAMIN-B2`, `BRS2-FM1-PM1::PM1-DIT-RECOVERY-VITAMIN-B2`, `BRS2-FM1-PM4::PM4-DIT-6`, `BRS3-FM2-PM6::PM6-DIT-3`, `BRS4-FM1-PM10::PM10-DIT-3`, `BRS4-FM1-PM1::PM1-DIT-3`
- **vitamin-b3** · No exact admitted canonical input found in the pinned export.
- **vitamin-b5** · No exact admitted canonical input found in the pinned export.
- **vitamin-b6** · `BRS1-FM1-PM3::PM3-DIT-3`, `BRS1-FM1-PM4::PM4-DIT-3`, `BRS1-FM1-PM5::PM5-DIT-4`, `BRS1-FM4-PM9::PM9-DIT-3`, `BRS2-FM1-PM4::PM4-DIT-5`, `BRS2-FM2-PM5::PM5-DIT-2`
- **vitamin-b12** · `BRS2-FM1-PM1::PM1-DIT-4`, `BRS2-FM1-PM4::PM4-DIT-4`
- **choline** · `BRS1-FM2-PM6::PM6-DIT-1`, `BRS1-FM5-PM12::PM12-DIT-1`, `BRS2-FM1-PM2::PM2-DIT-2`, `BRS2-FM3-PM7::PM7-DIT-3`
- **potassium** · `BRS1-FM4-PM10::PM10-DIT-RECOVERY-POTASSIUM`, `BRS2-FM1-PM3::PM3-DIT-4`
- **creatine** · `BRS4-FM1-PM3::PM3-DIT-1`
- **l-carnitine** · `BRS4-FM3-PM6::PM6-DIT-CARNITINE-1`
