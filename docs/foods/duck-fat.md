---
id: duck-fat
title: Duck Fat
sidebar_label: Duck Fat
description: Rendered culinary fat used for roasting and pan cooking.
tags:
  - Food
  - Duck Fat
  - Selenium
list_image: /img/foods/duck-fat/duck-fat_thumb.webp
nutrition_per_100g:
  kcal: 882
  protein_g: 0
  fat_g: 99.8
  sat_fat_g: 33.2
  carbs_g: 0
  sugar_g: 0
  fibre_g: 0
  sodium_mg: 0
  selenium_ug: 0.2
  choline_mg: 122.4
  vitamin_e_mg: 2.7
  vitamin_d_ug: 4.8
public_display:
  sodium_mg: table
nutrition_source:
  database: USDA National Nutrient Database, SR28 (2015), NDB 04574
  food_name: Rendered duck fat (Fat, duck)
  basis: per 100 g
  source_url: >-
    https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR/SR28/reports/sr28fg04.pdf
  source_reference: '#food-source-3'
  last_checked: '2026-10-12'
composition_status: supported
composition_technical_provenance:
  source_record: >-
    USDA SR28 NDB 04574, Fat, duck. This NDB number is not returned by a current
    FoodData Central search, so no FDC id is assigned. FoodStruct reproduces the
    same record at https://foodstruct.com/food/duck-fat.
  vitamin_d_identity: >-
    Vitamin D is 4.8 µg per 100 g, also reported as 191 IU. A FoodStruct label
    that reads 191 mcg is not used.
  fatty_acid_identity: >-
    18:1 undifferentiated is 44.2 g, 18:2 undifferentiated is 12 g and 18:3
    undifferentiated is 1 g per 100 g. Those acids are not published here as
    oleic acid, linoleic acid or ALA. Cholesterol is 100 mg.
  brand_label: >-
    Rougie rendered duck fat, FDC 2485872, is the same food on a brand label
    (120 kcal and 13 g fat per 13 g tablespoon). That rounded label is not
    scaled into this table. FDC 174467 remains barred: it is duck liver.
nutrition_supplementary_sources:
  - key: cholesterol_mg
    label: Cholesterol
    value: 100
    unit: mg
    public_note: Cholesterol in rendered duck fat.
    source_note: >-
      USDA National Nutrient Database, SR28 (2015), NDB 04574, Fat, duck.
      Cholesterol is 100 mg per 100 g.
    source_group: duck-fat-sr28
    public_display: table
    omit_substance_card: true
    evidence_status: supported
    source_url: >-
      https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR/SR28/reports/sr28fg04.pdf
    source_reference: '#food-source-3'
main_image: /img/foods/duck-fat/duck-fat_medium.webp
legacy_list_image: /img/foods/duck-fat/duck-fat_thumb.webp
legacy_main_image: /img/foods/duck-fat/duck-fat_medium.webp
substance_relationships:
  - substance: Selenium
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA National Nutrient Database, SR28 (2015), NDB 04574 Fat, duck
    evidence_material: rendered duck fat
    source_url: >-
      https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR/SR28/reports/sr28fg04.pdf
    description: 0.2 µg selenium per 100 g of rendered duck fat.
    source_reference: '#food-source-3'
  - substance: Choline
    relationship: contains
    description: "USDA National Nutrient Database, SR28 (2015), NDB 04574 reports 122.4 mg choline per 100 g edible portion in Rendered duck fat (Fat, duck)."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: "USDA National Nutrient Database, SR28 (2015), NDB 04574"
    evidence_material: "Rendered duck fat (Fat, duck)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR/SR28/reports/sr28fg04.pdf"
  - substance: Vitamin E
    relationship: contains
    description: "USDA National Nutrient Database, SR28 (2015), NDB 04574 reports 2.7 mg vitamin E per 100 g edible portion in Rendered duck fat (Fat, duck)."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: "USDA National Nutrient Database, SR28 (2015), NDB 04574"
    evidence_material: "Rendered duck fat (Fat, duck)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR/SR28/reports/sr28fg04.pdf"
eaa_profile_applicable: false
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodKeyNutritionalHighlights} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Rendered duck fat is a concentrated cooking fat. A teaspoon (about 5 g) supplies roughly 1.7 g of saturated fat in the reference sample. These values describe rendered fat rather than duck meat [[3]](#food-source-3).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- The reference for rendered duck fat gives 33.2 g saturated fat per 100 g [[3]](#food-source-3). A normal cooking portion is much smaller.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use around 5 g for flavour. That provides about 1.7 g saturated fat using the reference panel [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Toss a small amount with vegetables before roasting.

</section>

<FoodRecipes tag="Duck Fat" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  presentation="substance-first"
  foodId={frontMatter.id}
/>

## References

<span id="food-source-1" />

[1] Schwingshackl and Hoffmann (2014). [Monounsaturated fatty acids, olive oil and health status: a systematic review and meta-analysis of cohort studies](/docs/papers/BRAIN-Diet-References#schwingshackl_monounsaturated_2014). Cohort meta-analysis of monounsaturated fat and olive oil; no duck-fat intervention effect.

<span id="food-source-2" />

[2] Dietary fat quality affects chylomicron formation and absorption of fat-soluble micronutrients. Kindel et al. 2010. [The mechanism of the formation and secretion of chylomicrons](/docs/papers/BRAIN-Diet-References#kindel_mechanism_2010)

<span id="food-source-3" />

[3] USDA (2015). [Duck fat, NDB 04574](/docs/papers/BRAIN-Diet-References#usda_duck_fat_04574). Standard Reference composition for duck fat.
