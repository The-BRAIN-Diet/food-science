---
id: jerusalem-artichokes
title: Jerusalem Artichokes
sidebar_label: Jerusalem Artichokes
description: Jerusalem artichoke with measured fructans, reported separately from fructooligosaccharides
tags:
  - Food
  - Jerusalem Artichokes
  - Vegan
  - Vegetarian
  - Potassium
list_image: /img/foods/jerusalem-artichokes/jerusalem-artichokes_thumb.webp
nutrition_per_100g:
  kcal: 73
  protein_g: 2
  fat_g: 0.01
  carbs_g: 17.44
  fibre_g: 1.6
  calcium_mg: 14
  iron_mg: 3.4
  magnesium_mg: 17
  potassium_mg: 429
  zinc_mg: 0.12
  selenium_ug: 0.7
  vitamin_b6_mg: 0.077
  folate_ug: 13
  choline_mg: 30
  vitamin_b12_ug: 0
  sat_fat_g: 0
  epa_mg: 0
  dha_mg: 0
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Jerusalem-artichokes, raw'
  fdc_id: 169236
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
main_image: /img/foods/jerusalem-artichokes/jerusalem-artichokes_medium.webp
legacy_list_image: /img/foods/jerusalem-artichokes/jerusalem-artichokes_thumb.webp
legacy_main_image: /img/foods/jerusalem-artichokes/jerusalem-artichokes_medium.webp
nutrition_supplementary_sources:
  - key: fructans_jovanovic
    label: Fructans
    value: 8.99
    unit: g
    basis: per 100 g fresh weight
    amount_display: 8.99 ± 0.238 g per 100 g fresh weight
    public_display: table
    evidence_status: supported
    source_url: https://doi.org/10.1080/10942912.2012.680221
    evidence_material: Jerusalem artichoke
    preparation_state: Fresh weight as reported. Part, cultivar and further preparation are not stated in the abstract.
    source_note: >-
      Jovanovic-Malinovska et al. 2014 reported Jerusalem-artichoke fructans at
      8.99 ± 0.238 g per 100 g fresh weight, separately from the
      fructooligosaccharide figures in the same paper. This is not an
      oligofructose amount, not galacto-oligosaccharides, and not the combined
      experimental preparation.
    public_note: >-
      Fructans, 8.99 ± 0.238 g per 100 g fresh weight. Not a fructooligosaccharide
      amount and not a combined fructo-oligosaccharide plus galacto-oligosaccharide amount.
    source_group: Jovanovic-Malinovska et al. 2014
substance_relationships:
  - substance: Fructans
    relationship: contains
    requires_supplementary_key: fructans_jovanovic
    description: >-
      Jovanovic-Malinovska et al. 2014 reported fructans at 8.99 ± 0.238 g per
      100 g fresh weight in Jerusalem artichoke. The paper reports this
      separately from fructooligosaccharides.
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: Jovanovic-Malinovska et al. 2014
    evidence_material: Jerusalem artichoke
    preparation_state: Fresh weight as reported. Part, cultivar and further preparation are not stated in the abstract.
    source_url: https://doi.org/10.1080/10942912.2012.680221
    citation_keys:
      - jovanovic_malinovska_food_oligosaccharides_2014
    chemical_form: Fructans, reported separately from fructooligosaccharides
    material_limitations: >-
      Not oligofructose, not fructo-oligosaccharides, not galacto-oligosaccharides,
      and not the combined experimental preparation. USDA fibre on this page is
      not this fructan figure.
  - substance: Potassium
    relationship: contains
    description: 'USDA FoodData Central reports potassium in Jerusalem-artichokes, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: jerusalem-artichokes|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Jerusalem-artichokes, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169236/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';


<FoodOverview hasScience>

Jerusalem artichokes are tubers with a nutty flavour. Their carbohydrate profile includes fructans, measured separately from the shorter fructooligosaccharides in the cited food analysis [[3]](#food-source-3).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Fermentable carbohydrates.** The measured fructan amount applies to the analysed fresh tuber. It does not describe the defined FOS/GOS mixtures used in intervention studies.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Try a small cooked side portion, around 50 g. Fructan-rich foods can be uncomfortable for some people, so adjust the portion to tolerance.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Roast the tubers as a side dish or blend them into soup.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Jerusalem Artichokes" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Adds a fructan-containing tuber alongside other vegetables and pulses."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Pouille et al. (2022). [Chicory: Understanding the Effects and Effectors of This Functional Food](/docs/papers/BRAIN-Diet-References#pouille_chicory_2022). A review of chicory and its constituents. The Jerusalem-artichoke food measurement is in reference [3].

<span id="food-source-2" />

[2] Schmidt et al. (2015). [Prebiotic intake reduces the waking cortisol response and alters emotional bias in healthy volunteers](/docs/papers/BRAIN-Diet-References#schmidt_prebiotic_2015). Assessed stress-related endpoints in volunteers given defined prebiotic formulations.

<span id="food-source-3" />

[3] Jovanovic-Malinovska et al. (2014). [Oligosaccharide profile in fruits and vegetables as sources of prebiotics and functional foods](/docs/papers/BRAIN-Diet-References#jovanovic_malinovska_food_oligosaccharides_2014). Jerusalem-artichoke fructans were 8.99 ± 0.238 g per 100 g fresh weight, reported separately from fructooligosaccharides.
