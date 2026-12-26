---
id: butter
title: Butter
sidebar_label: Butter
description: Dairy fat providing vitamin A and culinary saturated fat
tags:
  - Caprylic Acid
  - Food
  - Butter
  - Vegetarian
  - Vitamin A
  - Vitamin E
  - Vitamin K2
list_image: /img/foods/butter/butter_thumb.webp
nutrition_per_100g:
  tyrosine_g: 0.041
  sugar_g: 0.06
  calcium_mg: 24
  magnesium_mg: 2
  beta_carotene_ug: 158
  linoleic_g: 2.166
  ala_mg: 315
  vitamin_b1_mg: 0.005
  folate_ug: 3
  vitamin_b6_mg: 0.003
  choline_mg: 18.8
  vitamin_e_mg: 2.32
  kcal: 717
  vitamin_k_ug: 7
  vitamin_a_rae_ug: 684
  iron_mg: 0.02
  phosphorus_mg: 24
  vitamin_b12_ug: 0.17
  caprylic_g: 1.19
  caproic_g: 2.007
  capric_g: 2.529
  potassium_mg: 24
  zinc_mg: 0.09
  sat_fat_g: 50.489
  vitamin_b3_mg: 0.042
  vitamin_b5_mg: 0.11
  fat_g: 81.11
  carbs_g: 0.06
  protein_g: 0.85
  vitamin_b2_mg: 0.034
  sodium_mg: 11
  copper_mg: 0.016
  manganese_mg: 0.004
  selenium_ug: 1
  omega3_mg: 315
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 315
nutrition_source:
  database: USDA FoodData Central
  food_name: Butter, without salt
  fdc_id: 173430
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/butter/butter_medium.webp
legacy_list_image: /img/foods/butter/butter_thumb.webp
legacy_main_image: /img/foods/butter/butter_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Schurgers and Vermeer (2000), Determination of phylloquinone and
      menaquinones in food. Primary abstract explicitly identifies K2 in butter,
      egg yolk, natto and cheese. No total vitamin K value used as K2.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pubmed.ncbi.nlm.nih.gov/11356998/
    source_group: vitamin-k2
    public_note: Contains menaquinones (vitamin K2); the amount is product-dependent.
    notes: butter, egg yolk or fermented soybean food
    source_reference: '#food-source-2'
substance_relationships:
  - substance: Caprylic Acid
    substance_id: caprylic-acid
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA FoodData Central SR Legacy, nutrient 1261 (SFA 8:0); amount in nutrition_per_100g.caprylic_g.
    evidence_material: "Butter, without salt"
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    chemical_form: Total C8 fatty-acid composition
    material_limitations: Total C8 does not quantify the non-esterified fraction or intact trioctanoin.
    food_delivery_notes: The composition table gives total C8 in this reference food. The assay does not specify how much is already free or present as intact trioctanoin.
  - substance: Octanoate
    substance_id: octanoate
    relationship: dietary-precursor
    input: Total C8 in unsalted butter
    process: Digestion releases esterified C8 fatty acid, represented as octanoate at physiological pH.
    evidence_status: supported
    evidence_source: USDA SR Legacy reports total C8 fatty acid in unsalted butter.
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    material_limitations: This upstream relationship does not quantify non-esterified octanoate or intact trioctanoin in the food.
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Butter, without salt"
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    description: "USDA reports 41 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1778452, nutrient 1218; No derivation code supplied in this USDA row; not asserted to be an independent assay. Data points: 0. Exact database food: Butter, without salt. Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Preformed vitamin A (retinol and retinyl esters)
    process: Oxidation to retinal, then to retinoic acid
    description: >-
      Unsalted butter records 684 µg RAE vitamin A per 100 g and 158 µg
      beta-carotene. The dominant precursor is preformed vitamin A. The food is
      not recorded as containing retinoic acid.
    citation_keys:
      - duester_retinoic_acid_2008
      - harrison_vitamin_a_absorption_2012
  - substance: Vitamin A
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin A as retinol activity equivalents in
      Butter, without salt.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: butter|Vitamin A
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Butter, without salt
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin E
    relationship: contains
    description: USDA FoodData Central reports vitamin E in Butter, without salt.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: butter|Vitamin E
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Butter, without salt
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin K2
    relationship: contains
    description: Contains menaquinones (vitamin K2); the amount is product-dependent.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: butter|Vitamin K2
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Schurgers and Vermeer (2000), Determination of phylloquinone and
      menaquinones in food
    evidence_material: butter, egg yolk or fermented soybean food
    source_url: https://pubmed.ncbi.nlm.nih.gov/11356998/
    source_reference: '#food-source-2'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Butter is a concentrated dairy fat used in small quantities for flavour and texture. It contains mostly saturated fat and also provides some vitamin A. Food composition studies have reported menaquinones in butter [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Food form.** The composition table describes unsalted butter. Grass-fed butter has its own record.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 10 g portion of unsalted butter provides about 5 g of saturated fat and 68 µg of vitamin A [[3]](#food-source-3). Use a little for flavour and consider how often you use it alongside other sources of saturated fat. Olive oil is an option for everyday cooking when you want more unsaturated fat.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Use ordinary butter in culinary amounts; it is a flavour fat, not a staple oil.
- See [Grass-Fed Butter](./grass-fed-butter.md) for pasture-fed composition and how it differs from conventional butter.

### Preparation

- Use small amounts for cooking, baking, or finishing.
- It carries fat-soluble vitamins in a dairy-fat matrix; it is not a vitamin supplement.

</section>

## Recipes

<FoodRecipes tag="Butter" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
/>

## References
<span id="food-source-1" />

[1] Schurgers & Vermeer (2000). [Determination of Phylloquinone and Menaquinones in Food](/docs/papers/BRAIN-Diet-References#schurgers_phylloquinone_menaquinones_2000). Food-composition analysis reporting vitamin K forms, including menaquinones, in butter and other foods.

<span id="food-source-2" />

[2] Schurgers and Vermeer (2000). [Determination of phylloquinone and menaquinones in food](/docs/papers/BRAIN-Diet-References#food_composition_a955736e9d48). Reports composition and variation in the food material.

<span id="food-source-3" />

[3] USDA (2018). [FoodData Central SR Legacy 173430](/docs/papers/BRAIN-Diet-References#usda_butter_unsalted_173430). Composition for unsalted butter.
