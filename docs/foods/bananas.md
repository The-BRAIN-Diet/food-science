---
id: bananas
title: Bananas
sidebar_label: Bananas
description: Fruit providing vitamin B6 and potassium; starch profile changes with ripeness
tags:
  - Food
  - Bananas
  - Vegan
  - Vegetarian
  - Vitamin B6
  - Potassium
list_image: /img/foods/bananas/bananas_thumb.webp
nutrition_per_100g:
  sat_fat_g: 0.112
  vitamin_a_rae_ug: 3
  choline_mg: 9.8
  capric_g: 0.001
  linoleic_g: 0.046
  carbs_g: 22.84
  kcal: 89
  vitamin_k_ug: 0.5
  vitamin_c_mg: 8.7
  vitamin_b1_mg: 0.031
  vitamin_b2_mg: 0.073
  folate_ug: 20
  beta_carotene_ug: 26
  fibre_g: 2.6
  iron_mg: 0.26
  magnesium_mg: 27
  phosphorus_mg: 22
  sodium_mg: 1
  copper_mg: 0.078
  manganese_mg: 0.27
  protein_g: 1.09
  sugar_g: 12.23
  calcium_mg: 5
  potassium_mg: 358
  zinc_mg: 0.15
  fat_g: 0.33
  lutein_zeaxanthin_ug: 22
  vitamin_b3_mg: 0.665
  vitamin_b5_mg: 0.334
  vitamin_b6_mg: 0.367
  selenium_ug: 1
  vitamin_e_mg: 0.1
  pufa_18_3_unresolved_mg: 27
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Bananas, raw'
  fdc_id: 173944
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: resistant_starch_qual
    label: Resistant starch
    range: [2.7, 25.3]
    unit: g
    basis: per 100 g fresh weight
    citation_mark: asterisk
    source_reference: '#food-source-2'
    source_url: https://doi.org/10.1016/j.postharvbio.2016.03.022
    evidence_material: Cavendish and plantain bananas
    preparation_state: Green/unripe; cultivar and ripening state matter
    public_display: table
    source_note: >-
      Gao et al. (2016) measured resistant starch in fresh Cavendish bananas
      from 18.1 to 2.7 g per 100 g and in plantain from 25.3 to 5.3 g per 100 g
      across five days of ripening. This row is that span.
    source_group: Gao et al. 2016
    notes: Fresh weight. Cavendish and plantain, mature green through day 5.
  - key: polyphenol_oxidase_qual
    label: Polyphenol oxidase (PPO)
    status: Present — activity depends on fruit and handling
    amount_display: Present — activity depends on fruit and handling
    source_note: >-
      A controlled banana-smoothie study identified banana PPO activity as the relevant preparation
      property (Ottaviani et al. 2023).
    public_note: >-
      Ottaviani et al. 2023 supports this qualitative constituent record. See technical provenance
      for food form and measurement details.
    source_group: >-
      Ottaviani et al. 2023 supports this qualitative constituent record. See technical provenance
      for food form and measurement details.
  - key: glucose_sr_173944
    label: Glucose
    substance_id: glucose
    value: 4.98
    unit: g
    basis: per 100 g edible portion
    source_url: https://fdc.nal.usda.gov/food-details/173944/nutrients
    source_note: >-
      USDA SR Legacy glucose (nutrient 1011), distinct from total sugars. Exact source food and form
      retained.
    evidence_material: Bananas, raw
    preparation_state: raw
    fdc_id: 173944
    evidence_status: supported
    public_display: public
  - key: "arginine_usda_173944"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.049
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/173944/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1817962."
    evidence_material: "Bananas, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_173944"
    label: "Serine"
    substance_id: "serine"
    value: 0.04
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/173944/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1817965."
    evidence_material: "Bananas, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_09040"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 0.4
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=18"
    source_note: "USDA Choline Release 2, NDB 09040, reports 0.4 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Bananas, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
main_image: /img/foods/bananas/bananas_medium.webp
legacy_list_image: /img/foods/bananas/bananas_thumb.webp
legacy_main_image: /img/foods/bananas/bananas_medium.webp
substance_relationships:
  - substance: Potassium
    relationship: contains
    description: USDA FoodData Central reports potassium in Bananas, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: bananas|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Bananas, raw
    source_url: https://fdc.nal.usda.gov/food-details/173944/nutrients
    presence_status: presence_and_amount_supported
  - substance: Vitamin B6
    relationship: contains
    description: USDA FoodData Central reports vitamin B6 in Bananas, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: bananas|Vitamin B6
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Bananas, raw
    source_url: https://fdc.nal.usda.gov/food-details/173944/nutrients
    presence_status: presence_and_amount_supported
  - substance: Resistant starch
    relationship: contains
    description: "Gao et al. (2016) measured 2.7–25.3 g resistant starch per 100 g fresh weight in Cavendish and plantain bananas from mature green fruit through day 5 of ripening."
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: Gao et al., Postharvest Biology and Technology 2016
    evidence_material: Cavendish and plantain bananas
    preparation_state: Green/unripe; cultivar and ripening state matter
    source_url: https://doi.org/10.1016/j.postharvbio.2016.03.022
    material_limitations: >-
      Cultivar and ripening state change the result. No amount is inferred from total carbohydrate
      or fibre.
  - substance: Glucose
    substance_id: glucose
    relationship: contains
    evidence_status: supported
    evidence_material: Bananas, raw
    preparation_state: raw
    source_url: https://fdc.nal.usda.gov/food-details/173944/nutrients
    citation_keys:
      - usda_sr_foodless_targets_2018
    evidence_source: >-
      USDA SR Legacy nutrient 1011 reports glucose separately from fructose, sucrose, total sugars
      and carbohydrate.
    material_limitations: >-
      Composition only; ripeness, cultivar and product vary. Not evidence that ordinary portions
      reproduce an experimental intestinal glucose stimulus.
    food_delivery_notes: >-
      Composition only; ripeness, cultivar and product vary. Not evidence that ordinary portions
      reproduce an experimental intestinal glucose stimulus.
    chemical_form: glucose
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 09040, reports 0.4 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Bananas, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=18"
    requires_supplementary_key: "pc_choline_moiety_usda_09040"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

A small peeled banana (about 100 g) provides **more than a fifth of the EFSA adult daily reference intake for vitamin B6** (about 22–23%, or 0.37 mg). The body uses vitamin B6 to make messenger molecules such as dopamine. Bananas are mostly water and provide about 23 g of carbohydrate per 100 g, with the balance of starch and sugars changing as they ripen [[2]](#food-source-2) [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 100, preparation: 'raw peeled banana', portionSource: {kind: 'illustrative'}, observations: {
  'Vitamin B6': {value: frontMatter.nutrition_per_100g.vitamin_b6_mg, unit: 'mg'},
  'Potassium': {value: frontMatter.nutrition_per_100g.potassium_mg, unit: 'mg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Resistant starch.** Greener bananas contain more resistant starch. Some reaches the large intestine, where gut microbes can use it [[2]](#food-source-2).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A small banana, around 100 g peeled, makes a quick snack or adds sweetness to porridge. That portion supplies about 10% of the EFSA adult adequate intake for potassium (358 mg). The same edible weight of raw avocado provides about 485 mg [[3]](#food-source-3).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use firm, greener bananas where you want less sweetness. Mash soft, speckled bananas into porridge.

### Food Preservation

- Peel and freeze ripe bananas for baking.

### Synergies

- For a smoothie intended to supply flavan-3-ols, use the tested mixed-berry combination as an example of a base lower in the enzyme that breaks down these compounds [[1]](#food-source-1).

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Bananas" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  principalRelationshipIds={['BRS1-FM1-PM3::PM3-DIT-3', "BRS1-FM4-PM10::PM10-DIT-RECOVERY-POTASSIUM"]}
  patternContributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "A banana adds fruit fibre alongside the beta-glucan in oats and the different fibres in beans and lentils."
    },
    {
      "pattern": "one-carbon-and-phospholipid-support",
      "explanation": "Bananas contribute vitamin B6, which helps enzymes handle one-carbon compounds. Lentils contribute folate and eggs supply vitamin B12 for related steps."
    }
  ]}
  serving={benefitServing}
  summaryBenefits={{
    "BRS1-FM1-PM3::PM3-DIT-3": "Vitamin B6 supplies the active form an enzyme needs to make dopamine from L-DOPA.",
  "BRS1-FM4-PM10::PM10-DIT-RECOVERY-POTASSIUM": "Potassium helps glutamate transporters reset so they can keep clearing this messenger after a signal.",
}}
>

<details id="banana-ppo-smoothie">
<summary>Polyphenol oxidase (PPO) and smoothie pairing</summary>

Bananas are relatively **high in polyphenol oxidase (PPO)**. In a controlled crossover study of eight healthy men, a flavan-3-ol-containing **banana-based smoothie** produced peak plasma flavan-3-ol metabolite concentrations about **84% lower** than capsule control, whereas a **low-PPO mixed-berry smoothie** did not [[1]](#food-source-1). Co-ingesting flavan-3-ols with a high-PPO banana drink **without prior blender contact** still reduced plasma levels, consistent with a possible effect of the enzyme after swallowing on the flavan-3-ols tested [[1]](#food-source-1).

The finding applies to the flavan-3-ols and preparations tested [[1]](#food-source-1).

</details>

</BiologicalContributions>

## References
<span id="food-source-1" />

[1] Ottaviani et al. (2023). [Impact of polyphenol oxidase on the bioavailability of flavan-3-ols in fruit smoothies: a controlled, single blinded, cross-over study](/docs/papers/BRAIN-Diet-References#ottaviani_polyphenol_oxidase_flavan_2023). In a controlled crossover study, a banana-based high-PPO smoothie substantially reduced flavan-3-ol bioavailability relative to capsule control; the result is specific to the tested smoothie and flavan-3-ols.

<span id="food-source-2" />

[2] Gao et al. (2016). [Analysis of resistant starch degradation in postharvest ripening of two banana cultivars: Focus on starch structure and amylases](/docs/papers/BRAIN-Diet-References#gao_banana_resistant_starch_2016). Resistant starch fell from 18.1 to 2.7 g per 100 g fresh weight in Cavendish and from 25.3 to 5.3 g per 100 g in plantain over five days.

<span id="food-source-3" />

[3] USDA (2018). [Bananas, raw, FDC 173944](/docs/papers/BRAIN-Diet-References#usda_banana_173944). For comparison, USDA FDC 171705 reports 485 mg potassium per 100 g raw avocado.
