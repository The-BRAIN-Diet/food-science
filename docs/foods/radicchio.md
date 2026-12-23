---
id: radicchio
title: Radicchio
sidebar_label: Radicchio
description: >-
  Bitter red chicory leaf; lutein and zeaxanthin are reported together, with
  vitamin K
food_page_layout: integrated
tags:
  - Food
  - Radicchio
  - Vegan
  - Vegetarian
  - Vitamin K
  - Lutein
  - Zeaxanthin
list_image: /img/foods/radicchio/radicchio_thumb.webp
nutrition_per_100g:
  kcal: 23
  protein_g: 1.43
  fat_g: 0.25
  sat_fat_g: 0.06
  carbs_g: 4.48
  sugar_g: 0.6
  fibre_g: 0.9
  choline_mg: 10.9
  linoleic_g: 0.093
  pufa_18_3_unresolved_mg: 16
  sodium_mg: 22
  calcium_mg: 19
  potassium_mg: 302
  zinc_mg: 0.62
  selenium_ug: 0.9
  copper_mg: 0.341
  manganese_mg: 0.138
  iron_mg: 0.57
  magnesium_mg: 13
  phosphorus_mg: 40
  vitamin_a_rae_ug: 1
  beta_carotene_ug: 16
  lutein_zeaxanthin_ug: 8832
  vitamin_c_mg: 8
  folate_ug: 60
  vitamin_k_ug: 255.2
  vitamin_e_mg: 2.26
  vitamin_b1_mg: 0.016
  vitamin_b2_mg: 0.028
  vitamin_b3_mg: 0.255
  vitamin_b5_mg: 0.269
  vitamin_b6_mg: 0.057
nutrition_source:
  database: USDA FoodData Central
  food_name: Radicchio, raw
  fdc_id: 168564
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-09-04'
main_image: /img/foods/radicchio/radicchio_medium.webp
legacy_list_image: /img/foods/radicchio/radicchio_thumb.webp
legacy_main_image: /img/foods/radicchio/radicchio_medium.webp
substance_relationships:
  - substance: Vitamin K
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin K in Radicchio, raw.  This vitamin K
      record is not a vitamin K2 measurement.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: radicchio|Vitamin K
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Radicchio, raw
    source_url: https://fdc.nal.usda.gov/food-details/168564/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Lutein
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Influence of UV radiation-absorbing foils on metabolites in lettuce
      cultivars (2023)
    evidence_material: radicchio-type Cichorium intybus Indigo leaves
    source_url: >-
      https://www.frontiersin.org/journals/food-science-and-technology/articles/10.3389/frfst.2023.1208100/full
    description: >-
      Individually documented in radicchio leaves; a separate fresh-food amount
      is unavailable.
    source_reference: '#food-source-4'
  - substance: Zeaxanthin
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Influence of UV radiation-absorbing foils on metabolites in lettuce
      cultivars (2023)
    evidence_material: radicchio-type Cichorium intybus Indigo leaves
    source_url: >-
      https://www.frontiersin.org/journals/food-science-and-technology/articles/10.3389/frfst.2023.1208100/full
    description: >-
      Individually documented in radicchio leaves; a separate fresh-food amount
      is unavailable.
    source_reference: '#food-source-4'
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_168564"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.105
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/168564/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1370414."
    evidence_material: "Radicchio, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
---

import {NutritionalGuidanceAndSafety, BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Raw radicchio provides vitamin K and the carotenoids lutein and zeaxanthin. The USDA record reports about 8.8 mg of the two carotenoids combined per 100 g [[3]](#food-source-3). Both pigments occur in the macula, the part of the retina used for detailed central vision [[2]](#food-source-2).

</FoodOverview>

<FoodPageLeadSections>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 40 g handful of raw radicchio provides about 102 µg of vitamin K, or 146% of the [EFSA adult adequate intake](https://doi.org/10.2903/j.efsa.2017.4780), and about 3.5 mg of lutein and zeaxanthin combined. Add the bitter leaves to a mixed salad to include a different leafy vegetable [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Serve sliced radicchio with a dressing containing oil or alongside avocado. A human mixed-salad study found higher lutein absorption with added avocado or avocado oil [[1]](#food-source-1).

### Preparation

- Slice raw radicchio finely for salads. Dry the leaves before dressing them.

</section>

<FoodRecipes tag="Radicchio" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

### Composition and source context

**Radicchio carotenoids.** The USDA result is a combined value for raw radicchio [[3]](#food-source-3). A separate experiment identified lutein and zeaxanthin in the Indigo cultivar under defined growing conditions [[4]](#food-source-4). The individual results from that cultivar do not establish individual amounts in the USDA record. The mixed-salad absorption study did not isolate radicchio [[1]](#food-source-1).

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "plant-diversity", "explanation": "Radicchio brings a red chicory leaf to meals alongside other leafy vegetables, pulses and grains."}]}
/>

## References

<span id="food-source-1" />

[1] Unlu et al. (2005). [Carotenoid Absorption from Salad and Salsa by Humans Is Enhanced by the Addition of Avocado or Avocado Oil](/docs/papers/BRAIN-Diet-References#unlu_carotenoid_2005). Adding avocado fruit or avocado oil to salad increased human absorption of α-carotene, β-carotene and lutein versus the same salad without added lipid.

<span id="food-source-2" />

[2] Johnson (2014). [Role of lutein and zeaxanthin in visual and cognitive function throughout the lifespan](/docs/papers/BRAIN-Diet-References#johnson_role_2014). This review is not a radicchio feeding trial. The table on this page reports lutein and zeaxanthin as one sum.

<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Radicchio, raw, SR Legacy, FDC 168564](/docs/papers/BRAIN-Diet-References#usda_radicchio_168564). Source for vitamin K and the combined lutein and zeaxanthin amount.

<span id="food-source-4" />

[4] Lettuce cultivar study (2023). [Influence of UV radiation-absorbing foils on secondary plant metabolites in three lettuce cultivars](/docs/papers/BRAIN-Diet-References#food_composition_4d6d5ad0c096). Identifies lutein and zeaxanthin in the radicchio-type Indigo cultivar.
