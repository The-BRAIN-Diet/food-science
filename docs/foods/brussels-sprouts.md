---
id: brussels-sprouts
title: Brussels Sprouts
sidebar_label: Brussels Sprouts
description: >-
  Cruciferous vegetable providing glucosinolate-derived isothiocyanates, folate
  and vitamin C
tags:
  - Food
  - Brussels Sprouts
  - Vegan
  - Vegetarian
  - Vitamin B9
  - Vitamin C
list_image: /img/foods/brussels-sprouts/brussels-sprouts_thumb.webp
nutrition_per_100g:
  fibre_g: 3.8
  vitamin_a_rae_ug: 38
  choline_mg: 19.1
  carbs_g: 8.95
  kcal: 43
  sat_fat_g: 0.062
  caprylic_g: 0.002
  protein_g: 3.38
  iron_mg: 1.4
  magnesium_mg: 23
  phosphorus_mg: 69
  sodium_mg: 25
  copper_mg: 0.07
  manganese_mg: 0.337
  vitamin_c_mg: 85
  vitamin_b1_mg: 0.139
  vitamin_b2_mg: 0.09
  folate_ug: 61
  fat_g: 0.3
  vitamin_b3_mg: 0.745
  vitamin_b5_mg: 0.309
  vitamin_b6_mg: 0.219
  linoleic_g: 0.045
  calcium_mg: 42
  potassium_mg: 389
  zinc_mg: 0.42
  vitamin_k_ug: 177
  beta_carotene_ug: 450
  sugar_g: 2.2
  vitamin_e_mg: 0.88
  lutein_zeaxanthin_ug: 1590
  selenium_ug: 1.6
  pufa_18_3_unresolved_mg: 99
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Brussels sprouts, raw'
  fdc_id: 170383
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/brussels-sprouts/brussels-sprouts_medium.webp
legacy_list_image: /img/foods/brussels-sprouts/brussels-sprouts_thumb.webp
legacy_main_image: /img/foods/brussels-sprouts/brussels-sprouts_medium.webp
nutrition_supplementary_sources:
  - key: isothiocyanates_qual
    label: Isothiocyanates
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Brussels sprouts form isothiocyanates from glucosinolates after myrosinase
      action. Quantity is not established here (Houghton 2016).
    public_note: >-
      Houghton 2016 supports this qualitative constituent record. See technical
      provenance for food form and measurement details.
    source_group: >-
      Houghton 2016 supports this qualitative constituent record. See technical
      provenance for food form and measurement details.
  - key: "arginine_usda_170383"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.203
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170383/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1519286."
    evidence_material: "Brussels sprouts, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: vitamin-b9_cooked_usda_169971
    label: "Folate (boiled Brussels sprouts)"
    substance_id: vitamin-b9
    value: 60
    unit: "µg DFE"
    basis: per 100 g edible portion
    evidence_material: "Brussels sprouts, cooked, boiled, drained, without salt"
    preparation_state: cooked
    source_url: https://fdc.nal.usda.gov/food-details/169971/nutrients
    source_reference: "#food-source-2"
    source_note: "USDA SR Legacy, NDB 11099."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    verified: true
    rank_eligible: false
    exclude_from_recipe_sum: true
    unranked_reason: "Preparation-specific observation used for the cooked serving presentation."
  - key: vitamin-c_cooked_usda_169971
    label: "Vitamin C (boiled Brussels sprouts)"
    substance_id: vitamin-c
    value: 62
    unit: "mg"
    basis: per 100 g edible portion
    evidence_material: "Brussels sprouts, cooked, boiled, drained, without salt"
    preparation_state: cooked
    source_url: https://fdc.nal.usda.gov/food-details/169971/nutrients
    source_reference: "#food-source-2"
    source_note: "USDA SR Legacy, NDB 11099."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    verified: true
    rank_eligible: false
    exclude_from_recipe_sum: true
    unranked_reason: "Preparation-specific observation used for the cooked serving presentation."
substance_relationships:
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Brussels sprouts, raw.  The
      recorded analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: brussels-sprouts|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Brussels sprouts, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170383/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Brussels sprouts, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: brussels-sprouts|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Brussels sprouts, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170383/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Brussels sprouts provide fibre, folate and vitamin C alongside glucosinolates, the compounds that give cruciferous vegetables part of their distinctive flavour.

</FoodOverview>

export const benefitServing = {grams: 84, preparation: 'boiled, drained Brussels sprouts', observations: {
  'Vitamin B9 (folate)': frontMatter.nutrition_supplementary_sources.find(record => record.key === 'vitamin-b9_cooked_usda_169971'),
  'Vitamin C': frontMatter.nutrition_supplementary_sources.find(record => record.key === 'vitamin-c_cooked_usda_169971'),
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Crucifer chemistry.** Myrosinase can convert glucosinolates into isothiocyanates. The amount produced depends on the food and preparation [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Serve about four boiled, drained sprouts (84 g) as a vegetable side. This cooked portion provides about 50 µg of dietary folate equivalents and 52 mg of vitamin C [[2]](#food-source-2).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Include among other cruciferous vegetables for glucosinolate diversity.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Brussels Sprouts" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  serving={benefitServing}
  principalRelationshipIds={['BRS2-FM1-PM1::PM1-DIT-2', 'BRS3-FM2-PM6::PM6-DIT-1']}
  summaryBenefits={{
    'BRS2-FM1-PM1::PM1-DIT-2': 'Folate works with vitamin B12 to recycle homocysteine, a step in one-carbon metabolism.',
    'BRS3-FM2-PM6::PM6-DIT-1': 'Vitamin C helps protect cells from oxidative damage.',
  }}
  patternContributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "Brussels sprouts add another cruciferous vegetable alongside leafy greens, roots and pulses."
    },
    {
      "pattern": "antioxidant-network-support",
      "explanation": "Brussels sprouts contribute vitamin C alongside nuts and seeds that supply vitamin E."
    },
    {
      "pattern": "one-carbon-and-phospholipid-support",
      "explanation": "Pair Brussels sprouts with eggs or soy to bring choline into a meal that also supplies folate."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] Houghton et al. (2016). [Sulforaphane and Other Nutrigenomic Nrf2 Activators: Can the Clinician’s Expectation Be Matched by the Reality?](/docs/papers/BRAIN-Diet-References#houghton_sulforaphane_2016). Mechanistic context for glucosinolate-derived isothiocyanates in crucifers; not direct Brussels-sprout evidence.

<span id="food-source-2" />

[2] USDA (2018). [Boiled, drained Brussels sprouts, FDC 169971](/docs/papers/BRAIN-Diet-References#usda_brussels_sprouts_cooked_169971). Brussels sprouts, cooked, boiled, drained, without salt (NDB 11099). USDA lists one cooked sprout as 21 g. The main composition panel describes raw sprouts.
