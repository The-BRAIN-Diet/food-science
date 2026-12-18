---
id: kombucha
title: Kombucha
sidebar_label: Kombucha
description: "Fermented tea drink with product-dependent residual sugar and organic acids."
tags:
  - Food
  - Kombucha
  - Vegan
  - Vegetarian
list_image: /img/foods/kombucha/kombucha_thumb.webp
nutrition_per_100g:
  fat_g: 0
  carbs_g: 3.01
  kcal: 17
  protein_g: 1.13
nutrition_source:
  database: USDA FoodData Central
  food_name: KOMBUCHA
  fdc_id: 516534
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
main_image: /img/foods/kombucha/kombucha_medium.webp
legacy_list_image: /img/foods/kombucha/kombucha_thumb.webp
legacy_main_image: /img/foods/kombucha/kombucha_medium.webp
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';


<FoodOverview hasScience>

Kombucha is a tangy drink made by fermenting sweetened tea. Residual sugar, acidity and alcohol can vary with the product and fermentation.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Product differences.** A bottled product’s nutrition label is more informative than a generic composition panel for residual sugars. Fermentation alone does not establish a probiotic effect.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A small glass, around 150 ml, is an illustrative serving. Check the label for residual sugar and alcohol.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

Use the label to compare plain and flavoured products and follow storage instructions.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Kombucha" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "fermented-foods--provisional",
    "explanation": "Kombucha adds a fermented tea beverage to the pattern. Fermentation conditions and subsequent processing affect the product."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Kombucha fermentation produces organic acids and polyphenols in a tea-based matrix. Checa-Ros et al. 2021. [Current Evidence on the Role of the Gut Microbiome in ADHD Pathophysiology and Therapeutic Implications](/docs/papers/BRAIN-Diet-References#checa-ros_current_2021)

<span id="food-source-2" />

[2] Tea polyphenols combined with fermentation metabolites may influence gut microbiota composition. Yeo et al. 2023. [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023)
