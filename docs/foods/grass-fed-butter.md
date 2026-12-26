---
id: grass-fed-butter
title: Grass-Fed Butter
sidebar_label: Grass-Fed Butter
description: "Butter made from milk from grass-fed cows, with a product-dependent nutrient profile."
tags:
  - Food
  - Grass-Fed Butter
  - Vegetarian
  - Vitamin A
  - Vitamin K2
  - Selenium
list_image: /img/foods/grass-fed-butter/grass-fed-butter_thumb.webp
nutrition_per_100g: {}
protein_profile_note: Complete essential amino acid profile.
main_image: /img/foods/grass-fed-butter/grass-fed-butter_medium.webp
legacy_list_image: /img/foods/grass-fed-butter/grass-fed-butter_thumb.webp
legacy_main_image: /img/foods/grass-fed-butter/grass-fed-butter_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Schurgers and Vermeer (2000), Determination of phylloquinone and
      menaquinones in food. Primary abstract explicitly identifies K2 in butter,
      egg yolk, natto and cheese. No total vitamin K value used as K2.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pubmed.ncbi.nlm.nih.gov/11356998/
    source_group: vitamin-k2
    public_note: Contains menaquinones (vitamin K2); the amount is product-dependent.
    notes: butter, egg yolk or fermented soybean food
    source_reference: '#food-source-6'
substance_relationships:
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Preformed vitamin A (retinol and retinyl esters)
    process: Oxidation to retinal, then to retinoic acid
    description: >-
      This page uses the unsalted-butter panel, 684 µg RAE vitamin A per 100 g,
      not a separate grass-fed vitamin A assay. The dominant precursor is
      preformed vitamin A. The food is not recorded as containing retinoic acid.
    citation_keys:
      - duester_retinoic_acid_2008
      - harrison_vitamin_a_absorption_2012
  - substance: Selenium
    relationship: contains
    description: >-
      Selenium is documented in butter; the generic record does not establish a
      grass-fed-specific amount.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: grass-fed-butter|Selenium
    presence_status: presence_supported_amount_unavailable
    evidence_source: USDA FoodData Central, Butter, without salt (FDC 173430)
    evidence_material: Butter, without salt
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    source_reference: '#food-source-7'
  - substance: Vitamin A
    relationship: contains
    description: >-
      Contains vitamin A; the generic butter record does not establish a
      grass-fed-specific amount.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: grass-fed-butter|Vitamin A
    presence_status: presence_supported_amount_unavailable
    evidence_source: USDA FoodData Central, Butter, without salt (FDC 173430)
    evidence_material: Butter, without salt
    source_url: https://fdc.nal.usda.gov/food-details/173430/nutrients
    source_reference: '#food-source-7'
  - substance: Vitamin K2
    relationship: contains
    description: Contains menaquinones (vitamin K2); the amount is product-dependent.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: grass-fed-butter|Vitamin K2
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Schurgers and Vermeer (2000), Determination of phylloquinone and
      menaquinones in food
    evidence_material: butter, egg yolk or fermented soybean food
    source_url: https://pubmed.ncbi.nlm.nih.gov/11356998/
    source_reference: '#food-source-6'
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: Butter, without salt
  identity_failure: >-
    production identity: unsalted butter is not an identified grass-fed butter
    product
  reason: >-
    production identity: unsalted butter is not an identified grass-fed butter
    product
  queue: system/specialist-composition-review-queue.md
nutrition_unavailable: true
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 5, preparation: "grass-fed butter", observations: {
}}

<FoodOverview>

Grass-fed butter is a concentrated dairy fat. The cited butter comparison found higher vitamin K1 and menaquinone-4 (MK-4, a form of vitamin K2) in butter from pasture-fed cows than in butter from cows fed a total mixed ration [[2]](#food-source-2).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Variation with feed.** Pasture-based comparisons reported differences in vitamin K forms and fatty acids. The unsalted butter reference is a generic comparator [[2]](#food-source-2) [[7]](#food-source-7).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use around 5 g to finish vegetables or grains. Keep portion size in mind because butter is a concentrated source of saturated fat.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Add it near the end of cooking to bring out its flavour.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Grass-Fed Butter" withHeading />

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

[1] Daley et al. (2010). [A review of nutritional differences between grass-fed and grain-fed beef](/docs/papers/BRAIN-Diet-References#daley_grassfed_2010). This review concerns beef. The butter-specific comparison is reference [2].

<span id="food-source-2" />

[2] Pasture-fed milk butter shows higher vitamin K1 and MK-4 than total-mixed-ration butter. Zhou et al. 2025. [The effect of bovine diets and stages of lactation on vitamin K content in butter and Cheddar cheese](/docs/papers/BRAIN-Diet-References#zhou_vitamin_k_pasture_butter_2025)

<span id="food-source-3" />

[3] Butter, cheese, and egg yolk contribute dietary vitamin K2 (menaquinones). Schurgers & Vermeer 2000. [Determination of Phylloquinone and Menaquinones in Food](/docs/papers/BRAIN-Diet-References#schurgers_phylloquinone_menaquinones_2000)

<span id="food-source-4" />

[4] Hard cheeses are major Western sources of longer-chain menaquinones. Vermeer et al. 2018. [Menaquinone Content of Cheese](/docs/papers/BRAIN-Diet-References#vermeer_menaquinone_cheese_2018)

<span id="food-source-5" />

[5] C15:0 in dairy fat; circulating levels associate with cardiometabolic benefit and candidate essential-fatty-acid status. Venn-Watson et al. 2020. [Efficacy of dietary odd-chain saturated fatty acid pentadecanoic acid parallels broad associated health benefits in humans: could it be essential?](/docs/papers/BRAIN-Diet-References#venn_watson_c15_2020)

<span id="food-source-6" />

[6] Schurgers & Vermeer (2000). [Determination of phylloquinone and menaquinones in food](/docs/papers/BRAIN-Diet-References#food_composition_a955736e9d48). Food-specific vitamin K forms.

<span id="food-source-7" />

[7] USDA (2018). [FoodData Central 173430, unsalted butter](/docs/papers/BRAIN-Diet-References#usda_butter_unsalted_173430). Generic comparator for the grass-fed product.
