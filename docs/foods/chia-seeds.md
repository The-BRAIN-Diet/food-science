---
id: chia-seeds
fcir_cases:
  - FCIR-020
title: Chia Seeds
sidebar_label: Chia Seeds
description: 'ALA omega-3, fiber, and minerals'
tags:
  - Food
  - Chia Seeds
  - Vegan
  - Vegetarian
  - ALA
  - Linoleic Acid
  - Calcium
  - Magnesium
  - Phosphorus
  - Manganese
list_image: /img/foods/chia-seeds/chia-seeds_thumb.webp
nutrition_per_100g:
  protein_g: 16.54
  fibre_g: 34.4
  iron_mg: 7.72
  magnesium_mg: 335
  phosphorus_mg: 860
  sodium_mg: 16
  copper_mg: 0.924
  manganese_mg: 2.723
  vitamin_c_mg: 1.6
  vitamin_b1_mg: 0.62
  vitamin_b2_mg: 0.17
  folate_ug: 49
  ala_mg: 17830
  linoleic_g: 5.835
  sat_fat_g: 3.33
  fat_g: 30.74
  carbs_g: 42.12
  kcal: 486
  potassium_mg: 407
  zinc_mg: 4.58
  selenium_ug: 55.2
  vitamin_e_mg: 0.5
  vitamin_b3_mg: 8.83
  calcium_mg: 631
  omega3_mg: 17830
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 17830
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Seeds, chia seeds, dried'
  fdc_id: 170554
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
limiting_amino_acids: Varies with the sample and reference pattern.
complementary_pairings: Use chia alongside a variety of protein foods.
main_image: /img/foods/chia-seeds/chia-seeds_medium.webp
legacy_list_image: /img/foods/chia-seeds/chia-seeds_thumb.webp
legacy_main_image: /img/foods/chia-seeds/chia-seeds_medium.webp
substance_relationships:
  - substance: ALA
    relationship: contains
    description: >-
      USDA FoodData Central reports alpha-linolenic acid in Seeds, chia seeds,
      dried.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|ALA
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Linoleic Acid
    relationship: contains
    description: 'USDA FoodData Central reports linoleic acid in Seeds, chia seeds, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|Linoleic Acid
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Calcium
    relationship: contains
    description: 'USDA FoodData Central reports calcium in Seeds, chia seeds, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|Calcium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Magnesium
    relationship: contains
    description: 'USDA FoodData Central reports magnesium in Seeds, chia seeds, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Phosphorus
    relationship: contains
    description: 'USDA FoodData Central reports phosphorus in Seeds, chia seeds, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|Phosphorus
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Manganese
    relationship: contains
    description: 'USDA FoodData Central reports manganese in Seeds, chia seeds, dried.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: chia-seeds|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, chia seeds, dried'
    source_url: 'https://fdc.nal.usda.gov/food-details/170554/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170554"
    label: "Arginine"
    substance_id: "arginine"
    value: 2.143
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170554/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1532756."
    evidence_material: "Seeds, chia seeds, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170554"
    label: "Serine"
    substance_id: "serine"
    value: 1.049
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170554/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1532759."
    evidence_material: "Seeds, chia seeds, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

export const benefitServing = {grams: 20, preparation: "chia seeds, weighed dry", observations: {
  "Phosphorus": {value: frontMatter.nutrition_per_100g.phosphorus_mg, unit: "mg"},
  "Magnesium": {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: "mg"},
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: "mg"},
}}

<FoodOverview>

Chia seeds absorb water and thicken when hydrated. They provide alpha-linolenic acid, fibre and minerals such as magnesium.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- ALA omega-3 and very high fibre per 100 g; typical portions are 1–2 tablespoons [[1]](#food-source-1).
- Plant protein with an amino-acid profile that varies between samples [[2]](#food-source-2).
- Gel formation when soaked; useful soluble-fibre addition.
- Energy-dense; 100 g table values exceed normal serving sizes.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Chia seeds supply all nine indispensable amino acids. Whether lysine is limiting depends on the sample and the reference pattern [[2]](#food-source-2).

Protein pairing strategy:

Use chia alongside a variety of protein foods.

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 20 g dry portion mixed into food provides about 6.9 g of fibre (28% of the EFSA adult adequate intake), 3.6 g of ALA and 67 mg of magnesium (19–22% of its adult adequate intake). ALA is counted separately from EPA and DHA.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Add chia to meals alongside a variety of other seeds, grains and fruit.
- The conversion of ALA to DHA is limited and varies between people. Chia supplies ALA, not preformed EPA or DHA.

### Preparation

- Stir chia into yoghurt, oats or other moist foods; soaking produces a gel-like consistency.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Chia Seeds" withHeading />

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
    "explanation": "Chia adds seed fibre alongside the different fibres in fruit, oats and pulses."
  }
]}
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM", "BRS3-FM2-PM4::PM4-DIT-4", "BRS4-FM1-PM1::PM1-DIT-6"]}
  serving={benefitServing}
  summaryBenefits={{
    "BRS4-FM1-PM1::PM1-DIT-6": "Phosphorus in food contributes to the phosphate supply. Cells use inorganic phosphate to make ATP, which supplies energy for cellular work. Some phosphorus in this food is bound in phytate.",
  "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM": "Magnesium helps an enzyme break down dopamine and related signalling molecules.",
  "BRS3-FM2-PM4::PM4-DIT-4": "Manganese helps a mitochondrial antioxidant enzyme protect cells as they produce energy."
}}
/>

## References

<span id="food-source-1" />

[1] ALA omega-3 and very high fibre per 100 g; typical portions are 1–2 tablespoons. NIH 2025. [Omega-3 Fatty Acids: Fact Sheet for Health Professionals](/docs/papers/BRAIN-Diet-References#nih_omega3_factsheet_2025)

<span id="food-source-2" />

[2] Vera-Cespedes et al. (2023). [Physico-Chemical and Nutritional Properties of Chia Seeds from Latin American Countries](/docs/papers/BRAIN-Diet-References#batchc_chia_amino_acids_2023). The amino-acid profile and limiting amino acid depend on the material analysed and the comparison used.
