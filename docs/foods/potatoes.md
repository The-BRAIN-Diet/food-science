---
id: potatoes
title: Potatoes
sidebar_label: Potatoes
description: Starchy vegetable providing resistant starch when cooled
tags:
  - Food
  - Potatoes
  - Vegan
  - Vegetarian
  - Potassium
  - Vitamin B6
  - Vitamin C
list_image: /img/foods/potatoes/potatoes_thumb.webp
nutrition_per_100g:
  choline_mg: 12.1
  capric_g: 0.001
  linoleic_g: 0.032
  fat_g: 0.09
  vitamin_e_mg: 0.01
  calcium_mg: 12
  vitamin_b2_mg: 0.032
  beta_carotene_ug: 1
  magnesium_mg: 23
  phosphorus_mg: 57
  manganese_mg: 0.153
  kcal: 77
  vitamin_c_mg: 19.7
  sodium_mg: 6
  sat_fat_g: 0.025
  vitamin_k_ug: 2
  folate_ug: 15
  protein_g: 2.05
  copper_mg: 0.11
  fibre_g: 2.1
  iron_mg: 0.81
  vitamin_b1_mg: 0.081
  carbs_g: 17.49
  lutein_zeaxanthin_ug: 9
  vitamin_b3_mg: 1.061
  vitamin_b5_mg: 0.295
  vitamin_b6_mg: 0.298
  potassium_mg: 425
  zinc_mg: 0.3
  selenium_ug: 0.4
  sugar_g: 0.82
  pufa_18_3_unresolved_mg: 10
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Potatoes, flesh and skin, raw'
  fdc_id: 170026
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: resistant_starch_qual
    label: Resistant starch
    range: [2.2, 5.4]
    unit: g
    basis: per 100 g, moisture-corrected
    citation_mark: asterisk
    source_reference: '#food-source-3'
    source_url: https://doi.org/10.1016/j.foodchem.2016.03.120
    evidence_material: Yukon Gold, Dark Red Norland and Russet Burbank potatoes
    preparation_state: Baked or boiled, then chilled to 4°C; distinguish reheated material
    public_display: table
    source_note: >-
      Raatz et al. (2016) Table 1 reports moisture-corrected resistant starch
      from 2.2 to 5.4 g per 100 g across Yukon Gold, Dark Red Norland and
      Russet Burbank potatoes, baked or boiled, served hot, chilled, or reheated.
    source_group: Raatz et al. 2016
    notes: Moisture-corrected. Baked or boiled; hot, chilled six days, or reheated.
  - key: "arginine_usda_170026"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.101
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170026/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1488845."
    evidence_material: "Potatoes, flesh and skin, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170026"
    label: "Serine"
    substance_id: "serine"
    value: 0.074
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170026/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1488848."
    evidence_material: "Potatoes, flesh and skin, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
main_image: /img/foods/potatoes/potatoes_medium.webp
legacy_list_image: /img/foods/potatoes/potatoes_thumb.webp
legacy_main_image: /img/foods/potatoes/potatoes_medium.webp
substance_relationships:
  - substance: Chlorogenic Acid
    substance_id: chlorogenic-acid
    relationship: contains
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    evidence_source: 'Piñeros-Niño et al. (2017)'
    evidence_material: 'cooked potato tubers from tested Solanum tuberosum group Phureja genotypes'
    preparation_state: cooked
    source_url: 'https://doi.org/10.1002/fsn3.403'
    citation_keys:
      - pineros_nino_potato_cqa_2017
    description: 'UHPLC measured 5-CQA separately from its isomers. This record concerns the tested cooked tubers.'
  - substance: Potassium
    relationship: contains
    description: 'USDA FoodData Central reports potassium in Potatoes, flesh and skin, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: potatoes|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Potatoes, flesh and skin, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170026/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin B6
    relationship: contains
    description: 'USDA FoodData Central reports vitamin B6 in Potatoes, flesh and skin, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: potatoes|Vitamin B6
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Potatoes, flesh and skin, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170026/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Potatoes, flesh and skin, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: potatoes|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Potatoes, flesh and skin, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170026/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Resistant starch
    relationship: contains
    description: "Raatz et al. (2016) measured 2.2–5.4 g resistant starch per 100 g, moisture-corrected, in Yukon Gold, Dark Red Norland and Russet Burbank potatoes after baking or boiling, served hot, chilled, or reheated."
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: "Raatz et al., Food Chemistry 2016"
    evidence_material: "Yukon Gold, Dark Red Norland and Russet Burbank potatoes"
    preparation_state: "Baked or boiled, then chilled to 4°C; distinguish reheated material"
    source_url: "https://pubmed.ncbi.nlm.nih.gov/27132853/"
    material_limitations: "Preparation and service temperature change the assay. A generic potato portion is not this result."
substance_review_candidates: []
---
## Overview

Potatoes provide complex carbohydrates, potassium, vitamin B6, and vitamin C. Their functional profile changes meaningfully by preparation and variety: cooked-then-cooled potatoes increase resistant starch through retrogradation, while purple potato varieties contribute anthocyanins (including C3G-related compounds; [Cyanidin](/docs/substances/bioactive-compounds/polyphenols/anthocyanins/cyanidin) backbone) that are relevant to polyphenol-focused dietary patterns.

In practical terms, potatoes can serve both glycaemic stability and polyphenol diversity goals when used intentionally: cooling after cooking supports resistant starch formation and lower post-prandial glycaemic response, and including purple varieties broadens anthocyanin exposure.

## Key Nutritional Highlights

- Their functional profile changes meaningfully by preparation and variety: cooked-then-cooled potatoes increase resistant starch through retrogradation, while purple potato varieties contribute anthocyanins (including C3G-related compound… [2]
- In practical terms, potatoes can serve both glycaemic stability and polyphenol diversity goals when used intentionally: cooling after cooking supports resistant starch formation and lower post-prandial glycaemic response, and including p…

## Food Context

### Preparation

- Cook, cool, and optionally reheat potatoes to increase resistant starch (retrogradation) while retaining practical meal use.
- Cooled starch structures are associated with a lower glycaemic response versus freshly cooked hot potato servings.
- Resistant starch supports gut fermentation patterns linked to butyrate production and broader microbiome resilience.

### Variety-Specific Properties

- Purple potato varieties provide anthocyanins (including C3G-related compounds; [Cyanidin](/docs/substances/bioactive-compounds/polyphenols/anthocyanins/cyanidin) backbone), adding a polyphenol dimension beyond standard white/yellow potatoes.
- Anthocyanin-rich potato inclusion can be used as part of a broader strategy for color-diverse polyphenol intake.

## Recipes

<FoodRecipes tag="Potatoes" />

<NutritionTable details={frontMatter} />

## Substances

<FoodSubstancesFromTable details={frontMatter} />

## References

[1] Cooled potatoes provide resistant starch that supports beneficial gut microbiota fermentation. Zhou et al. 2015. [The importance of GLP‐1 and PYY in resistant starch's effect on body fat in mice](/docs/papers/BRAIN-Diet-References#zhou_importance_2015)

[2] Resistant starch fermentation produces short-chain fatty acids relevant to gut–brain signalling. Fan et al. 2019. [SCFA producing bacteria shape the subtype of ADHD in children](/docs/papers/BRAIN-Diet-References#fan_scfa_2019)

[3] <span id="food-source-3" />Raatz et al. (2016). [Resistant starch analysis of commonly consumed potatoes: Content varies by cooking method and service temperature but not by variety](https://doi.org/10.1016/j.foodchem.2016.03.120). Moisture-corrected resistant starch was 2.2–5.4 g per 100 g across the baked and boiled, hot, chilled, and reheated potatoes tested.
