---
id: spirulina
fcir_cases:
  - FCIR-019
title: Spirulina
sidebar_label: Spirulina
description: Algae with pseudovitamin B12 (inactive) but other beneficial compounds
food_page_layout: integrated
tags:
  - Food
  - Spirulina
  - Vegan
  - Vegetarian
  - Iron
list_image: /img/foods/spirulina/spirulina_thumb.webp
nutrition_per_100g:
  beta_carotene_ug: 342
  vitamin_k_ug: 25.5
  sugar_g: 3.1
  carbs_g: 23.9
  vitamin_e_mg: 5
  kcal: 290
  choline_mg: 66
  fat_g: 7.72
  calcium_mg: 120
  potassium_mg: 1363
  zinc_mg: 2
  vitamin_b3_mg: 12.82
  vitamin_b5_mg: 3.48
  vitamin_b6_mg: 0.364
  linoleic_g: 1.254
  protein_g: 57.47
  fibre_g: 3.6
  iron_mg: 28.5
  magnesium_mg: 195
  phosphorus_mg: 118
  sodium_mg: 1048
  copper_mg: 6.1
  manganese_mg: 1.9
  vitamin_c_mg: 10.1
  vitamin_b1_mg: 2.38
  vitamin_b2_mg: 3.67
  folate_ug: 94
  sat_fat_g: 2.65
  vitamin_a_rae_ug: 29
  selenium_ug: 7.2
  pufa_18_3_unresolved_mg: 823
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Seaweed, spirulina, dried'
  fdc_id: 170495
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
  limitations: 'Unqualified 18:3 on this record is not published as ALA. See FCIR-019.'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/spirulina/spirulina_medium.webp
legacy_list_image: /img/foods/spirulina/spirulina_thumb.webp
legacy_main_image: /img/foods/spirulina/spirulina_medium.webp
substance_relationships:
  - substance: Iron
    relationship: contains
    description: 'USDA FoodData Central reports iron in Seaweed, spirulina, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: spirulina|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seaweed, spirulina, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170495/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Dried spirulina contains protein and phycocyanin, the pigment that gives it a blue-green colour. It is usually used in small quantities. In the spirulina tablets tested, most of the B12-like material was pseudovitamin B12. Spirulina is therefore unsuitable as a reliable source of vitamin B12 [[2]](#food-source-2).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Vitamin B12.** Use a reliable dietary or supplemental source of B12 independently of any spirulina use [[2]](#food-source-2).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Stir a little dried powder into yoghurt or a smoothie. The composition panel describes dried spirulina powder rather than a capsule or a formulated blend.

</section>

<FoodRecipes tag="Spirulina" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

**Vitamin B12 forms.** The cited work distinguishes active cobalamin from related compounds measured in algae. Results from other algae cannot be transferred to dried spirulina [[1]](#food-source-1). The primary spirulina analysis used tablets, so its compound proportions do not describe every powder or product [[2]](#food-source-2).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Watanabe & Takenaka (2002). [Characterization and bioavailability of vitamin B12 compounds from edible algae](/docs/papers/BRAIN-Diet-References#watanabe_characterization_2002). Distinguishes cobalamin from related compounds in the materials studied.

<span id="food-source-2" />

[2] Watanabe et al. (1999). [Pseudovitamin B12 is the predominant cobamide of an algal health food, spirulina tablets](/docs/papers/BRAIN-Diet-References#watanabe_spirulina_tablets_1999). Primary analysis of the tested tablet products.
