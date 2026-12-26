---
id: cauliflower
title: Cauliflower
sidebar_label: Cauliflower
description: Cruciferous vegetable with fiber and B vitamins
tags:
  - Food
  - Cauliflower
  - Vegan
  - Vegetarian
  - Vitamin C
  - Vitamin B9
list_image: /img/foods/cauliflower/cauliflower_thumb.webp
nutrition_per_100g:
  carbs_g: 4.97
  kcal: 25
  capric_g: 0.018
  linoleic_g: 0.013
  sat_fat_g: 0.13
  ala_mg: 15
  folate_ug: 57
  vitamin_k_ug: 15.5
  protein_g: 1.92
  fibre_g: 2
  sugar_g: 1.91
  lutein_zeaxanthin_ug: 1
  selenium_ug: 0.6
  iron_mg: 0.42
  magnesium_mg: 15
  phosphorus_mg: 44
  sodium_mg: 30
  copper_mg: 0.039
  manganese_mg: 0.155
  vitamin_c_mg: 48.2
  vitamin_b1_mg: 0.05
  vitamin_b2_mg: 0.06
  fat_g: 0.28
  vitamin_e_mg: 0.08
  calcium_mg: 22
  potassium_mg: 299
  zinc_mg: 0.27
  vitamin_b3_mg: 0.507
  vitamin_b5_mg: 0.667
  vitamin_b6_mg: 0.184
  choline_mg: 44.3
  omega3_mg: 15
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 15
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Cauliflower, raw'
  fdc_id: 169986
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/cauliflower/cauliflower_medium.webp
legacy_list_image: /img/foods/cauliflower/cauliflower_thumb.webp
legacy_main_image: /img/foods/cauliflower/cauliflower_medium.webp
nutrition_supplementary_sources:
  - key: 5_mthf_wang_2010
    label: 5-Methyltetrahydrofolate
    substance_id: 5-methyltetrahydrofolate
    value: 92
    unit: µg
    basis: per 100 g fresh edible material
    preparation_state: raw
    evidence_material: Raw vegetable, analytical sample treated for folate extraction
    chemical_form: 5-MTHF equivalents, summed monoglutamate and polyglutamate species
    source_url: https://pubmed.ncbi.nlm.nih.gov/20888309/
    source_reference: Wang, Riedl and Schwartz (2010), Journal of Chromatography B 878(29), 2949–2958, Table 5
    original_observation:
      value: 2001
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
      estimated by calibration extrapolation; no Glu8 was detected in this cauliflower sample.
      Analytical steaming was extraction treatment, not a cooked-food state.
      One study sample does not establish universal food composition; do not
      add this vitamer value to total folate as an independent nutrient supply.
  - key: coq10_lpi_boiled_portion
    label: CoQ10
    status: Portion amount for boiled cauliflower, not this raw panel
    amount_display: 0.4 mg per 1/2 cup boiled — serving exposure, not this panel
    basis: per 1/2 cup boiled portion
    preparation_state: boiled
    evidence_material: Cauliflower, boiled
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    rank_eligible: false
    source_url: https://lpi.oregonstate.edu/mic/dietary-factors/coenzyme-Q10
    source_group: lpi-coq10-table-1
    source_note: >-
      Linus Pauling Institute Table 1 (updated April 2018) lists 0.4 mg
      coenzyme Q10 per 1/2 cup boiled cauliflower. That table compiles Mattila
      and Kumpulainen (2001), Kamei et al. (1986) and Weber et al. (1997) and
      does not assign this cell to one assay. This page’s selected food is raw
      cauliflower. The boiled portion is serving exposure, not that per-100 g
      composition panel, and it is not ranking data.
    public_note: >-
      Serving exposure: 0.4 mg in 1/2 cup boiled cauliflower. This is not the
      raw cauliflower composition panel and it is not ranking data.
    source_reference: '#food-source-3'
    notes: Serving exposure for boiled cauliflower. Not this page’s composition panel and not ranking data.
  - key: "arginine_usda_169986"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.086
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169986/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1485523."
    evidence_material: "Cauliflower, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169986"
    label: "Serine"
    substance_id: "serine"
    value: 0.086
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169986/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1485526."
    evidence_material: "Cauliflower, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: CoQ10
    relationship: contains
    description: >-
      A compiled food table lists 0.4 mg coenzyme Q10 in 1/2 cup boiled
      cauliflower. That is serving exposure for boiled cauliflower, not this
      page’s raw composition panel and not ranking data.
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: Linus Pauling Institute, Oregon State University (2018), Coenzyme Q10, Table 1
    evidence_material: Cauliflower, boiled
    preparation_state: boiled
    source_url: https://lpi.oregonstate.edu/mic/dietary-factors/coenzyme-Q10
    source_reference: '#food-source-3'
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
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Cauliflower, raw.  The recorded
      analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: cauliflower|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Cauliflower, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169986/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Vitamin C
    relationship: contains
    description: 'USDA FoodData Central reports vitamin C in Cauliflower, raw.'
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: cauliflower|Vitamin C
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Cauliflower, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/169986/nutrients'
    presence_status: presence_and_amount_supported
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodAminoAcidProfile, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from "@site/src/components/FoodPagePresentation";

export const benefitServing = {grams: 80, preparation: "raw cauliflower", observations: {
  "Vitamin C": {value: frontMatter.nutrition_per_100g.vitamin_c_mg, unit: "mg"},
  "Vitamin B9 (folate)": {value: frontMatter.nutrition_per_100g.folate_ug, unit: "µg DFE"},

}}

<FoodOverview>

Cauliflower is a mild crucifer that supplies vitamin C, folate and fibre. It can be eaten raw or cooked, and the preparation affects how much vitamin C is retained.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- Cruciferous vegetables contain glucosinolates, compounds of interest in research on isothiocyanates and cellular defence pathways [[1]](#food-source-1).
- The raw composition record contains vitamin C and folate [[2]](#food-source-2).
- Roasting acceptable; avoid heavy charring of any crucifer.

</FoodKeyNutritionalHighlights>



<NutritionalGuidanceAndSafety>

- **Portions & frequency.** An 80 g raw portion provides about 39 mg of vitamin C, around 35–41% of the EFSA adult population reference intake. A cooked portion needs a cooked composition record.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Synergies

- Add cauliflower alongside beans, grains and other vegetables for a variety of plant fibres.
- Pair with fat for fat-soluble vitamin absorption; dietary fat enhances the absorption of fat-soluble vitamins

### Preparation

- Can be consumed raw, roasted, or steamed; light cooking may preserve some compounds

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Cauliflower" withHeading />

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
    "pattern": "plant-diversity",
    "explanation": "Cauliflower adds cruciferous vegetable fibre alongside grains and legumes."
  },
  {
    "pattern": "antioxidant-network-support",
    "explanation": "Raw cauliflower provides vitamin C alongside foods supplying vitamin E and minerals."
  }
]}
  principalRelationshipIds={["BRS3-FM2-PM6::PM6-DIT-1", "BRS2-FM1-PM1::PM1-DIT-2"]}
  serving={benefitServing}
  summaryBenefits={{
  "BRS3-FM2-PM6::PM6-DIT-1": "Vitamin C helps protect cells from oxidative damage.",
  "BRS2-FM1-PM1::PM1-DIT-2": "Folate works with vitamin B12 to recycle homocysteine, a step in one-carbon metabolism.",
}}
/>

## References

<span id="food-source-1" />

[1] Houghton et al. (2016). [Sulforaphane and Other Nutrigenomic Nrf2 Activators: Can the Clinician’s Expectation Be Matched by the Reality?](/docs/papers/BRAIN-Diet-References#houghton_sulforaphane_2016). Mechanistic context, not a demonstration of Nrf2 activation after eating cauliflower.

<span id="food-source-2" />

[2] USDA FoodData Central (2018). [Cauliflower, raw, FDC 169986](/docs/papers/BRAIN-Diet-References#batchc_fdc_169986). The food composition record is preparation-specific.

[3] Linus Pauling Institute, Oregon State University (2018). [Coenzyme Q10](/docs/papers/BRAIN-Diet-References#lpi_coq10_2018). Table 1 lists 0.4 mg coenzyme Q10 per 1/2 cup boiled cauliflower. The table compiles Mattila and Kumpulainen (2001), Kamei et al. (1986) and Weber et al. (1997). The figure is a boiled serving, not the raw cauliflower panel on this page. <span id="food-source-3"></span>
