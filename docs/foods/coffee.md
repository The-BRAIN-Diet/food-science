---
id: coffee
title: Coffee
sidebar_label: Coffee
description: Dopamine stimulation with circadian considerations
tags:
  - Food
  - Coffee
  - Vegan
  - Vegetarian
  - Polyphenols
list_image: /img/foods/coffee/coffee_thumb.webp
nutrition_per_100g:
  protein_g: 0.3
  iron_mg: 0.02
  magnesium_mg: 4
  phosphorus_mg: 3
  sodium_mg: 1
  copper_mg: 0.005
  manganese_mg: 0.032
  vitamin_b1_mg: 0.02
  kcal: 2
  calcium_mg: 2
  potassium_mg: 50
  zinc_mg: 0.02
  vitamin_b3_mg: 0.8
  carbs_g: 0.17
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Beverages, coffee, brewed, breakfast blend'
  fdc_id: 171881
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/coffee/coffee_medium.webp
legacy_list_image: /img/foods/coffee/coffee_thumb.webp
legacy_main_image: /img/foods/coffee/coffee_medium.webp
nutrition_supplementary_sources:
  - key: polyphenols_qual
    label: Polyphenols
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Coffee is a dietary source of chlorogenic acids and related polyphenols;
      USDA SR Legacy does not report total polyphenols for brewed coffee.
    public_note: >-
      Coffee is a dietary source of chlorogenic acids and related polyphenols;
      USDA SR Legacy does not report total polyphenols for brewed coffee.
    source_group: >-
      Coffee is a dietary source of chlorogenic acids and related polyphenols;
      USDA SR Legacy does not report total polyphenols for brewed coffee.
substance_relationships:
  - substance: Chlorogenic Acid
    substance_id: chlorogenic-acid
    relationship: contains
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    evidence_source: 'Moeenfard et al. (2014)'
    evidence_material: 'tested brewed coffee preparations'
    preparation_state: brewed
    source_url: 'https://doi.org/10.1155/2014/965353'
    citation_keys:
      - moeenfard_coffee_cqa_2014
    description: 'HPLC-DAD measured 5-CQA separately from 3-CQA and 4-CQA. Concentrations varied across the tested coffees and brew methods.'
---
## Overview

Coffee provides **caffeine**, an adenosine-receptor antagonist that increases striatal **dopamine D2/D3 receptor availability** and acute alertness [1]. Brewed coffee contains [chlorogenic acid](/docs/substances/bioactive-compounds/polyphenols/phenolic-acids/chlorogenic-acid), a phenolic acid measured in several brewing methods [2].

Within the BRAIN Diet framework, coffee is a polyphenol beverage used morning-to-midday; caffeine timing affects sleep — stop ~8 hours before bed if sensitive [1]. Avoid taking with iron-rich plant meals if optimising non-heme iron absorption.

## Key Nutritional Highlights

- Caffeine modulates dopamine receptor availability and alertness [1].
- Chlorogenic acid content varies with the coffee and brewing method [2].
- Timing matters for sleep; individual caffeine metabolism varies.
- Unsweetened brews only; polyphenol–iron absorption competition with meals.

## Food Context

### Preparation

- Stop 8+ hours before bed (variable half-life)
- Can stimulate dopamine but may cause fatigue rebound
- Space ≥1 hour from iron-rich meals or add lemon
- Strategic, sparing use may be most effective for ADHD

## Recipes

<FoodRecipes tag="Coffee" />

<NutritionTable details={frontMatter} />

## Substances

<FoodSubstancesFromTable details={frontMatter} />

## References

[1] Caffeine modulates dopamine receptor availability and alertness. Volkow & Wang 2015. [Caffeine increases striatal dopamine D2/D3 receptor availability in the human brain](/docs/papers/BRAIN-Diet-References#volkow_caffeine_2015)

[2] Moeenfard et al. (2014). [Quantification of Caffeoylquinic Acids in Coffee Brews by HPLC-DAD](/docs/papers/BRAIN-Diet-References#moeenfard_coffee_cqa_2014).
