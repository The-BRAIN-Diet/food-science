---
id: vinegar-pickles
title: Vinegar Pickles
sidebar_label: Vinegar Pickles
description: Vegetables preserved in vinegar brine, typically providing sodium and acetic acid.
food_page_layout: integrated
tags:
  - Food
  - Vinegar Pickles
  - Vegan
  - Vegetarian
  - Sodium
  - Acetic Acid
list_image: /img/foods/vinegar-pickles/vinegar-pickles_thumb.webp
nutrition_per_100g:
  vitamin_e_mg: 0.03
  lutein_zeaxanthin_ug: 28
  folate_ug: 8
  sodium_mg: 809
  vitamin_a_rae_ug: 6
  beta_carotene_ug: 53
  sugar_g: 1.07
  calcium_mg: 57
  potassium_mg: 117
  zinc_mg: 0.1
  vitamin_b3_mg: 0.109
  vitamin_b5_mg: 0.201
  vitamin_b6_mg: 0.035
  linoleic_g: 0.052
  fat_g: 0.3
  carbs_g: 2.41
  protein_g: 0.5
  fibre_g: 1
  iron_mg: 0.26
  magnesium_mg: 7
  phosphorus_mg: 16
  vitamin_c_mg: 2.3
  copper_mg: 0.028
  manganese_mg: 0.062
  sat_fat_g: 0.079
  vitamin_k_ug: 17.3
  vitamin_b1_mg: 0.045
  vitamin_b2_mg: 0.057
  choline_mg: 3.4
  kcal: 12
  pufa_18_3_unresolved_mg: 70
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Pickles, cucumber, dill or kosher dill'
  fdc_id: 168558
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/vinegar-pickles/vinegar-pickles_medium.webp
legacy_list_image: /img/foods/vinegar-pickles/vinegar-pickles_thumb.webp
legacy_main_image: /img/foods/vinegar-pickles/vinegar-pickles_medium.webp
nutrition_supplementary_sources:
  - key: acetic_acid_qual
    label: Acetic acid
    status: Present — quantity not established
    amount_display: Present
    notes: From the vinegar brine. Not reported by the USDA dill-pickle panel.
    source_note: >-
      Vinegar pickles are acidified in a vinegar brine. FDA CPG Sec 525.825
      identifies acetic acid as the acid of cider vinegar, at a labeling figure
      of 4 g per 100 mL for the vinegar itself. USDA FDC 168558 (Pickles,
      cucumber, dill or kosher dill) does not report acetic acid in the edible
      portion, so no pickle quantity is stored.
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
  - key: "arginine_usda_168558"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.04
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/168558/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1369899."
    evidence_material: "Pickles, cucumber, dill or kosher dill"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_168558"
    label: "Serine"
    substance_id: "serine"
    value: 0.018
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/168558/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1369902."
    evidence_material: "Pickles, cucumber, dill or kosher dill"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_11937"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 1.2
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=22"
    source_note: "USDA Choline Release 2, NDB 11937, reports 1.2 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Pickles, cucumber, dill or kosher dill"
    preparation_state: "as described by USDA"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: Sodium
    relationship: contains
    description: >-
      USDA FoodData Central reports sodium in Pickles, cucumber, dill or kosher
      dill.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: vinegar-pickles|Sodium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Pickles, cucumber, dill or kosher dill'
    source_url: 'https://fdc.nal.usda.gov/food-details/168558/nutrients'
    presence_status: presence_and_amount_supported
  - substance: Acetic Acid
    substance_id: acetic-acid
    relationship: contains
    description: >-
      The functional acid is acetic acid from the vinegar brine. The USDA
      dill-pickle record does not report an edible-portion amount.
    requires_supplementary_key: acetic_acid_qual
    evidence_status: supported
    evidence_source: FDA CPG Sec 525.825 (March 1995), applied to the vinegar brine
    evidence_material: Vinegar brine used for vinegar pickles
    source_url: >-
      https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525825-vinegar-definitions-adulteration-vinegar-eels
    presence_status: presence_supported_amount_unavailable
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 11937, reports 1.2 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Pickles, cucumber, dill or kosher dill"
    preparation_state: "as described by USDA"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=22"
    requires_supplementary_key: "pc_choline_moiety_usda_11937"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Vinegar pickles get their acidity from [acetic acid](/docs/substances/bioactive-compounds/acetic-acid) in the brine. A dill cucumber pickle can add a substantial amount of sodium in a small portion. The amounts depend on the product, and the reference dill-pickle record does not quantify acetic acid [[4]](#food-source-4) [[5]](#food-source-5).

</FoodOverview>

<FoodPageLeadSections>
<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A small 30 g side of the reference dill pickles provides about 243 mg of sodium. Check the label when comparing products, particularly if you are limiting sodium [[5]](#food-source-5).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Serving suggestions

- Serve a few slices with sandwiches or alongside beans and greens for acidity and crunch.

### Sourcing

- Check the ingredients for added sugar and whether the vegetables were fermented. See [Fermented Vegetables](/docs/foods/fermented-vegetables) for the different process of lactic fermentation. Vinegar acidification alone does not establish that the product contains live cultures [[3]](#food-source-3).

</section>

<FoodRecipes tag="Vinegar Pickles" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id}>

<span id="acetic-acid-exposure" />
<span id="acetic-acid-and-glycaemic-response" />

**Vinegar studies and pickle portions.** Johnston et al. tested vinegar with a high-carbohydrate meal and measured short-term insulin sensitivity [[1]](#food-source-1). Apple-vinegar enzyme assays were performed in vitro [[2]](#food-source-2). Neither establishes an effect for a serving of vinegar pickles, whose acetic acid content is unquantified. The [Vinegar food page](/docs/foods/vinegar) describes vinegar used with meals. The framework’s pages on [glucose appearance kinetics](/docs/biological-targets/brs6/fm1/brs6-fm1-pm1-glucose-appearance-kinetics) and [glycaemic–insulin stability](/docs/biological-targets/brs6/fm1/brs6-fm1-glycaemic-insulin-stability-and-cognitive-energy-availability) explain the biological context. Fermented-food dietary research concerns a different exposure [[3]](#food-source-3).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Johnston et al. (2004). [Vinegar improves insulin sensitivity to a high-carbohydrate meal in subjects with insulin resistance or type 2 diabetes.](/docs/papers/BRAIN-Diet-References#johnston_2004_14694010). Vinegar improves insulin sensitivity to a high-carbohydrate meal.

<span id="food-source-2" />

[2] Ousaaid et al. (2022). [The Nutritional and Antioxidant Potential of Artisanal and Industrial Apple Vinegars and Their Ability to Inhibit Key Enzymes Related to Type 2 Diabetes In Vitro](/docs/papers/BRAIN-Diet-References#ousaaid_nutritional_2022). Apple vinegar polyphenols, antioxidant activity, and in vitro α-glucosidase/α-amylase inhibition.

<span id="food-source-3" />

[3] Wastyk et al. (2021). [Gut-microbiota-targeted diets modulate human immune status](/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021). Gut microbiota–targeted diets and fermented-food context.

<span id="food-source-4" />

[4] U.S. Food and Drug Administration (1995). [CPG Sec 525.825 Vinegar, Definitions - Adulteration with Vinegar Eels](/docs/papers/BRAIN-Diet-References#fda_cpg_525_825_vinegar_1995). Acetic acid is the acid of cider vinegar. The 4 g/100 mL figure applies to the vinegar, not to a measured pickle portion.

<span id="food-source-5" />

[5] USDA FoodData Central (2019). [Pickles, cucumber, dill or kosher dill, SR Legacy, FDC 168558](/docs/papers/BRAIN-Diet-References#usda_dill_pickles_168558). Source for the composition panel and sodium estimate.
