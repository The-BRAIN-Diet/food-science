---
id: maitake-mushroom
title: Maitake Mushroom
sidebar_label: Maitake Mushroom
description: "Maitake mushroom containing beta-glucans and niacin."
tags:
  - Food
  - Maitake Mushroom
  - Vegan
  - Vegetarian
  - Vitamin B3
  - Beta-Glucans
list_image: /img/foods/maitake-mushroom/maitake-mushroom_thumb.webp
nutrition_per_100g:
  vitamin_b5_mg: 0.27
  linoleic_g: 0.09
  sugar_g: 2.07
  zinc_mg: 0.75
  vitamin_e_mg: 0.01
  sat_fat_g: 0.03
  magnesium_mg: 10
  phosphorus_mg: 74
  manganese_mg: 0.059
  folate_ug: 21
  choline_mg: 51.1
  protein_g: 1.94
  fibre_g: 2.7
  iron_mg: 0.3
  sodium_mg: 1
  copper_mg: 0.252
  vitamin_b1_mg: 0.146
  vitamin_b2_mg: 0.242
  vitamin_b3_mg: 6.585
  selenium_ug: 2.2
  fat_g: 0.19
  calcium_mg: 1
  potassium_mg: 204
  vitamin_b6_mg: 0.056
  vitamin_d_ug: 28.1
  carbs_g: 6.97
  kcal: 31
nutrition_source:
  database: USDA FoodData Central
  food_name: Mushrooms, maitake, raw
  fdc_id: 169403
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/maitake-mushroom/maitake-mushroom_medium.webp
legacy_list_image: /img/foods/maitake-mushroom/maitake-mushroom_thumb.webp
legacy_main_image: /img/foods/maitake-mushroom/maitake-mushroom_medium.webp
nutrition_supplementary_sources:
  - key: beta_glucans_qual
    label: Beta-Glucans
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Sari et al. (2017), discussion of Grifola frondosa. Discussion
      specifically identifies beta-glucans in Grifola frondosa; not included as
      a new measured species value.
    public_note: Reported in Grifola frondosa mushroom.
    source_group: maitake-glucans
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    notes: Grifola frondosa mushroom
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Vitamin B3
    relationship: contains
    description: USDA FoodData Central reports vitamin B3 in Mushrooms, maitake, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: maitake-mushroom|Vitamin B3
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mushrooms, maitake, raw
    source_url: https://fdc.nal.usda.gov/food-details/169403/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Beta-Glucans
    relationship: contains
    description: Reported in Grifola frondosa mushroom.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: maitake-mushroom|Beta-Glucans
    presence_status: presence_supported_amount_unavailable
    evidence_source: Sari et al. (2017), discussion of Grifola frondosa
    evidence_material: Grifola frondosa mushroom
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    source_reference: '#food-source-3'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Maitake stands out for its vitamin D content. The USDA reference for raw maitake lists 28.1 µg per 100 g. Vitamin D helps the body absorb calcium for bone maintenance. Maitake also contains niacin, which cells use to make a coenzyme involved in obtaining energy from food. Vitamin D content can vary with light exposure and growing conditions.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Food Preservation

- Refrigerate fresh maitake.

### Preparation

- Sauté or roast, or add to soups and stews. The dried food and concentrated extracts have different composition bases.

</section>

<FoodRecipes tag="Maitake Mushroom" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

<span id="food-source-1" />

[1] Review of mushroom vitamin D provision and variability. Starck et al. 2024. [Mushrooms: a food-based solution to vitamin D deficiency to include in dietary guidelines](/docs/papers/BRAIN-Diet-References#starck_mushrooms_2024)


<span id="food-source-2" />

[2] Tested a yeast beta-glucan and multivitamin supplement in a specified clinical population. Lacasa et al. 2023. [Yeast Beta-Glucan Supplementation with Multivitamins Attenuates Cognitive Impairments in Individuals with Myalgic Encephalomyelitis/Chronic Fatigue Syndrome: A Randomized, Double-Blind, Placebo-Controlled Trial](/docs/papers/BRAIN-Diet-References#lacasa_yeast_2023)

<span id="food-source-3" />

[3] Sari et al. (2017). [Sari et al. (2017), Food Chemistry 216:45–51](/docs/papers/BRAIN-Diet-References#food_composition_6047947d4ba6). Compares beta-glucan measurements in edible mushrooms. Species and analytical method affect the result.

<span id="food-source-4" />

[4] USDA Agricultural Research Service (2018). [Mushrooms, maitake, raw](/docs/papers/BRAIN-Diet-References#usda_sr_food_169403). Raw composition reference for the vitamin D and niacin figures.
