---
id: pears
title: Pears
sidebar_label: Pears
description: Whole fruit providing fibre, natural sugars and pectin.
food_page_layout: integrated
eaa_profile_applicable: false
tags:
  - Food
  - Pears
  - Vegan
  - Vegetarian
list_image: /img/foods/pears/pears_thumb.webp
main_image: /img/foods/pears/pears_medium.webp
legacy_list_image: /img/foods/pears/pears_thumb.webp
legacy_main_image: /img/foods/pears/pears_medium.webp
nutrition_per_100g:
  kcal: 57
  protein_g: 0.36
  fat_g: 0.14
  sat_fat_g: 0.022
  carbs_g: 15.23
  sugar_g: 9.75
  fibre_g: 3.1
  calcium_mg: 9
  iron_mg: 0.18
  magnesium_mg: 7
  phosphorus_mg: 12
  potassium_mg: 116
  sodium_mg: 1
  zinc_mg: 0.1
  copper_mg: 0.082
  manganese_mg: 0.048
  selenium_ug: 0.1
  vitamin_c_mg: 4.3
  vitamin_b1_mg: 0.012
  vitamin_b2_mg: 0.026
  vitamin_b3_mg: 0.161
  vitamin_b5_mg: 0.049
  vitamin_b6_mg: 0.029
  folate_ug: 7
  choline_mg: 5.1
  vitamin_a_rae_ug: 1
  vitamin_e_mg: 0.12
  vitamin_k_ug: 4.4
  beta_carotene_ug: 14
  lutein_zeaxanthin_ug: 44
  oleic_g: 0.081
  linoleic_g: 0.093
  pufa_18_3_unresolved_mg: 1
nutrition_supplementary_sources:
  - key: pectin_qual
    label: Pectin
    status: Present — quantity not established
    amount_display: Present — quantity not established
    public_display: table
    notes: >-
      Bartlett pear pectic fractions change with maturity and after-ripening.
      Not a per-100 g amount for this page.
    source_note: >-
      Miura, Haginuma and Mizuta (1963) measured water-soluble pectin,
      protopectin and other pectic fractions in Bartlett pears during
      maturation and after-ripening. The fractions changed with ripeness. USDA
      FoodData Central (Pears, raw; FDC 169118) reports total fibre 3.1 g/100 g
      and does not quantify pectin. Those fraction measurements are not
      converted into a per-100 g pectin number for this record.
    public_note: >-
      Miura et al. 1963 supports this qualitative constituent record. See
      technical provenance for fruit and ripeness.
    evidence_status: supported
    source_url: 'https://doi.org/10.2503/jjshs.32.27'
  - key: "arginine_usda_169118"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.01
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169118/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1414797."
    evidence_material: "Pears, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169118"
    label: "Serine"
    substance_id: "serine"
    value: 0.015
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169118/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1414800."
    evidence_material: "Pears, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_09252"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 2.7
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=19"
    source_note: "USDA Choline Release 2, NDB 09252, reports 2.7 mg of choline moiety in phosphatidylcholine per 100 g food (N = 3, confidence code B)."
    evidence_material: "Pears, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: Pectin
    substance_id: pectin
    relationship: contains
    description: >-
      Miura et al. (1963) measured pectic fractions in Bartlett pears. USDA
      reports total fibre and does not give a per-100 g pectin amount. This is
      not a standardised pectin dose and is not the purified citrus pectin used
      in defined-community experiments.
    requires_supplementary_key: pectin_qual
    evidence_status: supported
    evidence_source: Miura et al. (1963)
    evidence_material: Bartlett pear fruit during maturation and after-ripening
    source_url: 'https://doi.org/10.2503/jjshs.32.27'
    citation_keys:
      - miura_bartlett_pear_pectin_1963
    presence_status: presence_supported_amount_unavailable
    chemical_form: Plant cell-wall pectin
    food_delivery_notes: >-
      Qualitative presence in Bartlett pear fruit. No per-100 g pectin amount
      is established. Ripeness changes the balance of pectic fractions.
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 09252, reports 2.7 mg of choline moiety in phosphatidylcholine per 100 g food (N = 3, confidence code B)."
    evidence_material: "Pears, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=19"
    requires_supplementary_key: "pc_choline_moiety_usda_09252"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
micronutrient_table: complete
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Pears, raw'
  fdc_id: 169118
  retrieval_method: FoodData Central API (SR Legacy)
  basis: per 100 g edible portion
  last_checked: '2026-11-09'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Pears provide fibre, including pectin, a soluble fibre. In Bartlett pears, researchers found that the proportions of different pectin fractions change as the fruit ripens [[2]](#food-source-2). The USDA table measures total fibre in raw pears [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 150 g edible portion of raw pear provides about 4.7 g of fibre, close to a fifth of the EFSA adult adequate intake. Serve it whole or sliced to keep the fibrous flesh in the portion [[1]](#food-source-1).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Eat ripe pears fresh or poach them. Keep the skin on if you enjoy the texture.

</section>

<FoodRecipes tag="Pears" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

### Composition and source context

**Pear fibre and pectin.** The raw pear panel and the Bartlett ripening experiment measure different things [[1]](#food-source-1) [[2]](#food-source-2). Pear pectin can be considered in the context of [microbial fermentation](/docs/biological-targets/brs5/fm2/brs5-fm2-pm5-scfa-production-and-signalling). The Bartlett study did not use purified citrus pectin and does not establish a pectin dose or a fermentation outcome for this serving.

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  consolidateByPm
  patternContributions={[{"pattern": "plant-diversity", "explanation": "Whole pears add a different mix of fruit fibres, including pectin, alongside vegetables, pulses and grains."}]}
/>

## References

<span id="food-source-1" />

[1] USDA FoodData Central (2019). [Pears, raw, FDC 169118](/docs/papers/BRAIN-Diet-References#usda_fruit_169118). Source of the raw edible-portion nutrient panel.

<span id="food-source-2" />

[2] Miura, Haginuma & Mizuta (1963). [Quality of pectin in pears, with special reference to the changes during maturation and subsequent after-ripening in Bartlett pears](/docs/papers/BRAIN-Diet-References#miura_bartlett_pear_pectin_1963). Measured water-soluble pectin, protopectin and other pectic fractions in Bartlett pears. The fractions changed with maturity and after-ripening and are not a per-100 g pectin amount for this page.
