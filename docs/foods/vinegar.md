---
id: vinegar
title: Vinegar
sidebar_label: Vinegar
description: Acidic culinary ingredient containing acetic acid.
food_page_layout: integrated
tags:
  - Food
  - Vinegar
  - Vegan
  - Vegetarian
  - Acetic Acid
list_image: /img/foods/vinegar/vinegar_thumb.webp
nutrition_per_100g:
  zinc_mg: 0.04
  copper_mg: 0.008
  manganese_mg: 0.249
  magnesium_mg: 5
  phosphorus_mg: 8
  carbs_g: 0.93
  kcal: 21
  sugar_g: 0.4
  calcium_mg: 7
  potassium_mg: 73
  sodium_mg: 5
  iron_mg: 0.2
  selenium_ug: 0.1
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Vinegar, cider'
  fdc_id: 173469
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/vinegar/vinegar_medium.webp
legacy_list_image: /img/foods/vinegar/vinegar_thumb.webp
legacy_main_image: /img/foods/vinegar/vinegar_medium.webp
nutrition_supplementary_sources:
  - key: acetic_acid_qual
    label: Acetic acid
    status: Present — quantity not established
    amount_display: Present
    notes: Defining acid of cider vinegar. The 4 g/100 mL figure is labeling guidance, not this USDA record.
    source_note: >-
      FDA CPG Sec 525.825 (March 1995) says no vinegar standard of identity has
      been set under the FD&C Act, and that cider vinegar should contain 4 g
      acetic acid per 100 mL at 20 °C. That is not a measured amount for USDA
      FDC 173469 (Vinegar, cider), and it is not stored as a per-100 g value.
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
substance_relationships:
  - substance: Acetic Acid
    substance_id: acetic-acid
    relationship: contains
    description: >-
      Acetic acid is the characteristic acid of cider vinegar. FDA labeling
      guidance gives a 4 g/100 mL class figure. USDA FDC 173469 does not report
      a measured per-100 g amount.
    requires_supplementary_key: acetic_acid_qual
    evidence_status: supported
    evidence_source: FDA CPG Sec 525.825 (March 1995)
    evidence_material: Vinegar, cider vinegar, apple vinegar
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    presence_status: presence_supported_amount_unavailable
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Vinegar’s main acid is [acetic acid](/docs/substances/bioactive-compounds/acetic-acid). Small human studies found that adding vinegar to a starchy meal changed the immediate glucose and insulin response. This finding applies to the tested meals and tells us little about long-term blood glucose control [[1]](#food-source-1) [[5]](#food-source-5).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Use in meals.** Add a splash to a bean salad or dressing for acidity. Culinary amounts vary, and the human studies do not establish a general daily dose [[1]](#food-source-1) [[5]](#food-source-5).
- **Delayed stomach emptying.** In a small study of people with type 1 diabetes and gastroparesis, cider vinegar slowed stomach emptying further. Ask your care team before using vinegar to manage blood sugar if you have gastroparesis [[6]](#food-source-6).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use vinegar to add acidity to dressings or marinades, or stir a little into cooked beans before serving.

</section>

<FoodRecipes tag="Vinegar" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

The cider-vinegar nutrient panel does not quantify the acetic acid delivered by a serving [[4]](#food-source-4).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[{"pattern": "fermented-foods", "explanation": "Cider vinegar adds acetic acid made during fermentation. Used in a dressing, it brings a different fermentation product to a meal from the cultured dairy or fermented vegetables served alongside it. Live cultures depend on processing and are not assumed.", "sourceReferences": [3]}]}
  studyTopics={{'vinegar-bread-meal': 'Vinegar with a bread meal'}}
  studySummaries={{'vinegar-bread-meal': 'Blood glucose and insulin rose less after the bread meal with vinegar in a small study of healthy adults. The finding applies to the tested meal and its immediate aftermath.'}}
  rows={[{
    id: 'vinegar-bread-meal',
    brs: '6',
    heading: 'Metabolic regulation',
    preview: 'Acute response to a tested meal',
    context: '',
    kind: 'Food',
    title: 'Vinegar with a bread meal',
    target: 'BRS6–FM1–PM1',
    url: '/docs/biological-targets/brs6/fm1/brs6-fm1-pm1-glucose-appearance-kinetics#pm1-f6',
    contribution: 'In ten healthy volunteers, adding vinegar lowered acute glucose and insulin responses to the matched bread meal.',
    status: 'Contextual food-level evidence · acute meal comparison',
    reference: 5,
    detail: <dl>
      <dt>What was tested</dt><dd>Bread meals with and without vinegar in randomised order in ten healthy volunteers.</dd>
      <dt>What was measured</dt><dd>Relative glycaemic and insulin indices were 64 and 65 with vinegar. The paracetamol response was lower and served as an indirect gastric-emptying marker.</dd>
      <dt>Limits</dt><dd>The comparison did not measure glucose appearance directly or assess long-term outcomes. Johnston et al. studied a separate high-carbohydrate meal <a href="#food-source-1">[1]</a>. The cited meal study on sleep did not test vinegar <a href="#food-source-2">[2]</a>. The gastroparesis pilot is a distinct adverse-context finding <a href="#food-source-6">[6]</a>.</dd>
    </dl>,
  }]}
/>

## References

<span id="food-source-1" />

[1] Examines acute insulin sensitivity after a single high-carbohydrate meal with vinegar. Johnston et al. 2004. [Vinegar improves insulin sensitivity to a high-carbohydrate meal in subjects with insulin resistance or type 2 diabetes.](/docs/papers/BRAIN-Diet-References#johnston_2004_14694010)

<span id="food-source-2" />

[2] Examines meal glycaemic index and sleep onset without testing vinegar. Afaghi et al. 2007. [High-glycemic-index carbohydrate meals shorten sleep onset](/docs/papers/BRAIN-Diet-References#afaghi_high-glycemic-index_2007)

<span id="food-source-3" />

[3] U.S. Food and Drug Administration (1995). [CPG Sec 525.825 Vinegar, Definitions - Adulteration with Vinegar Eels](/docs/papers/BRAIN-Diet-References#fda_cpg_525_825_vinegar_1995). US labelling guidance describes cider vinegar as the product of successive alcoholic and acetic fermentations of apple juice. It gives an acidity convention of 4 g acetic acid per 100 mL.

<span id="food-source-4" />

[4] USDA FoodData Central (2019). [Vinegar, cider, SR Legacy, FDC 173469](/docs/papers/BRAIN-Diet-References#usda_cider_vinegar_173469). Source of the composition panel. The nutrient record does not report an acetic acid assay.

<span id="food-source-5" />

[5] Liljeberg and Björck (1998). [Delayed gastric emptying rate may explain improved glycaemia in healthy subjects to a starchy meal with added vinegar](/docs/papers/BRAIN-Diet-References#liljeberg_vinegar_emptying_1998). Acute matched bread-meal comparison.

<span id="food-source-6" />

[6] Hlebowicz et al. (2007). [Effect of apple cider vinegar on delayed gastric emptying in patients with type 1 diabetes mellitus](/docs/papers/BRAIN-Diet-References#hlebowicz_vinegar_gastroparesis_2007). Pilot study in people with diabetic gastroparesis.
