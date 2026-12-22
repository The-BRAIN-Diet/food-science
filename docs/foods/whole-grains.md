---
id: whole-grains
title: Whole Grains
sidebar_label: Whole Grains
description: General category of whole grain foods
food_page_layout: integrated
tags:
  - Food
  - Whole Grains
  - Vegan
  - Vegetarian
  - Magnesium
  - Zinc
  - Iron
list_image: /img/foods/whole-grains/whole-grains_thumb.webp
nutrition_per_100g: {}
amino_acid_strengths: >-
  Relatively higher in methionine than legumes; lysine-limited like other
  grains.
limiting_amino_acids: Lysine (typical of grains).
complementary_pairings: >-
  Lentils, chickpeas, or other legumes for complete essential amino acid
  profile.
main_image: /img/foods/whole-grains/whole-grains_medium.webp
legacy_list_image: /img/foods/whole-grains/whole-grains_thumb.webp
legacy_main_image: /img/foods/whole-grains/whole-grains_medium.webp
substance_relationships:
  - substance: Magnesium
    relationship: contains
    description: Documented in whole wheat; content varies among whole grains.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: whole-grains|Magnesium
    presence_status: presence_supported_amount_unavailable
    evidence_source: USDA SR Legacy, Wheat, hard red winter (FDC 168890)
    evidence_material: whole wheat grain
    source_url: https://fdc.nal.usda.gov/food-details/168890/nutrients
    source_reference: '#food-source-3'
  - substance: Iron
    relationship: contains
    description: Documented in whole wheat; content varies among whole grains.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: whole-grains|Iron
    presence_status: presence_supported_amount_unavailable
    evidence_source: USDA SR Legacy, Wheat, hard red winter (FDC 168890)
    evidence_material: whole wheat grain
    source_url: https://fdc.nal.usda.gov/food-details/168890/nutrients
    source_reference: '#food-source-3'
  - substance: Zinc
    relationship: contains
    description: Documented in whole wheat; content varies among whole grains.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: whole-grains|Zinc
    presence_status: presence_supported_amount_unavailable
    evidence_source: USDA SR Legacy, Wheat, hard red winter (FDC 168890)
    evidence_material: whole wheat grain
    source_url: https://fdc.nal.usda.gov/food-details/168890/nutrients
    source_reference: '#food-source-3'
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: Buckwheat, whole grain
  identity_failure: 'category: a buckwheat record is not whole grains generally'
  reason: 'category: a buckwheat record is not whole grains generally'
  queue: system/specialist-composition-review-queue.md
nutrition_unavailable: true
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodAminoAcidProfile, FoodKeyNutritionalHighlights} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Whole grains keep the bran, germ and endosperm together. Retaining those parts preserves the grain’s fibre and nutrients. The type of fibre still depends on the grain: oats and barley, for example, supply beta-glucan, a soluble fibre. The grain and preparation matter when choosing a serving.

</FoodOverview>

<FoodPageLeadSections>
<FoodKeyNutritionalHighlights>

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Cereal proteins tend to provide relatively little lysine. Pulses supply lysine and can complement whole grains across meals [[1]](#food-source-1) [[2]](#food-source-2).

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>
<NutritionalGuidanceAndSafety>

- **Choosing a serving.** Choose the grain and preparation first. For example, 40 g of dry hard red winter wheat supplies about 4.9 g fibre (20% of the EFSA adult adequate intake) before cooking [[3]](#food-source-3). For porridge, use the separate [cooked oats](/docs/foods/oats/) record. Water uptake and grain type affect the amount in a weighed serving.
- **Coeliac disease.** Wheat, barley and rye contain gluten even when whole. For alternatives, choose suitable gluten-free whole grains, such as brown rice or quinoa [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Prefer minimally refined whole-kernel or whole-flour products where tolerated.
- Soaking, fermentation, and cooking method can alter tolerance and functional texture.

</section>

<FoodRecipes tag="Whole Grains" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

The hard red winter wheat panel is a single composition example. Its quantities do not apply to all whole grains.

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern":"plant-diversity","explanation":"Whole oats, barley and wheat bring different grain fibres to a diet that also includes pulses and vegetables."},{"pattern":"protein-diversity","explanation":"Whole cereal grains can be paired with pulses, which contribute lysine to complement grain protein."}]}></BiologicalContributions>

## References

<span id="food-source-1" />

[1] FAO (2013). [Protein quality evaluation framework (DIAAS)](/docs/papers/BRAIN-Diet-References#fao_diaas_2013)

<span id="food-source-2" />

[2] Mariotti & Gardner (2019). [Plant-protein adequacy, limiting amino acids, and practical complementarity](/docs/papers/BRAIN-Diet-References#mariotti_dietary_2019)

<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Wheat, hard red winter (FDC 168890)](/docs/papers/BRAIN-Diet-References#usda_wheat_hard_red_winter_168890). Illustrative grain composition panel.

<span id="food-source-4" />

[4] NHS (2023). [Coeliac disease treatment](/docs/papers/BRAIN-Diet-References#nhs_coeliac_diet). UK guidance on which grains contain gluten and on suitable alternatives.
