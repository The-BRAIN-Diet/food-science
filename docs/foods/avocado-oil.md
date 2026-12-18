---
id: avocado-oil
fcir_cases:
  - FCIR-008
title: Avocado Oil
sidebar_label: Avocado Oil
description: Monounsaturated culinary oil dominated by oleic acid
tags:
  - Food
  - Avocado Oil
  - Vegan
  - Vegetarian
  - Oleic Acid
  - Vitamin E
list_image: /img/foods/avocado-oil/avocado-oil_thumb.webp
nutrition_per_100g:
  sat_fat_g: 11.56
  fat_g: 100
  kcal: 884
  linoleic_g: 12.53
  oleic_g: 67.889
  pufa_18_3_unresolved_mg: 957
nutrition_source:
  database: USDA FoodData Central
  food_name: Oil, avocado
  fdc_id: 173573
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-16'
public_display:
  oleic_g: table
main_image: /img/foods/avocado-oil/avocado-oil_medium.webp
legacy_list_image: /img/foods/avocado-oil/avocado-oil_thumb.webp
legacy_main_image: /img/foods/avocado-oil/avocado-oil_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_e_qual
    label: Vitamin E
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Green and Wang (2020), First report on quality and purity evaluations of
      avocado oil sold in the US. Primary analysis identifies alpha-tocopherol
      in avocado oils; separate tocopherol forms are not all counted as
      alpha-tocopherol.
    public_note: Contains alpha-tocopherol (vitamin E); content varies with processing.
    source_group: avocadooil-e
    public_display: internal-only
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://doi.org/10.1016/j.foodcont.2020.107328
    notes: avocado oil
    source_reference: '#food-source-4'
substance_relationships:
  - substance: Oleic Acid
    relationship: contains
    description: USDA FoodData Central reports oleic acid in Oil, avocado.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: avocado-oil|Oleic Acid
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Oil, avocado
    source_url: https://fdc.nal.usda.gov/food-details/173573/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Vitamin E
    relationship: contains
    description: Contains alpha-tocopherol (vitamin E); content varies with processing.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: avocado-oil|Vitamin E
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Green and Wang (2020), First report on quality and purity evaluations of
      avocado oil sold in the US
    evidence_material: avocado oil
    source_url: https://doi.org/10.1016/j.foodcont.2020.107328
    source_reference: '#food-source-4'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview hasScience>

Avocado oil is a monounsaturated-fat culinary oil whose main fatty acid is **oleic acid** [[1]](#food-source-1). Composition varies with cultivar and processing, so it should not be treated as one fixed oil.

Within the BRAIN Diet, it can help absorb carotenoids from salads and salsa [[2]](#food-source-2). Prefer whole avocado when fibre and potassium also matter. Fat quality, oil grade and the rest of the meal still matter more than isolated oil intake.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Oleic acid** is the main fatty acid; composition varies by cultivar and processing [[1]](#food-source-1).
- Adding avocado oil to salad helps absorb carotenoids from vegetables [[2]](#food-source-2).
- Refined and extra-virgin grades differ; prefer whole avocado when fibre and potassium also matter [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & use.** Use as a dressing or cooking fat, accounting for the amount of oil already in the meal. Whole avocado also supplies fibre and potassium.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Pair with carotenoid-rich vegetables; avocado oil and avocado fruit both enhanced carotenoid absorption in the same human trial [[2]](#food-source-2).

### Preparation

- Smoke point and heat stability depend on refining and product quality; extra-virgin avocado oil should not be assumed to have a higher smoke point than extra-virgin olive oil [[1]](#food-source-1) [[3]](#food-source-3).

</section>

<span id="recipes" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  principalRelationshipIds={['BRS3-FM2-PM5::PM5-DIT-1']}
/>

## References

<span id="food-source-1" />

[1] Fernandes et al. (2018). [Chemical characterization of commercial and single-variety avocado oils](/docs/papers/BRAIN-Diet-References#fernandes_avocado_oil_2018). Specialist characterisation of commercial and single-variety avocado oils; Woolf and colleagues proposed oleic at 60–80% of fatty acids, with cultivar and processing changing the profile, and the 67.889 g/100 g figure on this page is from USDA SR Legacy Oil, avocado, not from this paper.

<span id="food-source-2" />

[2] Unlu et al. (2005). [Carotenoid Absorption from Salad and Salsa by Humans Is Enhanced by the Addition of Avocado or Avocado Oil](/docs/papers/BRAIN-Diet-References#unlu_carotenoid_2005). Avocado oil (and avocado fruit) added to salad increased human absorption of α-carotene, β-carotene and lutein versus salad without avocado lipid.

<span id="food-source-3" />

[3] Flores et al. (2019). [Avocado Oil: Characteristics, Properties, and Applications](/docs/papers/BRAIN-Diet-References#flores_avocado_oil_2019)

<span id="food-source-4" />

[4] Green and Wang (2020). [Quality and purity evaluations of avocado oil sold in the US](/docs/papers/BRAIN-Diet-References#food_composition_027885bbbf98). Identifies tocopherols in the oils examined.

<span id="food-source-5" />

[5] USDA (2018). [FoodData Central SR Legacy 173573](/docs/papers/BRAIN-Diet-References#usda_avocado_oil_173573). Composition for avocado oil.
