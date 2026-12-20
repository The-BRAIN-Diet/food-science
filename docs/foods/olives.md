---
id: olives
title: Olives
sidebar_label: Olives
description: MUFA source with polyphenols
tags:
  - Food
  - Olives
  - Vegan
  - Vegetarian
  - Polyphenol
list_image: /img/foods/olives/olives_thumb.webp
nutrition_per_100g:
  sodium_mg: 735
  lutein_zeaxanthin_ug: 510
  vitamin_e_mg: 1.65
  vitamin_k_ug: 1.4
  choline_mg: 10.3
  calcium_mg: 88
  potassium_mg: 8
  zinc_mg: 0.22
  vitamin_b3_mg: 0.037
  vitamin_b5_mg: 0.015
  vitamin_b6_mg: 0.009
  protein_g: 0.84
  magnesium_mg: 4
  phosphorus_mg: 3
  copper_mg: 0.251
  manganese_mg: 0.02
  vitamin_c_mg: 0.9
  vitamin_b1_mg: 0.003
  sat_fat_g: 2.279
  vitamin_a_rae_ug: 17
  beta_carotene_ug: 198
  fibre_g: 1.6
  iron_mg: 6.28
  fat_g: 10.9
  carbs_g: 6.04
  kcal: 116
  linoleic_g: 0.629
  selenium_ug: 0.9
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Olives, ripe, canned (small-extra large)'
  fdc_id: 169094
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/olives/olives_medium.webp
legacy_list_image: /img/foods/olives/olives_thumb.webp
legacy_main_image: /img/foods/olives/olives_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_169094"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.067
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169094/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1412721."
    evidence_material: "Olives, ripe, canned (small-extra large)"
    preparation_state: "canned"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169094"
    label: "Serine"
    substance_id: "serine"
    value: 0.031
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169094/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1412724."
    evidence_material: "Olives, ripe, canned (small-extra large)"
    preparation_state: "canned"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
---

import {FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, FoodPatternSummary} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Whole olives supply oleic acid together with fibre retained in the fruit. The fibre is part of the whole-food matrix, while extracted olive oil supplies mainly fat. Curing can change the phenolic profile, and brined olives can add substantial salt. This makes the preparation and portion useful guides when comparing products.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Compare the salt on labels for ready-to-eat olives. Whole olives, brined products and extracted oil have separate composition records.

</section>

<FoodRecipes tag="Olives" withHeading />

<FoodBenefitSummarySlot />

<FoodPatternSummary contributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Whole olives add an olive-fruit matrix alongside vegetables and pulses. Brined olives can add substantial salt."
  }
]} />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

<span id="food-source-1" />

[1] Schwingshackl et al. (2017). [Olive oil in the prevention and management of type 2 diabetes mellitus: a systematic review and meta-analysis of cohort studies and intervention trials](/docs/papers/BRAIN-Diet-References#schwingshackl_olive_2017). Reviews olive oil exposure and type 2 diabetes outcomes; it does not establish effects of eating table olives.


<span id="food-source-2" />

[2] Camuesco et al. (2006). [Intestinal anti-inflammatory activity of combined quercitrin and dietary olive oil supplemented with fish oil, rich in EPA and DHA (n-3) polyunsaturated fatty acids, in rats with DSS-induced colitis](/docs/papers/BRAIN-Diet-References#camuesco_intestinal_2006). Tests a combined dietary intervention in a rat colitis model; it does not isolate a whole table olive effect.
