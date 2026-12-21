---
id: whey-protein
title: Whey Protein
sidebar_label: Whey Protein
description: Milk-derived protein powder providing indispensable amino acids.
food_page_layout: integrated
tags:
  - Food
  - Whey Protein
  - Vegetarian
  - Leucine
list_image: /img/foods/whey-protein/whey-protein_thumb.webp
nutrition_per_100g:
  protein_g: 78.13
  fibre_g: 3.1
  iron_mg: 1.13
  magnesium_mg: 195
  phosphorus_mg: 1321
  sodium_mg: 156
  copper_mg: 0.049
  vitamin_b1_mg: 0.609
  vitamin_b2_mg: 2.017
  folate_ug: 33
  vitamin_b12_ug: 2.45
  sat_fat_g: 0.781
  caprylic_g: 0.008
  fat_g: 1.56
  carbs_g: 6.25
  kcal: 352
  calcium_mg: 469
  potassium_mg: 500
  zinc_mg: 6.18
  selenium_ug: 26.7
  vitamin_b3_mg: 1.136
  vitamin_b5_mg: 5.516
  vitamin_b6_mg: 0.607
  choline_mg: 224
  caproic_g: 0.012
  capric_g: 0.016
  linoleic_g: 0.264
nutrition_source:
  database: USDA FoodData Central
  food_name: Beverages, Protein powder whey based
  fdc_id: 173180
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/whey-protein/whey-protein_medium.webp
legacy_list_image: /img/foods/whey-protein/whey-protein_thumb.webp
legacy_main_image: /img/foods/whey-protein/whey-protein_medium.webp
nutrition_supplementary_sources:
  - key: leucine_qual
    label: Leucine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Practical applications of whey protein (2021). Table 1 separately
      identifies leucine in whey protein concentrate and isolate per 25 g
      protein; no per-protein to food-mass substitution.
    public_note: Reported in whey protein concentrate and isolate.
    source_group: whey-leucine
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8075117/
    notes: whey protein concentrate and isolate
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Leucine
    relationship: contains
    description: Reported in whey protein concentrate and isolate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: whey-protein|Leucine
    presence_status: presence_supported_amount_unavailable
    evidence_source: Practical applications of whey protein (2021)
    evidence_material: whey protein concentrate and isolate
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8075117/
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Whey protein is a concentrated milk-derived protein that provides the indispensable amino acids, including leucine. Leucine helps signal to muscle cells that amino acids are available for building proteins [[2]](#food-source-2). Whey concentrates and isolates vary in composition, so check the label for the amount of protein per scoop [[3]](#food-source-3).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Milk ingredient.** Whey comes from milk. Check the ingredient and allergen label before use.

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Stir whey protein powder into yoghurt, oats or a smoothie. Use the product label to judge the amount of protein added.

</section>

<FoodRecipes tag="Whey Protein" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} patternContributions={[{"pattern": "protein-diversity", "explanation": "Whey adds a dairy protein source alongside proteins from foods such as pulses, grains, eggs or fish."}]}>

**Protein quality and composition.** The FAO report explains how protein quality is assessed [[1]](#food-source-1). The leucine review addresses mechanisms of muscle protein synthesis [[2]](#food-source-2). The whey composition review reports leucine on a per-25 g protein basis for specific concentrate and isolate products, which is not the same as 25 g of powder [[3]](#food-source-3).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Defines the DIAAS method for evaluating protein quality. FAO 2013. [Dietary Protein Quality Evaluation in Human Nutrition: Report of an FAO Expert Consultation](/docs/papers/BRAIN-Diet-References#fao_diaas_2013)

<span id="food-source-2" />

[2] Reviews how leucine regulates muscle protein synthesis. Norton & Layman 2006. [Leucine regulates translation initiation of protein synthesis in skeletal muscle after exercise](/docs/papers/BRAIN-Diet-References#norton_leucine_2006)

<span id="food-source-3" />

[3] Whey protein review (2021). [Practical applications of whey protein](/docs/papers/BRAIN-Diet-References#food_composition_94f0e9232198). Compares amino acids in concentrate and isolate using a protein-mass basis.
