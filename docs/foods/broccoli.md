---
id: broccoli
title: Broccoli
sidebar_label: Broccoli
description: Cruciferous vegetable rich in sulforaphane, folate, and glutathione precursors
tags:
  - Food
  - Broccoli
  - Vegan
  - Vegetarian
  - Vitamin B1
  - Vitamin B2
  - Vitamin B5
  - Vitamin B6
  - Vitamin B9
  - Vitamin C
  - Choline
  - Iron
  - Magnesium
  - Phosphorus
  - Potassium
  - Manganese
  - Zinc
  - Sulforaphane
  - Vitamin K
  - Kaempferol
list_image: /img/foods/broccoli/broccoli_thumb.webp
nutrition_per_100g:
  linoleic_g: 0.049
  sat_fat_g: 0.114
  choline_mg: 18.7
  sugar_g: 1.7
  carbs_g: 6.64
  kcal: 34
  fat_g: 0.37
  calcium_mg: 47
  potassium_mg: 316
  zinc_mg: 0.41
  selenium_ug: 2.5
  vitamin_e_mg: 0.78
  vitamin_b3_mg: 0.639
  vitamin_b5_mg: 0.573
  vitamin_b6_mg: 0.175
  protein_g: 2.82
  fibre_g: 2.6
  iron_mg: 0.73
  magnesium_mg: 21
  phosphorus_mg: 66
  sodium_mg: 33
  copper_mg: 0.049
  manganese_mg: 0.21
  vitamin_c_mg: 89.2
  vitamin_b1_mg: 0.071
  vitamin_b2_mg: 0.117
  vitamin_k_ug: 101.6
  folate_ug: 63
  vitamin_a_rae_ug: 31
  beta_carotene_ug: 361
  lutein_zeaxanthin_ug: 1403
  pufa_18_3_unresolved_mg: 63
nutrition_source:
  database: USDA FoodData Central
  food_name: Broccoli, raw
  fdc_id: 170379
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/broccoli/broccoli_medium.webp
legacy_list_image: /img/foods/broccoli/broccoli_thumb.webp
legacy_main_image: /img/foods/broccoli/broccoli_medium.webp
nutrition_supplementary_sources:
  - key: 5_mthf_wang_2010
    label: 5-Methyltetrahydrofolate
    substance_id: 5-methyltetrahydrofolate
    value: 101
    unit: µg
    basis: per 100 g fresh edible material
    preparation_state: raw
    evidence_material: Raw vegetable, analytical sample treated for folate extraction
    chemical_form: 5-MTHF equivalents, summed monoglutamate and polyglutamate species
    source_url: https://pubmed.ncbi.nlm.nih.gov/20888309/
    source_reference: Wang, Riedl and Schwartz (2010), Journal of Chromatography B 878(29), 2949–2958, Table 5
    original_observation:
      value: 2199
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
  - key: sulforaphane_qual
    preparation_state: Sous vide at 100 °C for 20 minutes, with and without 1 g brown mustard powder
    label: Sulforaphane
    status: Preparation-dependent — edible-weight quantity not established
    amount_display: Preparation-dependent
    public_note: >-
      One UK broccoli lot, cooked sous vide at 100 °C for 20 minutes, formed
      1.06 µmol sulforaphane per g dry weight. Adding 1 g brown mustard powder
      raised that to 8.58 µmol/g dry weight. Twelve adults who ate 200 g
      excreted 9.8 µmol sulforaphane-NAC per g creatinine in 24 hours, and 44.7
      µmol/g creatinine with the mustard. These figures are not a sulforaphane
      amount for every 100 g of broccoli.
    source_note: >-
      Okunade et al. (2018), Molecular Nutrition & Food Research 62:1700980,
      Table 1 and the 24-hour urine result. Table 1, µmol sulforaphane per g
      dry weight: raw 2.05 ± 0.25; sous vide 100 °C for 20 minutes 1.06 ± 0.18;
      the same cooked broccoli plus 1 g brown mustard powder 8.58 ± 0.33.
      8.58 / 1.06 = 8.1, which the paper reports as an 8-fold increase. One
      results sentence prints the mustard result as 8.58 ± 0.13; the table
      figure is used here. Urine, 12 adults, 200 g of that cooked broccoli:
      9.8 ± 5.1 µmol sulforaphane-NAC per g creatinine in 24 hours without
      mustard, and 44.7 ± 33.9 with 1 g mustard. 44.7 / 9.8 = 4.6 from the
      published means. The paper's average of each person's increase is 4.7-fold,
      with individual increases from 1.7-fold to 10-fold. Sous-vide myrosinase
      loss in the same paper: 40% after 2 minutes, 90% after 6 minutes, and no
      measurable activity after 8 minutes. The study did not report a
      glucoraphanin concentration, and the dry-weight results are not converted
      to a fresh 100 g amount. Fahey et al. (1997) identifies sulforaphane as
      the myrosinase product of glucoraphanin; it is not the source of these
      figures.
    calculation:
      in_vitro_fold: 8.58 / 1.06 = 8.1, reported by the authors as 8-fold
      in_vivo_ratio_of_means: 44.7 / 9.8 = 4.6
      authors_mean_of_individual_ratios: 4.7-fold (range 1.7 to 10)
      not_a_panel_amount: >-
        Dry-weight and creatinine-normalised study results. No moisture figure
        is given, so they are not scaled to per 100 g fresh broccoli.
    source_group: broccoli-sulforaphane
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    source_url: https://doi.org/10.1002/mnfr.201700980
    notes: UK mature broccoli after sous-vide cooking, with and without mustard myrosinase
    source_reference: '#food-source-4'
  - key: kaempferol_qual
    label: Kaempferol
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Dabeek and Marra 2019 compile Phenol-Explorer and USDA flavonoid values
      showing kaempferol in Broccoli; a single defensible per-100 g value is not
      taken from the abbreviated USDA nutrient panel.
    public_note: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Dabeek and Marra 2019 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
  - key: coq10_lpi_boiled_portion
    label: CoQ10
    status: Portion amount for boiled broccoli, not this raw panel
    amount_display: 0.5 mg per 1/2 cup chopped, boiled — serving exposure, not this panel
    basis: per 1/2 cup chopped, boiled portion
    preparation_state: boiled
    evidence_material: Broccoli, boiled, chopped
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    rank_eligible: false
    source_url: https://lpi.oregonstate.edu/mic/dietary-factors/coenzyme-Q10
    source_group: lpi-coq10-table-1
    source_note: >-
      Linus Pauling Institute Table 1 (updated April 2018) lists 0.5 mg
      coenzyme Q10 per 1/2 cup chopped, boiled broccoli. That table compiles
      Mattila and Kumpulainen (2001), Kamei et al. (1986) and Weber et al.
      (1997) and does not assign this cell to one assay. This page’s selected
      food is raw broccoli. The boiled portion is serving exposure, not that
      per-100 g composition panel, and it is not ranking data.
    public_note: >-
      Serving exposure: 0.5 mg in 1/2 cup chopped, boiled broccoli. This is not
      the raw broccoli composition panel and it is not ranking data.
    source_reference: '#food-source-5'
    notes: Serving exposure for boiled broccoli. Not this page’s composition panel and not ranking data.
  - key: "arginine_usda_170379"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.191
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170379/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1518822."
    evidence_material: "Broccoli, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_170379"
    label: "Serine"
    substance_id: "serine"
    value: 0.121
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/170379/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1518825."
    evidence_material: "Broccoli, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_11090"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 0.1
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=21"
    source_note: "USDA Choline Release 2, NDB 11090, reports 0.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 2, confidence code B)."
    evidence_material: "Broccoli, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: CoQ10
    relationship: contains
    description: >-
      A compiled food table lists 0.5 mg coenzyme Q10 in 1/2 cup chopped, boiled
      broccoli. That is serving exposure for boiled broccoli, not this page’s
      raw composition panel and not ranking data.
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: Linus Pauling Institute, Oregon State University (2018), Coenzyme Q10, Table 1
    evidence_material: Broccoli, boiled, chopped
    preparation_state: boiled
    source_url: https://lpi.oregonstate.edu/mic/dietary-factors/coenzyme-Q10
    source_reference: '#food-source-5'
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
  - substance: Kaempferol
    relationship: contains
    citation_keys:
      - dabeek_dietary_kaempferol_2019
  - substance: Choline
    relationship: contains
    description: USDA FoodData Central reports choline in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Choline
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Magnesium
    relationship: contains
    description: USDA FoodData Central reports magnesium in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Phosphorus
    relationship: contains
    description: USDA FoodData Central reports phosphorus in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Phosphorus
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Potassium
    relationship: contains
    description: USDA FoodData Central reports potassium in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Potassium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Iron
    relationship: contains
    description: USDA FoodData Central reports iron in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Manganese
    relationship: contains
    description: USDA FoodData Central reports manganese in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Zinc
    relationship: contains
    description: USDA FoodData Central reports zinc in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin B1
    relationship: contains
    description: USDA FoodData Central reports vitamin B1 in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin B1
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin B2
    relationship: contains
    description: USDA FoodData Central reports vitamin B2 in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin B2
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin B5
    relationship: contains
    description: USDA FoodData Central reports vitamin B5 in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin B5
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin B6
    relationship: contains
    description: USDA FoodData Central reports vitamin B6 in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin B6
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Broccoli, raw.  The recorded
      analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin C
    relationship: contains
    description: USDA FoodData Central reports vitamin C in Broccoli, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Vitamin K
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin K in Broccoli, raw.  This vitamin K
      record is not a vitamin K2 measurement.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Vitamin K
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Broccoli, raw
    source_url: https://fdc.nal.usda.gov/food-details/170379/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-3'
  - substance: Sulforaphane
    preparation_state: Sous vide at 100 °C for 20 minutes, with and without 1 g brown mustard powder
    relationship: contains
    description: >-
      Sulforaphane forms from glucoraphanin when myrosinase is active. In one
      cooked-broccoli study the amount depended on preparation, and it is not
      entered as a per-100 g nutrient.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: broccoli|Sulforaphane
    presence_status: product_or_preparation_dependent
    evidence_source: >-
      Okunade, Niranjan, Ghawi, Kuhnle and Methven (2018), Molecular Nutrition
      & Food Research 62:1700980. Formation identity also rests on Fahey et al.
      (1997).
    evidence_material: >-
      UK mature broccoli, sous vide at 100 °C for 20 minutes, with and without
      1 g brown mustard powder
    source_url: https://doi.org/10.1002/mnfr.201700980
    source_reference: '#food-source-4'
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 11090, reports 0.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 2, confidence code B)."
    evidence_material: "Broccoli, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=21"
    requires_supplementary_key: "pc_choline_moiety_usda_11090"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Broccoli provides vitamin C and folate alongside glucoraphanin, a precursor of sulforaphane. Chopping or chewing brings the precursor into contact with myrosinase, and heating can alter how much active enzyme remains [[1]](#food-source-1) [[4]](#food-source-4).

</FoodOverview>

export const benefitServing = {grams: 80, preparation: 'raw broccoli', observations: {
  'Vitamin B9 (folate)': {value: frontMatter.nutrition_per_100g.folate_ug, unit: 'µg DFE'},
  'Vitamin C': {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: 'mg'},
}}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Sulforaphane formation.** Raw composition, cooked formation and urinary exposure are distinct measurements. The table gives no standard sulforaphane amount for a serving [[4]](#food-source-4).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** The folate and vitamin C figures use an 80 g portion of raw florets. Cooking changes the composition, so these figures apply to the raw portion.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Pair cooked broccoli with mustard powder in preparations where sulforaphane formation is the objective [[4]](#food-source-4).

### Preparation

- **Steaming.** In the tested broccoli preparations, steaming retained more [folate](/docs/biological-targets/brs2/fm1/brs2-fm1-pm1-folate-b12-dependent-homocysteine-remethylation/#brs2-pm1-sop-folate-steam-1) and [vitamin C](/docs/biological-targets/brs3/fm2/brs3-fm2-pm6-antioxidant-network-recycling/#broccoli-vitamin-c-retention) than boiling.
- Chopping or chewing lets broccoli myrosinase meet glucoraphanin and form sulforaphane [[1]](#food-source-1).
- In the Okunade sous-vide series at 100 °C, myrosinase activity fell by 40% after 2 minutes and by 90% after 6 minutes. None was measurable after 8 minutes. The feeding meal was cooked for 20 minutes [[4]](#food-source-4).
- After that long cook, urinary sulforaphane-NAC was still detected. The authors read that remainder as conversion by gut microbes, and it varied between the 12 adults [[4]](#food-source-4).
- Adding 1 g brown mustard powder after cooking supplied active myrosinase. In the florets, 8.58 / 1.06 = 8.1, reported as an 8-fold rise. In urine, 44.7 / 9.8 = 4.6 from the published means. The average of each person's increase was 4.7-fold, from 1.7-fold to 10-fold [[4]](#food-source-4).

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Broccoli" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  studyTopics={{'broccoli-mustard-sulforaphane': 'Sulforaphane formation with mustard'}}
  studySummaries={{'broccoli-mustard-sulforaphane': 'In the tested preparations, adding active mustard powder to cooked broccoli increased sulforaphane formation in the food.'}}
  rows={[{
    id: 'broccoli-mustard-sulforaphane',
    brs: '3',
    heading: 'Inflammation & oxidative stress',
    preview: 'Sulforaphane formation with mustard',
    context: 'Admitted preparation practice · Food formation',
    kind: 'Food',
    title: 'Cooked broccoli with active mustard powder',
    target: 'BRS3–FM2–PM3',
    url: '/docs/biological-targets/brs3/fm2/brs3-fm2-pm3-nrf2-are-antioxidant-activation/#mustard-with-cooked-broccoli',
    contribution: 'In the tested preparations, adding active mustard powder to cooked broccoli increased sulforaphane formation in the food.',
    status: 'Admitted preparation practice · Food formation',
    evidence: <><a href="/docs/biological-targets/brs3/fm2/brs3-fm2-pm3-nrf2-are-antioxidant-activation/#mustard-with-cooked-broccoli">Read the PM evidence</a>{' · '}<a href="#food-source-4">Food source</a></>,
    detail: <p>This finding concerns sulforaphane formed in the tested broccoli. Urinary metabolite exposure is assessed separately. The study does not establish a health outcome or a typical serving amount.</p>,
  }]}
  principalRelationshipIds={['BRS2-FM1-PM1::PM1-DIT-2', 'BRS3-FM2-PM6::PM6-DIT-1']}
  patternContributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "Broccoli adds a cruciferous vegetable with fibre and glucoraphanin to the plant-food mix."
    },
    {
      "pattern": "antioxidant-network-support",
      "explanation": "Broccoli supplies vitamin C alongside foods that provide vitamin E and minerals used in antioxidant defence."
    },
    {
      "pattern": "one-carbon-and-phospholipid-support",
      "explanation": "Broccoli contributes folate alongside foods that supply choline and vitamin B12."
    }
  ]}
  serving={benefitServing}
  summaryBenefits={{
    "BRS2-FM1-PM1::PM1-DIT-2": "Folate works with vitamin B12 in one-carbon metabolism.",
    "BRS3-FM2-PM6::PM6-DIT-1": "Vitamin C helps maintain the body\u2019s antioxidant defences."
  }}
>

### Mustard powder and sulforaphane formation


Adding active mustard seed powder after cooking increased measured sulforaphane formation in separate broccoli preparations. One cooked comparison rose from 1.06 to 8.58 µmol/g dry weight, while a separate experiment using 2% mustard powder rose from 0.58 to 10.90 µmol/g dry weight. The amounts apply to the respective preparations. Food sulforaphane formation and urinary metabolite exposure are assessed separately. [Okunade et al.](https://pubmed.ncbi.nlm.nih.gov/29806738/) · [Abukhabta et al.](#food-source-6)

</BiologicalContributions>

## References
<span id="food-source-1" />

[1] Houghton et al. (2016). [Sulforaphane and Other Nutrigenomic Nrf2 Activators: Can the Clinician’s Expectation Be Matched by the Reality?](/docs/papers/BRAIN-Diet-References#houghton_sulforaphane_2016). Constituent-level review of broccoli-derived sulforaphane and glucoraphanin–myrosinase conversion; not a broccoli feeding trial.

<span id="food-source-2" />

[2] Fahey et al. (1997). [Broccoli sprouts as a source of enzyme inducers](/docs/papers/BRAIN-Diet-References#food_composition_8733e3bce0a9). Characterises sprout composition and experimental enzyme induction.

<span id="food-source-3" />

[3] USDA (2018). [FoodData Central SR Legacy 170379](/docs/papers/BRAIN-Diet-References#usda_broccoli_raw_170379). Composition for raw broccoli.

<span id="food-source-4" />

[4] Okunade et al. (2018). [Supplementation of the diet by exogenous myrosinase via mustard seeds to increase the bioavailability of sulforaphane in healthy human subjects after the consumption of cooked broccoli](/docs/papers/BRAIN-Diet-References#okunade_sulforaphane_2018). Twelve adults ate 200 g sous-vide broccoli, with and without 1 g brown mustard powder. Sulforaphane in the florets is reported per g dry weight, and the urinary metabolite per g creatinine. Neither figure is a sulforaphane amount for every 100 g of broccoli.

[5] Linus Pauling Institute, Oregon State University (2018). [Coenzyme Q10](/docs/papers/BRAIN-Diet-References#lpi_coq10_2018). Table 1 lists 0.5 mg coenzyme Q10 per 1/2 cup chopped, boiled broccoli. The table compiles Mattila and Kumpulainen (2001), Kamei et al. (1986) and Weber et al. (1997). The figure is a boiled serving, not the raw broccoli panel on this page. <span id="food-source-5"></span>

<span id="food-source-6" />

[6] Abukhabta et al. (2021). [Sulforaphane formation and bioavailability from broccoli with mustard seed](/docs/papers/BRAIN-Diet-References#abukhabta_broccoli_mustard_2021). Compared sulforaphane formation in defined broccoli preparations.
