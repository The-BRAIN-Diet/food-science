---
id: soy-lecithin
title: Soy Lecithin
sidebar_label: Soy Lecithin
description: Soy-derived mixture of lipids containing phosphatidylcholine.
food_page_layout: integrated
tags:
  - Food
  - Soy Lecithin
  - Vegan
  - Vegetarian
  - Choline
  - Phosphatidylcholine
list_image: /img/foods/soy-lecithin/soy-lecithin_thumb.webp
nutrition_per_100g:
  vitamin_e_mg: 8.18
  vitamin_k_ug: 183.9
  sat_fat_g: 15.005
  fat_g: 100
  kcal: 763
  linoleic_g: 40.182
  choline_mg: 350
nutrition_source:
  database: USDA FoodData Central
  food_name: Oil, soybean lecithin
  fdc_id: 171426
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/soy-lecithin/soy-lecithin_medium.webp
legacy_list_image: /img/foods/soy-lecithin/soy-lecithin_thumb.webp
legacy_main_image: /img/foods/soy-lecithin/soy-lecithin_medium.webp
nutrition_supplementary_sources:
  - key: phosphatidylcholine_qual
    label: Phosphatidylcholine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      EFSA (2017), Re-evaluation of lecithins (E 322) as a food additive. Table
      2 separately identifies phosphatidylcholine in sunflower and soybean food
      lecithins.
    public_note: >-
      Contains phosphatidylcholine; the proportion varies with the lecithin
      product.
    source_group: lecithin-pc
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4742
    notes: food-grade soybean or sunflower lecithin
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Choline
    relationship: contains
    description: USDA FoodData Central reports choline in Oil, soybean lecithin.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: soy-lecithin|Choline
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Oil, soybean lecithin
    source_url: https://fdc.nal.usda.gov/food-details/171426/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Phosphatidylcholine
    relationship: contains
    description: >-
      Contains phosphatidylcholine; the proportion varies with the lecithin
      product.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: soy-lecithin|Phosphatidylcholine
    presence_status: presence_supported_amount_unavailable
    evidence_source: EFSA (2017), Re-evaluation of lecithins (E 322) as a food additive
    evidence_material: food-grade soybean or sunflower lecithin
    source_url: https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4742
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Soy lecithin is a mixture of lipids separated during soybean oil processing. It includes phosphatidylcholine, a lipid with a choline component that helps form cell membranes [[3]](#food-source-3). The nutrition panel describes USDA’s soybean lecithin oil entry [[4]](#food-source-4); other liquid, de-oiled and hydrolysed forms can have different compositions.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- In recipes that call for lecithin, use the form specified. Lecithin helps keep oil and water mixed.

</section>

<FoodRecipes tag="Soy Lecithin" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

**Composition and biological role.** The soybean lecithin oil entry and EFSA’s phospholipid profiles describe different source materials. The USDA choline value should not be read as a phosphatidylcholine measurement [[3]](#food-source-3) [[4]](#food-source-4).

Choline supplies a building block for [acetylcholine](/docs/biological-targets/brs1/fm2/brs1-fm2-pm6-acetylcholine-synthesis-support) and [phosphatidylcholine](/docs/biological-targets/brs2/fm3/brs2-fm3-pm7-phosphatidylcholine-formation). Membrane phospholipids are relevant to [synaptic structure](/docs/biological-targets/brs1/fm5/brs1-fm5-pm12-synaptic-structural-plasticity), and some choline can be converted to betaine for [one-carbon metabolism](/docs/biological-targets/brs2/fm1/brs2-fm1-pm2-betaine-bhmt-remethylation). The reviews discuss these systems [[1]](#food-source-1) [[2]](#food-source-2). They do not establish greater DHA delivery to the brain from eating this lecithin.

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Reviews choline and neurodevelopmental research. Derbyshire & Maes 2023. [The Role of Choline in Neurodevelopmental Disorders—A Narrative Review Focusing on ASC, ADHD and Dyslexia](/docs/papers/BRAIN-Diet-References#derbyshire_role_2023)

<span id="food-source-2" />

[2] Reviews the cholinergic system. Halder & Lal 2021. [Cholinergic System and Its Therapeutic Importance in Inflammation and Autoimmunity](/docs/papers/BRAIN-Diet-References#halder_cholinergic_2021)

<span id="food-source-3" />

[3] EFSA (2017). [Re-evaluation of lecithins (E 322) as a food additive](/docs/papers/BRAIN-Diet-References#food_composition_831b815cb332). Distinguishes commercial lecithin forms and reports phospholipid composition and calculated choline release.

<span id="food-source-4" />

[4] USDA FoodData Central (2019). [Oil, soybean lecithin, FDC 171426](/docs/papers/BRAIN-Diet-References#usda_soybean_lecithin_171426). Source of the soybean lecithin oil nutrient panel.
