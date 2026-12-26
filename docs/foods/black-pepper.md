---
id: black-pepper
title: Black Pepper
sidebar_label: Black Pepper
description: Culinary pepper whose piperine characterises the spice
tags:
  - Food
  - Black Pepper
  - Vegan
  - Vegetarian
list_image: /img/foods/black-pepper/black-pepper_thumb.webp
nutrition_per_100g:
  kcal: 251
  protein_g: 10.39
  fat_g: 3.26
  sat_fat_g: 1.392
  carbs_g: 63.95
  sugar_g: 0.64
  fibre_g: 25.3
  calcium_mg: 443
  iron_mg: 9.71
  magnesium_mg: 171
  potassium_mg: 1329
  zinc_mg: 1.19
  copper_mg: 1.33
  selenium_ug: 4.9
  vitamin_b6_mg: 0.291
  folate_ug: 17
  choline_mg: 11.3
  ala_mg: 152
  omega3_mg: 152
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 152
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Spices, pepper, black'
  fdc_id: 170931
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-25'
main_image: /img/foods/black-pepper/black-pepper_medium.webp
legacy_list_image: /img/foods/black-pepper/black-pepper_thumb.webp
legacy_main_image: /img/foods/black-pepper/black-pepper_medium.webp
nutrition_supplementary_sources:
  - key: piperine_qual
    label: Piperine
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Black pepper (Piper nigrum) is the culinary source of piperine. A
      comparable piperine quantity is not established here (Shoba et al. 1998).
    public_note: >-
      Shoba et al. 1998 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Shoba et al. 1998 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
  - key: "arginine_usda_170931"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.308
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170931/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1566597."
    evidence_material: "Spices, pepper, black"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170931"
    label: "Serine"
    substance_id: "serine"
    value: 0.409
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170931/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1566600."
    evidence_material: "Spices, pepper, black"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_02030"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 1.2
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    source_note: "USDA Choline Release 2, NDB 02030, reports 1.2 mg of choline moiety in phosphatidylcholine per 100 g food (N = 2, confidence code B)."
    evidence_material: "Spices, pepper, black"
    preparation_state: "as described by USDA"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 02030, reports 1.2 mg of choline moiety in phosphatidylcholine per 100 g food (N = 2, confidence code B)."
    evidence_material: "Spices, pepper, black"
    preparation_state: "as described by USDA"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    requires_supplementary_key: "pc_choline_moiety_usda_02030"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Black pepper is a seasoning whose pungency comes in part from piperine. Ordinary culinary amounts differ from the defined doses of isolated piperine used in human research [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Piperine.** The amount used in the isolated-constituent study cannot be inferred from a pinch of pepper [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use a pinch to season a dish. Concentrated piperine preparations used in research are a different exposure from culinary amounts of pepper.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Black pepper and turmeric are often used together, but the cited piperine study tested a defined constituent dose rather than an ordinary culinary pairing [[1]](#food-source-1).

### Preparation

- Use in culinary amounts; grind peppercorns shortly before serving.

</section>

## Recipes

<FoodRecipes tag="Black Pepper" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
/>

## References
<span id="food-source-1" />

[1] Shoba et al. (1998). [Influence of Piperine on the Pharmacokinetics of Curcumin in Animals and Human Volunteers](/docs/papers/BRAIN-Diet-References#shoba_influence_1998). Constituent-dose pharmacokinetic evidence for piperine with curcumin; not a trial of culinary black pepper and turmeric.
