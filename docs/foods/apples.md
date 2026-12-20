---
id: apples
title: Apples
sidebar_label: Apples
description: 'Whole fruit providing fibre, pectin, vitamin C and quercetin'
tags:
  - Food
  - Apples
  - Vegan
  - Vegetarian
  - Vitamin C
  - Quercetin
list_image: /img/foods/apples/apples_thumb.webp
nutrition_per_100g:
  folate_ug: 3
  choline_mg: 3.4
  carbs_g: 13.81
  kcal: 52
  linoleic_g: 0.043
  sat_fat_g: 0.028
  vitamin_e_mg: 0.18
  fat_g: 0.17
  lutein_zeaxanthin_ug: 29
  vitamin_b3_mg: 0.091
  vitamin_b5_mg: 0.061
  vitamin_b6_mg: 0.041
  sugar_g: 10.39
  calcium_mg: 6
  potassium_mg: 107
  zinc_mg: 0.04
  vitamin_k_ug: 2.2
  vitamin_a_rae_ug: 3
  beta_carotene_ug: 27
  fibre_g: 2.4
  iron_mg: 0.12
  magnesium_mg: 5
  phosphorus_mg: 11
  sodium_mg: 1
  copper_mg: 0.027
  manganese_mg: 0.035
  vitamin_b1_mg: 0.017
  vitamin_b2_mg: 0.026
  protein_g: 0.26
  vitamin_c_mg: 4.6
  pufa_18_3_unresolved_mg: 9
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Apples, raw, with skin (Includes foods for USDA''s Food Distribution Program)'
  fdc_id: 171688
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-16'
main_image: /img/foods/apples/apples_medium.webp
legacy_list_image: /img/foods/apples/apples_thumb.webp
legacy_main_image: /img/foods/apples/apples_medium.webp
nutrition_supplementary_sources:
  - key: quercetin_qual
    label: Quercetin
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      USDA flavonoid database Release 3.3 (2018); Printed page 22; Apples, raw,
      with skin; NDB 09003. Positive mean in the named food row, not an assumed
      association from database title. No free-aglycone mass inferred.
    public_note: >-
      USDA flavonoid database, Release 3.3; the studied food form is shown
      beside each constituent. Glycoside-derived records do not establish
      free-aglycone amounts.
    source_group: USDA-flavonoid-3.3
    notes: >-
      Apples, raw, with skin; NDB 09003 — glycosides / reported aglycone
      equivalents
    public_display: table
    evidence_status: supported
    source_url: 'https://www.ars.usda.gov/ARSUserFiles/80400535/Data/Flav/Flav3.3.pdf'
  - key: pectin_qual
    evidence_status: supported
    presence_status: supported-qualitative
    source_url: https://doi.org/10.1016/j.ijbiomac.2023.125410
    source_reference: /docs/papers/BRAIN-Diet-References#liu_apple_pectin_2023
    label: Pectin
    status: Present — quantity not established
    amount_display: Present — quantity not established
    public_display: table
    notes: Soluble cell-wall polysaccharide; cultivar and extraction method vary.
    source_note: >-
      Liu et al. 2023 isolated pectin from 13 apple cultivars (peel, flesh and
      core) as alcohol-insoluble, water-soluble and chelating-soluble fractions.
      Yields and structure varied widely by cultivar. USDA SR Legacy (Apples,
      raw, with skin; FDC 171688) reports total fibre 2.4 g/100 g and does not
      quantify pectin. Extracted-fraction yields are not converted into a
      USDA-style per-100 g number for this record.
    public_note: >-
      Liu et al. 2023 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Liu et al. 2023 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
  - key: "arginine_usda_171688"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.006
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171688/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1631379."
    evidence_material: "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_171688"
    label: "Serine"
    substance_id: "serine"
    value: 0.01
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171688/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1631382."
    evidence_material: "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Chlorogenic Acid
    substance_id: chlorogenic-acid
    relationship: contains
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    evidence_source: 'Marks et al. (2007)'
    evidence_material: 'raw flesh of the tested English cider and dessert apples'
    preparation_state: raw
    source_url: 'https://doi.org/10.1002/jsfa.2778'
    citation_keys:
      - marks_apple_cqa_2007
    description: '5-CQA was a major phenolic in the flesh of the tested varieties.'
  - substance: Pectin
    relationship: contains
    evidence_status: supported
    presence_status: supported-qualitative
    evidence_source: Liu et al. (2023), pectin isolated from thirteen apple cultivars.
    source_url: https://doi.org/10.1016/j.ijbiomac.2023.125410
    source_reference: /docs/papers/BRAIN-Diet-References#liu_apple_pectin_2023
    material_limitations: Cultivar, plant part and extraction method affect the isolated fractions. No edible-food concentration is established; total fibre is not pectin quantity. Not equivalent to citrus pectin or a studied isolated apple-pectin protocol.
  - substance: Vitamin C
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin C in Apples, raw, with skin
      (Includes foods for USDA's Food Distribution Program).
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: apples|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: >-
      Apples, raw, with skin (Includes foods for USDA's Food Distribution
      Program)
    source_url: 'https://fdc.nal.usda.gov/food-details/171688/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Quercetin
    relationship: contains
    description: >-
      USDA’s flavonoid database identifies quercetin-derived glycosides in
      apples, raw, with skin. A separate amount for this page is not
      established. This does not establish free-aglycone content.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: apples|Quercetin
    evidence_source: USDA flavonoid database Release 3.3 (2018)
    evidence_material: 'Apples, raw, with skin; NDB 09003'
    source_url: 'https://www.ars.usda.gov/ARSUserFiles/80400535/Data/Flav/Flav3.3.pdf'
    presence_status: presence_supported_amount_unavailable
  - substance: Pectin
    substance_id: pectin
    relationship: contains
    description: >-
      Liu et al. (2023) isolated pectin from thirteen apple cultivars. USDA
      reports total fibre and does not give a per-100 g pectin amount. Whole
      fruit is not purified citrus pectin and is not the tested apple-pectin
      preparation.
    requires_supplementary_key: pectin_qual
    evidence_status: supported
    evidence_source: Liu et al. (2023)
    evidence_material: >-
      Peel, flesh and core from thirteen apple cultivars, extracted as
      analytical fractions
    source_url: 'https://doi.org/10.1016/j.ijbiomac.2023.125410'
    citation_keys:
      - liu_apple_pectin_2023
    presence_status: presence_supported_amount_unavailable
    chemical_form: Plant cell-wall pectin
    food_delivery_notes: >-
      Qualitative presence in apple cell walls. No per-100 g pectin amount is
      established. This is not a standardised pectin dose.
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, FoodBenefitSummarySlot, FoodStudyDetails, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

A whole apple provides **pectin**, a fibre that gut microbes can ferment, and flavonols such as **quercetin**, which are concentrated in the peel. It also provides a modest amount of vitamin C. Keeping the fruit whole retains more of its fibre than juicing it [[1]](#food-source-1) [[3]](#food-source-3) [[5]](#food-source-5) [[7]](#food-source-7).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **The whole-fruit structure matters.** Whole apples were more filling than juice in a human food-form comparison [[1]](#food-source-1).
- **Pectin and gut microbes.** Pectin is a fermentable fibre. Research on isolated apple pectin is helping explain how fermentable carbohydrates can change the compounds that microbes make from tryptophan [[5]](#food-source-5) [[6]](#food-source-6).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 180 g edible portion with the skin provides about 4.3 g fibre and 8.3 mg vitamin C, about 10% of the EU labelling reference value for vitamin C [[7]](#food-source-7).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Rinse under running water and leave the peel on if you enjoy it.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Apples" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  patternContributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "Whole apples add fruit fibre and pectin alongside the different fibres in oats and pulses.",
      "qualification": "Pectin is documented qualitatively."
    },
    {
      "pattern": "polyphenol-rich-foods",
      "explanation": "Apple peel contributes flavonols that complement the anthocyanins in berries.",
      "qualification": "The amount depends on the apple and whether the peel is eaten."
    }
  ]}
  foodId={frontMatter.id}
  studyTopics={{
    'apple-whole-fruit-fibre': 'Whole-fruit fibre',
    'apple-pectin-microbial-tryptophan': 'Apple pectin and gut microbes',
  }}
  studySummaries={{
    'apple-whole-fruit-fibre': 'The structure of whole fruit influences how filling it is and how the body responds after eating.',
    'apple-pectin-microbial-tryptophan': 'Gut microbes can turn tryptophan into different compounds. Isolated apple pectin shifted which compounds they made in laboratory cultures and mice.',
  }}
  rows={[{
    id: 'apple-whole-fruit-fibre',
    brs: '6',
    heading: 'Metabolic regulation',
    preview: 'Whole apple, purée and juice',
    kind: 'Food',
    title: 'Whole-fruit fibre and the apple food matrix',
    target: 'BRS6',
    contribution: 'The structure of whole fruit influences fullness and post-meal responses.',
    detail: <dl>
      <dt>Input</dt><dd>Whole apple, apple purée and apple juice</dd>
      <dt>Input type</dt><dd>Human food-form comparison</dd>
      <dt>Biological role</dt><dd>Food structure influences fullness and post-meal responses.</dd>
      <dt>Evidence source</dt><dd><a href="#food-source-1">Haber et al. (1977)</a>{' '}<FoodStudyDetails><p>In healthy adults, whole apple was more filling and produced a smaller insulin response than juice. Purée was intermediate.</p></FoodStudyDetails></dd>
      <dt>Limitation</dt><dd>The comparison changed the form of the whole food and did not isolate pectin or establish a long-term effect.</dd>
      <dt>Dietary input</dt><dd>Contextual food-level evidence.</dd>
    </dl>,
    status: 'Contextual human evidence · Food-form comparison',
    evidence: <a href="#food-source-1">[1]</a>,
  }, {
    id: 'apple-pectin-microbial-tryptophan',
    brs: '5',
    heading: 'Gut–brain axis',
    preview: 'Isolated apple pectin and microbial tryptophan metabolism',
    kind: 'Substance',
    title: 'Isolated apple pectin and microbial tryptophan metabolism',
    target: 'BRS5–FM3–PM8',
    url: '/docs/biological-targets/brs5/fm3/brs5-fm3-pm8-neurotransmitter-precursor-biotransformation-and-availability#pm8-f1',
    contribution: 'Fermentable carbohydrate can change how gut microbes use tryptophan and which metabolites they produce.',
    detail: <dl>
      <dt>Input</dt><dd>Isolated apple pectin in the tested culture preparations</dd>
      <dt>Input type</dt><dd>Experimental fibre exposure</dd>
      <dt>Biological role</dt><dd>Carbohydrate released by pectin-degrading microbes can change how neighbouring microbes process tryptophan.</dd>
      <dt>Evidence source</dt><dd><a href="#food-source-6">Sinha et al. (2024)</a>{' '}<FoodStudyDetails><p>Isolated apple pectin reduced indole and increased indolelactic acid in cultures derived from adult stool. Mice carrying human gut microbes also showed lower faecal indole on the tested pectin diet. In the separate defined-community mouse experiment, absolute serum tryptophan did not differ significantly between diet groups.</p></FoodStudyDetails>{' · '}<a href="/docs/biological-targets/brs5/fm3/brs5-fm3-pm8-neurotransmitter-precursor-biotransformation-and-availability#pm8-f1">BRS5 PM8 finding</a>{' · '}<a href="/docs/biological-targets/dependencies/brs5-to-brs1#microbial-tryptophan-handling">BRS5 → BRS1 context</a></dd>
      <dt>Limitation</dt><dd>The study did not test eating whole apples, determine a pectin amount per apple serving, or measure brain tryptophan transport or serotonin synthesis.</dd>
      <dt>Dietary input</dt><dd>Contextual experimental evidence. Whole apples contain pectin, but their total fibre value does not quantify it.</dd>
    </dl>,
    status: 'Contextual mechanistic evidence · Cultures and mice',
    evidence: <a href="#food-source-6">[6]</a>,
  }]}
/>

## References

<span id="food-source-1" />

[1] Haber et al. (1977). [Depletion and disruption of dietary fibre](/docs/papers/BRAIN-Diet-References#haber_depletion_1977). Human comparison of three apple preparations.

<span id="food-source-3" />

[3] Neveu & Perez-Jimenez (2010). [Phenol-Explorer: an online comprehensive database on polyphenol contents in foods](/docs/papers/BRAIN-Diet-References#neveu_phenol-explorer_2010). Phenol-Explorer reports quercetin and related flavonols in apples, with higher values in peel than in flesh.

<span id="food-source-5" />

[5] Liu et al. (2023). [A wide diversity exists in pectin structure from thirteen apple cultivars](/docs/papers/BRAIN-Diet-References#liu_apple_pectin_2023). Isolated pectin from 13 apple cultivars as alcohol-insoluble, water-soluble and chelating-soluble fractions; yields varied by cultivar and are not a USDA per-100 g pectin quantity, nor the 2.4 g total fibre on this page.

<span id="food-source-6" />

[6] Sinha et al. (2024). [Dietary fibre directs microbial tryptophan metabolism via metabolic interactions in the gut microbiota](/docs/papers/BRAIN-Diet-References#sinha_dietary_2024). Cultures and mouse experiments using a defined pectin exposure.

<span id="food-source-7" />

[7] USDA (2018). [Apples, raw, with skin, FDC 171688](/docs/papers/BRAIN-Diet-References#usda_apples_skin_171688). Per 100 g: 2.4 g fibre and 4.6 mg vitamin C. [Regulation (EU) No 1169/2011, Annex XIII](https://eur-lex.europa.eu/eli/reg/2011/1169/oj/eng). The labelling NRV is 80 mg vitamin C.
