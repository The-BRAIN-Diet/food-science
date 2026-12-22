---
id: seaweed
title: Seaweed
sidebar_label: Seaweed
description: Iodine, EPA (in red algae), magnesium, and trace minerals
food_page_layout: integrated
tags:
  - Food
  - Seaweed
  - Vegan
  - Vegetarian
  - Iodine
  - Omega-3 Fatty Acids
  - Magnesium
list_image: /img/foods/seaweed/seaweed_thumb.webp
nutrition_per_100g: {}
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/seaweed/seaweed_medium.webp
legacy_list_image: /img/foods/seaweed/seaweed_thumb.webp
legacy_main_image: /img/foods/seaweed/seaweed_medium.webp
nutrition_supplementary_sources:
  - key: iodine_qual
    label: Iodine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Seaweed bioactives: A comprehensive review of nutritional and functional
      roles (2026). Composition review explicitly identifies iodine, magnesium
      and individual omega-3 fatty acids in edible marine algae; no single kelp
      panel represents the category.
    public_note: >-
      Reported in edible seaweeds; species and preparation strongly affect
      content.
    source_group: seaweed-presence
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13141609/
    notes: edible seaweed species
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Omega-3 Fatty Acids
    relationship: contains
    description: >-
      Reported in edible seaweeds; species and preparation strongly affect
      content.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: seaweed|Omega-3 Fatty Acids
    presence_status: product_or_preparation_dependent
    evidence_source: >-
      Seaweed bioactives: A comprehensive review of nutritional and functional
      roles (2026)
    evidence_material: edible seaweed species
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13141609/
    source_reference: '#food-source-3'
  - substance: Magnesium
    relationship: contains
    description: >-
      Reported in edible seaweeds; species and preparation strongly affect
      content.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: seaweed|Magnesium
    presence_status: product_or_preparation_dependent
    evidence_source: >-
      Seaweed bioactives: A comprehensive review of nutritional and functional
      roles (2026)
    evidence_material: edible seaweed species
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13141609/
    source_reference: '#food-source-3'
  - substance: Iodine
    relationship: contains
    description: >-
      Reported in edible seaweeds; species and preparation strongly affect
      content.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: seaweed|Iodine
    presence_status: product_or_preparation_dependent
    evidence_source: >-
      Seaweed bioactives: A comprehensive review of nutritional and functional
      roles (2026)
    evidence_material: edible seaweed species
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13141609/
    source_reference: '#food-source-3'
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: Seaweed, kelp, raw
  identity_failure: 'species/category: raw kelp is not a composition for all edible seaweeds'
  reason: 'species/category: raw kelp is not a composition for all edible seaweeds'
  queue: system/specialist-composition-review-queue.md
nutrition_unavailable: true
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Edible seaweeds can provide iodine, which the thyroid uses to make hormones. The amount depends strongly on the species and product. The composition notes describe several kinds of seaweed, so they cannot give an iodine amount for a generic serving [[3]](#food-source-3).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Excess iodine.** Kelp such as kombu can contain enough iodine to make regular intake excessive, especially when combined with seaweed supplements. Regular excess can disrupt thyroid function and may affect the heart or kidneys. Check the species and any iodine amount on the label [[4]](#food-source-4).
- **Who should take particular care.** France’s food safety agency ANSES advises people with thyroid disorders, heart disease or kidney failure and those taking iodine-containing medicines or lithium to avoid seaweed foods and supplements unless medically advised. Seek medical advice before using these products during pregnancy or breastfeeding. ANSES advises caution for children and advises against using seaweed to correct iodine deficiency [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use edible seaweed as a seasoning in soups or salads.

### Sourcing

- Check the species and any iodine information on the label when comparing products.

</section>

<FoodRecipes tag="Seaweed" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Species and materials.** Reviews describe different fibre, iodine and B12 compounds across seaweeds. Research comparing salmon with algal-oil capsules cannot establish DHA provision from edible seaweed [[1]](#food-source-1) [[2]](#food-source-2) [[3]](#food-source-3).

</FoodNutrition>

<BiologicalContributions patternContributions={[{"pattern": "marine-foods", "explanation": "Edible seaweed adds marine fibres and species-dependent minerals such as iodine alongside the protein and long-chain omega-3 fats supplied by fish and bivalves."}]} foodId={frontMatter.id}></BiologicalContributions>

## References

<span id="food-source-1" />

[1] Arterburn et al. (2008). [Algal-oil capsules and cooked salmon: nutritionally equivalent sources of docosahexaenoic acid](/docs/papers/BRAIN-Diet-References#arterburn_algal_2008)

<span id="food-source-2" />

[2] Marine algae contribute variable B12 analogues and should be interpreted cautiously for cobalamin status. Watanabe et al. 2002. [Characterization and Bioavailability of Vitamin B12-Compounds from Edible Algae.](/docs/papers/BRAIN-Diet-References#watanabe_characterization_2002)

<span id="food-source-3" />

[3] Composition review (2026). [Seaweed bioactives: A comprehensive review of nutritional and functional roles (2026)](/docs/papers/BRAIN-Diet-References#food_composition_fd2ab56d3fe8)

<span id="food-source-4" />

[4] ANSES (2018). [Seaweed consumption and excess iodine intake](/docs/papers/BRAIN-Diet-References#anses_seaweed_iodine_2018). French food safety assessment for seaweed foods and supplements.
