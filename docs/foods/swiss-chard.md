---
id: swiss-chard
title: Swiss Chard
sidebar_label: Swiss Chard
description: 'Leafy green rich in iron, magnesium, folate, and carotenoids'
food_page_layout: integrated
tags:
  - Food
  - Swiss Chard
  - Vegan
  - Vegetarian
  - Iron
  - Magnesium
  - Vitamin B9
  - Vitamin A
  - Carotenoid
  - Lutein
  - Zeaxanthin
  - Beta-Carotene
  - Vitamin K
list_image: /img/foods/swiss-chard/swiss-chard_thumb.webp
nutrition_per_100g:
  vitamin_a_rae_ug: 306
  sat_fat_g: 0.03
  kcal: 19
  linoleic_g: 0.063
  choline_mg: 18
  carbs_g: 3.74
  vitamin_k_ug: 830
  protein_g: 1.8
  fibre_g: 1.6
  iron_mg: 1.8
  magnesium_mg: 81
  phosphorus_mg: 46
  sodium_mg: 213
  copper_mg: 0.179
  manganese_mg: 0.366
  vitamin_c_mg: 30
  vitamin_b1_mg: 0.04
  vitamin_b2_mg: 0.09
  folate_ug: 14
  fat_g: 0.2
  calcium_mg: 51
  potassium_mg: 379
  zinc_mg: 0.36
  vitamin_b3_mg: 0.4
  vitamin_b5_mg: 0.172
  vitamin_b6_mg: 0.099
  selenium_ug: 0.9
  beta_carotene_ug: 3647
  vitamin_e_mg: 1.89
  sugar_g: 1.1
  lutein_zeaxanthin_ug: 11000
  pufa_18_3_unresolved_mg: 7
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Chard, swiss, raw'
  fdc_id: 169991
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/swiss-chard/swiss-chard_medium.webp
legacy_list_image: /img/foods/swiss-chard/swiss-chard_thumb.webp
legacy_main_image: /img/foods/swiss-chard/swiss-chard_medium.webp
nutrition_supplementary_sources:
  - key: 5_mthf_wang_2010
    label: 5-Methyltetrahydrofolate
    substance_id: 5-methyltetrahydrofolate
    value: 242
    unit: µg
    basis: per 100 g fresh edible material
    preparation_state: raw
    evidence_material: Raw vegetable, analytical sample treated for folate extraction
    chemical_form: 5-MTHF equivalents, summed monoglutamate and polyglutamate species
    source_url: https://pubmed.ncbi.nlm.nih.gov/20888309/
    source_reference: Wang, Riedl and Schwartz (2010), Journal of Chromatography B 878(29), 2949–2958, Table 5
    original_observation:
      value: 5258
      unit: pmol/g
      basis: wet weight
      analyte: Sum of 5-MTHF Glu1–Glu8 species
    calculation:
      expression: pmol/g × 459.5 × 0.0001
      molecular_weight_g_per_mol: 459.5
      output_unit: µg/100 g as monoglutamate 5-MTHF equivalents
      rounding: nearest whole µg
    source_note: >-
      Calculated from the reported Table 5 molar sum, not directly reported
      mass concentration. Includes polyglutamate species as monoglutamate
      equivalents, not their intact molecular masses. Glu8 response was
      estimated by calibration extrapolation; this sample includes that estimated component.
      Analytical steaming was extraction treatment, not a cooked-food state.
      One study sample does not establish universal food composition; do not
      add this vitamer value to total folate as an independent nutrient supply.
  - key: "arginine_usda_169991"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.117
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169991/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1485901."
    evidence_material: "Chard, swiss, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: 5-Methyltetrahydrofolate
    substance_id: 5-methyltetrahydrofolate
    relationship: contains
    evidence_material: Raw vegetable, analytical sample treated for folate extraction
    preparation_state: raw
    chemical_form: Monoglutamyl and polyglutamyl 5-methyltetrahydrofolate
    source_url: https://pubmed.ncbi.nlm.nih.gov/20888309/
    evidence_source: >-
      Wang, Riedl and Schwartz (2010), Journal of Chromatography B,
      878(29):2949–2958. DOI: 10.1016/j.jchromb.2010.08.043.
      Form-specific HPLC-MS/MS analysis of store-bought vegetables.
    material_limitations: >-
      Supports form-specific 5-MTHF presence. The extraction included analytical
      steaming; this is not a cooked-food composition observation. Table 5 quantities and their conversion are recorded separately
      in nutrition_supplementary_sources. The total-folate panel is a different analyte
      and must not be used as a 5-MTHF quantity.
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Beta-carotene
    process: 'Cleavage to retinal, then oxidation to retinoic acid'
    description: >-
      Raw Swiss chard records 3,647 µg beta-carotene and 306 µg RAE vitamin A
      per 100 g. The dominant precursor is beta-carotene. The food is not
      recorded as containing retinoic acid.
    citation_keys:
      - harrison_vitamin_a_absorption_2012
      - duester_retinoic_acid_2008
  - substance: Beta-Carotene
    relationship: contains
    description: 'USDA FoodData Central reports beta-carotene in Chard, swiss, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Beta-Carotene
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Magnesium
    relationship: contains
    description: 'USDA FoodData Central reports magnesium in Chard, swiss, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Iron
    relationship: contains
    description: 'USDA FoodData Central reports iron in Chard, swiss, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin A
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin A as retinol activity equivalents in
      Chard, swiss, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Vitamin A
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Chard, swiss, raw.  The recorded
      analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin K
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin K in Chard, swiss, raw.  This
      vitamin K record is not a vitamin K2 measurement.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Vitamin K
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Chard, swiss, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169991/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Lutein
    relationship: contains
    description: >-
      Barickman and Kopsell (2016) conference poster identified lutein in fresh
      swiss chard leaf tissue, rhubarb red and oriole orange cultivars. A
      separate amount for this page’s preparation is not established.
    source_url: >-
      https://ashs.confex.com/ashs/2016/webprogram/Presentation/Paper24703/Barickman%20and%20Kopsell-2016%20Swiss%20Chard%20N.pdf
    evidence_note: >-
      Conference poster, Tables 1–3; HPLC of fresh-mass shoot tissue in two
      nutrient-solution-grown cultivars. Individual lutein and zeaxanthin
      columns are positive. Not a generic cooked or frozen composition.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Lutein
    evidence_source: 'Barickman and Kopsell (2016) conference poster, Tables 1–3'
    evidence_material: 'Fresh Swiss chard leaf tissue, Rhubarb Red and Oriole Orange cultivars'
    presence_status: presence_supported_amount_unavailable
  - substance: Zeaxanthin
    relationship: contains
    description: >-
      Barickman and Kopsell (2016) conference poster identified zeaxanthin in
      fresh swiss chard leaf tissue, rhubarb red and oriole orange cultivars. A
      separate amount for this page’s preparation is not established.
    source_url: >-
      https://ashs.confex.com/ashs/2016/webprogram/Presentation/Paper24703/Barickman%20and%20Kopsell-2016%20Swiss%20Chard%20N.pdf
    evidence_note: >-
      Conference poster, Tables 1–3; HPLC of fresh-mass shoot tissue in two
      nutrient-solution-grown cultivars. Individual lutein and zeaxanthin
      columns are positive. Not a generic cooked or frozen composition.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: swiss-chard|Zeaxanthin
    evidence_source: 'Barickman and Kopsell (2016) conference poster, Tables 1–3'
    evidence_material: 'Fresh Swiss chard leaf tissue, Rhubarb Red and Oriole Orange cultivars'
    presence_status: presence_supported_amount_unavailable
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Swiss chard supplies vitamin K and beta-carotene, a pigment the body can convert into vitamin A. The raw leaves also provide magnesium. Their lutein and zeaxanthin are reported together in the USDA table. These two pigments are found in the macula of the eye [[2]](#food-source-2) [[3]](#food-source-3).

</FoodOverview>

export const benefitServing = {grams: 50, preparation: 'raw swiss chard', portionSource: {kind: 'illustrative'}, observations: {
  "Vitamin B9 (folate)": {value: frontMatter.nutrition_per_100g.folate_ug, unit: "µg"},
  "Vitamin C": {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: "mg"},
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: "mg"},
  "Magnesium": {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: "mg"},
  "Iron": {value: frontMatter.nutrition_per_100g.iron_mg, unit: "mg"},
  "Potassium": {value: frontMatter.nutrition_per_100g.potassium_mg, unit: "mg"},
  "Vitamin B6": {value: frontMatter.nutrition_per_100g.vitamin_b6_mg, unit: "mg"},
  "Vitamin B2": {value: frontMatter.nutrition_per_100g.vitamin_b2_mg, unit: "mg"},
  "Copper": {value: frontMatter.nutrition_per_100g.copper_mg, unit: "mg"},
  "Zinc": {value: frontMatter.nutrition_per_100g.zinc_mg, unit: "mg"},
  "Phosphorus": {value: frontMatter.nutrition_per_100g.phosphorus_mg, unit: "mg"},
  "Vitamin A": {value: frontMatter.nutrition_per_100g.vitamin_a_rae_ug, unit: 'µg RAE', vitaminAReferenceFdcId: 169991},
}}

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An illustrative 50 g portion of raw leaves provides about 415 µg vitamin K and 41 mg magnesium (12–14% of the EFSA adult adequate intakes for magnesium). The vitamin K content makes consistency particularly relevant for people taking warfarin [[3]](#food-source-3).

- **Warfarin.** UK NHS guidance advises keeping vitamin K intake consistent if you take warfarin. Discuss significant changes with your anticoagulation team. [NHS guidance](https://www.nhs.uk/medicines/anticoagulants/considerations/).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Serve tender raw leaves with a little olive oil or avocado. In a human mixed-salad study, adding avocado or avocado oil increased absorption of several carotenoids [[4]](#food-source-4).

### Preparation

- Cook the thicker stalks before adding the leaves so both soften without overcooking the leaves.

</section>

<FoodRecipes tag="Swiss Chard" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Folate and carotenoid measurements.** The USDA total-folate result and the form-specific 5-methyltetrahydrofolate assay are from separate records. The latter used heat as part of the extraction method and is not a cooked serving result [[1]](#food-source-1) [[3]](#food-source-3) [[5]](#food-source-5). The combined lutein and zeaxanthin amount should not be reported as a separate amount of either pigment.

**Vitamin A reference basis.** The EFSA percentages use retinol equivalents derived from the carotenoids measured in the same USDA record [[3]](#food-source-3) [[6]](#food-source-6).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={["BRS5-FM1-PM1::PM1-DIT-4", "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM"]}
  publicContributions={{
  "BRS5-FM1-PM1::PM1-DIT-4": "The body can convert beta-carotene from swiss chard into vitamin A, which helps maintain the protective cells lining the intestine.",
  "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM": "Magnesium is needed by an enzyme that helps break down dopamine, one of the ways the body regulates dopamine signalling."
}}
  patternContributions={[{"pattern": "plant-diversity", "explanation": "Swiss Chard adds a leafy vegetable alongside other plant foods such as roots, grains and pulses."}]}
></BiologicalContributions>

## References

<span id="food-source-1" />

[1] Kennedy (2016). [B Vitamins and the Brain: Mechanisms, Dose and Efficacy—A Review](/docs/papers/BRAIN-Diet-References#kennedy_b_2016). Reviews the biological roles of B vitamins.

<span id="food-source-2" />

[2] Johnson (2014). [Role of lutein and zeaxanthin in visual and cognitive function throughout the lifespan](/docs/papers/BRAIN-Diet-References#johnson_role_2014). Reviews the roles of the macular pigments.


<span id="food-source-3" />

[3] USDA FoodData Central (2019). [Chard, swiss, raw, FDC 169991](/docs/papers/BRAIN-Diet-References#usda_leaf_169991). Raw edible-portion nutrient panel.

<span id="food-source-4" />

[4] Unlu et al. (2005). [Carotenoid Absorption from Salad and Salsa by Humans Is Enhanced by the Addition of Avocado or Avocado Oil](/docs/papers/BRAIN-Diet-References#unlu_carotenoid_2005). The salad trial is evidence for a mixed meal.

<span id="food-source-5" />

[5] Wang, Riedl and Schwartz (2010). [Folate glutamate species in vegetables](/docs/papers/BRAIN-Diet-References#wang_native_5mthf_2010). Form-specific analysis including Swiss chard.

<span id="food-source-6" />

[6] EFSA (2015). [Dietary reference values for vitamin A](/docs/papers/BRAIN-Diet-References#efsa_vitamin_a_drv_2015). Conversion factors for calculating retinol equivalents.
