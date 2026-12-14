---
id: oregano
title: Oregano
sidebar_label: Oregano
description: Polyphenol antimicrobial for SIBO suppression
tags:
  - Food
  - Oregano
  - Vegan
  - Vegetarian
  - Polyphenol
list_image: /img/foods/oregano/oregano_thumb.webp
nutrition_per_100g:
  kcal: 265
  protein_g: 9
  fat_g: 4.28
  carbs_g: 68.92
  fibre_g: 42.5
  ala_mg: 621
  calcium_mg: 1597
  iron_mg: 36.8
  magnesium_mg: 270
  potassium_mg: 1260
  zinc_mg: 2.69
  selenium_ug: 4.5
  vitamin_b6_mg: 1.044
  folate_ug: 237
  choline_mg: 32.3
  vitamin_b12_ug: 0
  sat_fat_g: 1.551
  epa_mg: 0
  dha_mg: 0
  omega3_mg: 621
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 621
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Spices, oregano, dried'
  fdc_id: 171328
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/oregano/oregano_medium.webp
legacy_list_image: /img/foods/oregano/oregano_thumb.webp
legacy_main_image: /img/foods/oregano/oregano_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_171328"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.449
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171328/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1601189."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_171328"
    label: "Serine"
    substance_id: "serine"
    value: 0.314
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171328/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1601162."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_02027"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 2.1
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    source_note: "USDA Choline Release 2, NDB 02027, reports 2.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 02027, reports 2.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    requires_supplementary_key: "pc_choline_moiety_usda_02027"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
---
## Overview

Oregano provides polyphenol antimicrobial compounds that can help suppress SIBO and pathobionts without harming beneficial commensals.

Within the BRAIN Diet framework, overgrowth suppression (SIBO, Candida, Pathobionts) strategies include polyphenol antimicrobials (berberine, oregano, green tea); short-term low-FODMAP when needed; prokinetic foods (ginger).

## Food Context

### Synergies

- Part of SIBO management strategy

### Preparation

- Can be used in culinary amounts or as extract
- Supports gut health
- Antimicrobial properties

### Essential Amino Acid Profile

Oregano contribute plant protein. Pair with complementary protein sources (e.g. grains and legumes) for a balanced essential amino acid profile.

## Recipes

<FoodRecipes tag="Oregano" />

<NutritionTable details={frontMatter} />

## Substances

<FoodSubstancesFromTable details={frontMatter} />

## References

[1] Culinary herb polyphenols including oregano contribute antioxidant and antimicrobial bioactivity. Boots et al. 2008. [Health effects of quercetin: From antioxidant to nutraceutical](/docs/papers/BRAIN-Diet-References#boots_health_2008)

[2] Herbs and spices are concentrated sources of polyphenol bioactives in Mediterranean-style diets. Bruni et al. 2021. [Herbal Remedies and Their Possible Effect on the GABAergic System and Sleep](/docs/papers/BRAIN-Diet-References#bruni_herbal_2021)
