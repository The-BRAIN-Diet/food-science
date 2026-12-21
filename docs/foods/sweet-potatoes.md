---
id: sweet-potatoes
title: Sweet Potatoes
sidebar_label: Sweet Potatoes
description: 'Root vegetable rich in beta-carotene, fibre, and potassium'
food_page_layout: integrated
tags:
  - Food
  - Sweet Potatoes
  - Vegan
  - Vegetarian
  - Beta-Carotene
  - Potassium
  - Vitamin C
list_image: /img/foods/sweet-potatoes/sweet-potatoes_thumb.webp
nutrition_per_100g:
  fibre_g: 3
  vitamin_a_rae_ug: 709
  sat_fat_g: 0.018
  sugar_g: 4.18
  carbs_g: 20.12
  kcal: 86
  choline_mg: 12.3
  linoleic_g: 0.013
  vitamin_c_mg: 2.4
  beta_carotene_ug: 8509
  sodium_mg: 55
  folate_ug: 11
  selenium_ug: 0.6
  fat_g: 0.05
  calcium_mg: 30
  potassium_mg: 337
  zinc_mg: 0.3
  vitamin_e_mg: 0.26
  vitamin_b3_mg: 0.557
  vitamin_b5_mg: 0.8
  vitamin_b6_mg: 0.209
  vitamin_k_ug: 1.8
  iron_mg: 0.61
  magnesium_mg: 25
  phosphorus_mg: 47
  copper_mg: 0.151
  manganese_mg: 0.258
  vitamin_b1_mg: 0.078
  vitamin_b2_mg: 0.061
  protein_g: 1.57
  pufa_18_3_unresolved_mg: 1
nutrition_source:
  database: USDA FoodData Central
  food_name: >-
    Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution
    Program)
  fdc_id: 168482
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: beta_carotene_ug
    label: Beta-carotene
    substance_id: beta-carotene
    value: 8509
    unit: µg
    basis: per 100 g edible portion
    preparation_state: raw
    evidence_material: Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)
    evidence_status: supported
    source_reference: '#food-source-3'
    source_url: https://fdc.nal.usda.gov/food-details/168482/nutrients
    source_note: USDA SR Legacy food-nutrient row 1364177. This is the same beta-carotene observation as the main raw panel.
    public_note: Same observation as the USDA raw nutrient panel; cultivar and storage affect amounts.
    source_group: USDA SR Legacy April 2018
  - key: "arginine_usda_168482"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.055
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/168482/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1364150."
    evidence_material: "Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_168482"
    label: "Serine"
    substance_id: "serine"
    value: 0.088
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/168482/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1364153."
    evidence_material: "Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
main_image: /img/foods/sweet-potatoes/sweet-potatoes_medium.webp
legacy_list_image: /img/foods/sweet-potatoes/sweet-potatoes_thumb.webp
legacy_main_image: /img/foods/sweet-potatoes/sweet-potatoes_medium.webp
substance_relationships:
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Beta-carotene
    process: 'Cleavage to retinal, then oxidation to retinoic acid'
    description: >-
      Raw sweet potato records 8,509 µg beta-carotene and 709 µg RAE vitamin A
      per 100 g. The dominant precursor is beta-carotene. The food is not
      recorded as containing retinoic acid.
    citation_keys:
      - harrison_vitamin_a_absorption_2012
      - duester_retinoic_acid_2008
  - substance: Potassium
    relationship: contains
    description: >-
      USDA FoodData Central reports potassium in Sweet potato, raw, unprepared
      (Includes foods for USDA's Food Distribution Program).
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: sweet-potatoes|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: >-
      Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution
      Program)
    source_url: 'https://fdc.nal.usda.gov/food-details/168482/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin C in Sweet potato, raw, unprepared
      (Includes foods for USDA's Food Distribution Program).
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: sweet-potatoes|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: >-
      Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution
      Program)
    source_url: 'https://fdc.nal.usda.gov/food-details/168482/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Orange-fleshed sweet potatoes provide beta-carotene, the pigment the body can convert into vitamin A. Vitamin A helps the eyes adapt to dim light and helps maintain the tissues that line the body. The USDA panel records the nutrient composition of raw sweet potato [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 150, preparation: 'cooked sweet potatoes', portionSource: {kind: 'illustrative'}, observations: {}}

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Try an illustrative 150 g cooked portion alongside pulses or another protein source. The raw USDA panel cannot give a reliable nutrient total for that cooked portion [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Roast wedges or steam and mash the flesh.

### Synergies

- Serve with a little olive oil, nuts or seeds. Adding fat increased carotenoid absorption in a mixed-salad study [[2]](#food-source-2).

</section>

<FoodRecipes tag="Sweet Potatoes" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={[]}
  patternContributions={[{"pattern": "plant-diversity", "explanation": "Sweet potato adds a starchy root alongside the different fibres and plant foods in pulses, whole grains and greens."}]}
>

**Carotenoid evidence.** The USDA raw panel reports beta-carotene and vitamin A activity as separate measures with different units [[3]](#food-source-3). The review of lutein and zeaxanthin provides context on those particular pigments [[1]](#food-source-1). The salad dressing study tested mixed salads rather than a sweet potato serving [[2]](#food-source-2).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Johnson (2014). [Role of lutein and zeaxanthin in visual and cognitive function throughout the lifespan](/docs/papers/BRAIN-Diet-References#johnson_role_2014). A review of lutein and zeaxanthin.

<span id="food-source-2" />

[2] Brown et al. (2004). [Carotenoid bioavailability is higher from salads ingested with full-fat than with fat-reduced salad dressings](/docs/papers/BRAIN-Diet-References#brown_carotenoid_2004). A human study of salad dressings.

<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Sweet potato, raw, unprepared](/docs/papers/BRAIN-Diet-References#usda_root_168482). Raw edible-portion nutrient panel.
