---
id: sunflower-lecithin
fcir_cases:
  - FCIR-011
title: Sunflower Lecithin
sidebar_label: Sunflower Lecithin
description: Sunflower-derived mixture of lipids containing phosphatidylcholine.
food_page_layout: integrated
tags:
  - Food
  - Sunflower Lecithin
  - Vegan
  - Vegetarian
  - Choline
  - Phosphatidylcholine
list_image: /img/foods/sunflower-lecithin/sunflower-lecithin_thumb.webp
composition_status: withdrawn
composition_withdrawn:
  withdrawn_record: USDA FDC 1750349, 'Oil, sunflower'
  identity_failure: edible material and processing state
  reason: >-
    The panel was taken from a record for sunflower oil. Lecithin is the
    phospholipid fraction separated during oil refining, and the two are close
    to complementary: the oil is the triglyceride stream from which the
    phospholipids have been removed. Using the oil's panel therefore
    misdescribes precisely the component the page exists to document. The
    withdrawn values include saturated fat 8.991 g, EPA 2.375 mg and DHA 0 mg,
    all of them properties of the oil. Composition is not carried across from
    the parent seed or its oil.
  queue: system/specialist-composition-review-queue.md
  withdrawn_on: '2026-08-18'
main_image: /img/foods/sunflower-lecithin/sunflower-lecithin_medium.webp
legacy_list_image: /img/foods/sunflower-lecithin/sunflower-lecithin_thumb.webp
legacy_main_image: /img/foods/sunflower-lecithin/sunflower-lecithin_medium.webp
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
  - key: choline_qual
    label: Choline
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      EFSA (2017), Re-evaluation of lecithins (E 322) as a food additive.
      Phosphatidylcholine in sunflower lecithin contains bound choline; no claim
      of free choline or equivalent mass of phosphatidylcholine.
    public_note: >-
      Provides choline bound in phosphatidylcholine; amounts depend on the
      product.
    source_group: lecithin-choline
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4742
    notes: sunflower food lecithin
    source_reference: '#food-source-3'
substance_relationships:
  - substance: Phosphatidylcholine
    relationship: contains
    description: >-
      Contains phosphatidylcholine; the proportion varies with the lecithin
      product.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: sunflower-lecithin|Phosphatidylcholine
    presence_status: presence_supported_amount_unavailable
    evidence_source: EFSA (2017), Re-evaluation of lecithins (E 322) as a food additive
    evidence_material: food-grade soybean or sunflower lecithin
    source_url: https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4742
    source_reference: '#food-source-3'
  - substance: Choline
    relationship: contains
    description: >-
      Provides choline bound in phosphatidylcholine; amounts depend on the
      product.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: sunflower-lecithin|Choline
    presence_status: presence_supported_amount_unavailable
    evidence_source: EFSA (2017), Re-evaluation of lecithins (E 322) as a food additive
    evidence_material: sunflower food lecithin
    source_url: https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2017.4742
    source_reference: '#food-source-3'
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Sunflower lecithin is the phospholipid-rich fraction separated during sunflower oil processing. It includes phosphatidylcholine, which contains bound choline. EFSA reports different phosphatidylcholine proportions for liquid and de-oiled products [[3]](#food-source-3). The previous sunflower oil values do not describe this ingredient.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use the form the recipe specifies. Sunflower lecithin is an alternative ingredient to soy lecithin in recipes that use an emulsifier.

</section>

<FoodRecipes tag="Sunflower Lecithin" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

**Composition and biological role.** EFSA’s composition data identify phosphatidylcholine in tested sunflower lecithins. Choline calculated from phosphatidylcholine is not a measurement of free choline. No representative per-100 g panel or serving-level estimate is established here [[3]](#food-source-3).

Choline supplies a building block for [acetylcholine](/docs/biological-targets/brs1/fm2/brs1-fm2-pm6-acetylcholine-synthesis-support) and [phosphatidylcholine](/docs/biological-targets/brs2/fm3/brs2-fm3-pm7-phosphatidylcholine-formation). Membrane phospholipids are relevant to [synaptic structure](/docs/biological-targets/brs1/fm5/brs1-fm5-pm12-synaptic-structural-plasticity), and some choline can be converted to betaine for [one-carbon metabolism](/docs/biological-targets/brs2/fm1/brs2-fm1-pm2-betaine-bhmt-remethylation). The reviews discuss these systems [[1]](#food-source-1) [[2]](#food-source-2). They do not establish greater DHA delivery to the brain from eating this lecithin.

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Reviews choline and neurodevelopmental research. Derbyshire & Maes 2023. [The Role of Choline in Neurodevelopmental Disorders—A Narrative Review Focusing on ASC, ADHD and Dyslexia](/docs/papers/BRAIN-Diet-References#derbyshire_role_2023)

<span id="food-source-2" />

[2] Reviews the cholinergic system. Halder & Lal 2021. [Cholinergic System and Its Therapeutic Importance in Inflammation and Autoimmunity](/docs/papers/BRAIN-Diet-References#halder_cholinergic_2021)

<span id="food-source-3" />

[3] EFSA (2017). [Re-evaluation of lecithins (E 322) as a food additive](/docs/papers/BRAIN-Diet-References#food_composition_831b815cb332). Distinguishes commercial lecithin forms and reports phospholipid composition and calculated choline release.
