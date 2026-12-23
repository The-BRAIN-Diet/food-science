---
id: pork
title: Pork
sidebar_label: Pork
description: Thiamine, creatine, and zinc
food_page_layout: integrated
tags:
  - Food
  - Pork
  - Vitamin B1
  - Creatine
  - Zinc
  - Cysteine
public_display:
  cystine_mg: internal-only
list_image: /img/foods/pork/pork_thumb.webp
protein_profile_note: Complete essential amino acid profile.
nutrition_per_100g:
  tyrosine_g: 0.676
  vitamin_d_ug: 0.5
  vitamin_a_rae_ug: 2
  vitamin_e_mg: 0.21
  folate_ug: 1
  vitamin_b3_mg: 4.58
  vitamin_b5_mg: 0.723
  vitamin_b6_mg: 0.472
  fat_g: 12.58
  kcal: 198
  calcium_mg: 18
  potassium_mg: 356
  zinc_mg: 1.74
  capric_g: 0.01
  linoleic_g: 1.11
  iron_mg: 0.79
  magnesium_mg: 21
  phosphorus_mg: 197
  sodium_mg: 50
  copper_mg: 0.056
  manganese_mg: 0.011
  vitamin_c_mg: 0.6
  vitamin_b1_mg: 0.901
  vitamin_b2_mg: 0.248
  protein_g: 19.74
  cystine_mg: 248
  vitamin_b12_ug: 0.53
  sat_fat_g: 4.36
  selenium_ug: 33.2
  choline_mg: 69.7
  pufa_18_3_unresolved_mg: 90
nutrition_source:
  database: USDA FoodData Central
  food_name: Pork, fresh, loin, whole, separable lean and fat, raw
  fdc_id: 167818
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
substance_relationships:
  - substance: "Creatine"
    substance_id: "creatine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "Mora et al. (2008), Table 1, reproduced in the author’s thesis, printed page 127: 351.82 ± 16.90 mg/100 g muscle (mean ± SD, four muscles), HILIC."
    evidence_material: "Raw pork longissimus dorsi muscle"
    preparation_state: "raw, uncooked muscle"
    source_url: "https://riunet.upv.es/server/api/core/bitstreams/1048f763-cc8f-4a2f-93b3-8a094f2ae3d4/content"
    requires_supplementary_key: "creatine_mora_longissimus"
    material_limitations: "Defined pork muscle; the primary whole-loin panel includes separable fat. The assay differs from the chicken and ox-offal records."
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Pork, fresh, loin, whole, separable lean and fat, raw"
    source_url: https://fdc.nal.usda.gov/food-details/167818/nutrients
    description: "USDA reports 676 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1307064, nutrient 1218; No derivation code supplied in this USDA row; not asserted to be an independent assay. Data points: 0. Exact database food: Pork, fresh, loin, whole, separable lean and fat, raw. Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: Cysteine
    relationship: contains
    description: >-
      Cystine 248 mg per 100 g of Pork, fresh, loin, whole, separable lean and
      fat, raw (FDC 167818). A 117 g chop yield is about 290 mg. Composition
      only; not a glutathione-synthesis result.
  - substance: Zinc
    relationship: contains
    description: >-
      USDA FoodData Central reports zinc in Pork, fresh, loin, whole, separable
      lean and fat, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: pork|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Pork, fresh, loin, whole, separable lean and fat, raw
    source_url: https://fdc.nal.usda.gov/food-details/167818/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Vitamin B1
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin B1 in Pork, fresh, loin, whole,
      separable lean and fat, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: pork|Vitamin B1
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Pork, fresh, loin, whole, separable lean and fat, raw
    source_url: https://fdc.nal.usda.gov/food-details/167818/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Creatine
    relationship: contains
    description: Contains creatine; amounts vary with the cut and cooking.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: pork|Creatine
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Kulczynski et al. (2019), Characteristics of Selected Antioxidative and
      Bioactive Compounds in Meat and Animal Origin Products
    evidence_material: the named meat or fish tissue
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6769838/
    source_reference: '#food-source-3'
  - substance: "L-Carnitine"
    substance_id: "l-carnitine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "Furusho et al. (2026), Table 3. Chiral LC–MS/MS measured free L-carnitine; mean ± SE 12.76 ± 1.09 mg per 100 g (n = 3)."
    evidence_material: "Japanese grocery-store ground pork"
    preparation_state: "as purchased"
    source_url: "https://www.jstage.jst.go.jp/article/massspectrometry/15/1/15_A0191/_html/-char/en"
    requires_supplementary_key: "l_carnitine_furusho_2026"
    material_limitations: "Sample-specific food composition. The study did not identify a matching canonical cut or formulation."
main_image: /img/foods/pork/pork_medium.webp
legacy_list_image: /img/foods/pork/pork_thumb.webp
legacy_main_image: /img/foods/pork/pork_medium.webp
nutrition_supplementary_sources:
  - key: "creatine_mora_longissimus"
    label: "Creatine"
    substance_id: "creatine"
    value: 351.82
    unit: "mg"
    basis: "per 100 g muscle"
    source_url: "https://riunet.upv.es/server/api/core/bitstreams/1048f763-cc8f-4a2f-93b3-8a094f2ae3d4/content"
    source_note: "Mora et al. (2008), Table 1, reproduced in the author’s thesis, printed page 127: 351.82 ± 16.90 mg/100 g muscle (mean ± SD, four muscles), HILIC."
    evidence_material: "Raw pork longissimus dorsi muscle"
    preparation_state: "raw, uncooked muscle"
    measurement_kind: "measured"
    rank_eligible: false
    unranked_reason: "Defined pork muscle; the primary whole-loin panel includes separable fat. The assay differs from the chicken and ox-offal records."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
  - key: creatine_qual
    label: Creatine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Kulczynski et al. (2019), Characteristics of Selected Antioxidative and
      Bioactive Compounds in Meat and Animal Origin Products. Table 7 separately
      lists positive creatine for beef muscle, lamb, pork ham, beef liver and
      tuna. No range assigned across different foods or cuts.
    public_note: Contains creatine; amounts vary with the cut and cooking.
    source_group: creatine
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6769838/
    notes: the named meat or fish tissue
    source_reference: '#food-source-3'
  - key: "arginine_usda_167818"
    label: "Arginine"
    substance_id: "arginine"
    value: 1.245
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/167818/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1307037."
    evidence_material: "Pork, fresh, loin, whole, separable lean and fat, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_167818"
    label: "Serine"
    substance_id: "serine"
    value: 0.815
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/167818/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1307040."
    evidence_material: "Pork, fresh, loin, whole, separable lean and fat, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "l_carnitine_furusho_2026"
    label: "L-Carnitine"
    substance_id: "l-carnitine"
    value: 12.76
    unit: "mg"
    basis: "per 100 g food"
    source_url: "https://www.jstage.jst.go.jp/article/massspectrometry/15/1/15_A0191/_html/-char/en"
    source_note: "Furusho et al. (2026), Table 3. Chiral LC–MS/MS measured free L-carnitine; mean ± SE 12.76 ± 1.09 mg per 100 g (n = 3)."
    evidence_material: "Japanese grocery-store ground pork"
    preparation_state: "as purchased"
    rank_eligible: false
    measurement_kind: measured
    unranked_reason: Study sample differs from the canonical cut or formulation.
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Sample-specific food composition. The study did not identify a matching canonical cut or formulation."
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Fresh pork loin provides thiamine, which helps cells use energy from carbohydrates. In the USDA record, an illustrative 120 g raw edible portion contains about 1.08 mg thiamine and 24 g protein. These figures describe the fresh loin, including separable fat, before cooking [[1]](#food-source-1) [[4]](#food-source-4).

</FoodOverview>

export const benefitServing = {grams: 120, preparation: 'raw pork loin, weighed before cooking', portionSource: {kind: 'illustrative'}, observations: {
  "Zinc": {value: frontMatter.nutrition_per_100g.zinc_mg, unit: "mg"},
}}

<FoodPageLeadSections>
<FoodKeyNutritionalHighlights>

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

The reference meat supplies indispensable amino acids [[4]](#food-source-4).

</FoodAminoAcidProfile>
</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 120 g edible portion of fresh loin weighed raw provides about 24 g of protein, 40 µg of selenium (57% of the EFSA adult adequate intake) and 236 mg of phosphorus (43%). The same portion contributes around 0.57 mg of vitamin B6 (33–35% of EFSA adult reference intakes) and 84 mg of choline (21% of adult adequate intake). Serve it with vegetables or pulses for fibre [[4]](#food-source-4).
- **Cooking.** Cook thoroughly. The Food Standards Agency gives 70°C for two minutes at the centre, or an equivalent time and temperature [[5]](#food-source-5).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Choose fresh cuts for these comparisons. Cured, smoked or deli products have distinct composition and preparation.

### Research context

**Cut-specific creatine and carnitine.** Creatine helps buffer the supply of ATP during changes in energy demand. The measured result concerns raw longissimus muscle, a different material from the whole loin with separable lean and fat in the USDA panel [[4]](#food-source-4) [[6]](#food-source-6). The review of creatine supplementation did not test a pork portion [[2]](#food-source-2). Reported carnitine concerns its own pork sample and assay [[7]](#food-source-7).

</section>

<FoodRecipes tag="Pork" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

### Composition and source context

**Cystine.** The raw loin panel contains 248 mg per 100 g, or about 298 mg in 120 g before cooking [[4]](#food-source-4).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={["BRS3-FM2-PM4::PM4-DIT-2"]}
  publicContributions={{"BRS3-FM2-PM4::PM4-DIT-2": "Zinc helps stabilise an antioxidant enzyme that protects cells from oxidative damage."}}
  patternContributions={[{"pattern": "protein-diversity", "explanation": "Pork adds a different animal protein alongside fish, eggs and legumes in a varied diet."}]}
/>

## References

<span id="food-source-1" />

[1] Dhir et al. (2019). [Neurological, Psychiatric, and Biochemical Aspects of Thiamine Deficiency in Children and Adults](/docs/papers/BRAIN-Diet-References#dhir_neurological_2019). Reviews thiamine’s role in metabolism.

<span id="food-source-2" />

[2] Avgerinos et al. (2018). [Effects of creatine supplementation on cognitive function of healthy individuals](/docs/papers/BRAIN-Diet-References#avgerinos_creatine_2018). Review of supplement trials.

<span id="food-source-3" />

[3] Kulczyński et al. (2019). [Characteristics of Selected Antioxidative and Bioactive Compounds in Meat and Animal Origin Products](/docs/papers/BRAIN-Diet-References#food_composition_8249db9abe99). Reports source-specific compounds across several cuts and animal foods.

<span id="food-source-4" />

[4] USDA FoodData Central (2019). [Pork, fresh, loin, whole, separable lean and fat, raw, FDC 167818](/docs/papers/BRAIN-Diet-References#usda_raw_pork_loin_167818). Raw edible loin panel.

<span id="food-source-5" />

[5] Food Standards Agency (2017). [Cooking your food](/docs/papers/BRAIN-Diet-References#fsa_cook_pork_poultry). Guidance on cooking pork thoroughly.

<span id="food-source-6" />

[6] Mora et al. (2008). [Contents of creatine, creatinine and carnosine in porcine muscles of different metabolic types](/docs/papers/BRAIN-Diet-References#mora_porcine_muscles_2008). Measured creatine and related compounds in specific pork muscles.

<span id="food-source-7" />

[7] Furusho et al. (2026). [Measurement of free carnitine in foods](/docs/papers/BRAIN-Diet-References#furusho_carnitine_2026). Analytical result from a specific pork sample.
