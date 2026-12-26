---
id: corn
title: Corn
sidebar_label: Corn
description: 'Carotenoid source (lutein, zeaxanthin) and complex carbohydrate'
tags:
  - Food
  - Corn
  - Vegan
  - Vegetarian
  - Lutein
  - Zeaxanthin
list_image: /img/foods/corn/corn_thumb.webp
nutrition_per_100g:
  vitamin_b1_mg: 0.155
  vitamin_b2_mg: 0.055
  folate_ug: 42
  fibre_g: 2
  iron_mg: 0.52
  magnesium_mg: 37
  phosphorus_mg: 89
  sodium_mg: 15
  copper_mg: 0.054
  manganese_mg: 0.163
  protein_g: 3.27
  fat_g: 1.35
  vitamin_b3_mg: 1.77
  sugar_g: 6.26
  calcium_mg: 2
  potassium_mg: 270
  zinc_mg: 0.46
  vitamin_b5_mg: 0.717
  vitamin_b6_mg: 0.093
  ala_mg: 14
  sat_fat_g: 0.325
  linoleic_g: 0.468
  vitamin_k_ug: 0.3
  vitamin_a_rae_ug: 9
  beta_carotene_ug: 47
  lutein_zeaxanthin_ug: 644
  carbs_g: 18.7
  kcal: 86
  vitamin_e_mg: 0.07
  choline_mg: 23
  capric_g: 0.003
  vitamin_c_mg: 6.8
  selenium_ug: 0.6
  omega3_mg: 14
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 14
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Corn, sweet, yellow, raw'
  fdc_id: 169998
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/corn/corn_medium.webp
legacy_list_image: /img/foods/corn/corn_thumb.webp
legacy_main_image: /img/foods/corn/corn_medium.webp
substance_relationships:
  - substance: Zeaxanthin
    relationship: contains
    description: >-
      Perry et al. (2009) identified zeaxanthin in studied cooked corn. A
      separate amount for this page’s preparation is not established.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: corn|Zeaxanthin
    evidence_source: 'Perry et al. (2009), values reproduced in Eisenhauer et al. (2017) Table 4'
    evidence_material: Studied cooked corn
    source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5331551/'
    presence_status: presence_supported_amount_unavailable
  - substance: Lutein
    relationship: contains
    description: >-
      Perry et al. (2009) identified lutein in studied cooked corn. A separate
      amount for this page’s preparation is not established.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: corn|Lutein
    evidence_source: 'Perry et al. (2009), values reproduced in Eisenhauer et al. (2017) Table 4'
    evidence_material: Studied cooked corn
    source_url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5331551/'
    presence_status: presence_supported_amount_unavailable
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_169998"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.131
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169998/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1486425."
    evidence_material: "Corn, sweet, yellow, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169998"
    label: "Serine"
    substance_id: "serine"
    value: 0.153
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169998/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1486428."
    evidence_material: "Corn, sweet, yellow, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Sweetcorn is a starchy vegetable that adds fibre and sweetness to meals. Yellow corn contains carotenoid pigments, and kernels, flour and refined starch differ in composition.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Yellow corn supplies lutein and zeaxanthin; a separate cooked-corn analysis is cited in the composition evidence [[7]](#food-source-7). Constituent-level visual and cognitive research does not establish a corn-specific effect [[1]](#food-source-1) [[2]](#food-source-2).
- Whole kernels and wholegrain cornmeal retain grain fibre; polenta made from refined meal may contain less.
- Corn and beans supply complementary plant proteins; they can be included alongside other protein foods.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use a cooked serving basis when weighing sweetcorn after cooking. The listed reference composition is for the raw yellow kernels.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Add corn to a mixed vegetable salad with an oil-based dressing. A human mixed-salad study found higher carotenoid absorption with added fat; it did not test corn alone [[6]](#food-source-6).
- Serve corn alongside other vegetables and pulses to diversify plant foods.

### Preparation

- Use sweetcorn kernels or wholegrain cornmeal according to the dish. Check the composition of the actual product and preparation.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Corn" withHeading />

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
    "explanation": "Sweetcorn adds a starchy plant food alongside legumes and leafy vegetables."
  }
]}
/>

## References

<span id="food-source-1" />

[1] Johnson et al. (2014). [Role of lutein and zeaxanthin in visual and cognitive function throughout the lifespan](/docs/papers/BRAIN-Diet-References#johnson_role_2014)

<span id="food-source-2" />

[2] Yagi et al. (2021). [Lutein Has a Positive Impact on Brain Health in Healthy Older Adults: A Systematic Review of Randomized Controlled Trials and Cohort Studies](/docs/papers/BRAIN-Diet-References#yagi_lutein_2021)

<span id="food-source-3" />

[3] Lieblein-Boff et al. (2015). [The effects of lutein and zeaxanthin on cognitive function: a systematic review](/docs/papers/BRAIN-Diet-References#lieblein-boff_cognitive_2015). Constituent-level cognitive research, not evidence for a corn meal or a fat-pairing effect.

<span id="food-source-4" />

[4] Vishwanathan et al. (2014). [Lutein is the predominant carotenoid in infant brain](/docs/papers/BRAIN-Diet-References#vishwanathan_lutein_2014)

<span id="food-source-5" />

[5] Kindel et al. (2010). [The mechanism of the formation and secretion of chylomicrons](/docs/papers/BRAIN-Diet-References#kindel_mechanism_2010). The mechanism of the formation and secretion of chylomicrons.

<span id="food-source-6" />

[6] Brown et al. (2004). [Carotenoid bioavailability is higher from salads ingested with full-fat than with fat-reduced salad dressings as measured with electrochemical detection](/docs/papers/BRAIN-Diet-References#brown_carotenoid_2004). Carotenoid bioavailability is higher from salads ingested with full-fat than with fat-reduced salad dressings as measured with electrochemical detection.

<span id="food-source-7" />

[7] Eisenhauer et al. (2017). [Lutein and Zeaxanthin—Food Sources, Bioavailability and Dietary Variety in Age-Related Macular Degeneration Protection](/docs/papers/BRAIN-Diet-References#eisenhauer_lutein_zeaxanthin_2017). Table 4 reports 202 µg trans-zeaxanthin and 202 µg trans-lutein per 100 g in the cooked corn measured by Perry et al. (2009).
