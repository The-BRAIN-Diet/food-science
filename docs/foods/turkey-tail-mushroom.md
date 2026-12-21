---
id: turkey-tail-mushroom
fcir_cases:
  - FCIR-015
title: Turkey Tail Mushroom
sidebar_label: Turkey Tail Mushroom
description: Bracket fungus containing beta-glucan polysaccharides.
food_page_layout: integrated
tags:
  - Food
  - Turkey Tail Mushroom
  - Vegan
  - Vegetarian
  - Polysaccharides
  - Beta-Glucans
list_image: /img/foods/turkey-tail-mushroom/turkey-tail-mushroom_thumb.webp
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: USDA FDC 2003603, 'Mushroom, beech'
  identity_failure: species
  reason: >-
    The entire quantitative panel — energy, macronutrients, minerals and vitamin
    B6 — was taken from a record for beech mushroom (Hypsizygus tessellatus), a
    soft culinary species. Turkey tail is Trametes versicolor, a woody bracket
    fungus that is decocted rather than eaten as an edible portion, so a per-100
    g culinary panel would misdescribe it even if the species matched. No value
    here was ever a measurement of turkey tail, so none is retained.
  queue: system/specialist-composition-review-queue.md
  withdrawn_on: '2026-08-18'
main_image: /img/foods/turkey-tail-mushroom/turkey-tail-mushroom_medium.webp
legacy_list_image: /img/foods/turkey-tail-mushroom/turkey-tail-mushroom_thumb.webp
legacy_main_image: /img/foods/turkey-tail-mushroom/turkey-tail-mushroom_medium.webp
nutrition_supplementary_sources:
  - key: beta_glucans_qual
    label: Beta-Glucans
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Sari et al. (2017), Food Chemistry 216:45–51. Named species identified;
      enzymatic beta-glucan measurements of fruiting material in Tables 1 and 3.
      Quantities expressed per dry mass; no fresh-food conversion.
    public_note: >-
      Beta-glucans occur in the fruiting body; dry-mass assays are not
      fresh-food amounts.
    source_group: mushroom-glucans
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    notes: mushroom fruiting bodies
    source_reference: '#food-source-3'
  - key: polysaccharides_qual
    label: Polysaccharides
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Sari et al. (2017), Food Chemistry 216:45–51. Table 3 identifies
      beta-glucan polysaccharides in Trametes versicolor fruiting bodies; not an
      extract yield applied to whole material.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    source_group: turkey-polys
    public_note: >-
      Contains beta-glucan polysaccharides; extract composition is not
      whole-mushroom composition.
    notes: Trametes versicolor fruiting bodies
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Beta-Glucans
    relationship: contains
    description: >-
      Beta-glucans occur in the fruiting body; dry-mass assays are not
      fresh-food amounts.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: turkey-tail-mushroom|Beta-Glucans
    presence_status: presence_supported_amount_unavailable
    evidence_source: Sari et al. (2017), Food Chemistry 216:45–51
    evidence_material: mushroom fruiting bodies
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    source_reference: '#food-source-3'
  - substance: Polysaccharides
    relationship: contains
    description: >-
      Contains beta-glucan polysaccharides; extract composition is not
      whole-mushroom composition.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: turkey-tail-mushroom|Polysaccharides
    presence_status: presence_supported_amount_unavailable
    evidence_source: Sari et al. (2017), Food Chemistry 216:45–51
    evidence_material: Trametes versicolor fruiting bodies
    source_url: >-
      https://prod-media.megazyme.com/media/pdf/25/07/d6/screening-of-beta-glucan-contents-in-commercially-cultivated-and-wild-sari-et-al-2017.pdf
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Turkey tail (*Trametes versicolor*) is a tough bracket fungus with beta-glucans in its fruiting body. Researchers measured them in dried material [[3]](#food-source-3). That assay cannot establish the amount in an infusion or identify its beta-glucan content with the composition of a commercial extract.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<FoodRecipes tag="Turkey Tail Mushroom" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

**Fruiting-body beta-glucans.** The study measured beta-glucans per dry mass [[3]](#food-source-3). PSK and PSP are distinct preparations discussed in the wider literature; the assay gives no separate amounts for them. The vitamin D review [[1]](#food-source-1) and yeast beta-glucan trial [[2]](#food-source-2) do not establish dietary effects of turkey tail.

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Reviews mushroom vitamin D in dietary guidance. Starck et al. 2024. [Mushrooms: a food-based solution to vitamin D deficiency to include in dietary guidelines](/docs/papers/BRAIN-Diet-References#starck_mushrooms_2024)

<span id="food-source-2" />

[2] Tests a yeast beta-glucan and multivitamin preparation. Lacasa et al. 2023. [Yeast Beta-Glucan Supplementation with Multivitamins Attenuates Cognitive Impairments in Individuals with Myalgic Encephalomyelitis/Chronic Fatigue Syndrome: A Randomized, Double-Blind, Placebo-Controlled Trial](/docs/papers/BRAIN-Diet-References#lacasa_yeast_2023)

<span id="food-source-3" />

[3] Sari et al. (2017). [Screening of beta-glucan contents in commercially cultivated and wild growing mushrooms](/docs/papers/BRAIN-Diet-References#food_composition_6047947d4ba6). Reports measurements in dried fungal material.
