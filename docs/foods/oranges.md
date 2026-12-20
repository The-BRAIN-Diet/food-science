---
id: oranges
title: Oranges
sidebar_label: Oranges
description: Vitamin C for iron absorption enhancement
tags:
  - Food
  - Oranges
  - Vegan
  - Vegetarian
  - Vitamin C
  - Vitamin B9
list_image: /img/foods/oranges/oranges_thumb.webp
nutrition_per_100g:
  sugar_g: 9.35
  vitamin_e_mg: 0.18
  vitamin_a_rae_ug: 11
  beta_carotene_ug: 71
  lutein_zeaxanthin_ug: 129
  vitamin_b6_mg: 0.06
  linoleic_g: 0.018
  vitamin_b3_mg: 0.282
  vitamin_b5_mg: 0.25
  calcium_mg: 40
  potassium_mg: 181
  zinc_mg: 0.07
  fat_g: 0.12
  carbs_g: 11.75
  kcal: 47
  sat_fat_g: 0.015
  vitamin_c_mg: 53.2
  vitamin_b1_mg: 0.087
  vitamin_b2_mg: 0.04
  folate_ug: 30
  fibre_g: 2.4
  iron_mg: 0.1
  magnesium_mg: 10
  phosphorus_mg: 14
  copper_mg: 0.045
  manganese_mg: 0.025
  protein_g: 0.94
  selenium_ug: 0.5
  choline_mg: 8.4
  pufa_18_3_unresolved_mg: 7
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Oranges, raw, all commercial varieties'
  fdc_id: 169097
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/oranges/oranges_medium.webp
legacy_list_image: /img/foods/oranges/oranges_thumb.webp
legacy_main_image: /img/foods/oranges/oranges_medium.webp
nutrition_supplementary_sources:
  - key: pectin_qual
    label: Pectin
    status: Present — quantity not established
    amount_display: Present — quantity not established
    public_display: table
    notes: >-
      Measured in peel, albedo, pulp and juice of several ripe orange cultivars.
      Part and cultivar vary. Not a single per-100 g amount for this page.
    source_note: >-
      Ywassaki and Canniatti-Brazaca (2011) quantified total and soluble pectin
      in peel, albedo, pulp and juice of ripe pêra, Valência, Lima, Natal and
      Bahia oranges. Amounts differed by part, cultivar and fruit size. USDA SR
      Legacy (Oranges, raw, all commercial varieties; FDC 169097) reports total
      fibre 2.4 g/100 g and does not quantify pectin. Those part-specific
      measurements are not converted into one per-100 g pectin number for this
      record.
    public_note: >-
      Ywassaki and Canniatti-Brazaca 2011 supports this qualitative constituent
      record. See technical provenance for fruit part and cultivar.
    evidence_status: supported
    source_url: 'https://doi.org/10.1590/s0101-20612011000200007'
  - key: "arginine_usda_169097"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.065
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169097/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1413008."
    evidence_material: "Oranges, raw, all commercial varieties"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169097"
    label: "Serine"
    substance_id: "serine"
    value: 0.032
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169097/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1413011."
    evidence_material: "Oranges, raw, all commercial varieties"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Oranges, raw, all commercial
      varieties.  The recorded analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oranges|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Oranges, raw, all commercial varieties'
    source_url: 'https://fdc.nal.usda.gov/food-details/169097/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin C in Oranges, raw, all commercial
      varieties.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oranges|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Oranges, raw, all commercial varieties'
    source_url: 'https://fdc.nal.usda.gov/food-details/169097/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Pectin
    substance_id: pectin
    relationship: contains
    description: >-
      Ywassaki and Canniatti-Brazaca (2011) measured pectin in peel, albedo,
      pulp and juice of several ripe orange cultivars. USDA reports total fibre
      and does not give a per-100 g pectin amount. Whole fruit and juice are
      not the purified citrus pectin used in defined-community experiments.
    requires_supplementary_key: pectin_qual
    evidence_status: supported
    evidence_source: Ywassaki and Canniatti-Brazaca (2011)
    evidence_material: >-
      Peel, albedo, pulp and juice of ripe pêra, Valência, Lima, Natal and
      Bahia oranges
    source_url: 'https://doi.org/10.1590/s0101-20612011000200007'
    citation_keys:
      - ywassaki_citrus_pectin_2011
    presence_status: presence_supported_amount_unavailable
    chemical_form: Plant cell-wall pectin
    food_delivery_notes: >-
      Qualitative presence in the studied orange parts. No single per-100 g
      pectin amount is established. Peel and albedo are richer than juice.
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, BiologicalContributions, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

An illustrative 130 g portion of raw orange provides about 69 mg vitamin C and 39 µg folate. That is about 63–73% and 12%, respectively, of the EFSA adult population reference intakes. Vitamin C helps protect cells from oxidation and can improve absorption of iron from beans or lentils eaten in the same meal. Whole orange also provides fibre.

</FoodOverview>

export const benefitServing = {grams: 130, preparation: "raw oranges", portionSource: {kind: 'illustrative'}, observations: {
  "Vitamin C": {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: "mg"},
  "Vitamin B9 (folate)": {value: frontMatter.nutrition_per_100g.folate_ug, unit: "µg"},
}}

<FoodPageLeadSections>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** The figures use an illustrative 130 g of edible raw orange. The serving comparison comes from the USDA whole-fruit record, with EFSA adult reference values used in Health Benefits [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Pair with iron-rich plant meals to enhance absorption
- Part of food synergy strategy

### Preparation

- Can be consumed as whole fruit or juice (whole fruit preferred for fiber)
- Supports iron sufficiency in plant-based diets

</section>

<FoodRecipes tag="Oranges" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  principalRelationshipIds={["BRS3-FM2-PM6::PM6-DIT-1", "BRS2-FM1-PM1::PM1-DIT-2"]}
  serving={benefitServing}
  summaryBenefits={{
  "BRS3-FM2-PM6::PM6-DIT-1": "Vitamin C helps renew antioxidant defences that protect cells.",
  "BRS2-FM1-PM1::PM1-DIT-2": "Folate carries small carbon units that cells use to build DNA and support normal cell renewal."
}}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Whole oranges add citrus fibre alongside the different fibres in vegetables and grains."
  },
  {
    "pattern": "polyphenol-rich-foods",
    "explanation": "Oranges provide citrus flavanones alongside the different polyphenols in berries and other fruits."
  }
]}
/>

## References

<span id="food-source-1" />

[1] Flavanone-rich orange juice interventions are associated with cognitive performance endpoints. Kean et al. 2015. [The effects of flavanone-rich citrus juice on cognitive function and cerebral blood flow: an acute and chronic randomized controlled trial in healthy older adults](/docs/papers/BRAIN-Diet-References#kean_flavanone-rich_orange_juice_cognition_2015)


<span id="food-source-2" />

[2] Hallberg et al. (1989). [Iron absorption in man: ascorbic acid and dose-dependent inhibition by phytate](/docs/papers/BRAIN-Diet-References#hallberg_iron_1989). Human mixed-meal iron-absorption series: phytate inhibits non-haem iron absorption; ascorbic acid can counteract that inhibition. Mixed-meal evidence, not a trial of this food.


<span id="food-source-3" />

[3] Ywassaki & Canniatti-Brazaca (2011). [Ascorbic acid and pectin in different sizes and parts of citric fruits](/docs/papers/BRAIN-Diet-References#ywassaki_citrus_pectin_2011). Total and soluble pectin were measured in peel, albedo, pulp and juice of ripe pêra, Valência, Lima, Natal and Bahia oranges. Amounts varied by part, cultivar and size and are not one per-100 g pectin figure for this page.

<span id="food-source-4" />

[4] USDA Agricultural Research Service (2018). [Oranges, raw, all commercial varieties](/docs/papers/BRAIN-Diet-References#usda_sr_food_169097). Source for the illustrative edible 130 g comparison, including vitamin C and folate.
