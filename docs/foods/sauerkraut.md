---
id: sauerkraut
title: Sauerkraut
sidebar_label: Sauerkraut
description: Salt-fermented cabbage providing vegetable fibre and sodium.
food_page_layout: integrated
tags:
  - Food
  - Sauerkraut
  - Vegan
  - Vegetarian
  - Vitamin K2
list_image: /img/foods/sauerkraut/sauerkraut_thumb.webp
nutrition_per_100g:
  beta_carotene_ug: 8
  lutein_zeaxanthin_ug: 295
  sugar_g: 1.78
  vitamin_a_rae_ug: 1
  vitamin_k_ug: 13
  sat_fat_g: 0.034
  caprylic_g: 0.001
  fibre_g: 2.9
  carbs_g: 4.28
  kcal: 19
  choline_mg: 10.4
  vitamin_e_mg: 0.14
  capric_g: 0.001
  linoleic_g: 0.034
  calcium_mg: 30
  potassium_mg: 170
  zinc_mg: 0.19
  fat_g: 0.14
  vitamin_b3_mg: 0.143
  vitamin_b5_mg: 0.093
  vitamin_b6_mg: 0.13
  vitamin_c_mg: 14.7
  vitamin_b1_mg: 0.021
  vitamin_b2_mg: 0.022
  folate_ug: 24
  protein_g: 0.91
  iron_mg: 1.47
  magnesium_mg: 13
  phosphorus_mg: 20
  sodium_mg: 661
  copper_mg: 0.096
  manganese_mg: 0.151
  selenium_ug: 0.6
  pufa_18_3_unresolved_mg: 33
nutrition_source:
  database: USDA FoodData Central
  food_name: Sauerkraut, canned, solids and liquids
  fdc_id: 169279
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/sauerkraut/sauerkraut_medium.webp
legacy_list_image: /img/foods/sauerkraut/sauerkraut_thumb.webp
legacy_main_image: /img/foods/sauerkraut/sauerkraut_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Walther et al. (2013), Menaquinones, Bacteria, and the Food Supply. Review
      explicitly reports long-chain menaquinones in sauerkraut; amounts vary
      with fermentation.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC3941825/
    source_group: sauerkraut-k2
    public_note: >-
      Menaquinones have been reported in sauerkraut; content depends on
      fermentation.
    notes: fermented cabbage
    source_reference: '#food-source-3'
  - key: "arginine_usda_169279"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.053
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169279/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1429582."
    evidence_material: "Sauerkraut, canned, solids and liquids"
    preparation_state: "canned"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169279"
    label: "Serine"
    substance_id: "serine"
    value: 0.037
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169279/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1429585."
    evidence_material: "Sauerkraut, canned, solids and liquids"
    preparation_state: "canned"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Vitamin K2
    relationship: contains
    description: >-
      Menaquinones have been reported in sauerkraut; content depends on
      fermentation.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: sauerkraut|Vitamin K2
    presence_status: presence_supported_amount_unavailable
    evidence_source: Walther et al. (2013), Menaquinones, Bacteria, and the Food Supply
    evidence_material: fermented cabbage
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC3941825/
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Fermentation changes both the flavour and composition of cabbage. Lactic acid bacteria turn some of its sugars into organic acids, while the cabbage still supplies fibre. Unpasteurised sauerkraut may retain live cultures, and the amount of salt varies by product [[4]](#food-source-4) [[5]](#food-source-5).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Salt.** Use sauerkraut as an accompaniment and compare labels when choosing between products. A small 30 g side of the canned sauerkraut with liquid in the composition table contains about 200 mg sodium, around 10% of the 2 g/day EFSA considers safe and adequate for adults [[6]](#food-source-6). Use the label for a different product or a drained serving [[5]](#food-source-5).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Check the label for salt content and, if live cultures matter to you, whether the product was pasteurised. Follow its storage instructions.

### Preparation

- Serve a spoonful alongside beans, potatoes or a grain bowl.

</section>

<FoodRecipes tag="Sauerkraut" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Menaquinones vary by product.** Measurements in specific fermented samples cannot establish the amount in a commercial serving. A trial of a mixed fermented-food diet and a separate probiotic supplement trial also studied different exposures [[1]](#food-source-1) [[2]](#food-source-2) [[3]](#food-source-3).

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "fermented-foods", "explanation": "Salt fermentation changes the cabbage\u2019s sugars into organic acids. Check the product form before assuming it retains live cultures."}]}></BiologicalContributions>

## References

<span id="food-source-1" />

[1] Wastyk et al. (2021). [Gut-microbiota-targeted diets modulate human immune status](/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021). Studies a diet containing several types of fermented food.

<span id="food-source-2" />

[2] Pärtty et al. (2015). [A possible link between early probiotic intervention and the risk of neuropsychiatric disorders later in childhood: a randomized trial](/docs/papers/BRAIN-Diet-References#partty_possible_2015). Tests early probiotic supplementation as a separate intervention.

<span id="food-source-3" />

[3] Walther et al. (2013). [Menaquinones, bacteria, and the food supply](/docs/papers/BRAIN-Diet-References#food_composition_c525a727f948). Reviews the occurrence of menaquinones in foods and bacteria.

<span id="food-source-4" />

[4] Colorado State University Extension (2025). [Understanding and making sauerkraut](/docs/papers/BRAIN-Diet-References#csu_sauerkraut_fermentation). Explains lactic acid formation and the difference between processed and unpasteurised sauerkraut.

<span id="food-source-5" />

[5] USDA FoodData Central (2019). [Sauerkraut, canned, solids and liquids, FDC 169279](/docs/papers/BRAIN-Diet-References#usda_sauerkraut_169279). Source of the composition panel and sodium amount.

<span id="food-source-6" />

[6] EFSA NDA Panel (2019). [Dietary Reference Values for sodium](/docs/papers/BRAIN-Diet-References#efsa_drv_sodium_2019). Adult safe-and-adequate intake of 2 g per day.
