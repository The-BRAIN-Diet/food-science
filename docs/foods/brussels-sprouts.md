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

<FoodOverview hasScience>

Brussels sprouts provide fibre, folate and vitamin C alongside glucosinolates, the compounds that give cruciferous vegetables part of their distinctive flavour. The cited conversion research concerns crucifers more broadly [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Crucifer chemistry.** Myrosinase can convert glucosinolates into isothiocyanates. The amount produced depends on the food and preparation [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Serve a portion of cooked sprouts as one of several vegetables. The listed folate and vitamin C values are for raw sprouts and should not be used to calculate a cooked serving.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Include among other cruciferous vegetables for glucosinolate diversity.

### Preparation

- Cook to the texture you prefer; a Brussels-sprout-specific preparation comparison is not established here.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Brussels Sprouts" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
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
      "explanation": "Brussels sprouts add food folate alongside other sources of one-carbon nutrients."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] Houghton et al. (2016). [Sulforaphane and Other Nutrigenomic Nrf2 Activators: Can the Clinician’s Expectation Be Matched by the Reality?](/docs/papers/BRAIN-Diet-References#houghton_sulforaphane_2016). Mechanistic context for glucosinolate-derived isothiocyanates in crucifers; not direct Brussels-sprout evidence.
