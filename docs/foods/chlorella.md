---
id: chlorella
title: Chlorella
sidebar_label: Chlorella
description: Algal powder with product-specific vitamin B12 composition
tags:
  - Food
  - Chlorella
  - Vegan
  - Vegetarian
  - Vitamin B12
  - Iron
list_image: /img/foods/chlorella/chlorella_thumb.webp
nutrition_per_100g:
  carbs_g: 40
  sat_fat_g: 0
  fibre_g: 0
  protein_g: 60
  calcium_mg: 333
  potassium_mg: 0
  fat_g: 0
  kcal: 300
  iron_mg: 240
  vitamin_b12_ug: 300
nutrition_source:
  database: USDA FoodData Central
  food_name: CHLORELLA POWDER
  fdc_id: 1064099
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/chlorella/chlorella_medium.webp
legacy_list_image: /img/foods/chlorella/chlorella_thumb.webp
legacy_main_image: /img/foods/chlorella/chlorella_medium.webp
substance_relationships:
  - substance: Iron
    relationship: contains
    description: Reported in dried Chlorella products.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chlorella|Iron
    presence_status: presence_and_amount_supported
    evidence_source: >-
      Potential of Chlorella as a Dietary Supplement to Promote Human Health
      (2020)
    evidence_material: dried Chlorella products
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7551956/
    source_reference: '#food-source-2'
  - substance: Vitamin B12
    relationship: contains
    description: >-
      Some Chlorella products contain active vitamin B12; content depends on
      cultivation and product.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chlorella|Vitamin B12
    presence_status: product_or_preparation_dependent
    evidence_source: Vitamin B12 sources and microbial interaction (2018)
    evidence_material: dried Chlorella food/supplement products
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC5788147/
    source_reference: '#food-source-3'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Chlorella is a microalga often sold as a powder or tablet. Its nutrient profile varies with the product and processing.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Microalgae protein with validated true B12 in some preparations [[1]](#food-source-1).
- Very high table protein per 100 g; typical use is supplement grams/day.
- Source quality matters for B12 form (cobalamin vs analogues).
- Introduce gradually; GI tolerance varies.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Chlorella contribute plant protein. Pair with complementary protein sources (e.g. grains and legumes) for a balanced essential amino acid profile.

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use the labelled portion for the actual product. Protein, iron and B12 figures from the recorded powder do not apply automatically to other powders or tablets.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Part of functional food strategy

### Sourcing

- Choose quality sources with confirmed B12 content

### Preparation

- Available as powder, tablets, or capsules
- Active vitamin B12 and inactive analogues vary between products. Generic chlorella is unsuitable as a reliable replacement for established vitamin B12 sources [[4]](#food-source-4).

</section>

<FoodRecipes tag="Chlorella" withHeading />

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

[1] Microalgae protein with validated true B12 in some preparations. Watanabe & Takenaka 2002. [Characterization and Bioavailability of Vitamin B12-Compounds from Edible Algae.](/docs/papers/BRAIN-Diet-References#watanabe_characterization_2002)

<span id="food-source-2" />

[2] Cited study (2020). [Potential of Chlorella as a Dietary Supplement to Promote Human Health (2020)](/docs/papers/BRAIN-Diet-References#food_composition_d554e82bb827). Existing evidence source for the material described.

<span id="food-source-3" />

[3] Cited study (2018). [Vitamin B12 sources and microbial interaction (2018)](/docs/papers/BRAIN-Diet-References#food_composition_c033cc5196a3). Existing evidence source for the material described.

<span id="food-source-4" />

[4] Bito et al. (2016). [Characterization and Quantitation of Vitamin B12 Compounds in Various Chlorella Supplements](/docs/papers/BRAIN-Diet-References#bito_chlorella_b12_2016). Findings are specific to the products analysed.
