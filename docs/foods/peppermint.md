---
id: peppermint
title: Peppermint
sidebar_label: Peppermint
description: Fresh culinary herb with a characteristic menthol aroma.
food_page_layout: integrated
tags:
  - Food
  - Peppermint
  - Vegan
  - Vegetarian
  - Polyphenol
list_image: /img/foods/peppermint/peppermint_thumb.webp
nutrition_per_100g:
  sat_fat_g: 0.246
  protein_g: 3.75
  fibre_g: 8
  iron_mg: 5.08
  magnesium_mg: 80
  phosphorus_mg: 73
  sodium_mg: 31
  copper_mg: 0.329
  manganese_mg: 1.176
  vitamin_c_mg: 31.8
  vitamin_b1_mg: 0.082
  vitamin_b2_mg: 0.266
  folate_ug: 114
  linoleic_g: 0.069
  vitamin_b3_mg: 1.706
  vitamin_b5_mg: 0.338
  vitamin_b6_mg: 0.129
  fat_g: 0.94
  carbs_g: 14.89
  kcal: 70
  calcium_mg: 243
  potassium_mg: 569
  zinc_mg: 1.11
  vitamin_a_rae_ug: 212
  pufa_18_3_unresolved_mg: 435
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Peppermint, fresh'
  fdc_id: 173474
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/peppermint/peppermint_medium.webp
legacy_list_image: /img/foods/peppermint/peppermint_thumb.webp
legacy_main_image: /img/foods/peppermint/peppermint_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_173474"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.173
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/173474/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1781881."
    evidence_material: "Peppermint, fresh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_173474"
    label: "Serine"
    substance_id: "serine"
    value: 0.146
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/173474/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1781884."
    evidence_material: "Peppermint, fresh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Menthol gives peppermint its characteristic cooling sensation. The composition table describes fresh leaves, so it cannot tell you how much fibre or minerals pass into a strained peppermint tea.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use fresh leaves in salads or steep them in hot water for a herbal infusion.

</section>

<FoodRecipes tag="Peppermint" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

### Context and limits of the research

**Herbal preparations and cognition.** The cited herbal review is broad [[1]](#food-source-1). The attention and memory trial tested sage extract [[2]](#food-source-2). Neither establishes an effect of drinking peppermint tea on attention.

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "plant-diversity", "explanation": "Peppermint adds a different herb to salads and other plant-based dishes."}]}
/>

## References

<span id="food-source-1" />

[1] Reviews herbal preparations studied in relation to sleep. Bruni et al. 2021. [Herbal Remedies and Their Possible Effect on the GABAergic System and Sleep](/docs/papers/BRAIN-Diet-References#bruni_herbal_2021)

<span id="food-source-2" />

[2] The acute attention and memory study tested a sage extract. Scholey et al. 2008. [An extract of Salvia (sage) with anticholinesterase properties improves memory and attention in healthy older volunteers](/docs/papers/BRAIN-Diet-References#scholey_sage_attention_2008)
