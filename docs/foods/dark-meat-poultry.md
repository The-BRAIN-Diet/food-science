---
id: dark-meat-poultry
title: Dark-Meat Poultry
sidebar_label: Dark-Meat Poultry
description: Poultry thighs and legs, with composition varying by cut and preparation.
tags:
  - Food
  - Dark-Meat Poultry
  - Taurine
  - Iron
list_image: /img/foods/dark-meat-poultry/dark-meat-poultry_thumb.webp
nutrition_per_100g: {}
protein_profile_note: Complete essential amino acid profile.
main_image: /img/foods/dark-meat-poultry/dark-meat-poultry_medium.webp
legacy_list_image: /img/foods/dark-meat-poultry/dark-meat-poultry_thumb.webp
legacy_main_image: /img/foods/dark-meat-poultry/dark-meat-poultry_medium.webp
nutrition_supplementary_sources:
  - key: taurine_qual
    label: Taurine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      The potential protective effects of taurine on coronary heart disease
      (2009). Table 2 separately identifies taurine in raw clams, raw scallops
      and dark chicken/turkey meat.
    public_note: Contains taurine; the amount varies with the food and cooking.
    source_group: taurine-foods
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2813349/
    notes: clam or scallop edible tissue, or dark poultry meat
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Taurine
    relationship: contains
    description: Contains taurine; the amount varies with the food and cooking.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: dark-meat-poultry|Taurine
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      The potential protective effects of taurine on coronary heart disease
      (2009)
    evidence_material: clam or scallop edible tissue, or dark poultry meat
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2813349/
    source_reference: '#food-source-3'
  - substance: Iron
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      USDA FoodData Central, Chicken, broilers or fryers, dark meat, meat and
      skin, cooked, roasted (FDC 171065)
    evidence_material: Chicken, broilers or fryers, dark meat, meat and skin, cooked, roasted
    source_url: https://fdc.nal.usda.gov/food-details/171065/nutrients
    description: Iron occurs in dark poultry meat; content varies with cut and cooking.
    source_reference: '#food-source-4'
nutrition_unavailable: true
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: FDC 171637, Bologna, meat and poultry
  identity_failure: 'product: bologna is not poultry muscle'
  reason: The composition record does not identify the named food and preparation.
  queue: system/specialist-composition-review-queue.md
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Poultry thighs and legs provide another protein option alongside fish, eggs and pulses. Species, cut, skin and cooking method matter when comparing composition.

</FoodOverview>

<FoodPageLeadSections>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An 85 g cooked edible portion is one practical comparison. The general dark-meat page has no active quantitative panel; use a record matched to the specific cut and preparation [[4]](#food-source-4).
- **Cooking safety.** Cook poultry to an internal temperature of 74°C. [FoodSafety.gov minimum cooking temperatures](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Roast or stew and serve alongside vegetables or grains.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Dark-Meat Poultry" withHeading />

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
    "pattern": "protein-diversity",
    "explanation": "Adds a poultry option alongside fish, eggs and plant proteins."
  }
]}
/>

## References

<span id="food-source-1" />

[1] Wójcik et al. (2010). [The potential protective effects of taurine on coronary heart disease](/docs/papers/BRAIN-Diet-References#wojcik_potential_2010). Taurine review. No serving estimate for a generic dark-meat cut is established.

<span id="food-source-2" />

[2] Poultry provides highly digestible complete protein with strong amino-acid bioavailability. FAO 2013. [Dietary Protein Quality Evaluation in Human Nutrition: Report of an FAO Expert Consultation](/docs/papers/BRAIN-Diet-References#fao_diaas_2013)

<span id="food-source-3" />

[3] Wójcik et al. (2010). [The potential protective effects of taurine on coronary heart disease](/docs/papers/BRAIN-Diet-References#food_composition_d8e1ccc9fc16). Review of taurine sources and cardiovascular evidence.

<span id="food-source-4" />

[4] USDA (2018). [Roasted chicken dark meat and skin, FDC 171065](/docs/papers/BRAIN-Diet-References#usda_roasted_dark_chicken_171065). Composition of the specified cut and preparation.
