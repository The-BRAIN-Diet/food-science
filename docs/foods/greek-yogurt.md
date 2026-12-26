---
id: greek-yogurt
title: Greek Yogurt
sidebar_label: Greek Yogurt
description: "Thick fermented dairy providing milk protein and calcium. Live cultures vary by product."
tags:
  - Food
  - Greek Yogurt
  - Vegetarian
  - Calcium
  - Zinc
  - Magnesium
  - Potassium
list_image: /img/foods/yogurt/yogurt_thumb.webp
protein_profile_note: Complete essential amino acid profile.
nutrition_per_100g:
  protein_g: 9
  magnesium_mg: 11
  phosphorus_mg: 135
  sodium_mg: 35
  copper_mg: 0.017
  manganese_mg: 0.009
  vitamin_a_rae_ug: 2
  beta_carotene_ug: 7
  vitamin_b1_mg: 0.023
  vitamin_b2_mg: 0.278
  folate_ug: 5
  vitamin_b12_ug: 0.75
  sugar_g: 4
  calcium_mg: 100
  potassium_mg: 141
  zinc_mg: 0.52
  selenium_ug: 9.7
  vitamin_e_mg: 0.01
  vitamin_b3_mg: 0.208
  vitamin_b5_mg: 0.331
  vitamin_b6_mg: 0.063
  choline_mg: 15.1
  fat_g: 5
  caproic_g: 0.051
  capric_g: 0.264
  linoleic_g: 0.209
  carbs_g: 3.98
  kcal: 97
  ala_mg: 23
  dha_mg: 4
  sat_fat_g: 2.395
  caprylic_g: 0.086
  omega3_mg: 27
omega3_components:
  - nutrient: dha_mg
    identity: '22:6 n-3 (DHA)'
    amount_mg: 4
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 23
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Yogurt, Greek, plain, whole milk'
  fdc_id: 171304
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/yogurt/yogurt_medium.webp
legacy_list_image: /img/foods/yogurt/yogurt_thumb.webp
legacy_main_image: /img/foods/yogurt/yogurt_medium.webp
substance_relationships:
  - substance: Calcium
    relationship: contains
    description: 'USDA FoodData Central reports calcium in Yogurt, Greek, plain, whole milk.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: greek-yogurt|Calcium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Yogurt, Greek, plain, whole milk'
    source_url: 'https://fdc.nal.usda.gov/food-details/171304/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Magnesium
    relationship: contains
    description: >-
      USDA FoodData Central reports magnesium in Yogurt, Greek, plain, whole
      milk.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: greek-yogurt|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Yogurt, Greek, plain, whole milk'
    source_url: 'https://fdc.nal.usda.gov/food-details/171304/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Potassium
    relationship: contains
    description: >-
      USDA FoodData Central reports potassium in Yogurt, Greek, plain, whole
      milk.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: greek-yogurt|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Yogurt, Greek, plain, whole milk'
    source_url: 'https://fdc.nal.usda.gov/food-details/171304/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Zinc
    relationship: contains
    description: 'USDA FoodData Central reports zinc in Yogurt, Greek, plain, whole milk.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: greek-yogurt|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Yogurt, Greek, plain, whole milk'
    source_url: 'https://fdc.nal.usda.gov/food-details/171304/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodAminoAcidProfile, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 150, preparation: "plain Greek yoghurt", observations: {
}}

<FoodOverview>

Plain Greek yoghurt combines fermented milk with a thick texture and relatively concentrated protein. The reference product provides protein, calcium and vitamin B12. Live cultures depend on the product.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Milk protein and calcium.** The plain reference product provides 9 g of protein and 100 mg of calcium per 100 g.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3" />

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 150 g bowl of the plain reference yoghurt provides about 13.5 g of protein, 150 mg of calcium (16% of the EFSA population reference intake for adults aged 25 and over), 1.13 µg of vitamin B12 and 0.42 mg of riboflavin. Choose unsweetened yoghurt when you want to control added sugar.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

Check the label for added sugars and whether the product contains live cultures.

### Serving suggestions

Try it with fruit, oats and nuts.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Greek Yogurt" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "protein-diversity",
    "explanation": "Greek yoghurt supplies milk protein as an option alongside pulses, nuts, eggs and fish."
  },
  {
    "pattern": "fermented-foods",
    "explanation": "Yoghurt adds a fermented dairy food alongside other fermented foods. Check the product for live cultures.",
    "qualification": "Food classification applies to cultured yoghurt. Live cultures depend on the product and processing."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Fermentation goes further: lactic acid bacteria acidify the medium, activating microbial and endogenous phytases, while also increasing B-vitamin levels. LeBlanc & Laiño 2011. [B-Group vitamin production by lactic acid bacteria - current knowledge and potential applications: Vitamin production by LAB](/docs/papers/BRAIN-Diet-References#leblanc_b-group_2011)
