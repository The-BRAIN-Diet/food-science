---
id: mankai
title: Mankai (Duckweed)
sidebar_label: Mankai
description: Cultivated duckweed studied as a plant protein, with iron documented in the studied crop.
tags:
  - Food
  - Mankai
  - Vegan
  - Vegetarian
  - Iron
  - ALA
list_image: /img/foods/mankai/mankai_thumb.webp
nutrition_per_100g: {}
nutrition_source:
  database: USDA FoodData Central
  status: no_match
  slug: mankai
  note: >-
    No USDA match; add query to scripts/usda-map.json or run with USDA_API_KEY
    for fetch.
main_image: /img/foods/mankai/mankai_medium.webp
main_image_source:
  url: >-
    https://www.backyardboss.net/look-closely-to-see-worlds-smallest-flower-wolffia-globosa/
  label: Backyard Boss
legacy_list_image: /img/foods/mankai/mankai_thumb.webp
legacy_main_image: /img/foods/mankai/mankai_medium.webp
nutrition_supplementary_sources:
  - key: iron_qual
    label: Iron
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      The Metabolomic-Gut-Clinical Axis of Mankai Plant-Derived Dietary
      Polyphenols (2021). Trial describes cultivated Wolffia globosa Mankai as
      an iron-containing food; dry matter/shake intake percentages not converted
      into fresh composition.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8229908/
    source_group: mankai-iron
    public_note: Reported in cultivated Wolffia globosa Mankai.
    notes: cultivated Wolffia globosa Mankai
    source_reference: '#food-source-2'
  - key: ala_qual
    label: ALA
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Freshwater Macrophytes: A Potential Source of Minerals and Fatty Acids
      (2022). Individual C18:3n-3 ALA is identified in Wolffia globosa; no
      unspecified 18:3 inference.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9036174/
    source_group: mankai-ala
    public_note: Contains alpha-linolenic acid; content varies with cultivation.
    notes: Wolffia globosa biomass
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Iron
    relationship: contains
    description: Reported in cultivated Wolffia globosa Mankai.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: mankai|Iron
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      The Metabolomic-Gut-Clinical Axis of Mankai Plant-Derived Dietary
      Polyphenols (2021)
    evidence_material: cultivated Wolffia globosa Mankai
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8229908/
    source_reference: '#food-source-2'
  - substance: ALA
    relationship: contains
    description: Contains alpha-linolenic acid; content varies with cultivation.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: mankai|ALA
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Freshwater Macrophytes: A Potential Source of Minerals and Fatty Acids
      (2022)
    evidence_material: Wolffia globosa biomass
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9036174/
    source_reference: '#food-source-3'
substance_review_candidates: []
food_page_layout: integrated
---

import {BiologicalContributions, FoodStudyDetails, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodKeyNutritionalHighlights, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Mankai is a cultivated duckweed studied as a source of plant protein. A human feeding study measured amino-acid levels in the blood after a meal containing Mankai, showing how those levels changed after eating it. Iron has been documented in the studied crop. Dependable iron and vitamin B12 provision has yet to be established for duckweed products generally.

</FoodOverview>

<FoodPageLeadSections>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Check the identity and composition of the product. Whole duckweed and powders have separate preparation and composition records.


</section>

<FoodRecipes tag="Mankai" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Iron in the tested material.** The freshwater-plant analysis identifies iron [[3]](#food-source-3). It does not establish a serving amount for cultivated Mankai.

</FoodNutrition>



<BiologicalContributions foodId={frontMatter.id}>
<FoodStudyDetails id="mankai-equal-protein-feeding-study" title="Study details · Post-meal amino acids and vitamin B12">
  <p>In a feeding study with 36 men, meals containing cultivated Mankai, peas or soft cheese each supplied 30 g of protein. Several indispensable amino acids rose in the blood after the Mankai meal. The branched-chain amino-acid response was larger after soft cheese. <a href="#food-source-1">[1]</a></p>
  <p>At 180 minutes, the exploratory serum B12 change was greater after Mankai than after the other meals, while the change from baseline within the Mankai group was statistically inconclusive. This acute assay did not establish the active cobalamin forms or long-term B12 adequacy. <a href="#food-source-1">[1]</a></p>
  <p>The 30 g figure is protein in the experimental meal. The separate dry-weight cobalamin assay and ordinary wet-food composition use different materials and denominators.</p>
</FoodStudyDetails>
</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Kaplan et al. (2019). [Protein bioavailability of Wolffia globosa duckweed, a novel aquatic plant – A randomized controlled trial](/docs/papers/BRAIN-Diet-References#kaplan_protein_2019). A human feeding study of the post-meal amino-acid response to cultivated Mankai. It does not establish a general duckweed B12 serving value.

<span id="food-source-2" />

[2] Yaskolka Meir et al. (2021). [The Metabolomic-Gut-Clinical Axis of Mankai Plant-Derived Dietary Polyphenols (2021)](/docs/papers/BRAIN-Diet-References#food_composition_c59c415b3a36). Examines metabolites associated with polyphenols from cultivated Mankai under the tested conditions.

<span id="food-source-3" />

[3] Freshwater macrophyte study (2022). [Freshwater Macrophytes: A Potential Source of Minerals and Fatty Acids (2022)](/docs/papers/BRAIN-Diet-References#food_composition_144b48850b91). Compares composition of freshwater aquatic plants. Findings depend on the sampled species and cultivation conditions.
