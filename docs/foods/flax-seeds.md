---
id: flax-seeds
fcir_cases:
  - FCIR-003
title: Flax Seeds
sidebar_label: Flax Seeds
description: Seeds containing alpha-linolenic acid, fibre and lignans.
tags:
  - Food
  - Flax Seeds
  - Vegan
  - Vegetarian
  - ALA
  - Linoleic Acid
  - Magnesium
  - Manganese
  - Thiamine
list_image: /img/foods/flax-seeds/flax-seeds_thumb.webp
nutrition_per_100g:
  lutein_zeaxanthin_ug: 651
  vitamin_b3_mg: 3.08
  vitamin_b5_mg: 0.985
  vitamin_b6_mg: 0.473
  calcium_mg: 255
  potassium_mg: 813
  zinc_mg: 4.34
  selenium_ug: 25.4
  vitamin_e_mg: 0.31
  fat_g: 42.16
  linoleic_g: 5.903
  fibre_g: 27.3
  iron_mg: 5.73
  magnesium_mg: 392
  phosphorus_mg: 642
  sodium_mg: 30
  copper_mg: 1.22
  manganese_mg: 2.482
  vitamin_c_mg: 0.6
  vitamin_b1_mg: 1.644
  vitamin_b2_mg: 0.161
  folate_ug: 87
  vitamin_k_ug: 4.3
  protein_g: 18.29
  sugar_g: 1.55
  carbs_g: 28.88
  kcal: 534
  choline_mg: 78.7
  sat_fat_g: 3.663
  ala_mg: 22813
  omega3_mg: 22813
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA; USDA 1270 interpreted)'
    amount_mg: 22813
public_display:
  ala_mg: internal-only
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Seeds, flaxseed'
  fdc_id: 169414
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
  limitations: 'Unqualified 18:3 on this record is documented in FCIR-003.'
nutrition_supplementary_sources:
  - key: ala_interpreted
    label: 'Alpha-linolenic acid (ALA; 18:3 n-3)'
    value: 22.8
    unit: g
    notes: 'USDA 18:3 quantity; isomer from flax-specific literature'
    public_display: table
    exclude_from_recipe_sum: true
    fcir_case: FCIR-003
    source_note: This value uses a documented composition interpretation. See FCIR-003.
    public_note: This value uses a documented composition interpretation.
    source_group: This value uses a documented composition interpretation.
  - key: "arginine_usda_169414"
    label: "Arginine"
    substance_id: "arginine"
    value: 1.925
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169414/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1439775."
    evidence_material: "Seeds, flaxseed"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169414"
    label: "Serine"
    substance_id: "serine"
    value: 0.97
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169414/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1439793."
    evidence_material: "Seeds, flaxseed"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_12220"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 36
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=24"
    source_note: "USDA Choline Release 2, NDB 12220, reports 36 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Seeds, flaxseed"
    preparation_state: "as described by USDA"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
limiting_amino_acids: Lysine (typical of nuts and seeds).
complementary_pairings: Include flax seeds alongside a variety of protein foods, such as grains and pulses.
main_image: /img/foods/flax-seeds/flax-seeds_medium.webp
legacy_list_image: /img/foods/flax-seeds/flax-seeds_thumb.webp
legacy_main_image: /img/foods/flax-seeds/flax-seeds_medium.webp
substance_relationships:
  - substance: ALA
    relationship: contains
    description: >-
      Alpha-linolenic acid is supported by the food-specific isomer evidence in
      the composition notes. The quantity uses the documented composition
      interpretation.
    requires_supplementary_key: ala_interpreted
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: flax-seeds|ALA
    evidence_source: FCIR-003
    evidence_material: Flax seed
    source_url: >-
      /docs/dietary-foundations/nutrient-effects/food-composition-interpretation-register
    presence_status: presence_and_amount_supported
  - substance: Linoleic Acid
    relationship: contains
    description: 'USDA FoodData Central reports linoleic acid in Seeds, flaxseed.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: flax-seeds|Linoleic Acid
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, flaxseed'
    source_url: 'https://fdc.nal.usda.gov/food-details/169414/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Magnesium
    relationship: contains
    description: 'USDA FoodData Central reports magnesium in Seeds, flaxseed.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: flax-seeds|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, flaxseed'
    source_url: 'https://fdc.nal.usda.gov/food-details/169414/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Manganese
    relationship: contains
    description: 'USDA FoodData Central reports manganese in Seeds, flaxseed.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: flax-seeds|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Seeds, flaxseed'
    source_url: 'https://fdc.nal.usda.gov/food-details/169414/nutrients'
    presence_status: presence_and_amount_supported
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 12220, reports 36 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Seeds, flaxseed"
    preparation_state: "as described by USDA"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=24"
    requires_supplementary_key: "pc_choline_moiety_usda_12220"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodKeyNutritionalHighlights, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

export const benefitServing = {grams: 15, preparation: "flax seeds, weighed before milling or cooking", observations: {
  "Magnesium": {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: "mg"},
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: "mg"},
}}

<FoodOverview>

Flax seeds provide alpha-linolenic acid (ALA), fibre and lignans. ALA is a plant omega-3 with limited conversion to long-chain omega-3s [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Flax seeds supply ALA rather than preformed EPA or DHA. Conversion of ALA to these longer-chain fats varies [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 15 g adult portion contains about 59 mg magnesium and 0.37 mg manganese in the reference record [[3]](#food-source-3).
- **Ground flax seeds.** Follow the package instructions, including any advice to cook or bake before eating. Grinding releases more hydrocyanic acid from naturally occurring compounds in the seeds. The German Federal Institute for Risk Assessment gives 15–20 g per day as the upper end of its adult ground-linseed advice and advises against giving raw ground flax seeds to young children [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use flax seeds in porridge or baking, following the preparation and storage directions for the product.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Flax Seeds" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Adds a seed with a different fibre profile alongside grains, fruit and pulses."
  }
]}
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM", "BRS3-FM2-PM4::PM4-DIT-4"]}
  serving={benefitServing}
  summaryBenefits={{
    "BRS3-FM2-PM4::PM4-DIT-4": "Manganese is part of mitochondrial superoxide dismutase, which converts superoxide to hydrogen peroxide for further processing.",
  "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM": "Magnesium helps an enzyme break down dopamine and related signalling molecules."
}}
/>

## References

<span id="food-source-1" />

[1] NIH (2025). [Omega-3 Fatty Acids: Fact Sheet for Health Professionals](/docs/papers/BRAIN-Diet-References#nih_omega3_factsheet_2025). Constituent-level fact sheet on ALA conversion limits; not a flax-seed feeding trial.

<span id="food-source-2" />

[2] Mariotti & Gardner (2019). [Dietary protein and amino acids in vegetarian diets](/docs/papers/BRAIN-Diet-References#mariotti_dietary_2019). Plant-protein dietary-pattern evidence for limiting amino acids and complementarity; not a flax-seed trial.

<span id="food-source-3" />

[3] USDA (2018). [Flaxseed, FDC 169414](/docs/papers/BRAIN-Diet-References#usda_flaxseed_169414). Composition of the preparation listed.

<span id="food-source-4" />

[4] German Federal Institute for Risk Assessment (2026). [Hydrocyanic acid and cadmium in linseeds](/docs/papers/BRAIN-Diet-References#bfr_hydrocyanic_acid_linseed). Adult consumption advice for ground linseed.
