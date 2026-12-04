---
id: kimchi
title: Kimchi
sidebar_label: Kimchi
description: 'Korean fermented vegetables, with research on microbial profiles, food preparation and short-term metabolic responses.'
tags:
  - Food
  - Kimchi
  - Iron
  - Vitamin B2
  - Vitamin B6
  - Vitamin B9
  - Vegan
  - Vegetarian
list_image: /img/foods/kimchi/kimchi_thumb.webp
nutrition_per_100g:
  fat_g: 0.5
  carbs_g: 2.4
  kcal: 15
  sugar_g: 1.06
  calcium_mg: 33
  potassium_mg: 151
  zinc_mg: 0.22
  selenium_ug: 0.5
  vitamin_e_mg: 0.11
  lutein_zeaxanthin_ug: 49
  vitamin_b3_mg: 1.1
  vitamin_b6_mg: 0.213
  choline_mg: 15.5
  linoleic_g: 0.104
  protein_g: 1.1
  fibre_g: 1.6
  iron_mg: 2.5
  magnesium_mg: 14
  phosphorus_mg: 24
  sodium_mg: 498
  copper_mg: 0.024
  vitamin_a_rae_ug: 5
  beta_carotene_ug: 55
  vitamin_b1_mg: 0.01
  vitamin_b2_mg: 0.21
  folate_ug: 52
  vitamin_k_ug: 43.6
  sat_fat_g: 0.067
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Cabbage, kimchi'
  fdc_id: 170392
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/kimchi/kimchi_medium.webp
legacy_list_image: /img/foods/kimchi/kimchi_thumb.webp
legacy_main_image: /img/foods/kimchi/kimchi_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Kimchi is a documented dietary source of menaquinones (vitamin K2). USDA
      SR Legacy reports phylloquinone (vitamin K1), not K2, so K2 quantity is
      not established here.
    public_display: internal-only
    omit_substance_card: true
    evidence_status: unresolved
substance_relationships:
  - substance: Vitamin K2
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: unresolved
    recovery_audit: kimchi|Vitamin K2
    presence_status: identity_or_presence_genuinely_unresolved
    internal_review_reason: >-
      A recent review names K2 in kimchi, while the food-assay source reports
      phylloquinone and does not establish a positive menaquinone result in the
      accessible record. Bacterial isolate production is not evidence for the
      finished food. Conflicting source support requires preparation-specific
      resolution, not an assumption of absence.
substance_review_candidates:
  - Vitamin K2
---
import KimchiFoodPreview, {FoodPreviewDisclosure, KimchiBiologicalContributions, KimchiLegacyContent} from '@site/src/components/KimchiFoodPreview';

<KimchiFoodPreview>

## Overview

Kimchi is a Korean fermented vegetable dish that provides live probiotics, GABA, and postbiotic compounds supporting gut-brain axis communication and neurotransmitter balance.

Within the BRAIN Diet framework, fermented foods such as sauerkraut, kimchi, kefir, miso, and kombucha provide live microbes + postbiotic peptides; improved SCFA pools; vagal signaling.

## Food Context

### Synergies

- Part of diverse fermented foods rotation

### Preparation

- Consume unpasteurized for live probiotics
- Regular but not excessive intake

</KimchiFoodPreview>

## Recipes

<FoodRecipes tag="Kimchi" />

<KimchiBiologicalContributions />

<FoodPreviewDisclosure id="nutritional-composition" title="Nutritional composition" preview="Nutrient amounts and reference intakes">

<NutritionTable details={frontMatter} />

</FoodPreviewDisclosure>

<KimchiLegacyContent>

## Substances

</KimchiLegacyContent>

<FoodPreviewDisclosure id="substances" title="Substances" preview="Explore the constituents of kimchi">

<FoodSubstancesFromTable details={frontMatter} />

</FoodPreviewDisclosure>

<KimchiLegacyContent>

## References

[1] Kimchi and lacto-fermented vegetables deliver live lactic acid bacteria and organic acids. Jakobi et al. 2024. [The gut-microbiome in adult Attention-deficit/hyperactivity disorder - A Meta-analysis](/docs/papers/BRAIN-Diet-References#jakobi_gut-microbiome_2024)

[2] Fermented vegetables contribute postbiotic metabolites relevant to gut–brain axis modulation. Antony et al. 2023. [Gut microbiome supplementation as therapy for metabolic syndrome](/docs/papers/BRAIN-Diet-References#antony_gut_2023)

</KimchiLegacyContent>
