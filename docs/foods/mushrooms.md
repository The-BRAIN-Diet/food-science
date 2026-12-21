---
id: mushrooms
title: White/Button Mushroom
sidebar_label: White/Button Mushroom
description: Cultivated mushrooms providing niacin, riboflavin and selenium.
tags:
  - Food
  - Vegan
  - Vegetarian
  - Vitamin B3
  - Vitamin D
  - Selenium
list_image: /img/foods/mushrooms/mushrooms_thumb.webp
nutrition_per_100g:
  sugar_g: 1.98
  linoleic_g: 0.16
  sat_fat_g: 0.05
  vitamin_b12_ug: 0.04
  fibre_g: 1
  fat_g: 0.34
  calcium_mg: 3
  potassium_mg: 318
  zinc_mg: 0.52
  selenium_ug: 9.3
  vitamin_e_mg: 0.01
  vitamin_b3_mg: 3.607
  vitamin_b5_mg: 1.497
  vitamin_b6_mg: 0.104
  vitamin_c_mg: 2.1
  vitamin_b1_mg: 0.081
  vitamin_b2_mg: 0.402
  iron_mg: 0.5
  magnesium_mg: 9
  phosphorus_mg: 86
  sodium_mg: 5
  copper_mg: 0.318
  manganese_mg: 0.047
  protein_g: 3.09
  folate_ug: 17
  vitamin_d_ug: 0.2
  carbs_g: 3.26
  kcal: 22
  choline_mg: 17.3
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Mushrooms, white, raw'
  fdc_id: 169251
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/mushrooms/mushrooms_medium.webp
legacy_list_image: /img/foods/mushrooms/mushrooms_thumb.webp
legacy_main_image: /img/foods/mushrooms/mushrooms_medium.webp
nutrition_supplementary_sources:
  - key: selenium_cooked_usda_169252
    label: "Selenium (boiled white mushrooms)"
    substance_id: selenium
    value: 11.9
    unit: "µg"
    basis: per 100 g edible portion
    evidence_material: "Mushrooms, white, cooked, boiled, drained, without salt"
    preparation_state: cooked
    nutrition_source:
      database: USDA FoodData Central
      fdc_id: 169252
      food_name: "Mushrooms, white, cooked, boiled, drained, without salt"
    source_url: https://fdc.nal.usda.gov/food-details/169252/nutrients
    source_reference: "#food-source-3"
    source_note: "USDA SR Legacy (April 2018), food-nutrient row 1427548."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    verified: true
    rank_eligible: false
    exclude_from_recipe_sum: true
    unranked_reason: "Separate boiled-mushroom observation for the illustrative cooked portion."
substance_relationships:
  - substance: Selenium
    relationship: contains
    description: 'USDA FoodData Central reports selenium in Mushrooms, white, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: mushrooms|Selenium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Mushrooms, white, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169251/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin B3
    relationship: contains
    description: 'USDA FoodData Central reports vitamin B3 in Mushrooms, white, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: mushrooms|Vitamin B3
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Mushrooms, white, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169251/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin D
    relationship: contains
    description: 'USDA FoodData Central reports vitamin D in Mushrooms, white, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: mushrooms|Vitamin D
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Mushrooms, white, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169251/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {BiologicalContributions, FoodBenefitSummarySlot, FoodKeyNutritionalHighlights, FoodNutrition, FoodOverview, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

White button mushrooms provide niacin and riboflavin, two B vitamins that help cells release energy from food. They also supply selenium, which the body uses in enzymes that protect cells from oxidative damage [[2]](#food-source-2) [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 75, preparation: 'boiled white mushrooms, drained, without salt', portionSource: {kind: 'illustrative'}, observations: {
  Selenium: frontMatter.nutrition_supplementary_sources.find(record => record.key === 'selenium_cooked_usda_169252'),
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Vitamin D depends on UV exposure.** The USDA reference for ordinary raw white mushrooms contains little vitamin D. UV-treated mushrooms are a distinct source and should be identified from the product label [[1]](#food-source-1) [[2]](#food-source-2).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Around 75 g of boiled, drained mushrooms is a practical side portion. In the matched USDA record it provides about 8.9 µg of selenium, or 13% of the EFSA adult adequate intake [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- **Market names.** White button, cremini, chestnut and portobello are common forms of *Agaricus bisporus*. Cap colour and maturity distinguish the market forms. The quantitative panels on this page refer specifically to white mushrooms.

### Preparation

- Sauté sliced button mushrooms or grill larger portobello caps. Use the named cooking method when interpreting the boiled composition record.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Mushrooms" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  principalRelationshipIds={['BRS3-FM2-PM4::PM4-DIT-1']}
  consolidateByPm
  supportingPms={{
    'BRS3-FM2-PM4::PM4-DIT-1': ['BRS3-FM2-PM5', 'BRS3-FM2-PM6'],
  }}
  summaryBenefits={{
    'BRS3-FM2-PM4::PM4-DIT-1': 'Selenium helps antioxidant enzymes clear peroxides, which can damage cell components if they accumulate.',
  }}
  patternContributions={[
    {
      "pattern": "mitochondrial-nutrient-complementarity",
      "explanation": "White mushrooms add niacin and riboflavin alongside foods supplying minerals and other nutrients needed for cellular energy production."
    },
  ]}
/>

## References

<span id="food-source-1" />

[1] Starck & Cassettari (2024). [Mushrooms: a food-based solution to vitamin D deficiency to include in dietary guidelines](/docs/papers/BRAIN-Diet-References#starck_mushrooms_2024). Discusses UV-exposed mushrooms as a source of vitamin D and variation with preparation and storage.

<span id="food-source-2" />

[2] USDA Agricultural Research Service (2018). [Mushrooms, white, raw](/docs/papers/BRAIN-Diet-References#usda_sr_food_169251). The primary composition panel is for the raw edible portion.

<span id="food-source-3" />

[3] USDA Agricultural Research Service (2018). [Mushrooms, white, cooked, boiled, drained, without salt](/docs/papers/BRAIN-Diet-References#usda_sr_food_169252). The separate cooked record is the basis for the illustrative selenium portion.
