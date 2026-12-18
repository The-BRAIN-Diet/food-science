---
id: carrots
title: Carrots
sidebar_label: Carrots
description: Beta-carotene source with food matrix effects on absorption
tags:
  - Food
  - Carrots
  - Vegan
  - Vegetarian
  - Potassium
  - Beta-Carotene
list_image: /img/foods/carrots/carrots_thumb.webp
nutrition_per_100g:
  sat_fat_g: 0.032
  linoleic_g: 0.1
  vitamin_k_ug: 13.2
  iron_mg: 0.3
  magnesium_mg: 12
  phosphorus_mg: 35
  sodium_mg: 69
  copper_mg: 0.045
  manganese_mg: 0.143
  vitamin_c_mg: 5.9
  vitamin_b1_mg: 0.066
  vitamin_b2_mg: 0.058
  folate_ug: 19
  protein_g: 0.93
  selenium_ug: 0.1
  vitamin_e_mg: 0.66
  fat_g: 0.24
  calcium_mg: 33
  potassium_mg: 320
  zinc_mg: 0.24
  vitamin_b3_mg: 0.983
  vitamin_b5_mg: 0.273
  vitamin_b6_mg: 0.138
  choline_mg: 8.8
  beta_carotene_ug: 8285
  lycopene_ug: 1
  sugar_g: 4.74
  carbs_g: 9.58
  kcal: 41
  lutein_zeaxanthin_ug: 256
  vitamin_a_rae_ug: 835
  fibre_g: 2.8
  pufa_18_3_unresolved_mg: 2
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Carrots, raw'
  fdc_id: 170393
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/carrots/carrots_medium.webp
legacy_list_image: /img/foods/carrots/carrots_thumb.webp
legacy_main_image: /img/foods/carrots/carrots_medium.webp
substance_relationships:
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Beta-carotene
    process: 'Cleavage to retinal, then oxidation to retinoic acid'
    description: >-
      Raw carrots record 8,285 µg beta-carotene and 835 µg RAE vitamin A per 100
      g. The dominant precursor is beta-carotene. The food is not recorded as
      containing retinoic acid.
    citation_keys:
      - harrison_vitamin_a_absorption_2012
      - duester_retinoic_acid_2008
  - substance: Beta-Carotene
    relationship: contains
    description: 'USDA FoodData Central reports beta-carotene in Carrots, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: carrots|Beta-Carotene
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Carrots, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170393/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Potassium
    relationship: contains
    description: 'USDA FoodData Central reports potassium in Carrots, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: carrots|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Carrots, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/170393/nutrients'
    presence_status: presence_and_amount_supported
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 11124, reports 0.8 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Carrots, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=22"
    requires_supplementary_key: "pc_choline_moiety_usda_11124"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
nutrition_supplementary_sources:
  - key: "arginine_usda_170393"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.091
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170393/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1519969."
    evidence_material: "Carrots, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170393"
    label: "Serine"
    substance_id: "serine"
    value: 0.054
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170393/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1519972."
    evidence_material: "Carrots, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_11124"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 0.8
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=22"
    source_note: "USDA Choline Release 2, NDB 11124, reports 0.8 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Carrots, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview hasScience>

Carrots bring sweetness and orange carotenoids to meals. Beta-carotene from carrots can contribute to vitamin A provision.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Provitamin A.** The recorded 80 g raw portion provides about 6.6 mg beta-carotene, which the body can convert to vitamin A [[4]](#food-source-4).
- Lutein and zeaxanthin have constituent-level visual and cognitive literature; that is not a carrot trial [[3]](#food-source-3).
- Low energy density with meaningful fibre per 100 g.
- Pair with olive oil, avocado, or other fats in salads and cooked dishes [[1]](#food-source-1) [[2]](#food-source-2).

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An 80 g raw portion provides about 2.2 g fibre. Use a matching cooked record for carrots weighed after cooking.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Try grated carrot with an oil-based dressing. In a human study, adding fat to mixed salad dressing increased carotenoid absorption [[2]](#food-source-2).
- Pair with fat (tahini, olive oil, avocado) for optimal absorption; practical pairings: carrots + tahini
- Part of diverse vegetable intake; dietary diversity (≥30 plant foods per week) supports microbial richness and resilience

### Preparation

- Carrots contribute beta-carotene alongside the different carotenoids found in other vegetables.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Carrots" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Carrots add root-vegetable fibre alongside the fibres of pulses and grain foods."
  },
  {
    "pattern": "antioxidant-network-support",
    "explanation": "Carrots contribute carotenoids alongside foods that supply antioxidant vitamins and minerals."
  }
]}
/>

## References

<span id="food-source-1" />

[1] Kindel et al. (2010). [The mechanism of the formation and secretion of chylomicrons](/docs/papers/BRAIN-Diet-References#kindel_mechanism_2010). Mechanistic context for fat-stimulated chylomicron formation; not a carrot feeding trial.

<span id="food-source-2" />

[2] Brown et al. (2004). [Carotenoid bioavailability is higher from salads ingested with full-fat than with fat-reduced salad dressings as measured with electrochemical detection](/docs/papers/BRAIN-Diet-References#brown_carotenoid_2004). Meal-pairing evidence: fat in salad dressings increased carotenoid bioavailability; not a carrot-only trial.

<span id="food-source-3" />

[3] Johnson et al. (2014). [Role of lutein and zeaxanthin in visual and cognitive function throughout the lifespan](/docs/papers/BRAIN-Diet-References#johnson_role_2014). Constituent-level lutein and zeaxanthin review; not a carrot feeding trial.

<span id="food-source-4" />

[4] USDA FoodData Central (2018). [Carrots, raw, FDC 170393](/docs/papers/BRAIN-Diet-References#batchc_carrots_fdc_170393). The serving calculation uses the raw edible weight.
