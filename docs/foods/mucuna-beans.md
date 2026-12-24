---
id: mucuna-beans
title: Mucuna Beans
sidebar_label: Mucuna Beans
description: Velvet bean seeds containing pharmacologically active L-DOPA
tags:
  - Food
  - Mucuna Beans
  - Vegan
  - Vegetarian
  - L-DOPA
list_image: /img/foods/mucuna-beans/mucuna-beans_thumb.webp
nutrition_per_100g: {}
main_image: /img/foods/mucuna-beans/mucuna-beans_medium.webp
legacy_list_image: /img/foods/mucuna-beans/mucuna-beans_thumb.webp
legacy_main_image: /img/foods/mucuna-beans/mucuna-beans_medium.webp
eaa_profile_applicable: false
nutrition_supplementary_sources:
  - key: ldopa_qual
    label: L-DOPA
    section: bioactive
    public_display: table
    amount_display: Present in studied seeds; cooked content not established
    status: Qualitative seed occurrence
    source_group: mucuna-ldopa
    public_note: 'Boonchoong et al. (2018): Mucuna pruriens var. utilis seed material.'
    source_note: >-
      Boonchoong et al. (2018), primary abstract: M. pruriens var. utilis seed
      samples, 3.54–3.70% w/w by HPLC (3.54–3.70 g per 100 g seed material). The
      record does not establish the moisture basis or a concentration for cooked
      beans.
    source_url: https://ejournals.swu.ac.th/index.php/pharm/article/view/10751
    source_reference: '#food-source-3'
substance_relationships:
  - substance: L-DOPA
    relationship: contains
    description: >-
      Boonchoong et al. (2018) confirmed L-DOPA in var. utilis seeds. A separate
      amount for cooked beans is not established.
    citation_keys:
      - boonchoong_ldopa_seeds_2018
    source_url: https://ejournals.swu.ac.th/index.php/pharm/article/view/10751
    evidence_material: >-
      Mucuna pruriens var. utilis seed material from studied Thai sources; not
      cooked beans, leaves, extract or supplement
    evidence_source: Boonchoong et al. (2018)
    source_reference: '#food-source-3'
substance_card_captions:
  L-DOPA: >-
    Boonchoong et al. (2018) confirmed L-DOPA in var. utilis seeds. Content in
    cooked beans is not established.
nutrition_unavailable: true
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: USDA FDC 2644281, Beans, cannellini, dry
  identity_failure: species
  reason: >-
    Cannellini is not Mucuna pruriens. Review ranges are not a coherent
    preparation-specific replacement panel.
  queue: system/specialist-composition-review-queue.md
food_page_layout: integrated
---

import {FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Mucuna, or velvet bean, is unusual among legumes because its seeds contain levodopa (L-DOPA), the precursor the body converts to dopamine. Levodopa is pharmacologically active. Seed measurements cannot establish how much remains after home preparation or what amount of cooked beans would be suitable.

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Preparation and safety.** Mucuna seeds contain levodopa, a pharmacologically active substance also used as a medicine. The available evidence does not establish a safe home-prepared serving or a safe residual levodopa level. Do not prepare or eat the beans at home based on the processing examples described here. The Dutch RIVM assessment concerns seed-extract supplements and does not establish the safety of cooked beans [[2]](#food-source-2) [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Raw seeds, cooked beans, extracts and supplements are distinct preparations. The published processing descriptions do not establish a safe residual levodopa concentration for a home-prepared serving [[1]](#food-source-1).

</section>

<FoodRecipes tag="Mucuna Beans" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

<span id="food-source-1" />

[1] Sowdhanya et al. (2024). [Nutritional significance of velvet bean and opportunities for its processing into value-added products](/docs/papers/BRAIN-Diet-References#sowdhanya_velvet_bean_2024). A review of composition and processing; it does not supply a single composition panel for cooked beans.


<span id="food-source-2" />

[2] Boonchoong et al. (2018). [Quantitative Analysis of L-DOPA in Mucuna pruriens Seeds by High Performance Liquid Chromatography](/docs/papers/BRAIN-Diet-References#boonchoong_ldopa_seeds_2018). Seed-specific evidence; not a cooked-food concentration.

<span id="food-source-3" />

[3] Boonchoong et al. (2018). [Boonchoong et al. (2018)](/docs/papers/BRAIN-Diet-References#boonchoong_ldopa_seeds_2018). Chromatographic measurements of levodopa in seeds. The results do not establish residual levels after cooking.

<span id="food-source-4" />

[4] RIVM (2024). [Be cautious when using nutritional supplements containing Mucuna pruriens](/docs/papers/BRAIN-Diet-References#rivm_mucuna_supplements_2024). Dutch assessment of Mucuna supplements. It does not establish a safe cooked-food exposure.
