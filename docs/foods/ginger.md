---
id: ginger
title: Ginger
sidebar_label: Ginger
description: "Aromatic rhizome used fresh or dried as a spice."
tags:
  - Food
  - Ginger
  - Vegan
  - Vegetarian
  - Polyphenol
list_image: /img/foods/ginger/ginger_thumb.webp
nutrition_per_100g:
  sugar_g: 1.7
  calcium_mg: 16
  potassium_mg: 415
  zinc_mg: 0.34
  fat_g: 0.75
  vitamin_e_mg: 0.26
  vitamin_b3_mg: 0.75
  vitamin_b5_mg: 0.203
  vitamin_b6_mg: 0.16
  linoleic_g: 0.12
  vitamin_c_mg: 5
  vitamin_b1_mg: 0.025
  vitamin_b2_mg: 0.034
  folate_ug: 11
  vitamin_k_ug: 0.1
  caprylic_g: 0.007
  iron_mg: 0.6
  magnesium_mg: 43
  phosphorus_mg: 34
  sodium_mg: 13
  copper_mg: 0.226
  manganese_mg: 0.229
  protein_g: 1.82
  carbs_g: 17.77
  kcal: 80
  choline_mg: 28.8
  fibre_g: 2
  sat_fat_g: 0.203
  selenium_ug: 0.7
  pufa_18_3_unresolved_mg: 34
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Ginger root, raw'
  fdc_id: 169231
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/ginger/ginger_medium.webp
legacy_list_image: /img/foods/ginger/ginger_thumb.webp
legacy_main_image: /img/foods/ginger/ginger_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_169231"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.043
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169231/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425765."
    evidence_material: "Ginger root, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169231"
    label: "Serine"
    substance_id: "serine"
    value: 0.045
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169231/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425768."
    evidence_material: "Ginger root, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_review_candidates:
  - Gingerols
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 5, preparation: "fresh ginger", observations: {
}}

<FoodOverview>

Ginger contains pungent compounds called gingerols and related shogaols. Drying changes their profile, so a piece of fresh ginger and a measured amount of powder or extract represent different exposures.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Gingerols and related compounds.** Ginger contains plant bioactives studied in broader research on culinary spices [[1]](#food-source-1). A form-specific gingerol measurement remains undocumented in the page’s composition records. The cited review does not establish a therapeutic effect from culinary use.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A small piece of fresh ginger, around 5 g, can season a pan of vegetables or a pot of tea.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Grate fresh ginger into dressings or slice it for an infusion. Fresh and powdered ginger have different strengths.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Ginger" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Ginger contributes rhizome variety alongside other vegetables and spices."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Culinary herbs and spices including ginger contribute bioactive polyphenols with anti-inflammatory relevance. Bruni et al. 2021. [Herbal Remedies and Their Possible Effect on the GABAergic System and Sleep](/docs/papers/BRAIN-Diet-References#bruni_herbal_2021)

<span id="food-source-2" />

[2] Plant-derived bioactives influence gut microbiota composition linked to gut–brain axis pathways. Yeo et al. 2023. [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023)
