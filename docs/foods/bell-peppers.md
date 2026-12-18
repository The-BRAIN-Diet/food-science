---
id: bell-peppers
title: Bell Peppers
sidebar_label: Bell Peppers
description: Vitamin C-rich peppers providing carotenoid pigments
tags:
  - Food
  - Bell Peppers
  - Vegan
  - Vegetarian
  - Vitamin C
  - Beta-Carotene
  - Lutein
  - Carotenoid
list_image: /img/foods/bell-peppers/bell-peppers_thumb.webp
nutrition_per_100g:
  fibre_g: 2.1
  folate_ug: 46
  kcal: 26
  linoleic_g: 0.1
  sat_fat_g: 0.059
  beta_carotene_ug: 1624
  vitamin_c_mg: 127.7
  choline_mg: 5.6
  sodium_mg: 4
  vitamin_a_rae_ug: 157
  sugar_g: 4.2
  lutein_zeaxanthin_ug: 51
  carbs_g: 6.03
  vitamin_k_ug: 4.9
  manganese_mg: 0.112
  vitamin_e_mg: 1.58
  vitamin_b5_mg: 0.317
  copper_mg: 0.017
  iron_mg: 0.43
  magnesium_mg: 12
  phosphorus_mg: 26
  protein_g: 0.99
  vitamin_b1_mg: 0.054
  vitamin_b2_mg: 0.085
  calcium_mg: 7
  potassium_mg: 211
  zinc_mg: 0.25
  selenium_ug: 0.1
  vitamin_b3_mg: 0.979
  vitamin_b6_mg: 0.291
  fat_g: 0.3
  pufa_18_3_unresolved_mg: 56
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Peppers, sweet, red, raw'
  fdc_id: 170108
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/bell-peppers/bell-peppers_medium.webp
legacy_list_image: /img/foods/bell-peppers/bell-peppers_thumb.webp
legacy_main_image: /img/foods/bell-peppers/bell-peppers_medium.webp
substance_relationships:
  - substance: Beta-Carotene
    relationship: contains
    description: 'USDA FoodData Central reports beta-carotene in Peppers, sweet, red, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: bell-peppers|Beta-Carotene
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Peppers, sweet, red, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170108/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Peppers, sweet, red, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: bell-peppers|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Peppers, sweet, red, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170108/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Lutein
    relationship: contains
    description: >-
      Sommerburg et al. (1998) identified lutein in studied red pepper fruit. A
      separate amount for this page’s preparation is not established.
    source_url: 'https://www.kinkiagri.or.jp/CropFFF/vegetables/Pdf/zeaxanthin1.pdf'
    evidence_note: >-
      Table 1 separates lutein from zeaxanthin in red pepper; lutein is reported
      as 7 mole% of carotenoids, not mg/100 g food.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: bell-peppers|Lutein
    evidence_source: 'Sommerburg et al. (1998), Table 1'
    evidence_material: Studied red pepper fruit
    presence_status: presence_supported_amount_unavailable
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170108"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.036
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170108/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1495513."
    evidence_material: "Peppers, sweet, red, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170108"
    label: "Serine"
    substance_id: "serine"
    value: 0.05
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170108/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1495516."
    evidence_material: "Peppers, sweet, red, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview hasScience>

Red bell peppers provide vitamin C and carotenoids, while yellow and orange varieties have different pigment profiles. Their crisp texture makes raw peppers useful in mixed meals with pulses or other vegetables.

</FoodOverview>

export const benefitServing = {grams: 75, preparation: 'raw red bell pepper', observations: {
  'Vitamin C': {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: 'mg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Colour and composition.** This table describes raw red peppers. Other colours have different carotenoid profiles.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An illustrative 75 g portion of raw red pepper provides vitamin C.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Pair with iron-rich plant meals to enhance absorption
- Include a little dietary fat with carotenoid-rich peppers; this is mixed-salad evidence, not a bell-pepper-specific trial [[1]](#food-source-1).

### Preparation

- Can be consumed raw or cooked.

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Bell Peppers" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  principalRelationshipIds={["BRS3-FM2-PM6::PM6-DIT-1"]}
  patternContributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "Bell peppers add colourful vegetables with different carotenoid profiles."
    },
    {
      "pattern": "antioxidant-network-support",
      "explanation": "Red bell peppers provide vitamin C alongside foods that supply vitamin E and other antioxidant-network nutrients."
    }
  ]}
  serving={benefitServing}
  summaryBenefits={{
    "BRS3-FM2-PM6::PM6-DIT-1": "Vitamin C helps maintain the body\u2019s antioxidant defences."
  }}
/>

## References
<span id="food-source-1" />

[1] Brown et al. (2004). [Carotenoid bioavailability is higher from salads ingested with full-fat than with fat-reduced salad dressings as measured with electrochemical detection](/docs/papers/BRAIN-Diet-References#brown_carotenoid_2004). Mixed-salad meal evidence for dietary fat increasing carotenoid bioavailability; not a bell-pepper-specific trial.
