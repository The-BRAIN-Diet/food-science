---
id: lemon
title: Lemon
sidebar_label: Lemon
description: Vitamin C for iron absorption enhancement and pH adjustment
tags:
  - Food
  - Lemon
  - Vegan
  - Vegetarian
  - Vitamin C
  - Eriocitrin
  - Hesperidin
list_image: /img/foods/lemon/lemon_thumb.webp
nutrition_per_100g:
  vitamin_e_mg: 0.15
  lutein_zeaxanthin_ug: 11
  sugar_g: 2.5
  beta_carotene_ug: 3
  vitamin_a_rae_ug: 1
  choline_mg: 5.1
  protein_g: 1.1
  vitamin_c_mg: 53
  vitamin_b1_mg: 0.04
  vitamin_b2_mg: 0.02
  folate_ug: 11
  fibre_g: 2.8
  iron_mg: 0.6
  magnesium_mg: 8
  phosphorus_mg: 16
  sodium_mg: 2
  copper_mg: 0.037
  manganese_mg: 0.03
  sat_fat_g: 0.039
  fat_g: 0.3
  carbs_g: 9.32
  kcal: 29
  calcium_mg: 26
  potassium_mg: 138
  zinc_mg: 0.06
  vitamin_b3_mg: 0.1
  vitamin_b5_mg: 0.19
  vitamin_b6_mg: 0.08
  linoleic_g: 0.063
  selenium_ug: 0.4
nutrition_source:
  database: USDA FoodData Central
  food_name: Lemons, raw, without peel
  fdc_id: 167746
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/lemon/lemon_medium.webp
legacy_list_image: /img/foods/lemon/lemon_thumb.webp
legacy_main_image: /img/foods/lemon/lemon_medium.webp
nutrition_supplementary_sources:
  - key: pectin_qual
    label: Pectin
    status: Present — quantity not established
    amount_display: Present — quantity not established
    public_display: table
    notes: >-
      Recovered from Meyer lemon flavedo, albedo, membrane and juice sacs.
      Not a per-100 g amount for lemons raw without peel.
    source_note: >-
      Braddock, Crandall and Kesterson (1976) recovered pectin from Meyer lemon
      flavedo, albedo, membrane and juice sacs in the residue left after juice
      extraction. Yield and jelly grade changed with maturity. USDA SR Legacy
      (Lemons, raw, without peel; FDC 167746) reports total fibre 2.8 g/100 g
      and does not quantify pectin. The Meyer lemon part yields are not
      converted into a per-100 g pectin number for this record.
    public_note: >-
      Braddock et al. 1976 supports this qualitative constituent record for
      Meyer lemon peel and internal tissues. See technical provenance for fruit
      part.
    evidence_status: supported
    source_url: 'https://doi.org/10.1111/j.1365-2621.1976.tb01201.x'
  - key: eriocitrin_qual
    label: Eriocitrin
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Caristi et al. (2003), Flavonoids detection by HPLC-DAD-MS-MS in lemon
      juices. Primary abstract identifies eriocitrin and hesperidin separately
      in lemon juice.
    public_note: Reported in lemon juice.
    source_group: lemon-flavonoids
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pubmed.ncbi.nlm.nih.gov/12769519/
    notes: lemon juice
    source_reference: '#food-source-2'
  - key: hesperidin_qual
    label: Hesperidin
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Caristi et al. (2003), Flavonoids detection by HPLC-DAD-MS-MS in lemon
      juices. Primary abstract identifies eriocitrin and hesperidin separately
      in lemon juice.
    public_note: Reported in lemon juice.
    source_group: lemon-flavonoids
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pubmed.ncbi.nlm.nih.gov/12769519/
    notes: lemon juice
    source_reference: '#food-source-2'
substance_relationships:
  - substance: Vitamin C
    relationship: contains
    description: USDA FoodData Central reports vitamin C in Lemons, raw, without peel.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lemon|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Lemons, raw, without peel
    source_url: https://fdc.nal.usda.gov/food-details/167746/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Eriocitrin
    relationship: contains
    description: Reported in lemon juice.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lemon|Eriocitrin
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Caristi et al. (2003), Flavonoids detection by HPLC-DAD-MS-MS in lemon
      juices
    evidence_material: lemon juice
    source_url: https://pubmed.ncbi.nlm.nih.gov/12769519/
    source_reference: '#food-source-2'
  - substance: Hesperidin
    relationship: contains
    description: Reported in lemon juice.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lemon|Hesperidin
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Caristi et al. (2003), Flavonoids detection by HPLC-DAD-MS-MS in lemon
      juices
    evidence_material: lemon juice
    source_url: https://pubmed.ncbi.nlm.nih.gov/12769519/
    source_reference: '#food-source-2'
  - substance: Pectin
    substance_id: pectin
    relationship: contains
    description: >-
      Braddock et al. (1976) recovered pectin from Meyer lemon flavedo, albedo,
      membrane and juice sacs after juice extraction. USDA reports total fibre
      for lemons raw without peel and does not give a per-100 g pectin amount.
      This is not the purified citrus pectin used in defined-community
      experiments.
    requires_supplementary_key: pectin_qual
    evidence_status: supported
    evidence_source: Braddock et al. (1976)
    evidence_material: >-
      Meyer lemon flavedo, albedo, membrane and juice sacs recovered after
      juice extraction
    source_url: 'https://doi.org/10.1111/j.1365-2621.1976.tb01201.x'
    citation_keys:
      - braddock_meyer_lemon_pectin_1976
    presence_status: presence_supported_amount_unavailable
    chemical_form: Plant cell-wall pectin
    food_delivery_notes: >-
      Qualitative presence in Meyer lemon peel and internal tissues. No per-100
      g pectin amount is established for lemons raw without peel. Juice alone
      is not this peel-and-residue record.
substance_review_candidates: []
---
import {FoodPageLeadSections, FoodKeyNutritionalHighlights, FoodNutrition} from '@site/src/components/FoodPagePresentation';

## Overview

Lemon provides vitamin C that enhances non-heme iron absorption and can be used to adjust pH in food preparation (e.g., bean soaking). Lemon also contains citrus flavanones, including eriocitrin (often misspelled in secondary sources) and hesperidin, which are studied for antioxidant and cardiometabolic relevance [1,2]. Meyer lemon peel and the tissues left after juice extraction contain pectin; this page does not give a per-100 g pectin amount for lemons raw without peel [4].

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Culinary contribution.** Small amounts of lemon can transform the flavour and acidity of a meal.
- **Fibre depends on preparation.** Lemon contains fibre, particularly in the pith, but ordinary use of lemon juice contributes very little. Blending the whole fruit retains more of its fibre.
- **Citrus flavanones.** Lemon juice contains eriocitrin and hesperidin. These polyphenols are of interest for their antioxidant activity in laboratory tests and for how the body absorbs and processes them [[1]](#food-source-1) [[2]](#food-source-2) [[5]](#food-source-5). Including the peel can add more hesperidin than using juice alone, depending on the variety [[5]](#food-source-5).

</FoodKeyNutritionalHighlights>

</FoodPageLeadSections>

## Food Context

### Food Matrix & Functional Properties

#### Common Culinary Forms & Functional Impact

**Lemon juice** is the dominant culinary form. It mainly contributes acidity, vitamin C, and flavour, but in normal culinary use it contributes negligible fibre.

**Lemon zest / peel** is a concentrated source of aromatic oils and peel-associated compounds; small quantities can still add meaningful functional value (flavour intensity and a different bioactive profile than juice alone).

**Whole blended lemon** (less common) retains pith and peel. This meaningfully increases fibre and exposure to peel/pith-associated bioactives compared with juice alone.

**Peel / skin compounds:** Lemon is not “juice only” in many real-world uses. The skin/zest contains volatile compounds such as **limonene** and related citrus oils, and flavonoids that can be more concentrated in peel and pith than in juice. Treating lemon purely as juice can under-represent this peel-associated functional layer.

### Synergies

- Part of food synergy strategy

### Preparation

- Add to iron-rich plant meals to enhance absorption
- Use in bean soaking for pH optimization
- Can be added to tea to reduce iron-binding effects

## Recipes

Whole blended lemon recipes can be surprisingly palatable and functionally useful; they’re one of the few realistic culinary contexts where pith/peel fibre and peel-associated bioactives are actually retained (worth developing as a site recipe direction).

<FoodRecipes tag="Lemon" />

## Substances

<FoodSubstancesFromTable details={frontMatter} />

<FoodNutrition>

**Note on reference form:** The per-100 g nutrition values and any table-derived “substances” reflect the page’s reference food form. If lemon is mainly used as small amounts of juice, real-world fibre and many peel-associated bioactives will be much lower than a “whole fruit / whole portion” mental model.

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

[1] <span id="food-source-1" />Gimenez-Bastida et al. (2021). [Comparative human pharmacokinetics of citrus flavanones eriocitrin and hesperidin](/docs/papers/BRAIN-Diet-References#gimenez-bastida_eriocitrin_hesperidin_pk_2021). Comparative human pharmacokinetics of citrus flavanones eriocitrin and hesperidin.

<span id="food-source-2" />

[2] [Caristi et al. (2003), Flavonoids detection by HPLC-DAD-MS-MS in lemon juices](/docs/papers/BRAIN-Diet-References#food_composition_9a4748b52289)

<span id="food-source-3" />

[3] [USDA SR Legacy April 2018](https://fdc.nal.usda.gov/food-details/167746/nutrients)

[4] Braddock, Crandall & Kesterson (1976). [Pectin content of Meyer lemon](/docs/papers/BRAIN-Diet-References#braddock_meyer_lemon_pectin_1976). Pectin was recovered from Meyer lemon flavedo, albedo, membrane and juice sacs after juice extraction. Yield changed with maturity and is not a per-100 g amount for lemons raw without peel.

[5] <span id="food-source-5" />Xi et al. (2017). [Phenolic composition and laboratory antioxidant activity of lemon peel, pulp, juice and other fruit parts](/docs/papers/BRAIN-Diet-References#xi_lemon_phenolics_2017).
