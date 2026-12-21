---
id: parmesan-cheese
title: Parmesan Cheese
sidebar_label: Parmesan Cheese
description: Hard aged cheese providing calcium and milk protein.
food_page_layout: integrated
tags:
  - Food
  - Parmesan Cheese
  - Vegetarian
  - Calcium
  - Vitamin K2
  - Tyrosine
list_image: /img/foods/parmesan-cheese/parmesan-cheese_thumb.webp
nutrition_per_100g:
  vitamin_k_ug: 1.7
  choline_mg: 15.4
  vitamin_e_mg: 0.22
  vitamin_d_ug: 0.5
  vitamin_a_rae_ug: 207
  beta_carotene_ug: 66
  sodium_mg: 1175
  sat_fat_g: 14.85
  sugar_g: 0.11
  fat_g: 25
  copper_mg: 0.032
  manganese_mg: 0.02
  vitamin_b1_mg: 0.039
  vitamin_b2_mg: 0.332
  folate_ug: 7
  vitamin_b12_ug: 1.2
  iron_mg: 0.82
  magnesium_mg: 44
  phosphorus_mg: 694
  caprylic_g: 0.26
  tyrosine_g: 1.995
  protein_g: 35.75
  carbs_g: 3.22
  kcal: 392
  calcium_mg: 1184
  potassium_mg: 92
  zinc_mg: 2.75
  vitamin_b3_mg: 0.271
  vitamin_b5_mg: 0.453
  vitamin_b6_mg: 0.091
  caproic_g: 0.487
  capric_g: 0.648
  linoleic_g: 0.272
  selenium_ug: 22.5
  pufa_18_3_unresolved_mg: 297
nutrition_source:
  database: USDA FoodData Central
  food_name: Cheese, parmesan, hard
  fdc_id: 170848
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/parmesan-cheese/parmesan-cheese_medium.webp
legacy_list_image: /img/foods/parmesan-cheese/parmesan-cheese_thumb.webp
legacy_main_image: /img/foods/parmesan-cheese/parmesan-cheese_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Vitamin K content of Australian foods (2021). Primary food table
      separately reports positive MK-4 for Parmesan; total vitamin K is not
      substituted for K2.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: >-
      https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2021.753059/pdf
    source_group: parmesan-k2
    public_note: Contains menaquinones (vitamin K2); amounts vary by product.
    notes: Parmesan cheese
    source_reference: '#food-source-2'
substance_relationships:
  - substance: Tyrosine
    relationship: contains
    description: USDA FoodData Central reports tyrosine in Cheese, parmesan, hard.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parmesan-cheese|Tyrosine
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Cheese, parmesan, hard
    source_url: https://fdc.nal.usda.gov/food-details/170848/nutrients
    presence_status: presence_supported_amount_unavailable
    source_reference: '#food-source-3'
  - substance: Calcium
    relationship: contains
    description: USDA FoodData Central reports calcium in Cheese, parmesan, hard.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parmesan-cheese|Calcium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Cheese, parmesan, hard
    source_url: https://fdc.nal.usda.gov/food-details/170848/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin K2
    relationship: contains
    description: Contains menaquinones (vitamin K2); amounts vary by product.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: parmesan-cheese|Vitamin K2
    presence_status: presence_supported_amount_unavailable
    evidence_source: Vitamin K content of Australian foods (2021)
    evidence_material: Parmesan cheese
    source_url: >-
      https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2021.753059/pdf
    source_reference: '#food-source-2'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Parmesan is a concentrated source of calcium and milk protein. Even a small grated portion can contribute calcium, which helps maintain bones and supports normal muscle function. The composition table describes generic hard Parmesan [[3]](#food-source-3). Cultured cheeses can also contain menaquinones, forms of vitamin K, but the amount varies by product [[2]](#food-source-2).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An illustrative 15 g topping provides about 178 mg calcium and 176 mg sodium from the generic hard Parmesan record [[3]](#food-source-3). Compare labels if salt matters for the rest of the meal.

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Grate it over vegetable, bean or pasta dishes for a savoury finish.

</section>

<FoodRecipes tag="Parmesan Cheese" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "protein-diversity", "explanation": "Parmesan adds milk protein in modest amounts alongside the other proteins in a meal."}]}>

**Cheese and blood lipids.** The cited short crossover trial compared diets containing semihard cow’s cheese, milk or a non-dairy control. The cheese and milk diets attenuated increases in LDL cholesterol relative to the control in the young men studied. The trial does not establish an LDL response to Parmesan [[1]](#food-source-1).

**Amino-acid provision.** The hard-cheese composition record includes tyrosine [[3]](#food-source-3). The framework links tyrosine to [amino-acid availability](/docs/biological-targets/brs1/fm1/brs1-fm1-pm1-amino-acid-availability-and-prioritisation), [dopamine synthesis](/docs/biological-targets/brs1/fm1/brs1-fm1-pm3-dopaminergic-signalling-regulation) and [CoQ biosynthesis](/docs/biological-targets/brs4/fm1/brs4-fm1-pm10-coenzyme-q-biosynthesis-and-pool-availability). These are biological roles, not measurements of the effects of eating Parmesan.

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Compares diets containing semihard cheese or milk with a non-dairy control. Soerensen et al. 2014. [Effect of dairy calcium from cheese and milk on fecal fat excretion, blood lipids, and appetite in young men](/docs/papers/BRAIN-Diet-References#soerensen_effect_2014)

<span id="food-source-2" />

[2] Australian food composition study (2021). [Vitamin K content of Australian foods](/docs/papers/BRAIN-Diet-References#food_composition_686b2546ed9e). Reports product-specific vitamin K forms.

<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Cheese, Parmesan, hard, FDC 170848](/docs/papers/BRAIN-Diet-References#usda_parmesan_170848). Source of the generic hard Parmesan composition table.
