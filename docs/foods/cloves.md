---
id: cloves
title: Cloves
sidebar_label: Cloves
description: Dried flower buds with one measured quercetin value
tags:
  - Food
  - Cloves
  - Vegan
  - Vegetarian
  - Polyphenol
  - Quercetin
list_image: /img/foods/cloves/cloves_thumb.webp
main_image: /img/foods/cloves/cloves_medium.webp
legacy_list_image: /img/icons/ingredients.svg
legacy_main_image: /img/icons/ingredients.svg
nutrition_per_100g:
  kcal: 274
  protein_g: 5.97
  fat_g: 13
  sat_fat_g: 3.95
  carbs_g: 65.5
  sugar_g: 2.38
  fibre_g: 33.9
  calcium_mg: 632
  iron_mg: 11.8
  magnesium_mg: 259
  phosphorus_mg: 104
  potassium_mg: 1020
  sodium_mg: 277
  zinc_mg: 2.32
  copper_mg: 0.37
  manganese_mg: 60.13
  selenium_ug: 7.2
  vitamin_a_rae_ug: 8
  vitamin_c_mg: 0.2
  vitamin_e_mg: 8.82
  vitamin_k_ug: 142
  folate_ug: 25
  vitamin_b6_mg: 0.39
  choline_mg: 37.4
nutrition_source:
  database: USDA FoodData Central
  food_name: Spices, cloves, ground
  fdc_id: 171321
  retrieval_method: SR Legacy
  basis: per 100 g edible portion
  last_checked: '2026-11-12'
nutrition_supplementary_sources:
  - key: quercetin_dried_bud
    label: Quercetin
    value: 28.4
    unit: mg
    basis: per 100 g fresh weight
    source_note: >-
      Shan et al. (2005), compiled in Phenol-Explorer (compound 291,
      chromatography without hydrolysis, food 797). One commercial dried clove
      bud (Eugenia caryophylata): 28.40 mg/100 g fresh weight. Minimum, maximum
      and mean are the same value. This is one determination, not a range, and
      it is not a chromatography-after-hydrolysis result.
    public_note: >-
      Dried clove bud, one chromatography measurement. Not a range.
    source_group: Phenol-Explorer chromatography
    notes: Dried bud; n=1
    public_display: table
    evidence_status: supported
    presence_status: presence_and_amount_supported
    source_url: http://phenol-explorer.eu/contents/show/2/291/797
  - key: "arginine_usda_171321"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.32
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171321/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1600581."
    evidence_material: "Spices, cloves, ground"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_171321"
    label: "Serine"
    substance_id: "serine"
    value: 0.24
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171321/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1600584."
    evidence_material: "Spices, cloves, ground"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_02011"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 6.8
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    source_note: "USDA Choline Release 2, NDB 02011, reports 6.8 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, cloves, ground"
    preparation_state: "ground"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: Quercetin
    relationship: contains
    description: >-
      Phenol-Explorer chromatography, without hydrolysis, reports one quercetin
      determination in dried clove buds: 28.4 mg per 100 g fresh weight
      (Shan et al. 2005). This is a single sample, not a range.
    evidence_status: supported
    evidence_source: Shan et al. 2005, compiled in Phenol-Explorer
    evidence_material: Dried clove bud
    preparation_state: Dried bud
    source_url: http://phenol-explorer.eu/contents/show/2/291/797
    presence_status: presence_and_amount_supported
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 02011, reports 6.8 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, cloves, ground"
    preparation_state: "ground"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    requires_supplementary_key: "pc_choline_moiety_usda_02011"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Cloves are aromatic flower buds used as a spice. Their intense flavour comes in part from eugenol.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Quercetin 28.4 mg per 100 g fresh weight in dried clove bud (one determination; chromatography without hydrolysis) [[1]](#food-source-1) [[2]](#food-source-2).
- USDA ground cloves supply about 274 kcal per 100 g. Culinary use is a gram-scale portion.
- The same USDA panel is high in manganese, about 60 mg per 100 g. That concentration is not a reason to eat cloves in quantity.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A pinch or a few whole cloves adds flavour. Per-100 g figures are not a culinary serving, and clove oil is a separate concentrated preparation.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use whole or ground cloves in culinary amounts.
- The quercetin value is for dried bud, not an infusion or an extract.

</section>

<FoodRecipes tag="Cloves" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
/>

## References

<span id="food-source-1" />

[1] Quercetin in dried clove bud, one determination of 28.40 mg per 100 g fresh weight. Shan et al. 2005. [Antioxidant capacity of 26 spice extracts and characterization of their phenolic constituents](/docs/papers/BRAIN-Diet-References#shan_antioxidant_2005)

<span id="food-source-2" />

[2] Phenol-Explorer compilation of that chromatography record. Neveu et al. 2010. [Phenol-Explorer: an online comprehensive database on polyphenol contents in foods](/docs/papers/BRAIN-Diet-References#neveu_phenol-explorer_2010)
