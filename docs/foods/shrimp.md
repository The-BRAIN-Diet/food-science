---
id: shrimp
title: Shrimp
sidebar_label: Shrimp
description: Shellfish providing protein, selenium and vitamin B12.
food_page_layout: integrated
tags:
  - Food
  - Shrimp
  - Selenium
  - Zinc
  - Betaine
list_image: /img/foods/shrimp/shrimp_thumb.webp
nutrition_per_100g:
  tyrosine_g: 0.515
  choline_mg: 80.9
  fat_g: 1.01
  carbs_g: 0.91
  kcal: 71
  vitamin_b3_mg: 1.778
  vitamin_b5_mg: 0.31
  vitamin_b6_mg: 0.161
  calcium_mg: 54
  potassium_mg: 113
  zinc_mg: 0.97
  selenium_ug: 29.6
  vitamin_e_mg: 1.32
  vitamin_b1_mg: 0.02
  vitamin_b2_mg: 0.015
  folate_ug: 19
  vitamin_b12_ug: 1.11
  vitamin_k_ug: 0.3
  ala_mg: 6
  vitamin_a_rae_ug: 54
  vitamin_d_ug: 0.1
  iron_mg: 0.21
  magnesium_mg: 22
  phosphorus_mg: 244
  sodium_mg: 566
  copper_mg: 0.182
  manganese_mg: 0.029
  protein_g: 13.61
  linoleic_g: 0.089
  epa_mg: 68
  dha_mg: 70
  sat_fat_g: 0.261
  omega3_mg: 150
omega3_components:
  - nutrient: dha_mg
    identity: '22:6 n-3 (DHA)'
    amount_mg: 70
  - nutrient: epa_mg
    identity: '20:5 n-3 (EPA)'
    amount_mg: 68
  - nutrient: dpa_mg
    identity: '22:5 n-3 (DPA)'
    amount_mg: 6
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 6
nutrition_source:
  database: USDA FoodData Central
  food_name: >-
    Crustaceans, shrimp, mixed species, raw (may contain additives to retain
    moisture)
  fdc_id: 174210
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
protein_profile_note: Complete essential amino acid profile.
main_image: /img/foods/shrimp/shrimp_medium.webp
legacy_list_image: /img/foods/shrimp/shrimp_thumb.webp
legacy_main_image: /img/foods/shrimp/shrimp_medium.webp
nutrition_supplementary_sources:
  - key: betaine_mg
    label: Betaine
    basis: per 100 g
    value: 245.99
    unit: mg
    rank_eligible: false
    exclude_from_recipe_sum: true
    public_display: table
    measurement_kind: measured
    unranked_reason: Source-specific preparation reported separately from the comparable ranking panel.
    citation_mark: asterisk
    source_reference: '#food-source-3'
    source_url: https://doi.org/10.1093/jn/133.5.1302
    preparation_state: canned
    evidence_material: Shrimp, canned
    source_note: >-
      Zeisel et al. (2003) Table 1, corrected by the erratum: shrimp, canned
      (NDB 15152), 245.99 mg betaine per 100 g, shown as 246 mg. This page’s
      USDA panel is raw mixed-species shrimp, not that canned sample. USDA
      Release 2 does not report betaine for canned shrimp.
    public_note: >-
      Zeisel et al. (2003) Table 1, as corrected, supports this canned-shrimp
      value. The asterisk marks that paper. It is not the raw USDA panel.
    source_group: Zeisel et al. (2003) Table 1, erratum-corrected, NDB 15152
    notes: Canned shrimp. Not the raw mixed-species panel used for the other nutrients.
substance_relationships:
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Crustaceans, shrimp, mixed species, raw (may contain additives to retain moisture)"
    source_url: https://fdc.nal.usda.gov/food-details/174210/nutrients
    description: "USDA reports 515 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1840479, nutrient 1218; Analytical. Data points: 0. Exact database food: Crustaceans, shrimp, mixed species, raw (may contain additives to retain moisture). Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: Selenium
    relationship: contains
    description: >-
      USDA FoodData Central reports selenium in Crustaceans, shrimp, mixed
      species, raw (may contain additives to retain moisture).
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: shrimp|Selenium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: >-
      Crustaceans, shrimp, mixed species, raw (may contain additives to retain
      moisture)
    source_url: 'https://fdc.nal.usda.gov/food-details/174210/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Zinc
    relationship: contains
    description: >-
      USDA FoodData Central reports zinc in Crustaceans, shrimp, mixed species,
      raw (may contain additives to retain moisture).
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: shrimp|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: >-
      Crustaceans, shrimp, mixed species, raw (may contain additives to retain
      moisture)
    source_url: 'https://fdc.nal.usda.gov/food-details/174210/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodAminoAcidProfile} from '@site/src/components/FoodPagePresentation';

import {foodEpaDhaServing} from '@site/src/utils/foodServingProjection.mjs';

<FoodOverview>

Shrimp provide lean protein, selenium and vitamin B12. Selenium is used in enzymes that protect cells from oxidative damage. The composition table describes a raw, mixed-species USDA record that may include moisture-retaining additives, which matters when comparing sodium with a particular product [[4]](#food-source-4).

</FoodOverview>

export const benefitServing = {grams: 100, preparation: 'mixed-species shrimp, weighed raw before cooking', portionSource: {kind: 'illustrative'}, observations: {
  "Selenium": {value: frontMatter.nutrition_per_100g.selenium_ug, unit: 'µg'},
}}

export const omega3Serving = foodEpaDhaServing(frontMatter.nutrition_per_100g.epa_mg, frontMatter.nutrition_per_100g.dha_mg, benefitServing.grams);

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** About {benefitServing.grams} g of shrimp weighed before cooking provides roughly 14 g protein, 30 µg selenium (42% of the EFSA adult adequate intake) and {Math.round(omega3Serving.amountMg)} mg EPA plus DHA, just over half the [EFSA adult adequate intake for EPA and DHA combined](https://www.efsa.europa.eu/en/efsajournal/pub/1461) [[4]](#food-source-4). The raw mixed-species reference contains 566 mg sodium in this amount, about 28% of the 2 g/day EFSA considers safe and adequate for adults [[6]](#food-source-6). The reference may include moisture-retaining additives. Compare labels when choosing packaged shrimp.
- **Cooking.** Cook thoroughly until the flesh is firm and opaque [[5]](#food-source-5).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Add cooked shrimp to a vegetable stir-fry or serve with rice and greens.

### Synergies

<FoodAminoAcidProfile details={frontMatter}>

Shrimp can complement plant protein from peas or beans in a mixed meal. The raw record establishes total protein; the amino-acid table requires a separate complete profile for that material.

</FoodAminoAcidProfile>

</section>

<FoodRecipes tag="Shrimp" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Raw shrimp and canned shrimp.** The main panel describes raw mixed-species shrimp [[4]](#food-source-4). The separate betaine measurement concerns canned shrimp and cannot be carried across to the raw panel [[3]](#food-source-3). The omega-3 review and protein cohort study provide wider context, without determining a shrimp-specific dietary effect [[1]](#food-source-1) [[2]](#food-source-2).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={["BRS3-FM2-PM4::PM4-DIT-1"]}
  publicContributions={{
  "BRS3-FM2-PM4::PM4-DIT-1": "Selenium helps antioxidant enzymes break down peroxides, which can damage cells."
}}
  patternContributions={[{"pattern": "marine-foods", "explanation": "Shrimp contribute lean protein, selenium and a moderate amount of EPA and DHA, complementing oily fish and other seafood."}, {"pattern": "protein-diversity", "explanation": "Shrimp supply shellfish protein that complements pulses or grains in a meal."}]}
></BiologicalContributions>

## References

<span id="food-source-1" />

[1] McNamara & Carlson (2006). [Role of omega-3 fatty acids in brain development and function: Potential implications for the pathogenesis and prevention of psychopathology](/docs/papers/BRAIN-Diet-References#mcnamara_role_2006). Reviews long-chain omega-3 fats and brain function.

<span id="food-source-2" />

[2] Observational study of protein sources and cognitive change in older adults. Gao et al. 2022. [Protein intake from different sources and cognitive decline over 9 years in community-dwelling older adults](/docs/papers/BRAIN-Diet-References#gao_protein_2022)

<span id="food-source-3" />

[3] Zeisel et al. (2003). [Concentrations of Choline-Containing Compounds and Betaine in Common Foods](/docs/papers/BRAIN-Diet-References#zeisel_choline_betaine_2003). Table 1, corrected by the [erratum](/docs/papers/BRAIN-Diet-References#zeisel_choline_betaine_2003_erratum), reports 245.99 mg betaine per 100 g of canned shrimp, NDB 15152. The other nutrients on this page are raw mixed-species shrimp.

<span id="food-source-4" />

[4] USDA FoodData Central (2019). [Crustaceans, shrimp, mixed species, raw (may contain additives to retain moisture), FDC 174210](/docs/papers/BRAIN-Diet-References#usda_seafood_174210). Source of the preparation-specific composition panel.

<span id="food-source-5" />

[5] US FDA (2024). [Selecting and serving fresh and frozen seafood safely](/docs/papers/BRAIN-Diet-References#fda_cook_shellfish_safely). Describes safe handling and cooking of shrimp and scallops.

<span id="food-source-6" />

[6] EFSA NDA Panel (2019). [Dietary Reference Values for sodium](/docs/papers/BRAIN-Diet-References#efsa_drv_sodium_2019). Adult safe-and-adequate intake of 2 g per day.
