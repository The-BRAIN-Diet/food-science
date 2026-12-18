---
id: cordyceps-mushroom
fcir_cases:
  - FCIR-016
title: Cordyceps Mushroom
sidebar_label: Cordyceps Mushroom
description: >-
  Medicinal mushroom traditionally used to support energy, endurance, and
  mitochondrial function
tags:
  - Food
  - Cordyceps Mushroom
  - Vegan
  - Vegetarian
  - Polysaccharides
list_image: /img/foods/cordyceps-mushroom/cordyceps-mushroom_thumb.webp
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: USDA FDC 2003603, 'Mushroom, beech'
  identity_failure: species
  reason: >-
    The entire quantitative panel — energy, macronutrients, minerals and vitamin
    B6 — was taken from a record for beech mushroom (Hypsizygus tessellatus),
    the same record used on the reishi and turkey tail pages. Cordyceps is an
    entomopathogenic fungus, and the material sold is usually cultivated
    Cordyceps militaris stroma or a mycelial preparation, neither of which is a
    culinary mushroom. No value here was ever a measurement of cordyceps.
  queue: system/specialist-composition-review-queue.md
  withdrawn_on: '2026-08-18'
main_image: /img/foods/cordyceps-mushroom/cordyceps-mushroom_medium.webp
legacy_list_image: /img/foods/cordyceps-mushroom/cordyceps-mushroom_thumb.webp
legacy_main_image: /img/foods/cordyceps-mushroom/cordyceps-mushroom_medium.webp
nutrition_supplementary_sources:
  - key: polysaccharides_qual
    label: Polysaccharides
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Structural Elucidation and Activities of Cordyceps militaris-Derived
      Polysaccharides (2022). Fruiting-body section identifies polysaccharides
      independently of fermentation-broth/extracellular yields.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9193282/
    source_group: cordyceps-polys
    public_note: >-
      Polysaccharides occur in Cordyceps militaris fruiting bodies; extracts and
      mycelial products differ.
    notes: cultivated Cordyceps militaris fruiting bodies
    source_reference: '#food-source-2'
substance_relationships:
  - substance: Polysaccharides
    relationship: contains
    description: >-
      Polysaccharides occur in Cordyceps militaris fruiting bodies; extracts and
      mycelial products differ.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: cordyceps-mushroom|Polysaccharides
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Structural Elucidation and Activities of Cordyceps militaris-Derived
      Polysaccharides (2022)
    evidence_material: cultivated Cordyceps militaris fruiting bodies
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9193282/
    source_reference: '#food-source-2'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview hasScience>

Cordyceps products can contain different species, fungal materials and extracts. The composition and research findings for one preparation cannot be transferred to another by name alone.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Composition gap.** The quantitative panel has been withdrawn. The qualitative evidence and its material-specific qualifications remain in the composition and references.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Check the species and preparation on the label. The withdrawn composition panel cannot support a serving estimate.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Store supplements in a cool, dry place away from light

### Preparation

- Most commonly consumed as a supplement or extract rather than whole mushroom
- Available as powder, capsules, or liquid extracts
- Can be added to teas, smoothies, or other beverages
- Quality and bioactive compound content can vary significantly between products

</section>

<FoodRecipes tag="Cordyceps Mushroom" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
/>

## References

<span id="food-source-1" />

[1] Cordycepin and polysaccharide bioactives in functional mushroom matrices. Yeo et al. 2023. [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023)

<span id="food-source-2" />

[2] Cited study (2022). [Structural Elucidation and Activities of Cordyceps militaris-Derived Polysaccharides (2022)](/docs/papers/BRAIN-Diet-References#food_composition_fc8d90311518). Existing evidence source for the material described.
