---
id: walnuts
fcir_cases:
  - FCIR-004
title: Walnuts
sidebar_label: Walnuts
description: Tree nut providing alpha-linolenic acid, magnesium, copper and ellagitannins.
food_page_layout: integrated
tags:
  - Food
  - Walnuts
  - Vegan
  - Vegetarian
  - ALA
  - Linoleic Acid
  - Magnesium
  - Manganese
  - Copper
  - Phosphorus
  - Polyphenol
  - Ellagitannins
list_image: /img/foods/walnuts/walnuts_thumb.webp
nutrition_per_100g:
  calcium_mg: 98
  vitamin_e_mg: 0.7
  linoleic_g: 38.093
  choline_mg: 39.2
  carbs_g: 13.71
  kcal: 654
  sat_fat_g: 6.126
  sugar_g: 2.61
  lutein_zeaxanthin_ug: 9
  selenium_ug: 4.9
  vitamin_b3_mg: 1.125
  vitamin_k_ug: 2.7
  vitamin_a_rae_ug: 1
  beta_carotene_ug: 12
  protein_g: 15.23
  fibre_g: 6.7
  iron_mg: 2.91
  magnesium_mg: 158
  phosphorus_mg: 346
  sodium_mg: 2
  copper_mg: 1.586
  manganese_mg: 3.414
  vitamin_c_mg: 1.3
  vitamin_b1_mg: 0.341
  vitamin_b2_mg: 0.15
  folate_ug: 98
  vitamin_b5_mg: 0.57
  vitamin_b6_mg: 0.537
  potassium_mg: 441
  zinc_mg: 3.09
  fat_g: 65.21
  ala_mg: 9080
  omega3_mg: 9080
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA; USDA 1270 interpreted)'
    amount_mg: 9080
public_display:
  ala_mg: internal-only
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Nuts, walnuts, english'
  fdc_id: 170187
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
  limitations: 'Unqualified 18:3 on this record is documented in FCIR-004.'
nutrition_supplementary_sources:
  - key: ala_interpreted
    label: 'Alpha-linolenic acid (ALA; 18:3 n-3)'
    value: 9.08
    unit: g
    notes: 'USDA 18:3 quantity; isomer from walnut-specific literature'
    public_display: table
    exclude_from_recipe_sum: true
    fcir_case: FCIR-004
    source_note: This value uses a documented composition interpretation. See FCIR-004.
    public_note: This value uses a documented composition interpretation.
    source_group: This value uses a documented composition interpretation.
  - key: walnut_polyphenols_proxy
    label: Ellagitannins
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_url: https://doi.org/10.1016/j.foodchem.2013.11.158
    evidence_material: Walnut kernels
    preparation_state: Kernels
    public_display: table
    source_note: >-
      Regueiro et al. (2014) identified ellagitannins among the major polyphenols
      of walnut kernels by LC–Orbitrap mass spectrometry. Presence only; this is
      not an amount, not free ellagic acid, and not a Urolithin A exposure.
    source_group: Regueiro et al. 2014
    notes: Kernel assay. Not free ellagic acid and not a Urolithin A amount.
    public_note: >-
      Presence in kernels. Quantity not established. Not a Urolithin A amount.
  - key: "arginine_usda_170187"
    label: "Arginine"
    substance_id: "arginine"
    value: 2.278
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170187/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1501864."
    evidence_material: "Nuts, walnuts, english"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170187"
    label: "Serine"
    substance_id: "serine"
    value: 0.934
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170187/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1501867."
    evidence_material: "Nuts, walnuts, english"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_12155"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 21
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=24"
    source_note: "USDA Choline Release 2, NDB 12155, reports 21 mg of choline moiety in phosphatidylcholine per 100 g food (N = 5, confidence code A)."
    evidence_material: "Nuts, walnuts, english"
    preparation_state: "as described by USDA"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
nutrition_functional_metrics:
  - key: total_polyphenols_walnut
    label: Total polyphenols (Folin proxy)
    score: High
    notes: >-
      Walnuts consistently rank high in nut polyphenol surveys; matrix effects
      apply.
limiting_amino_acids: Lysine (typical of nuts and seeds).
complementary_pairings: Legumes or grains for complete essential amino acid profile.
main_image: /img/foods/walnuts/walnuts_medium.webp
legacy_list_image: /img/foods/walnuts/walnuts_thumb.webp
legacy_main_image: /img/foods/walnuts/walnuts_medium.webp
substance_relationships:
  - substance: ALA
    relationship: contains
    description: >-
      Alpha-linolenic acid is supported by the food-specific isomer evidence in
      the composition notes. The quantity uses the documented composition
      interpretation.
    requires_supplementary_key: ala_interpreted
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|ALA
    evidence_source: FCIR-004
    evidence_material: Walnut kernels
    source_url: >-
      /docs/dietary-foundations/nutrient-effects/food-composition-interpretation-register
    presence_status: presence_and_amount_supported
  - substance: Linoleic Acid
    relationship: contains
    description: 'USDA FoodData Central reports linoleic acid in Nuts, walnuts, english.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|Linoleic Acid
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Nuts, walnuts, english'
    source_url: 'https://fdc.nal.usda.gov/food-details/170187/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Magnesium
    relationship: contains
    description: 'USDA FoodData Central reports magnesium in Nuts, walnuts, english.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Nuts, walnuts, english'
    source_url: 'https://fdc.nal.usda.gov/food-details/170187/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Phosphorus
    relationship: contains
    description: 'USDA FoodData Central reports phosphorus in Nuts, walnuts, english.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|Phosphorus
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Nuts, walnuts, english'
    source_url: 'https://fdc.nal.usda.gov/food-details/170187/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Copper
    relationship: contains
    description: 'USDA FoodData Central reports copper in Nuts, walnuts, english.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|Copper
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Nuts, walnuts, english'
    source_url: 'https://fdc.nal.usda.gov/food-details/170187/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Manganese
    relationship: contains
    description: 'USDA FoodData Central reports manganese in Nuts, walnuts, english.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: walnuts|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Nuts, walnuts, english'
    source_url: 'https://fdc.nal.usda.gov/food-details/170187/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Ellagitannins
    relationship: contains
    description: "Regueiro et al. (2014) identified ellagitannins among the major polyphenols of walnut kernels by LC–Orbitrap mass spectrometry. Presence only; no amount is recorded here."
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: "Regueiro et al., Food Chemistry 2014"
    evidence_material: "Walnut kernels"
    preparation_state: "Kernels"
    source_url: "https://doi.org/10.1016/j.foodchem.2013.11.158"
    material_limitations: "Assay-specific extraction of kernels. Peeled kernel without the pellicle is a different material. This is not an amount, not free ellagic acid, and not a urolithin A exposure."
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 12155, reports 21 mg of choline moiety in phosphatidylcholine per 100 g food (N = 5, confidence code A)."
    evidence_material: "Nuts, walnuts, english"
    preparation_state: "as described by USDA"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=24"
    requires_supplementary_key: "pc_choline_moiety_usda_12155"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
---

import {FoodOverview, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, FoodBenefitSummarySlot, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

English walnuts provide about 2.7 g of alpha-linolenic acid (ALA) per small handful (30 g). ALA is an essential omega-3 fat from plants. Walnuts also contain ellagitannins, a family of polyphenols that gut microbes can help convert into urolithins [[2]](#food-source-2) [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 30, preparation: 'English walnut kernels (USDA 170187)', portionSource: {kind: 'illustrative'}, observations: {
  "Magnesium": {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: 'mg'},
  "Copper": {value: frontMatter.nutrition_per_100g.copper_mg, unit: 'mg'},
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: 'mg'},
  "Phosphorus": {value: frontMatter.nutrition_per_100g.phosphorus_mg, unit: 'mg'},
}}

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Try a small handful (about 30 g) in porridge, yoghurt or a salad. The portion provides about 47 mg magnesium and 0.48 mg copper in the English walnut reference panel [[2]](#food-source-2).
- **Walnut allergy.** If you have a walnut allergy, check labels and ask about walnuts in prepared foods such as cakes, sauces and mixed nuts [[4]](#food-source-4).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Serve with lentils or beans in a salad for complementary plant proteins. Pulses supply lysine, which tends to be limited in nuts [[5]](#food-source-5).

</section>

<FoodRecipes tag="Walnuts" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM", "BRS3-FM2-PM4::PM4-DIT-3", "BRS4-FM1-PM1::PM1-DIT-6", "BRS4-FM2-PM5::PM5-DIT-MN"]}
  publicContributions={{
  "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM": "Magnesium is needed by an enzyme that helps break down dopamine, one of the ways the body regulates dopamine signalling.",
  "BRS3-FM2-PM4::PM4-DIT-3": "Copper helps an antioxidant enzyme neutralise a reactive form of oxygen, limiting damage to cells.",
  "BRS4-FM1-PM1::PM1-DIT-6": "The body uses phosphorus to make ATP, which supplies energy for work inside cells.",
  "BRS4-FM2-PM5::PM5-DIT-MN": "Manganese helps an antioxidant enzyme protect mitochondria, where cells produce much of their ATP."
}}
  patternContributions={[
  {
    "pattern": "plant-diversity",
    "explanation": "Walnuts add a tree nut alongside other plant foods such as pulses, whole grains and vegetables."
  },
  {
    "pattern": "polyphenol-rich-foods",
    "explanation": "Walnut kernels add ellagitannins alongside other families of polyphenols from fruit and vegetables."
  }
]}
>

**Walnut composition and ALA.** The calculations use USDA’s English walnut entry. It does not specify roasting or another preparation. The ALA value follows the walnut-specific interpretation in the composition record [[2]](#food-source-2). ALA is distinct from the long-chain omega-3 fats EPA and DHA.

**Ellagitannins and dietary patterns.** The kernel analysis establishes occurrence without a serving amount [[3]](#food-source-3). Ellagitannins can release ellagic acid, which some gut microbes can turn into urolithins. This [scientific finding](/docs/biological-targets/brs5/fm2/brs5-fm2-pm6-polyphenol-biotransformation-and-mitochondrial-relevant-metabolite-generation/#pm6-f1) refers to a different food matrix and does not establish a urolithin exposure from a walnut portion. In DIRECT-PLUS, both Mediterranean-diet groups received 28 g/day of walnuts. The green Mediterranean group had greater visceral fat loss, but the study compared whole diets and cannot attribute that difference to walnuts [[1]](#food-source-1).

**Choline source.** The supplementary phosphatidylcholine observation reports choline moiety rather than intact phosphatidylcholine mass [[6]](#food-source-6).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Zelicha et al. (2022). [The effect of high-polyphenol Mediterranean diet on visceral adiposity: the DIRECT PLUS randomized controlled trial](/docs/papers/BRAIN-Diet-References#zelicha_effect_2022). A whole-diet trial with walnuts in both Mediterranean diet arms.

<span id="food-source-2" />

[2] USDA FoodData Central (2019). [Nuts, walnuts, English, FDC 170187](/docs/papers/BRAIN-Diet-References#usda_english_walnuts_170187). Edible English walnut kernel reference panel.

<span id="food-source-3" />

[3] Regueiro et al. (2014). [Comprehensive identification of walnut polyphenols by liquid chromatography coupled to linear ion trap–Orbitrap mass spectrometry](/docs/papers/BRAIN-Diet-References#regueiro_walnut_polyphenols_2014). Identifies ellagitannins in kernel extracts.

<span id="food-source-4" />

[4] Food Standards Agency (2026). [Food allergen labelling and information requirements](/docs/papers/BRAIN-Diet-References#fsa_sesame_allergen_labelling). Includes identification of walnuts in foods.

<span id="food-source-5" />

[5] Mariotti and Gardner (2019). [Dietary Protein and Amino Acids in Vegetarian Diets—A Review](/docs/papers/BRAIN-Diet-References#mariotti_dietary_2019). Reviews the complementary roles of plant protein sources.

<span id="food-source-6" />

[6] Patterson et al. (2008). [USDA Database for the Choline Content of Common Foods, Release 2](/docs/papers/BRAIN-Diet-References#patterson_choline_2008). Reports the choline moiety.
