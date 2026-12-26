---
id: fermented-vegetables
title: Fermented Vegetables
sidebar_label: Fermented Vegetables
description: Vegetables fermented with varied ingredients and processing methods.
tags:
  - Food
  - Vegan
  - Vegetarian
list_image: /img/foods/fermented-vegetables/fermented-vegetables_thumb.webp
nutrition_per_100g: {}
main_image: /img/foods/fermented-vegetables/fermented-vegetables_medium.webp
legacy_list_image: /img/foods/fermented-vegetables/fermented-vegetables_thumb.webp
legacy_main_image: /img/foods/fermented-vegetables/fermented-vegetables_medium.webp
nutrition_unavailable: true
composition_status: withdrawn
eaa_profile_applicable: false
composition_withdrawn:
  withdrawn_record: 'FDC 174280, Tofu, salted and fermented (fuyu)'
  identity_failure: 'product: fermented tofu is not fermented vegetables'
  reason: The composition record does not identify the named food and preparation.
  queue: system/specialist-composition-review-queue.md
substance_relationships: []
food_page_layout: integrated
---

import {FoodOverview, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Fermented vegetables, such as sauerkraut and kimchi, vary by ingredients, microbes and processing. The results for one recipe or product cannot describe every fermented vegetable.

</FoodOverview>

<FoodPageLeadSections>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Try 30 g as a condiment-sized side. Check salt and follow the product’s storage instructions. The consolidated page has no active quantitative panel.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Serve alongside grains or pulses. Follow a tested recipe for home fermentation.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Fermented Vegetables" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  patternContributions={[
  {"pattern": "plant-diversity", "explanation": "Fermented vegetables add the plant fibre of the vegetables themselves alongside whole grains, pulses and fresh vegetables. The mix depends on the product."},
  {
    "pattern": "fermented-foods",
    "explanation": "Adds fermented vegetable variety. Products differ in processing and whether live microorganisms remain."
  }
]}
/>

## References

<span id="food-source-1" />

[1] LeBlanc et al. (2011). [B-Group vitamin production by lactic acid bacteria - current knowledge and potential applications: Vitamin production by LAB](/docs/papers/BRAIN-Diet-References#leblanc_b-group_2011). Review of B-vitamin production by lactic acid bacteria. The finding is strain- and process-dependent.
