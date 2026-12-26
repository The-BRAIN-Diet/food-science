---
id: garlic
title: Garlic
sidebar_label: Garlic
description: "Allium bulb containing sulphur compounds and fructans."
tags:
  - Food
  - Garlic
  - Vegan
  - Vegetarian
  - Manganese
  - Polyphenol
  - Allicin
list_image: /img/foods/garlic/garlic_thumb.webp
nutrition_per_100g:
  vitamin_e_mg: 0.08
  choline_mg: 23.2
  lutein_zeaxanthin_ug: 16
  carbs_g: 33.06
  kcal: 149
  beta_carotene_ug: 5
  vitamin_k_ug: 1.7
  sugar_g: 1
  sat_fat_g: 0.089
  vitamin_c_mg: 31.2
  vitamin_b1_mg: 0.2
  vitamin_b2_mg: 0.11
  folate_ug: 3
  fibre_g: 2.1
  iron_mg: 1.7
  magnesium_mg: 25
  phosphorus_mg: 153
  sodium_mg: 17
  copper_mg: 0.299
  manganese_mg: 1.672
  protein_g: 6.36
  calcium_mg: 181
  potassium_mg: 401
  zinc_mg: 1.16
  vitamin_b3_mg: 0.7
  vitamin_b5_mg: 0.596
  vitamin_b6_mg: 1.235
  fat_g: 0.5
  capric_g: 0.002
  linoleic_g: 0.229
  selenium_ug: 14.2
  pufa_18_3_unresolved_mg: 20
nutrition_source:
  database: USDA FoodData Central
  food_name: Garlic, raw
  fdc_id: 169230
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/garlic/garlic_medium.webp
legacy_list_image: /img/foods/garlic/garlic_thumb.webp
legacy_main_image: /img/foods/garlic/garlic_medium.webp
nutrition_supplementary_sources:
  - key: allicin_qual
    label: Allicin
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Functionality of garlic sulfur compounds (Review, 2025). Alliinase
      produces allicin from alliin when raw garlic tissue is disrupted; heating
      changes enzyme activity and products.
    public_note: >-
      Allicin forms when raw garlic is crushed or chopped; heating changes its
      content.
    source_group: garlic-allicin
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC12150274/
    notes: fresh garlic after crushing or chopping
    source_reference: '#food-source-3'
  - key: fructans_jovanovic
    label: Fructans
    value: 7.51
    unit: g
    basis: per 100 g fresh weight
    amount_display: 7.51 ± 0.209 g per 100 g fresh weight
    public_display: table
    evidence_status: supported
    source_url: https://doi.org/10.1080/10942912.2012.680221
    evidence_material: Garlic
    preparation_state: Fresh weight as reported. Cultivar, part and further preparation are not stated in the abstract.
    source_note: >-
      Jovanovic-Malinovska et al. 2014 reported garlic fructans at 7.51 ± 0.209 g
      per 100 g fresh weight, separately from the fructooligosaccharide figures
      in the same paper. Garlic was also in an oligosaccharide-rich cluster.
      This fructan figure is not an oligofructose amount, not
      galacto-oligosaccharides, and not the combined experimental preparation.
    public_note: >-
      Fructans, 7.51 ± 0.209 g per 100 g fresh weight. Not a fructooligosaccharide
      amount and not a combined fructo-oligosaccharide plus galacto-oligosaccharide amount.
    source_group: Jovanovic-Malinovska et al. 2014
  - key: "arginine_usda_169230"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.634
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169230/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425680."
    evidence_material: "Garlic, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169230"
    label: "Serine"
    substance_id: "serine"
    value: 0.19
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169230/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425683."
    evidence_material: "Garlic, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Manganese
    relationship: contains
    description: USDA FoodData Central reports manganese in Garlic, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: garlic|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Garlic, raw
    source_url: https://fdc.nal.usda.gov/food-details/169230/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Allicin
    relationship: contains
    description: >-
      Allicin forms when raw garlic is crushed or chopped; heating changes its
      content.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: garlic|Allicin
    presence_status: product_or_preparation_dependent
    evidence_source: Functionality of garlic sulfur compounds (Review, 2025)
    evidence_material: fresh garlic after crushing or chopping
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC12150274/
    source_reference: '#food-source-3'
  - substance: Fructans
    relationship: contains
    requires_supplementary_key: fructans_jovanovic
    description: >-
      Jovanovic-Malinovska et al. 2014 reported fructans at 7.51 ± 0.209 g per
      100 g fresh weight in garlic. The paper reports this separately from
      fructooligosaccharides.
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: Jovanovic-Malinovska et al. 2014
    evidence_material: Garlic
    preparation_state: Fresh weight as reported. Cultivar, part and further preparation are not stated in the abstract.
    source_url: https://doi.org/10.1080/10942912.2012.680221
    citation_keys:
      - jovanovic_malinovska_food_oligosaccharides_2014
    chemical_form: Fructans, reported separately from fructooligosaccharides
    material_limitations: >-
      Not oligofructose, not fructo-oligosaccharides as a separated amount, not
      galacto-oligosaccharides, and not the combined experimental preparation.
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 3, preparation: "raw garlic", observations: {
}}

<FoodOverview>

Garlic gets its sharp aroma when chopping or crushing brings its sulphur compounds into contact with enzymes. It also contains fructans, a type of fermentable carbohydrate [[2]](#food-source-2) [[5]](#food-source-5).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Sulphur compounds.** Allicin forms when garlic tissue is disrupted. Preparation changes which sulphur compounds are present [[2]](#food-source-2).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use a clove or two to season a shared dish. One 3 g clove would provide roughly 0.23 g of total fructans at the concentration measured in the cited fresh garlic sample [[5]](#food-source-5).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Crush or chop the clove before adding it to the dish. Raw garlic tastes sharper than gently cooked garlic.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Garlic" withHeading />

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
    "explanation": "Garlic adds allium variety alongside other vegetables, whole grains and pulses."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Entezari & Maracy (2016). [Effect of garlic and lemon juice mixture on lipid profile and cardiovascular risk factors in moderate hyperlipidaemia](/docs/papers/BRAIN-Diet-References#entezari_garlic_lemon_hyperlipidaemia_2016). Randomized trial of a garlic-and-lemon juice mixture in moderate hyperlipidaemia; mixed-food intervention, not garlic alone.

<span id="food-source-2" />

[2] Borlinghaus et al. (2014). [Allicin chemistry and biological properties review](/docs/papers/BRAIN-Diet-References#borlinghaus_allicin_chemistry_2014). Constituent-level review of allicin chemistry, not a garlic-food feeding trial.

<span id="food-source-3" />

[3] Review (2025). [Functionality of garlic sulphur compounds](/docs/papers/BRAIN-Diet-References#food_composition_7452fbc2e72c). Reviews constituent chemistry and biological research.

<span id="food-source-4" />

[4] USDA (2018). [FoodData Central 169230, raw garlic](/docs/papers/BRAIN-Diet-References#usda_garlic_raw_169230). Composition basis for the raw garlic panel.

<span id="food-source-5" />

[5] Jovanovic-Malinovska et al. (2014). [Oligosaccharide profile in fruits and vegetables as sources of prebiotics and functional foods](/docs/papers/BRAIN-Diet-References#jovanovic_malinovska_food_oligosaccharides_2014). Garlic fructans were 7.51 ± 0.209 g per 100 g fresh weight, reported separately from fructooligosaccharides.
