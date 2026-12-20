---
id: aubergine
title: Aubergine
sidebar_label: Aubergine
description: >-
  Fibre-containing vegetable with chlorogenic acid and nasunin in its purple
  skin
tags:
  - Food
  - Aubergine
  - Vegan
  - Vegetarian
  - Delphinidin
list_image: /img/foods/aubergine/aubergine_thumb.webp
nutrition_per_100g:
  vitamin_e_mg: 0.3
  vitamin_b3_mg: 0.649
  vitamin_c_mg: 2.2
  vitamin_k_ug: 3.5
  vitamin_b1_mg: 0.039
  vitamin_b2_mg: 0.037
  folate_ug: 22
  vitamin_a_rae_ug: 1
  choline_mg: 6.9
  linoleic_g: 0.063
  sat_fat_g: 0.034
  lutein_zeaxanthin_ug: 36
  sugar_g: 3.53
  calcium_mg: 9
  potassium_mg: 229
  zinc_mg: 0.16
  fat_g: 0.18
  carbs_g: 5.88
  kcal: 25
  beta_carotene_ug: 14
  fibre_g: 3
  iron_mg: 0.23
  magnesium_mg: 14
  phosphorus_mg: 24
  sodium_mg: 2
  copper_mg: 0.081
  manganese_mg: 0.232
  protein_g: 0.98
  vitamin_b5_mg: 0.281
  vitamin_b6_mg: 0.084
  selenium_ug: 0.3
  pufa_18_3_unresolved_mg: 13
nutrition_source:
  database: USDA FoodData Central
  food_name: Eggplant, raw
  fdc_id: 169228
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-16'
main_image: /img/foods/aubergine/aubergine_medium.webp
legacy_list_image: /img/foods/aubergine/aubergine_thumb.webp
legacy_main_image: /img/foods/aubergine/aubergine_medium.webp
nutrition_supplementary_sources:
  - key: delphinidin_glycosides_nasunin
    label: Delphinidin
    status: Present as glycosides (nasunin) — quantity not established
    amount_display: Present as glycosides (nasunin)
    notes: Parent aglycone; present principally as glycosides including nasunin.
    source_note: >-
      Noda et al. 2000: nasunin identified as a delphinidin glycoside in
      eggplant peel. The Phenolics of Black and Purple versus White Eggplant
      Cultivars (2022). Primary analysis identifies delphinidin glycosides in
      black/purple edible peel; flesh and white varieties are not given the peel
      concentration. Nasunin is a delphinidin glycoside, not a fat-soluble
      carotenoid.
    public_note: Delphinidin glycosides occur mainly in purple or black aubergine skin.
    source_group: eggplant-delphinidin
    public_display: internal-only
    omit_substance_card: false
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9030419/
    source_reference: '#food-source-4'
  - key: chlorogenic_acid_qual
    label: Chlorogenic Acid
    substance_id: chlorogenic-acid
    evidence_material: 'fresh pulp of white Cloud Nine and purple Lucia aubergines'
    preparation_state: raw
    source_url: 'https://doi.org/10.1016/j.lwt.2015.06.061'
    citation_keys: [zaro_eggplant_cga_cooking_2015]
    status: Present — quantity not established
    amount_display: Present — quantity not established
    public_display: table
    notes: Major phenolic of the flesh, including white cultivars without nasunin.
    source_note: >-
      Plazas et al. 2013 identify chlorogenic acid (5-O-caffeoylquinic acid) as
      typically 80–95% of hydroxycinnamic acids in eggplant flesh. USDA SR
      Legacy (Eggplant, raw; FDC 169228) does not quantify chlorogenic acid.
      Cultivar and cooking ranges are too wide for a single per-100 g USDA-style
      number. This row records presence in the documented materials.
    public_note: >-
      Plazas et al. 2013 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Plazas et al. 2013 supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
  - key: "arginine_usda_169228"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.057
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169228/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425454."
    evidence_material: "Eggplant, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169228"
    label: "Serine"
    substance_id: "serine"
    value: 0.042
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169228/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1425457."
    evidence_material: "Eggplant, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_card_captions:
  Delphinidin: Parent aglycone; present principally as glycosides including nasunin.
substance_relationships:
  - substance: Chlorogenic Acid
    substance_id: chlorogenic-acid
    relationship: contains
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    evidence_source: 'Zaro et al. (2015)'
    evidence_material: 'fresh pulp of white Cloud Nine and purple Lucia aubergines'
    preparation_state: raw
    source_url: 'https://doi.org/10.1016/j.lwt.2015.06.061'
    citation_keys:
      - zaro_eggplant_cga_cooking_2015
    description: 'HPLC identified 5-CQA in both cultivars. Cultivar and preparation influence measured content.'
  - substance: Delphinidin
    relationship: contains
    description: Delphinidin glycosides occur mainly in purple or black aubergine skin.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: aubergine|Delphinidin
    presence_status: product_or_preparation_dependent
    evidence_source: The Phenolics of Black and Purple versus White Eggplant Cultivars (2022)
    evidence_material: purple or black aubergine peel
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC9030419/
    source_reference: '#food-source-4'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodBenefitSummarySlot, FoodPatternSummary, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety, FoodNutrition} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Aubergine offers different polyphenols in its skin and flesh. The purple peel contains **anthocyanins**, including nasunin in some varieties, while the flesh of both purple and white varieties can supply **chlorogenic acid**. Colour can tell you something about the peel pigments and only part of what the vegetable provides [[1]](#food-source-1) [[2]](#food-source-2) [[4]](#food-source-4).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Peel and flesh offer different polyphenols.** Nasunin, one pigment found in purple peel, limited lipid oxidation in laboratory assays. The flesh supplies chlorogenic acid, another polyphenol studied for its antioxidant activity. These experiments describe the compounds and their behaviour in tests [[2]](#food-source-2) [[5]](#food-source-5).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Aubergine works as a vegetable portion alongside a protein food and a whole grain. It absorbs oil during cooking, so the amount used affects the dish’s nutritional profile.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Roast or grill slices with a light brush of olive oil, then add garlic, herbs or lemon to taste.
- Salt only if it helps the texture you want. Cutting, blanching and salting lowered laboratory measures of antioxidant capacity in the varieties studied. Some wet cooking methods increased extractability from the flesh [[3]](#food-source-3).

</section>

<FoodBenefitSummarySlot />

<FoodPatternSummary contributions={[
    {
      "pattern": "plant-diversity",
      "explanation": "Aubergine adds a vegetable with a distinctive mix of peel and flesh polyphenols."
    },
    {
      "pattern": "polyphenol-rich-foods",
      "explanation": "Aubergine adds chlorogenic acid from the flesh and, in purple varieties, anthocyanins from the peel.",
      "qualification": "Variety and preparation affect the compounds provided."
    }
  ]} />

## Recipes

<FoodRecipes tag="Aubergine" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

<span id="food-source-1" />

[1] Noda et al. (2000). [Antioxidant activity of nasunin, an anthocyanin in eggplant peels](/docs/papers/BRAIN-Diet-References#noda_nasunin_2000). Isolated nasunin (delphinidin-3-(p-coumaroylrutinoside)-5-glucoside) from eggplant peels; this is a peel anthocyanin glycoside, not a USDA per-100 g quantity and not lutein/zeaxanthin chemistry.

<span id="food-source-2" />

[2] Plazas et al. (2013). [Breeding for Chlorogenic Acid Content in Eggplant: Interest and Prospects](/docs/papers/BRAIN-Diet-References#plazas_eggplant_cga_2013). Chlorogenic acid (5-O-caffeoylquinic acid) is typically 80–95% of hydroxycinnamic acids in eggplant flesh, including cultivars without purple-peel nasunin; not a USDA per-100 g quantity.

<span id="food-source-3" />

[3] Zaro et al. (2015). [Chlorogenic acid retention in white and purple eggplant after processing and cooking](/docs/papers/BRAIN-Diet-References#zaro_eggplant_cga_cooking_2015). White Cloud Nine and purple Lucia fruit differed in pulp chlorogenic acid; wet cooking increased extractability, while hot-air and sun-drying almost depleted it.

<span id="food-source-4" />

[4] Colak et al. (2022). [The Phenolics of Black and Purple versus White Eggplant Cultivars](/docs/papers/BRAIN-Diet-References#food_composition_deef1410143a). Supports the cultivar-specific phenolic composition note.

<span id="food-source-5" />

[5] Noda et al. (2000). [Antioxidant activity of nasunin, an anthocyanin in eggplant peels](/docs/papers/BRAIN-Diet-References#noda_nasunin_2000). Experimental antioxidant and lipid-peroxidation assays.
