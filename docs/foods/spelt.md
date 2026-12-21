---
id: spelt
title: Spelt
sidebar_label: Spelt
description: Wheat grain providing fibre and plant protein.
food_page_layout: integrated
tags:
  - Food
  - Spelt
  - Vegan
  - Vegetarian
list_image: /img/foods/spelt/spelt_thumb.webp
nutrition_per_100g:
  beta_carotene_ug: 5
  vitamin_k_ug: 3.6
  sat_fat_g: 0.406
  lutein_zeaxanthin_ug: 169
  fat_g: 2.43
  carbs_g: 70.19
  kcal: 338
  sugar_g: 6.82
  calcium_mg: 27
  potassium_mg: 388
  zinc_mg: 3.28
  selenium_ug: 11.7
  vitamin_e_mg: 0.79
  vitamin_b3_mg: 6.843
  vitamin_b5_mg: 1.068
  vitamin_b6_mg: 0.23
  linoleic_g: 1.193
  protein_g: 14.57
  vitamin_b1_mg: 0.364
  vitamin_b2_mg: 0.113
  folate_ug: 45
  fibre_g: 10.7
  iron_mg: 4.44
  magnesium_mg: 136
  phosphorus_mg: 401
  sodium_mg: 8
  copper_mg: 0.511
  manganese_mg: 2.983
  ala_mg: 65
  omega3_mg: 65
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 65
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Spelt, uncooked'
  fdc_id: 169745
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
amino_acid_strengths: >-
  Relatively higher in methionine than legumes; lysine-limited like other
  grains.
limiting_amino_acids: Lysine (typical of grains).
complementary_pairings: >-
  Lentils, chickpeas, or other legumes for complete essential amino acid
  profile.
main_image: /img/foods/spelt/spelt_medium.webp
legacy_list_image: /img/foods/spelt/spelt_thumb.webp
legacy_main_image: /img/foods/spelt/spelt_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_169745"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.687
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169745/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1466314."
    evidence_material: "Spelt, uncooked"
    preparation_state: "uncooked"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169745"
    label: "Serine"
    substance_id: "serine"
    value: 0.725
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169745/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1466317."
    evidence_material: "Spelt, uncooked"
    preparation_state: "uncooked"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodAminoAcidProfile} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Whole spelt is a type of wheat that supplies fibre and plant protein. Its protein has relatively little lysine, an indispensable amino acid that pulses can contribute to the same diet. The composition table describes uncooked grain [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Coeliac disease.** Spelt is wheat and contains gluten [[2]](#food-source-2).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Cook whole spelt kernels for salads or grain bowls, or use spelt flour in baking.

</section>

<FoodRecipes tag="Spelt" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Pair spelt with lentils or chickpeas for a complementary mix of amino acids.

</FoodAminoAcidProfile>

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "plant-diversity", "explanation": "Spelt adds a wheat grain option alongside other cereals and pulses."}, {"pattern": "protein-diversity", "explanation": "Whole spelt contributes cereal protein. Pulses supply lysine, which complements the amino-acid profile of grain proteins."}]}></BiologicalContributions>

## References

<span id="food-source-1" />

[1] USDA FoodData Central (2019). [Spelt, uncooked, SR Legacy, FDC 169745](/docs/papers/BRAIN-Diet-References#usda_spelt_169745). Source of the whole-grain composition values.

<span id="food-source-2" />

[2] NHS (2023). [Coeliac disease treatment](/docs/papers/BRAIN-Diet-References#nhs_coeliac_diet). Identifies spelt as a form of wheat to avoid on a gluten-free diet for coeliac disease.
