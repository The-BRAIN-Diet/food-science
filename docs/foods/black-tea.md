---
id: black-tea
title: Black Tea
sidebar_label: Black Tea
description: Brewed tea providing theaflavins and catechins in a low-energy drink
tags:
  - Food
  - Black Tea
  - Vegan
  - Vegetarian
  - Manganese
  - Polyphenol
  - Kaempferol
list_image: /img/foods/black-tea/black-tea_thumb.webp
nutrition_per_100g:
  linoleic_g: 0.001
  choline_mg: 0.4
  iron_mg: 0.02
  magnesium_mg: 3
  phosphorus_mg: 1
  sodium_mg: 3
  copper_mg: 0.01
  manganese_mg: 0.219
  sat_fat_g: 0.002
  vitamin_b2_mg: 0.014
  folate_ug: 5
  carbs_g: 0.3
  kcal: 1
  potassium_mg: 37
  zinc_mg: 0.02
  vitamin_b5_mg: 0.011
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Beverages, tea, black, brewed, prepared with tap water'
  fdc_id: 173227
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/black-tea/black-tea_medium.webp
legacy_list_image: /img/foods/black-tea/black-tea_thumb.webp
legacy_main_image: /img/foods/black-tea/black-tea_medium.webp
nutrition_supplementary_sources:
  - key: theaflavins_qual
    label: Theaflavins
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Black tea is formed by oxidation of leaf catechins to theaflavins. A
      comparable theaflavin quantity is not established here.
    public_note: Black tea is formed by oxidation of leaf catechins to theaflavins.
    source_group: Black tea is formed by oxidation of leaf catechins to theaflavins.
  - key: catechins_qual
    label: Catechins
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Brewed black tea retains some unoxidised catechins, typically at lower
      levels than green tea. A comparable catechin quantity is not established
      here.
    public_note: >-
      Brewed black tea retains some unoxidised catechins, typically at lower
      levels than green tea.
    source_group: >-
      Brewed black tea retains some unoxidised catechins, typically at lower
      levels than green tea.
  - key: kaempferol_qual
    label: Kaempferol
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Dabeek and Marra 2019 compile Phenol-Explorer and USDA flavonoid values
      showing kaempferol in Black Tea; a single defensible per-100 g value is
      not taken from the abbreviated USDA nutrient panel.
    public_note: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
substance_relationships:
  - substance: Kaempferol
    relationship: contains
    citation_keys:
      - dabeek_dietary_kaempferol_2019
  - substance: Manganese
    relationship: contains
    description: >-
      USDA FoodData Central reports manganese in Beverages, tea, black, brewed,
      prepared with tap water.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: black-tea|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Beverages, tea, black, brewed, prepared with tap water'
    source_url: 'https://fdc.nal.usda.gov/food-details/173227/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Black tea develops much of its colour and flavour as the leaves oxidise, producing theaflavins while leaving some catechins. How the tea is brewed affects what reaches the cup [[1]](#food-source-1).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Tea processing.** Oxidation distinguishes black tea from less oxidised teas and changes the polyphenols available in the brew [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 200 g cup of the reference brewed black tea contains about 0.44 mg of manganese, around 15% of the EFSA adult adequate intake. Brew strength varies and changes the amount supplied.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Brew strength and time affect the resulting drink.
- Adding 100 ml semi-skimmed milk to 600 ml black tea did not significantly change blood catechin levels versus black tea alone in a small crossover study [[2]](#food-source-2).

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Black Tea" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

export const benefitServing = {grams: 200, preparation: "brewed black tea", observations: {
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: "mg"},
}}

<BiologicalContributions
  presentation="substance-first"
  summaryBenefits={{
  "BRS3-FM2-PM4::PM4-DIT-4": "Manganese helps antioxidant enzymes protect cells from oxidative damage.",
  }}
  principalRelationshipIds={["BRS3-FM2-PM4::PM4-DIT-4"]}
  serving={benefitServing}
  foodId={frontMatter.id}
  patternContributions={[
    {
      "pattern": "polyphenol-rich-foods",
      "explanation": "Brewed black tea adds theaflavins and remaining catechins alongside the different polyphenols in fruit and other plant foods."
    }
  ]}
/>

## References
<span id="food-source-1" />

[1] Li et al. (2013). [Black tea: chemical analysis and stability](/docs/papers/BRAIN-Diet-References#li_black_tea_2013). Black-tea-specific review describing the major theaflavins, their formation from catechins and the stability of these compounds.

<span id="food-source-2" />

[2] van het Hof et al. (1998). [Bioavailability of catechins from tea: the effect of milk](/docs/papers/BRAIN-Diet-References#van_het_hof_catechins_milk_1998). Randomised crossover in 12 adults: adding 100 ml semi-skimmed milk to 600 ml black tea did not significantly change blood catechin exposure versus black tea alone.
