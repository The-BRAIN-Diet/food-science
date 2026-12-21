---
id: vinegar
title: Vinegar
sidebar_label: Vinegar
description: Acidic culinary ingredient containing acetic acid.
food_page_layout: integrated
tags:
  - Food
  - Vinegar
  - Vegan
  - Vegetarian
  - Acetic Acid
list_image: /img/foods/vinegar/vinegar_thumb.webp
nutrition_per_100g:
  zinc_mg: 0.04
  copper_mg: 0.008
  manganese_mg: 0.249
  magnesium_mg: 5
  phosphorus_mg: 8
  carbs_g: 0.93
  kcal: 21
  sugar_g: 0.4
  calcium_mg: 7
  potassium_mg: 73
  sodium_mg: 5
  iron_mg: 0.2
  selenium_ug: 0.1
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Vinegar, cider'
  fdc_id: 173469
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/vinegar/vinegar_medium.webp
legacy_list_image: /img/foods/vinegar/vinegar_thumb.webp
legacy_main_image: /img/foods/vinegar/vinegar_medium.webp
nutrition_supplementary_sources:
  - key: acetic_acid_qual
    label: Acetic acid
    status: Present — quantity not established
    amount_display: Present
    notes: Defining acid of cider vinegar. The 4 g/100 mL figure is labeling guidance, not this USDA record.
    source_note: >-
      FDA CPG Sec 525.825 (March 1995) says no vinegar standard of identity has
      been set under the FD&C Act, and that cider vinegar should contain 4 g
      acetic acid per 100 mL at 20 °C. That is not a measured amount for USDA
      FDC 173469 (Vinegar, cider), and it is not stored as a per-100 g value.
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
substance_relationships:
  - substance: Acetic Acid
    substance_id: acetic-acid
    relationship: contains
    description: >-
      Acetic acid is the characteristic acid of cider vinegar. FDA labeling
      guidance gives a 4 g/100 mL class figure. USDA FDC 173469 does not report
      a measured per-100 g amount.
    requires_supplementary_key: acetic_acid_qual
    evidence_status: supported
    evidence_source: FDA CPG Sec 525.825 (March 1995)
    evidence_material: Vinegar, cider vinegar, apple vinegar
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    presence_status: presence_supported_amount_unavailable
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Vinegar’s main acid is [acetic acid](/docs/substances/bioactive-compounds/acetic-acid). In human research, vinegar consumed with a high-carbohydrate meal was tested for short-term changes in insulin sensitivity [[1]](#food-source-1). The USDA composition panel for cider vinegar does not give a measured acetic acid amount [[4]](#food-source-4).

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use vinegar to add acidity to dressings or marinades, or stir a little into cooked beans before serving.

</section>

<FoodRecipes tag="Vinegar" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

**Vinegar with a high-carbohydrate meal.** The [PM finding](/docs/biological-targets/brs6/fm1/brs6-fm1-pm1-glucose-appearance-kinetics#pm1-f6) reports a separate bread-meal comparison by Liljeberg and Björck. Johnston et al. studied insulin sensitivity after a high-carbohydrate meal [[1]](#food-source-1). The separate research on meal glycaemic index and sleep onset did not test vinegar [[2]](#food-source-2).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Examines acute insulin sensitivity after a single high-carbohydrate meal with vinegar. Johnston et al. 2004. [Vinegar improves insulin sensitivity to a high-carbohydrate meal in subjects with insulin resistance or type 2 diabetes.](/docs/papers/BRAIN-Diet-References#johnston_2004_14694010)

<span id="food-source-2" />

[2] Examines meal glycaemic index and sleep onset without testing vinegar. Afaghi et al. 2007. [High-glycemic-index carbohydrate meals shorten sleep onset](/docs/papers/BRAIN-Diet-References#afaghi_high-glycemic-index_2007)

<span id="food-source-3" />

[3] U.S. Food and Drug Administration (1995). [CPG Sec 525.825 Vinegar, Definitions - Adulteration with Vinegar Eels](/docs/papers/BRAIN-Diet-References#fda_cpg_525_825_vinegar_1995). US labelling guidance describes an acidity convention of 4 g acetic acid per 100 mL.

<span id="food-source-4" />

[4] USDA FoodData Central (2019). [Vinegar, cider, SR Legacy, FDC 173469](/docs/papers/BRAIN-Diet-References#usda_cider_vinegar_173469). Source of the composition panel. The nutrient record does not report an acetic acid assay.
