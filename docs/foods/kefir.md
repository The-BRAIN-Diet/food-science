---
id: kefir
title: Kefir
sidebar_label: Kefir
description: "Fermented milk drink providing protein and calcium."
tags:
  - Food
  - Kefir
  - Vegetarian
  - Calcium
list_image: /img/foods/kefir/kefir_thumb.webp
protein_profile_note: Complete essential amino acid profile.
nutrition_per_100g:
  protein_g: 3.79
  ala_mg: 6
  iron_mg: 0.04
  magnesium_mg: 12
  phosphorus_mg: 105
  sodium_mg: 40
  copper_mg: 0.009
  manganese_mg: 0.005
  vitamin_a_rae_ug: 171
  vitamin_d_ug: 1
  vitamin_c_mg: 0.2
  vitamin_b1_mg: 0.03
  vitamin_b2_mg: 0.135
  folate_ug: 13
  vitamin_b12_ug: 0.29
  vitamin_k_ug: 0.1
  sat_fat_g: 0.658
  caprylic_g: 0.008
  linoleic_g: 0.029
  sugar_g: 4.61
  calcium_mg: 130
  potassium_mg: 164
  zinc_mg: 0.46
  selenium_ug: 3.6
  vitamin_e_mg: 0.02
  vitamin_b3_mg: 0.15
  vitamin_b5_mg: 0.385
  vitamin_b6_mg: 0.058
  choline_mg: 15.2
  caproic_g: 0.018
  capric_g: 0.021
  fat_g: 1.02
  carbs_g: 4.77
  kcal: 43
  omega3_mg: 7
omega3_components:
  - nutrient: dpa_mg
    identity: '22:5 n-3 (DPA)'
    amount_mg: 1
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 6
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Kefir, lowfat, plain, LIFEWAY'
  fdc_id: 170904
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/kefir/kefir_medium.webp
legacy_list_image: /img/foods/kefir/kefir_thumb.webp
legacy_main_image: /img/foods/kefir/kefir_medium.webp
substance_relationships:
  - substance: Calcium
    relationship: contains
    description: 'USDA FoodData Central reports calcium in Kefir, lowfat, plain, LIFEWAY.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: kefir|Calcium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Kefir, lowfat, plain, LIFEWAY'
    source_url: 'https://fdc.nal.usda.gov/food-details/170904/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot, FoodAminoAcidProfile} from '@site/src/components/FoodPagePresentation';


<FoodOverview hasScience>

Kefir is a fermented milk drink with a tangy flavour. It retains milk nutrients such as calcium and protein, while the mixture of live cultures varies with the product.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Choose the matching product.** The composition panel describes one plain low-fat kefir. Culture content and added ingredients vary by brand.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3" />

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 150 g glass of the plain reference kefir supplies about 5.7 g protein and 195 mg calcium.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

Check the label for added sugars and live cultures if those matter to you.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Kefir" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "fermented-foods--provisional",
    "explanation": "Kefir adds a fermented dairy drink alongside other fermented foods. Its composition and live cultures are product-specific."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Kefir provides live microbes and fermentation metabolites within diverse fermented-food strategies. Gao et al. 2025. [Fermented Dairy Products as Precision Modulators of Gut Microbiota and Host Health: Mechanistic Insights, Clinical Evidence, and Future Directions](/docs/papers/BRAIN-Diet-References#gao_fermented_2025)

<span id="food-source-2" />

[2] Fermented-food interventions increase microbiome diversity and immune-related outcomes in trials. Wastyk et al. 2021. [Gut-microbiota-targeted diets modulate human immune status](/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021)
