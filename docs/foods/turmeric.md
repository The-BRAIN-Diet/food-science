---
id: turmeric
title: Turmeric
sidebar_label: Turmeric
description: Curcumin source; pair with black pepper and fat for absorption
food_page_layout: integrated
tags:
  - Food
  - Turmeric
  - Vegan
  - Vegetarian
  - Curcumin
  - Polyphenol
list_image: /img/foods/turmeric/turmeric_thumb.webp
nutrition_per_100g:
  sugar_g: 3.21
  vitamin_k_ug: 13.4
  fat_g: 3.25
  carbs_g: 67.14
  kcal: 312
  vitamin_b3_mg: 1.35
  vitamin_b5_mg: 0.542
  calcium_mg: 168
  potassium_mg: 2080
  zinc_mg: 4.5
  selenium_ug: 6.2
  capric_g: 0.848
  linoleic_g: 0.672
  protein_g: 9.68
  fibre_g: 22.7
  iron_mg: 55
  magnesium_mg: 208
  phosphorus_mg: 299
  sodium_mg: 27
  copper_mg: 1.3
  manganese_mg: 19.8
  vitamin_c_mg: 0.7
  vitamin_b1_mg: 0.058
  vitamin_b2_mg: 0.15
  folate_ug: 20
  ala_mg: 3
  sat_fat_g: 1.838
  caprylic_g: 0.003
  vitamin_e_mg: 4.43
  vitamin_b6_mg: 0.107
  choline_mg: 49.2
  omega3_mg: 3
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 3
nutrition_source:
  database: USDA FoodData Central
  food_name: Spices, turmeric, ground
  fdc_id: 172231
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: curcumin_mg
    label: Curcumin
    notes: >-
      Curcuminoids are often ~2–6% of turmeric powder; piperine + fat improves
      absorption.
    source_note: >-
      Representative mid-range for ground turmeric spice as a percent of powder
      mass; extracts and curry blends differ. Standard USDA panels do not
      resolve curcuminoids separately.
    public_note: >-
      Representative mid-range for ground turmeric spice as a percent of powder
      mass; extracts and curry blends differ. Standard USDA panels do not
      resolve curcuminoids separately.
    source_group: estimate-curcumin_mg
    status: Present — quantity not established
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    amount_display: 3500 mg (estimate)
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7238329/
    value: 3500
    unit: mg
    quantity_citation_pending: true
    source_reference: '#food-source-3'
  - key: "arginine_usda_172231"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.54
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/172231/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1678835."
    evidence_material: "Spices, turmeric, ground"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_172231"
    label: "Serine"
    substance_id: "serine"
    value: 0.28
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/172231/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1678838."
    evidence_material: "Spices, turmeric, ground"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_02043"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 22
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    source_note: "USDA Choline Release 2, NDB 02043, reports 22 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, turmeric, ground"
    preparation_state: "ground"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/turmeric/turmeric_medium.webp
legacy_list_image: /img/foods/turmeric/turmeric_thumb.webp
legacy_main_image: /img/foods/turmeric/turmeric_medium.webp
substance_relationships:
  - substance: Curcumin
    relationship: contains
    description: Reported in ground Curcuma longa rhizome.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: turmeric|Curcumin
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Ahmad et al. (2020), Biochemistry, Safety, Pharmacological Activities, and
      Clinical Applications of Turmeric: A Mechanistic Review
    evidence_material: ground Curcuma longa rhizome
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7238329/
    source_reference: '#food-source-3'
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 02043, reports 22 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, turmeric, ground"
    preparation_state: "ground"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    requires_supplementary_key: "pc_choline_moiety_usda_02043"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
nutrition_value_reviews:
  - title: 'Curcumin amount: citation attachment pending'
    section: Bioactive compounds
    correction_status: pending
    description: >-
      Retained researched estimate: 3500 mg per 100 g. Original note:
      Representative mid-range for ground turmeric spice as a percent of powder
      mass; extracts and curry blends differ. Standard USDA panels do not
      resolve curcuminoids separately.
    decision: >-
      Retain the estimate while attaching its quantitative source and verifying
      preparation and denominator. Presence citations do not independently
      verify this amount.
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Turmeric contains a family of yellow pigments called curcuminoids, including curcumin. These compounds have been studied in concentrated preparations. Their amounts in a spoonful of the ground spice are uncertain, and extract findings do not establish the same effects for culinary turmeric [[1]](#food-source-1) [[3]](#food-source-3).

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use ground turmeric in a pulse dish, soup or marinade. Black pepper can be used for flavour.

</section>

<FoodRecipes tag="Turmeric" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "plant-diversity", "explanation": "Turmeric adds a ground rhizome to meals containing other plant foods, such as pulses and vegetables."}]}>

**Extract and absorption studies.** Research on specific extracts addresses their own formulations and doses [[1]](#food-source-1). The piperine experiment tested measured doses of isolated curcumin and piperine rather than a turmeric-and-pepper meal [[2]](#food-source-2). The composition review describes several curcuminoids and volatile compounds [[3]](#food-source-3).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Goozee et al. (2016). [Examining the potential clinical value of curcumin in the prevention and diagnosis of Alzheimer’s disease](/docs/papers/BRAIN-Diet-References#goozee_examining_2016)

<span id="food-source-2" />

[2] Shoba et al. (1998). [Influence of Piperine on the Pharmacokinetics of Curcumin in Animals and Human Volunteers](/docs/papers/BRAIN-Diet-References#shoba_influence_1998)

<span id="food-source-3" />

[3] Ahmad et al. (2020). [Biochemistry, Safety, Pharmacological Activities, and Clinical Applications of Turmeric: A Mechanistic Review](/docs/papers/BRAIN-Diet-References#food_composition_3badc3bb450f)
