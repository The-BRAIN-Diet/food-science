---
id: coffee
title: Coffee
sidebar_label: Coffee
description: Brewed coffee contains caffeine and chlorogenic acids.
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
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

<FoodOverview>

Brewed coffee contains caffeine and plant compounds including chlorogenic acids. Roast, brewing method and serving size affect what ends up in the cup.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Caffeine.** The amount in a cup varies with the brew. A human PET study examined dopamine receptor availability after a fixed caffeine dose [[1]](#food-source-1).
- Chlorogenic acid content varies with the coffee and brewing method [[2]](#food-source-2).
- Timing matters for sleep; individual caffeine metabolism varies.
- Brewed coffee can be enjoyed unsweetened; added sugar and milk change the composition.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use the serving size of the actual brew when considering caffeine. Cup size and coffee strength vary, and decaffeinated coffee is a separate option.

- **Caffeine.** During pregnancy, EFSA identifies up to 200 mg daily from all sources as a level that does not raise safety concerns for the fetus. Count tea, energy drinks and other sources as well as coffee. The amount in a cup varies with the brew. If it disrupts sleep, try a smaller or earlier coffee or choose decaffeinated. [EFSA caffeine assessment](https://www.efsa.europa.eu/en/topics/topic/caffeine)

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation


</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Coffee" withHeading />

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
    "pattern": "polyphenol-rich-foods",
    "explanation": "Coffee adds chlorogenic acids alongside foods and drinks that provide different families of polyphenols."
  }
]}
/>

## References

<span id="food-source-1" />

[1] Volkow et al. (2015). [Caffeine increases striatal dopamine D2/D3 receptor availability in the human brain](/docs/papers/BRAIN-Diet-References#volkow_caffeine_2015). In healthy adults, PET detected higher receptor availability after 300 mg of caffeine. The study did not demonstrate increased striatal dopamine or an ADHD benefit.

<span id="food-source-2" />

[2] Moeenfard et al. (2014). [Quantification of Caffeoylquinic Acids in Coffee Brews by HPLC-DAD](/docs/papers/BRAIN-Diet-References#moeenfard_coffee_cqa_2014)
