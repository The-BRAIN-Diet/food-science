---
id: coconut-oil
title: Coconut Oil
sidebar_label: Coconut Oil
description: "Culinary oil rich in saturated fatty acids, including lauric and caprylic acids."
tags:
  - Caprylic Acid
  - Food
  - Coconut Oil
  - Vegan
  - Vegetarian
list_image: /img/foods/coconut-oil/coconut-oil_thumb.webp
nutrition_per_100g:
  vitamin_k_ug: 0.6
  linoleic_g: 1.676
  ala_mg: 19
  sat_fat_g: 82.475
  caprylic_g: 6.802
  iron_mg: 0.05
  fat_g: 99.06
  vitamin_e_mg: 0.11
  kcal: 892
  calcium_mg: 1
  zinc_mg: 0.02
  choline_mg: 0.3
  caproic_g: 0.477
  capric_g: 5.39
  omega3_mg: 19
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 19
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Oil, coconut'
  fdc_id: 171412
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/coconut-oil/coconut-oil_medium.webp
legacy_list_image: /img/foods/coconut-oil/coconut-oil_thumb.webp
legacy_main_image: /img/foods/coconut-oil/coconut-oil_medium.webp
substance_relationships:
  - substance: Caprylic Acid
    substance_id: caprylic-acid
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA FoodData Central SR Legacy, nutrient 1261 (SFA 8:0); amount in nutrition_per_100g.caprylic_g.
    evidence_material: "Oil, coconut"
    source_url: https://fdc.nal.usda.gov/food-details/171412/nutrients
    chemical_form: Total C8 fatty-acid composition
    material_limitations: Total C8 does not quantify the non-esterified fraction or intact trioctanoin.
    food_delivery_notes: The composition table gives total C8 in this reference food. The assay does not specify how much is already free or present as intact trioctanoin.
  - substance: Octanoate
    substance_id: octanoate
    relationship: dietary-precursor
    input: Total C8 in coconut oil
    process: Digestion releases esterified C8 fatty acid, represented as octanoate at physiological pH.
    evidence_status: supported
    evidence_source: USDA SR Legacy reports total C8 fatty acid in coconut oil.
    source_url: https://fdc.nal.usda.gov/food-details/171412/nutrients
    material_limitations: This upstream relationship does not quantify non-esterified octanoate or intact trioctanoin in the food.
  - substance: MCT
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: unresolved
    recovery_audit: coconut-oil|MCT
    presence_status: identity_or_presence_genuinely_unresolved
    internal_review_reason: >-
      Coconut oil has mixed-chain triglycerides and is a manufacturing source of
      commercial C8/C10 MCT oil. Medium-chain fatty-acid fractions alone do not
      establish the canonical C8/C10 triglyceride mixture; rescope as
      manufacturing source, not equivalent product.
substance_review_candidates:
  - Capric Triglyceride
  - Caproic Triglyceride
  - Caprylic Triglyceride
  - MCT
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Coconut oil is a culinary fat rich in saturated fatty acids, including lauric and caprylic acids. The composition panel reports total fatty acids in the oil.

</FoodOverview>

<FoodPageLeadSections>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 5 g portion provides about 4.1 g saturated fat. Use a small amount where its flavour suits the dish, and consider unsaturated oils for other uses.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Used in baking and other cooking.
- Coconut oil and commercial MCT oil have different compositions.

</section>

<FoodRecipes tag="Coconut Oil" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
/>

## References

<span id="food-source-1" />

[1] Saturated fat intake should remain within dietary upper limits. Li & Hruby 2015. [Saturated Fats Compared With Unsaturated Fats and Sources of Carbohydrates in Relation to Risk of Coronary Heart Disease](/docs/papers/BRAIN-Diet-References#li_saturated_2015)

<span id="food-source-2" />

[2] Not a preferred default cooking fat vs olive/avocado oils for cardiometabolic patterns. Schwingshackl & Hoffmann 2014. [Monounsaturated fatty acids, olive oil and health status: a systematic review and meta-analysis of cohort studies](/docs/papers/BRAIN-Diet-References#schwingshackl_monounsaturated_2014)
