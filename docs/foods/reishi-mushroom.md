---
id: reishi-mushroom
fcir_cases:
  - FCIR-014
title: Reishi Mushroom
sidebar_label: Reishi Mushroom
description: Fungal fruiting body containing polysaccharides.
food_page_layout: integrated
tags:
  - Food
  - Reishi Mushroom
  - Vegan
  - Vegetarian
  - Polysaccharides
list_image: /img/foods/reishi-mushroom/reishi-mushroom_thumb.webp
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: USDA FDC 2003603, 'Mushroom, beech'
  identity_failure: species
  reason: >-
    The entire quantitative panel — energy, macronutrients, minerals and vitamin
    B6 — was taken from a record for beech mushroom (Hypsizygus tessellatus), a
    culinary species unrelated to Ganoderma lucidum. The page's own
    supplementary notes stated that USDA holds no record for this mushroom while
    the panel silently published one for another fungus. No value here was ever
    a measurement of reishi, so none is retained. Composition is not carried
    across from a related mushroom.
  queue: system/specialist-composition-review-queue.md
  withdrawn_on: '2026-08-18'
main_image: /img/foods/reishi-mushroom/reishi-mushroom_medium.webp
legacy_list_image: /img/foods/reishi-mushroom/reishi-mushroom_thumb.webp
legacy_main_image: /img/foods/reishi-mushroom/reishi-mushroom_medium.webp
nutrition_supplementary_sources:
  - key: polysaccharides_qual
    label: Polysaccharides
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      A Systematic Review on Polysaccharides from Fungal Traditional Chinese
      Medicine (2023). Review identifies polysaccharides isolated from Ganoderma
      lucidum fruiting bodies.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC10574063/
    source_group: reishi-polys
    public_note: Reported in Ganoderma lucidum fruiting bodies.
    notes: Ganoderma lucidum fruiting bodies
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Polysaccharides
    relationship: contains
    description: Reported in Ganoderma lucidum fruiting bodies.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: reishi-mushroom|Polysaccharides
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      A Systematic Review on Polysaccharides from Fungal Traditional Chinese
      Medicine (2023)
    evidence_material: Ganoderma lucidum fruiting bodies
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC10574063/
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Studies of reishi (*Ganoderma lucidum*) have isolated polysaccharides, including beta-glucans, from its fruiting body [[3]](#food-source-3). An isolated fraction characterises the compounds researchers recovered under specific laboratory conditions. It does not tell us how much a cup of reishi infusion contains.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<FoodRecipes tag="Reishi Mushroom" withHeading />

<FoodBenefitSummarySlot />

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Research context

**Isolated reishi polysaccharides.** The review brings together studies of selected fungal preparations and compounds [[3]](#food-source-3). The other historical references cover mushroom vitamin D [[1]](#food-source-1) and quercetin [[2]](#food-source-2), respectively. Neither supplies reishi-specific evidence for claims about energy or stress.

</section>

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}
/>

## References

<span id="food-source-1" />

[1] Reviews mushroom vitamin D in dietary guidance. Starck et al. 2024. [Mushrooms: a food-based solution to vitamin D deficiency to include in dietary guidelines](/docs/papers/BRAIN-Diet-References#starck_mushrooms_2024)

<span id="food-source-2" />

[2] Reviews quercetin research. Boots et al. 2008. [Health effects of quercetin: From antioxidant to nutraceutical](/docs/papers/BRAIN-Diet-References#boots_health_2008)

<span id="food-source-3" />

[3] Fungal polysaccharides review (2023). [A systematic review on the research progress on polysaccharides from fungal traditional Chinese medicine](/docs/papers/BRAIN-Diet-References#food_composition_c029f537d0a3). Reviews characterised polysaccharides, including isolates from reishi fruiting bodies.
