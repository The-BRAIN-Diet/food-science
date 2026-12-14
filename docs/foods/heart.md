---
id: heart
title: Heart
sidebar_label: Heart
description: Highest CoQ10 source among organ meats
tags:
  - Food
  - Heart
  - CoQ10
  - Iron
list_image: /img/foods/heart/heart_thumb.webp
nutrition_per_100g:
  calcium_mg: 7
  potassium_mg: 287
  zinc_mg: 1.7
  fat_g: 3.94
  vitamin_b3_mg: 7.53
  vitamin_b5_mg: 1.79
  vitamin_b6_mg: 0.279
  linoleic_g: 0.395
  protein_g: 17.72
  iron_mg: 4.31
  magnesium_mg: 21
  phosphorus_mg: 212
  sodium_mg: 98
  copper_mg: 0.396
  manganese_mg: 0.035
  sat_fat_g: 1.383
  ala_mg: 11
  lycopene_ug: 17
  vitamin_c_mg: 2
  vitamin_b1_mg: 0.238
  vitamin_b2_mg: 0.906
  vitamin_b12_ug: 8.55
  selenium_ug: 21.8
  vitamin_e_mg: 0.22
  folate_ug: 3
  carbs_g: 0.14
  kcal: 112
  omega3_mg: 11
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 11
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Beef, variety meats and by-products, heart, raw'
  fdc_id: 168625
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/heart/heart_medium.webp
legacy_list_image: /img/foods/heart/heart_thumb.webp
legacy_main_image: /img/foods/heart/heart_medium.webp
nutrition_supplementary_sources:
  - key: "creatine_harris_1997"
    label: "Creatine"
    substance_id: "creatine"
    value: 295
    unit: "mg"
    basis: "per 100 g edible portion"
    evidence_material: "Uncooked ox heart"
    preparation_state: "raw"
    source_url: "https://pubmed.ncbi.nlm.nih.gov/9160426/"
    source_note: "Harris et al. (1997) measured 22.5 mmol creatine/kg uncooked ox heart, approximately 295 mg/100 g using 131.13 g/mol."
    measurement_kind: "converted from measurement"
    rank_eligible: true
    comparison_group: "harris-1997-uncooked-ox-offal"
    public_display: "table"
    evidence_status: "supported"
  - key: coq10_qual
    label: CoQ10
    status: Present — quantity not established
    amount_display: Present — separate amount not established
    source_note: >-
      Primary abstract explicitly analyzes individual CoQ10 in beef steak and
      beef heart; no generic cut-specific amount inferred.
    public_note: >-
      Mattila et al. (2000) analysed CoQ10 in beef heart. A separate amount for
      this page’s preparation is not established.
    source_group: >-
      Mattila & Kumpulainen 2001 supports this qualitative constituent record.
      See technical provenance for food form and measurement details.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    source_url: 'https://pubmed.ncbi.nlm.nih.gov/10775376/'
    notes: Beef heart tissue
protein_profile_note: Complete essential amino acid profile.
substance_relationships:
  - substance: "Creatine"
    substance_id: "creatine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_material: "Uncooked ox heart"
    preparation_state: "raw"
    evidence_source: "Harris et al. (1997) measured 22.5 mmol creatine/kg uncooked ox heart, approximately 295 mg/100 g using 131.13 g/mol."
    source_url: "https://pubmed.ncbi.nlm.nih.gov/9160426/"
    requires_supplementary_key: "creatine_harris_1997"
  - substance: Iron
    relationship: contains
    description: >-
      USDA FoodData Central reports iron in Beef, variety meats and by-products,
      heart, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: heart|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Beef, variety meats and by-products, heart, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/168625/nutrients'
    presence_status: presence_and_amount_supported
  - substance: CoQ10
    relationship: contains
    description: >-
      Mattila et al. (2000) analysed CoQ10 in beef heart. A separate amount for
      this page’s preparation is not established.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: heart|CoQ10
    evidence_source: 'Mattila, Lehtonen and Kumpulainen (2000), primary abstract, PMID 10775376'
    evidence_material: Beef heart tissue
    source_url: 'https://pubmed.ncbi.nlm.nih.gov/10775376/'
    presence_status: presence_supported_amount_unavailable
substance_review_candidates: []
---
## Overview

Heart is an organ meat often highlighted for its CoQ10 content, supporting mitochondrial electron transport and antioxidant function [1]. Reviews of edible offal note that different organs concentrate different nutrients; in practice, heart is typically used as an occasional rotational offal food rather than a daily staple [2].

Within the BRAIN Diet framework, heart can be used strategically when prioritising mitochondrial-supportive nutrients such as CoQ10, while keeping the overall dietary pattern plant-forward. Sourcing from reputable producers and using gentle, moist-heat cooking methods help preserve palatability and avoid excessive high-heat byproducts [1,2].

## Key Nutritional Highlights

- Nutrient-dense source of complete protein plus highly bioavailable vitamins and minerals.
- Typically richer than standard muscle meat in vitamin B12 and other micronutrients.
- Contains no dietary fibre, so meals are usually more balanced with vegetables, legumes, or whole grains.
- Nutrient concentrations can be very high, so portion size and frequency are useful practical levers.
- Processing and cooking method still matter for overall dietary context.

## Food Context

### Synergies

- Part of nutrient-dense animal food strategy

### Sourcing

- Source from grass-fed/pasture-raised when possible

### Preparation

- Best prepared with gentle cooking
- Important for CoQ10 intake

## Recipes

<FoodRecipes tag="Heart" />

### Essential Amino Acid Profile

This food provides a complete essential amino acid profile typical of animal proteins.

<NutritionTable details={frontMatter} />

## Substances

<FoodSubstancesFromTable details={frontMatter} />

## References

[1] Heart is an organ meat often highlighted for its CoQ10 content, supporting mitochondrial electron transport and antioxidant function. Crane et al. 2001. [Biochemical functions of coenzyme Q10 in mitochondria](/docs/papers/BRAIN-Diet-References#crane_coq10_2001)

[2] Reviews of edible offal note that different organs concentrate different nutrients; in practice, heart is typically used as an occasional rotational offal food rather than a daily staple. Latoch & Stasiak 2024. [Edible offal as a valuable source of nutrients (review)](/docs/papers/BRAIN-Diet-References#latoch_edible_2024)
