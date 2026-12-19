---
id: leeks
title: Leeks
sidebar_label: Leeks
description: "Mild allium vegetable providing fibre and folate."
tags:
  - Food
  - Leeks
  - Vegan
  - Vegetarian
  - Vitamin K
  - Kaempferol
list_image: /img/foods/leeks/leeks_thumb.webp
nutrition_per_100g:
  vitamin_a_rae_ug: 83
  kcal: 61
  choline_mg: 9.5
  calcium_mg: 59
  potassium_mg: 180
  zinc_mg: 0.12
  vitamin_b3_mg: 0.4
  vitamin_b5_mg: 0.14
  vitamin_b6_mg: 0.233
  linoleic_g: 0.067
  fat_g: 0.3
  sat_fat_g: 0.04
  vitamin_c_mg: 12
  vitamin_b1_mg: 0.06
  vitamin_b2_mg: 0.03
  folate_ug: 64
  fibre_g: 1.8
  iron_mg: 2.1
  magnesium_mg: 28
  phosphorus_mg: 35
  sodium_mg: 20
  copper_mg: 0.12
  manganese_mg: 0.481
  protein_g: 1.5
  selenium_ug: 1
  carbs_g: 14.15
  vitamin_e_mg: 0.92
  sugar_g: 3.9
  lutein_zeaxanthin_ug: 1900
  beta_carotene_ug: 1000
  vitamin_k_ug: 47
  pufa_18_3_unresolved_mg: 99
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Leeks, (bulb and lower leaf-portion), raw'
  fdc_id: 169246
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/leeks/leeks_medium.webp
legacy_list_image: /img/foods/leeks/leeks_thumb.webp
legacy_main_image: /img/foods/leeks/leeks_medium.webp
nutrition_supplementary_sources:
  - key: kaempferol_qual
    label: Kaempferol
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Dabeek and Marra 2019 compile Phenol-Explorer and USDA flavonoid values
      showing kaempferol in Leeks; a single defensible per-100 g value is not
      taken from the abbreviated USDA nutrient panel.
    public_note: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
  - key: "arginine_usda_169246"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.078
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169246/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1426885."
    evidence_material: "Leeks, (bulb and lower leaf-portion), raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169246"
    label: "Serine"
    substance_id: "serine"
    value: 0.092
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169246/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1426888."
    evidence_material: "Leeks, (bulb and lower leaf-portion), raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Kaempferol
    relationship: contains
    citation_keys:
      - dabeek_dietary_kaempferol_2019
  - substance: Vitamin K
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin K in Leeks, (bulb and lower
      leaf-portion), raw.  This vitamin K record is not a vitamin K2
      measurement.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: leeks|Vitamin K
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Leeks, (bulb and lower leaf-portion), raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169246/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';


<FoodOverview>

Leeks are allium vegetables with a mild onion flavour. The bulb and lower leaves provide fibre and folate, while composition depends on which part is used.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Use the measured form.** The table describes the raw bulb and lower leaf portion. It does not establish a separate serving amount for any one fermentable carbohydrate.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Around 80 g weighed raw can make a side dish or contribute vegetables to a soup.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Slice and rinse between the layers to remove grit, then soften gently.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Leeks" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
    {
      "pattern": "one-carbon-and-phospholipid-support",
      "explanation": "Leeks add folate alongside vegetables and pulses. The raw reference provides about 51 µg in an 80 g portion weighed before cooking."
    },
  {
    "pattern": "plant-diversity",
    "explanation": "Leeks add an allium vegetable alongside the different fibres in pulses and whole grains."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Nicastro et al. (2015). [Garlic and onions: their cancer prevention properties](/docs/papers/BRAIN-Diet-References#nicastro_garlic_onions_2015). A review centred on garlic and onions.

<span id="food-source-2" />

[2] Pouille et al. (2022). [Chicory: Understanding the Effects and Effectors of This Functional Food](/docs/papers/BRAIN-Diet-References#pouille_chicory_2022). A review of chicory and its constituents.
