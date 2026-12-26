---
id: barley
title: Barley
sidebar_label: Barley
description: "Whole grain containing beta-glucan soluble fibre."
tags:
  - Food
  - Barley
  - Vegan
  - Vegetarian
  - Beta-Glucans
  - Magnesium
list_image: /img/foods/barley/barley_thumb.webp
nutrition_per_100g:
  selenium_ug: 37.7
  sugar_g: 0.8
  lutein_zeaxanthin_ug: 160
  vitamin_a_rae_ug: 1
  beta_carotene_ug: 13
  vitamin_k_ug: 2.2
  sat_fat_g: 0.482
  vitamin_b1_mg: 0.646
  vitamin_b2_mg: 0.285
  folate_ug: 19
  fibre_g: 17.3
  iron_mg: 3.6
  magnesium_mg: 133
  phosphorus_mg: 264
  sodium_mg: 12
  copper_mg: 0.498
  manganese_mg: 1.943
  protein_g: 12.48
  linoleic_g: 0.999
  vitamin_b3_mg: 4.604
  vitamin_b5_mg: 0.282
  vitamin_b6_mg: 0.318
  calcium_mg: 33
  potassium_mg: 452
  zinc_mg: 2.77
  vitamin_e_mg: 0.57
  fat_g: 2.3
  carbs_g: 73.48
  kcal: 354
  pufa_18_3_unresolved_mg: 110
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Barley, hulled'
  fdc_id: 170283
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: beta_glucan_g
    label: Beta-glucan
    value: 4
    unit: g
    notes: Soluble cereal β-glucan; barley is among the richest common grain sources.
    source_note: >-
      Representative value for barley flour; beta-glucan content varies by
      cultivar and processing.
    public_note: >-
      Representative value for barley flour; beta-glucan content varies by
      cultivar and processing.
    source_group: >-
      Representative value for barley flour; beta-glucan content varies by
      cultivar and processing.
  - key: "arginine_usda_170283"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.625
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170283/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1509469."
    evidence_material: "Barley, hulled"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170283"
    label: "Serine"
    substance_id: "serine"
    value: 0.527
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170283/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1509472."
    evidence_material: "Barley, hulled"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
main_image: /img/foods/barley/barley_medium.webp
legacy_list_image: /img/foods/barley/barley_thumb.webp
legacy_main_image: /img/foods/barley/barley_medium.webp
substance_relationships:
  - substance: Magnesium
    relationship: contains
    description: 'USDA FoodData Central reports magnesium in Barley, hulled.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: barley|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Barley, hulled'
    source_url: 'https://fdc.nal.usda.gov/food-details/170283/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition, FoodAminoAcidProfile, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Hulled barley is a whole grain with soluble beta-glucan fibre. It adds a chewy texture to soups and grain dishes, alongside plant protein that complements the amino acids in pulses.

</FoodOverview>

export const benefitServing = {grams: 45, preparation: 'hulled barley, weighed dry before cooking', observations: {
  Magnesium: {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: 'mg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Beta-glucan.** This soluble fibre occurs in barley itself. Gut microbes can ferment some of it after it is eaten.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Barley contributes plant protein, but its amino-acid profile and digestibility should not be inferred from a generic grain citation. Across a varied plant-based diet, combining grains with legumes can broaden essential amino-acid intake [[1]](#food-source-1).

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 45 g dry portion, weighed before cooking, supplies about 60 mg of magnesium before preparation losses (17–20% of the EFSA adult adequate intake). The cooked weight depends on how much water the grain absorbs.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Include among other whole grains rather than relying on barley alone.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Barley" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM"]}
  serving={benefitServing}
  summaryBenefits={{'BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM': 'Magnesium helps an enzyme break down dopamine and related signalling molecules.'}}
  patternContributions={[
    {
      "pattern": "mitochondrial-nutrient-complementarity",
      "explanation": "Hulled barley adds magnesium, iron and manganese to meals with other sources of nutrients involved in cellular energy metabolism. The composition reference is 45 g weighed dry before cooking."
    },
    {
      "pattern": "plant-diversity",
      "explanation": "Hulled barley adds cereal beta-glucan to meals alongside the different fibres in pulses and vegetables."
    },
    {
      "pattern": "protein-diversity",
      "explanation": "Barley protein complements the amino-acid profile of legumes across a varied diet."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] Mariotti & Gardner (2019). [Dietary Protein and Amino Acids in Vegetarian Diets—A Review](/docs/papers/BRAIN-Diet-References#mariotti_dietary_2019). Dietary-pattern evidence for obtaining adequate amino acids from varied plant-protein sources; not a barley composition study.
