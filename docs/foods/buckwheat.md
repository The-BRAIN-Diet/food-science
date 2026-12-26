---
id: buckwheat
title: Buckwheat
sidebar_label: Buckwheat
description: 'Pseudograin with magnesium, iron, and fiber'
tags:
  - Food
  - Buckwheat
  - Vegan
  - Vegetarian
  - Magnesium
list_image: /img/foods/buckwheat/buckwheat_thumb.webp
nutrition_per_100g:
  fat_g: 3.4
  carbs_g: 71.5
  kcal: 343
  calcium_mg: 18
  potassium_mg: 460
  zinc_mg: 2.4
  vitamin_b3_mg: 7.02
  vitamin_b5_mg: 1.233
  vitamin_b6_mg: 0.21
  capric_g: 0.018
  linoleic_g: 0.961
  fibre_g: 10
  iron_mg: 2.2
  magnesium_mg: 231
  phosphorus_mg: 347
  sodium_mg: 1
  copper_mg: 1.1
  manganese_mg: 1.3
  protein_g: 13.25
  sat_fat_g: 0.741
  caprylic_g: 0.035
  vitamin_b1_mg: 0.101
  vitamin_b2_mg: 0.425
  folate_ug: 30
  selenium_ug: 8.3
  pufa_18_3_unresolved_mg: 78
nutrition_source:
  database: USDA FoodData Central
  food_name: Buckwheat
  fdc_id: 170286
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/buckwheat/buckwheat_medium.webp
legacy_list_image: /img/foods/buckwheat/buckwheat_thumb.webp
legacy_main_image: /img/foods/buckwheat/buckwheat_medium.webp
substance_relationships:
  - substance: Magnesium
    relationship: contains
    description: USDA FoodData Central reports magnesium in Buckwheat.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: buckwheat|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Buckwheat
    source_url: 'https://fdc.nal.usda.gov/food-details/170286/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170286"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.982
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170286/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1509693."
    evidence_material: "Buckwheat"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170286"
    label: "Serine"
    substance_id: "serine"
    value: 0.685
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170286/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1509696."
    evidence_material: "Buckwheat"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition, FoodAminoAcidProfile, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Buckwheat is a naturally gluten-free pseudograin. Its groats bring plant protein, fibre and minerals such as magnesium to dishes commonly made with cereal grains.

</FoodOverview>

export const benefitServing = {grams: 45, preparation: 'buckwheat, weighed dry before cooking', observations: {
  Magnesium: {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: 'mg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Protein composition.** Generic grain evidence does not establish a limiting amino acid for buckwheat [[1]](#food-source-1).

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Buckwheat contributes plant protein. A buckwheat-specific amino-acid analysis is required before naming a limiting amino acid or assigning a protein-quality score; generic grain guidance is not sufficient.

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 45 g dry portion, weighed before cooking, supplies about 104 mg of magnesium before preparation losses (30–35% of the EFSA adult adequate intake). The cooked weight depends on how much water the grain absorbs.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Pair buckwheat with legumes, vegetables or other protein foods for meal variety.

### Preparation

- Rinse before cooking to remove any debris
- Use gentle simmering and avoid overcooking to preserve texture and practical meal quality.

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Buckwheat" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM"]}
  serving={benefitServing}
  summaryBenefits={{'BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM': 'Magnesium helps an enzyme break down dopamine and related signalling molecules.'}}
  patternContributions={[
    {
      "pattern": "mitochondrial-nutrient-complementarity",
      "explanation": "Buckwheat contributes magnesium, iron and manganese alongside other energy-related nutrients in foods such as beans and leafy greens. The composition reference is 45 g weighed dry before cooking."
    },
    {
      "pattern": "plant-diversity",
      "explanation": "Buckwheat adds a whole pseudograin alongside cereal grains, pulses and other plant foods."
    },
    {
      "pattern": "protein-diversity",
      "explanation": "Buckwheat adds another source of plant protein alongside pulses and grains."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] Mariotti & Gardner (2019). [Dietary Protein and Amino Acids in Vegetarian Diets—A Review](/docs/papers/BRAIN-Diet-References#mariotti_dietary_2019). Dietary-pattern context for varied plant-protein intake; not a buckwheat composition or digestibility study.
