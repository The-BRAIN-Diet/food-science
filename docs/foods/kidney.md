---
id: kidney
title: Kidney
sidebar_label: Kidney
description: Organ meat with high nutrient density
tags:
  - Food
  - Kidney
  - Iron
list_image: /img/foods/kidney/kidney_thumb.webp
nutrition_per_100g:
  fat_g: 3.09
  calcium_mg: 13
  potassium_mg: 262
  zinc_mg: 1.92
  linoleic_g: 0.292
  vitamin_b3_mg: 8.03
  vitamin_b5_mg: 3.97
  vitamin_b6_mg: 0.665
  protein_g: 17.4
  lycopene_ug: 20
  iron_mg: 4.6
  magnesium_mg: 17
  phosphorus_mg: 257
  sodium_mg: 182
  copper_mg: 0.426
  manganese_mg: 0.142
  vitamin_a_rae_ug: 419
  vitamin_c_mg: 9.4
  vitamin_b1_mg: 0.357
  vitamin_b2_mg: 2.84
  vitamin_b12_ug: 27.5
  sat_fat_g: 0.868
  ala_mg: 7
  vitamin_d_ug: 1.1
  carbs_g: 0.29
  kcal: 99
  selenium_ug: 141
  vitamin_e_mg: 0.22
  folate_ug: 98
  omega3_mg: 7
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 7
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Beef, variety meats and by-products, kidneys, raw'
  fdc_id: 169449
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
protein_profile_note: Complete essential amino acid profile.
main_image: /img/foods/kidney/kidney_medium.webp
legacy_list_image: /img/foods/kidney/kidney_thumb.webp
legacy_main_image: /img/foods/kidney/kidney_medium.webp
substance_relationships:
  - substance: Iron
    relationship: contains
    description: >-
      USDA FoodData Central reports iron in Beef, variety meats and by-products,
      kidneys, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: kidney|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Beef, variety meats and by-products, kidneys, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169449/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 75, preparation: "beef kidney, weighed raw before cooking", observations: {
  "Iron": {value: frontMatter.nutrition_per_100g.iron_mg, unit: "mg"},
}}

<FoodOverview>

Beef kidney is an organ meat that supplies vitamin B12, selenium and iron. It has a stronger flavour than most muscle cuts and brings a different nutrient profile to the meal.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Concentrated minerals and vitamins.** The raw beef-kidney panel is particularly rich in B12, riboflavin and selenium.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An occasional 75 g portion weighed raw provides about 3.45 mg iron, 20.6 µg vitamin B12 and 106 µg selenium before cooking.

- **Selenium.** The 75 g raw-weight portion provides about 106 µg, around 42% of EFSA’s adult tolerable upper intake level (255 µg/day from all sources). Habitually excessive selenium can cause hair loss. Consider other concentrated selenium sources and supplements. [EFSA selenium assessment](https://doi.org/10.2903/j.efsa.2023.7704)
- **Gout.** Kidney is an organ meat. Its purines contribute to uric acid production, so follow NHS advice on limiting offal if you have gout. [NHS gout guidance](https://www.nhs.uk/conditions/gout/)

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Trim the central core and cook thoroughly before serving.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Kidney" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  principalRelationshipIds={["BRS4-FM1-PM10::PM10-DIT-4"]}
  summaryBenefits={{"BRS4-FM1-PM10::PM10-DIT-4": "Iron helps cells release energy from food."}}
  patternContributions={[
  {
    "pattern": "protein-diversity",
    "explanation": "Beef kidney provides a different animal protein option alongside muscle meats, fish and plant proteins."
  },
  {
    "pattern": "mitochondrial-nutrient-complementarity",
    "complementaryWhenCovered": true,
    "explanation": "The beef kidney reference provides riboflavin as well as iron. An occasional 75 g portion weighed raw contains about 2.13 mg riboflavin, alongside the energy-related nutrients supplied by other foods."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Sourcing from reputable producers and using thorough cooking/handling practices are important for both quality and palatability. Latoch & Stasiak 2024. [Edible offal as a valuable source of nutrients (review)](/docs/papers/BRAIN-Diet-References#latoch_edible_2024)
