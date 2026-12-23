---
id: parsley
title: Parsley
sidebar_label: Parsley
description: Culinary herb providing vitamin K and containing carotenoids.
food_page_layout: integrated
tags:
  - Food
  - Parsley
  - Vegan
  - Vegetarian
  - Vitamin C
  - Vitamin B9
  - Polyphenol
  - Vitamin K
list_image: /img/foods/parsley/parsley_thumb.webp
nutrition_per_100g:
  carbs_g: 6.33
  choline_mg: 12.8
  vitamin_e_mg: 0.75
  kcal: 36
  vitamin_a_rae_ug: 421
  vitamin_k_ug: 1640
  calcium_mg: 138
  potassium_mg: 554
  zinc_mg: 1.07
  fat_g: 0.79
  linoleic_g: 0.115
  vitamin_b3_mg: 1.313
  vitamin_b5_mg: 0.4
  vitamin_b6_mg: 0.09
  protein_g: 2.97
  fibre_g: 3.3
  iron_mg: 6.2
  magnesium_mg: 50
  phosphorus_mg: 58
  sodium_mg: 56
  copper_mg: 0.149
  manganese_mg: 0.16
  sat_fat_g: 0.132
  vitamin_c_mg: 133
  vitamin_b1_mg: 0.086
  vitamin_b2_mg: 0.098
  folate_ug: 152
  lutein_zeaxanthin_ug: 5561
  sugar_g: 0.85
  beta_carotene_ug: 5054
  selenium_ug: 0.1
  pufa_18_3_unresolved_mg: 8
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Parsley, fresh'
  fdc_id: 170416
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/parsley/parsley_medium.webp
legacy_list_image: /img/foods/parsley/parsley_thumb.webp
legacy_main_image: /img/foods/parsley/parsley_medium.webp
substance_relationships:
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Parsley, fresh.  The recorded
      analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parsley|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Parsley, fresh'
    source_url: 'https://fdc.nal.usda.gov/food-details/170416/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Parsley, fresh.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parsley|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Parsley, fresh'
    source_url: 'https://fdc.nal.usda.gov/food-details/170416/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin K
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin K in Parsley, fresh.  This vitamin K
      record is not a vitamin K2 measurement.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parsley|Vitamin K
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Parsley, fresh'
    source_url: 'https://fdc.nal.usda.gov/food-details/170416/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170416"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.122
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170416/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1522011."
    evidence_material: "Parsley, fresh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170416"
    label: "Serine"
    substance_id: "serine"
    value: 0.136
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170416/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1522014."
    evidence_material: "Parsley, fresh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Fresh parsley is rich in vitamin K even in small culinary amounts. It also contains carotenoids and vitamin C, although a garnish contributes much less than the per-100 g table suggests [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 5, preparation: 'fresh parsley, raw', portionSource: {kind: 'illustrative'}, observations: {
  "Vitamin C": {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: "mg"},
  "Vitamin B9 (folate)": {value: frontMatter.nutrition_per_100g.folate_ug, unit: "µg"},
}}

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A small 5 g garnish of fresh parsley provides about 82 µg of vitamin K, or 117% of the [EFSA adult adequate intake](https://doi.org/10.2903/j.efsa.2017.4780). Vitamin K helps the body make proteins used in normal blood clotting. Sprinkle parsley over beans or vegetables to add it in an ordinary culinary amount [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Add chopped fresh parsley to pulses, salads or cooked dishes.

</section>

<FoodRecipes tag="Parsley" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

### Context and limits of the research

**Parsley cooked with eggs.** A kitchen experiment measured cholesterol oxidation products in omelets cooked with or without parsley. Its results apply to the recipes and cooking methods tested. It did not measure health outcomes in people [[1]](#food-source-1). The separate review discusses food compounds and the gut microbiota more broadly [[2]](#food-source-2).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={[]}
  publicContributions={{}}
  patternContributions={[{"pattern": "plant-diversity", "explanation": "Fresh parsley adds a distinct herb to meals, typically as a small seasoning."}]}
/>

## References

<span id="food-source-1" />

[1] Compares cholesterol oxidation products under specified omelet cooking conditions. de Oliveira et al. 2022. [Parsley (Petroselinum crispum Mill.): A source of bioactive compounds as a domestic strategy to minimize cholesterol oxidation during the thermal preparation of omelets](/docs/papers/BRAIN-Diet-References#de_oliveira_parsley_2022)

<span id="food-source-2" />

[2] Reviews evidence on food-derived compounds and the gut microbiota. Yeo et al. 2023. [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023)

<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Parsley, fresh, FDC 170416](/docs/papers/BRAIN-Diet-References#usda_leaf_170416). Source of the raw edible-portion nutrient panel.
