---
id: brazil-nuts
title: Brazil Nuts
sidebar_label: Brazil Nuts
description: Dried unblanched nuts with a high USDA selenium value
tags:
  - Food
  - Brazil Nuts
  - Vegan
  - Vegetarian
  - Selenium
list_image: /img/foods/brazil-nuts/brazil-nuts_thumb.webp
main_image: /img/foods/brazil-nuts/brazil-nuts_medium.webp
legacy_list_image: /img/icons/ingredients.svg
legacy_main_image: /img/icons/ingredients.svg
nutrition_per_100g:
  kcal: 659
  protein_g: 14.32
  fat_g: 67.1
  sat_fat_g: 16.134
  carbs_g: 11.74
  sugar_g: 2.33
  fibre_g: 7.5
  calcium_mg: 160
  iron_mg: 2.43
  magnesium_mg: 376
  phosphorus_mg: 725
  potassium_mg: 659
  sodium_mg: 3
  zinc_mg: 4.06
  copper_mg: 1.743
  manganese_mg: 1.223
  selenium_ug: 1917
  vitamin_c_mg: 0.7
  vitamin_b1_mg: 0.617
  vitamin_b2_mg: 0.035
  vitamin_b3_mg: 0.295
  vitamin_b5_mg: 0.184
  vitamin_b6_mg: 0.101
  folate_ug: 22
  choline_mg: 28.8
  vitamin_e_mg: 5.65
nutrition_source:
  database: USDA FoodData Central
  food_name: Nuts, brazilnuts, dried, unblanched
  fdc_id: 170569
  retrieval_method: SR Legacy
  basis: per 100 g edible portion
  last_checked: '2026-11-12'
substance_relationships:
  - substance: Selenium
    relationship: contains
    description: >-
      USDA FoodData Central reports 1917 µg selenium per 100 g in Nuts,
      brazilnuts, dried, unblanched. The same record’s 1 oz (28.35 g) portion
      is 543 µg.
    evidence_status: supported
    evidence_source: USDA SR Legacy
    evidence_material: Nuts, brazilnuts, dried, unblanched
    preparation_state: dried, unblanched
    source_url: https://fdc.nal.usda.gov/food-details/170569/nutrients
    presence_status: presence_and_amount_supported
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170569"
    label: "Arginine"
    substance_id: "arginine"
    value: 2.14
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170569/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1534121."
    evidence_material: "Nuts, brazilnuts, dried, unblanched"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170569"
    label: "Serine"
    substance_id: "serine"
    value: 0.676
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170569/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1534124."
    evidence_material: "Nuts, brazilnuts, dried, unblanched"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
safety_priority: true
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview hasScience>

Brazil nuts are seeds of *Bertholletia excelsa* and a concentrated source of selenium. The amount can vary considerably, making serving size and frequency particularly important [[1]](#food-source-1) [[2]](#food-source-2).

</FoodOverview>

export const benefitServing = {grams: 5, preparation: 'Brazil nut, illustrative edible weight', observations: {
  Selenium: {value: frontMatter.nutrition_per_100g.selenium_ug, unit: 'µg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Selenium concentration.** The USDA dried, unblanched sample provides the table value. Individual nuts and batches vary [[1]](#food-source-1) [[2]](#food-source-2).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** One Brazil nut (about 5 g) provides an estimated 96 µg of selenium. This is 137% of EFSA’s adult adequate intake (70 µg/day) and 38% of its adult tolerable upper intake level (255 µg/day) [[1]](#food-source-1) [[2]](#food-source-2). A single nut eaten occasionally can make a substantial contribution. Selenium content varies widely, so account for other foods and supplements and avoid handful-sized portions.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use dried nuts in small portions.
- This page records the dried, unblanched USDA food. It is not a butter, flour or extract.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Brazil Nuts" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  summaryBenefits={{"BRS3-FM2-PM4::PM4-DIT-1": "Selenium helps antioxidant enzymes break down peroxides. The amount varies considerably between nuts."}}
  principalRelationshipIds={["BRS3-FM2-PM4::PM4-DIT-1"]}
  patternContributions={[
    {
      "pattern": "antioxidant-network-support",
      "explanation": "Brazil nuts add selenium alongside foods supplying vitamin C and vitamin E.",
      "qualification": "Selenium concentrations vary. See the guidance above for portion and frequency considerations."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] USDA Agricultural Research Service (2019). [Nuts, brazilnuts, dried, unblanched](/docs/papers/BRAIN-Diet-References#usda_brazil_nuts_170569). FoodData Central SR Legacy record, FDC 170569. Selenium is 1917 µg per 100 g, and 543 µg in the 1 oz (28.35 g) portion.

<span id="food-source-2" />

[2] EFSA (2023). [Tolerable upper intake level for selenium](/docs/papers/BRAIN-Diet-References#efsa_selenium_ul_2023). Sets the adult upper level for habitual total selenium intake.
