---
id: cabbage
title: Cabbage
sidebar_label: Cabbage
description: Base for sauerkraut; fiber and vitamin C
tags:
  - Food
  - Cabbage
  - Vegan
  - Vegetarian
  - Vitamin C
  - Vitamin B9
list_image: /img/foods/cabbage/cabbage_thumb.webp
nutrition_per_100g:
  fat_g: 0.1
  carbs_g: 5.8
  kcal: 25
  lutein_zeaxanthin_ug: 30
  vitamin_b3_mg: 0.234
  vitamin_b5_mg: 0.212
  vitamin_b6_mg: 0.124
  choline_mg: 10.7
  sugar_g: 3.2
  calcium_mg: 40
  potassium_mg: 170
  zinc_mg: 0.18
  selenium_ug: 0.3
  vitamin_e_mg: 0.15
  linoleic_g: 0.017
  vitamin_c_mg: 36.6
  vitamin_b1_mg: 0.061
  vitamin_b2_mg: 0.04
  vitamin_a_rae_ug: 5
  beta_carotene_ug: 42
  protein_g: 1.28
  fibre_g: 2.5
  iron_mg: 0.47
  magnesium_mg: 12
  phosphorus_mg: 26
  sodium_mg: 18
  copper_mg: 0.019
  manganese_mg: 0.16
  vitamin_k_ug: 76
  folate_ug: 43
  sat_fat_g: 0.034
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Cabbage, raw'
  fdc_id: 169975
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/cabbage/cabbage_medium.webp
legacy_list_image: /img/foods/cabbage/cabbage_thumb.webp
legacy_main_image: /img/foods/cabbage/cabbage_medium.webp
substance_relationships:
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Cabbage, raw.  The recorded
      analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: cabbage|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Cabbage, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169975/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Cabbage, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: cabbage|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Cabbage, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169975/nutrients'
    presence_status: presence_and_amount_supported
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 11109, reports 0.3 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Cabbage, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=21"
    requires_supplementary_key: "pc_choline_moiety_usda_11109"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_169975"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.075
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169975/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1484474."
    evidence_material: "Cabbage, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169975"
    label: "Serine"
    substance_id: "serine"
    value: 0.053
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169975/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1484477."
    evidence_material: "Cabbage, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_11109"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 0.3
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=21"
    source_note: "USDA Choline Release 2, NDB 11109, reports 0.3 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Cabbage, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

export const benefitServing = {grams: 80, preparation: "raw cabbage", observations: {
  "Vitamin C": {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: "mg"},
  "Vitamin B9 (folate)": {value: frontMatter.nutrition_per_100g.folate_ug, unit: "µg DFE"},

}}

<FoodOverview>

Cabbage is a crisp crucifer with vitamin C, fibre and glucosinolates. Raw, cooked and fermented cabbage bring different qualities to a meal.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Crucifer glucosinolate/isothiocyanate pathways linked to Nrf2 biology [[1]](#food-source-1).
- Very low energy density (~25 kcal per 100 g) with vitamin C and fibre.
- Fermentation changes the composition of cabbage; sauerkraut is a different preparation from the raw reference.
- Raw, lightly cooked, or fermented preparations preserve different bioactive fractions.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An 80 g raw portion provides about 29 mg of vitamin C, around 26–31% of the EFSA adult population reference intake. Use preparation-matched values for cooked or fermented cabbage.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Part of diverse vegetable intake

### Preparation

- Serve fresh or cooked cabbage, or use sauerkraut as a fermented side. Unpasteurised sauerkraut can contain live microorganisms; this does not establish a probiotic effect.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Cabbage" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Cabbage adds a cruciferous vegetable to meals with grains and pulses."
  },
  {
    "pattern": "antioxidant-network-support",
    "explanation": "Raw cabbage supplies vitamin C alongside foods that provide vitamin E."
  }
]}
  principalRelationshipIds={["BRS3-FM2-PM6::PM6-DIT-1", "BRS2-FM1-PM1::PM1-DIT-2"]}
  serving={benefitServing}
  summaryBenefits={{
  "BRS3-FM2-PM6::PM6-DIT-1": "Vitamin C helps protect cells from oxidative damage.",
  "BRS2-FM1-PM1::PM1-DIT-2": "Folate works with vitamin B12 to recycle homocysteine, a step in one-carbon metabolism.",
}}
/>

## References

<span id="food-source-1" />

[1] Crucifer glucosinolate/isothiocyanate pathways linked to Nrf2 biology. Houghton & Fassett 2016. [Sulforaphane and Other Nutrigenomic Nrf2 Activators: Can the Clinician’s Expectation Be Matched by the Reality?](/docs/papers/BRAIN-Diet-References#houghton_sulforaphane_2016)

<span id="food-source-2" />

[2] Yeo et al. (2023). [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023). Background review, not a demonstration of a cabbage-specific microbiome effect.
