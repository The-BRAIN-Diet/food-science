---
id: tempeh
fcir_cases:
  - FCIR-018
title: Tempeh
sidebar_label: Tempeh
description: Fermented soy providing probiotics and enhanced nutrient bioavailability
food_page_layout: integrated
tags:
  - Food
  - Tempeh
  - Vegan
  - Vegetarian
  - Linoleic Acid
  - Iron
  - Calcium
  - Magnesium
  - Phosphorus
  - Manganese
  - Copper
  - Choline
  - Genistein
  - Tyrosine
  - Spermidine
list_image: /img/foods/tempeh/tempeh_thumb.webp
nutrition_per_100g:
  vitamin_b12_ug: 0.08
  protein_g: 20.29
  sat_fat_g: 2.539
  carbs_g: 7.64
  kcal: 192
  linoleic_g: 4.052
  iron_mg: 2.7
  magnesium_mg: 81
  phosphorus_mg: 266
  sodium_mg: 9
  copper_mg: 0.56
  manganese_mg: 1.3
  vitamin_b1_mg: 0.078
  vitamin_b2_mg: 0.358
  folate_ug: 24
  calcium_mg: 111
  potassium_mg: 412
  zinc_mg: 1.14
  vitamin_b3_mg: 2.64
  vitamin_b5_mg: 0.278
  vitamin_b6_mg: 0.215
  fat_g: 10.8
  tyrosine_g: 0.664
  ala_mg: 248
  omega3_mg: 248
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA; USDA 1270 interpreted)
    amount_mg: 248
public_display:
  ala_mg: internal-only
nutrition_source:
  database: USDA FoodData Central
  food_name: Tempeh
  fdc_id: 174272
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
  limitations: Unqualified 18:3 on this record is documented in FCIR-018.
amino_acid_strengths: Relatively complete plant protein; good lysine and leucine.
complementary_pairings: Grains or other legumes for variety and balance.
main_image: /img/foods/tempeh/tempeh_medium.webp
legacy_list_image: /img/foods/tempeh/tempeh_thumb.webp
legacy_main_image: /img/foods/tempeh/tempeh_medium.webp
nutrition_supplementary_sources:
  - key: ala_interpreted
    label: Alpha-linolenic acid (ALA; 18:3 n-3)
    value: 0.248
    unit: g
    notes: USDA 18:3 quantity; isomer from USDA soybean oil nutrient 1404
    public_display: table
    exclude_from_recipe_sum: true
    fcir_case: FCIR-018
    source_note: This value uses a documented composition interpretation. See FCIR-018.
    public_note: This value uses a documented composition interpretation.
    source_group: This value uses a documented composition interpretation.
  - key: genistein_qual
    label: Genistein
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      NTP-CERHR Expert Panel Report on Genistein (2006). Food table separately
      lists positive genistein for green soybeans, mature soybeans, tempeh and
      tofu; totals are aglycone equivalents, not amounts of free genistein.
    public_note: >-
      Contains genistein-related isoflavones, including glycosides; proportions
      vary with processing.
    source_group: soy-genistein
    public_display: internal-only
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2020434/
    notes: soybeans and the named soy foods
    source_reference: '#food-source-3'
  - key: choline_qual
    label: Choline
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Plant-based nutrition for healthcare professionals (2017), Table 2. Table
      2 includes soy foods as choline sources and explicitly defines soy foods
      as tempeh and tofu. Qualitative category support is proportionate for
      soybean tempeh; no tofu amount transferred.
    public_note: >-
      Choline is documented in soy foods, including tempeh; a separate tempeh
      amount is unavailable.
    source_group: tempeh-choline
    public_display: internal-only
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC5466942/
    notes: soy tempeh
    source_reference: '#food-source-4'
  - key: spermidine_qual
    label: Spermidine
    status: Present — quantity not established
    amount_display: Present — quantity not established
    notes: Measured food occurrence; content varies by sample and preparation.
    source_note: >-
      Muñoz-Esparza et al. (2021), §3.1 and Figures 3–5: Tempeh is identified as
      a spermidine-containing food. The selected USDA panel does not quantify
      this analyte. A comparable product-specific per-100 g value is not
      established here. https://doi.org/10.3390/foods10081752
    public_note: >-
      Esparza et al. (2021) supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_group: >-
      Esparza et al. (2021) supports this qualitative constituent record. See
      technical provenance for food form and measurement details.
    source_url: https://doi.org/10.3390/foods10081752
    source_reference: '#food-source-5'
  - key: "arginine_usda_174272"
    label: "Arginine"
    substance_id: "arginine"
    value: 1.252
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/174272/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1845360."
    evidence_material: "Tempeh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_174272"
    label: "Serine"
    substance_id: "serine"
    value: 1.019
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/174272/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1845363."
    evidence_material: "Tempeh"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Spermidine
    relationship: contains
    description: >-
      Analytical food evidence identifies spermidine in tempeh; concentration
      varies with the sample and preparation.
    citation_keys:
      - munoz_esparza_food_polyamines_2021
  - substance: Tyrosine
    relationship: contains
    description: USDA FoodData Central reports tyrosine in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Tyrosine
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_supported_amount_unavailable
    source_reference: '#food-source-6'
  - substance: Linoleic Acid
    relationship: contains
    description: USDA FoodData Central reports linoleic acid in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Linoleic Acid
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Calcium
    relationship: contains
    description: USDA FoodData Central reports calcium in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Calcium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Magnesium
    relationship: contains
    description: USDA FoodData Central reports magnesium in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Magnesium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Phosphorus
    relationship: contains
    description: USDA FoodData Central reports phosphorus in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Phosphorus
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Copper
    relationship: contains
    description: USDA FoodData Central reports copper in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Copper
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Iron
    relationship: contains
    description: USDA FoodData Central reports iron in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Manganese
    relationship: contains
    description: USDA FoodData Central reports manganese in Tempeh.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Manganese
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Tempeh
    source_url: https://fdc.nal.usda.gov/food-details/174272/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-6'
  - substance: Genistein
    relationship: contains
    description: >-
      Contains genistein-related isoflavones, including glycosides; proportions
      vary with processing.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Genistein
    presence_status: presence_supported_amount_unavailable
    evidence_source: NTP-CERHR Expert Panel Report on Genistein (2006)
    evidence_material: soybeans and the named soy foods
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC2020434/
    source_reference: '#food-source-3'
  - substance: Choline
    relationship: contains
    description: >-
      Choline is documented in soy foods, including tempeh; a separate tempeh
      amount is unavailable.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: tempeh|Choline
    presence_status: presence_supported_amount_unavailable
    evidence_source: Plant-based nutrition for healthcare professionals (2017), Table 2
    evidence_material: soy tempeh
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC5466942/
    source_reference: '#food-source-4'
substance_card_captions:
  Spermidine: Occurs directly in this food; a product-specific amount is not established.
substance_review_candidates: []
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Tempeh is made by fermenting soybeans, which remain visible in the finished food. The USDA tempeh record provides about 20 g of plant protein per 100 g, alongside iron, magnesium and phosphorus. The food is fermented, but this alone does not establish a probiotic effect [[6]](#food-source-6) [[7]](#food-source-7).

</FoodOverview>

export const benefitServing = {grams: 100, preparation: 'Tempeh (USDA 174272)', portionSource: {kind: 'illustrative'}, observations: {
  "Magnesium": {value: frontMatter.nutrition_per_100g.magnesium_mg, unit: "mg"},
  "Copper": {value: frontMatter.nutrition_per_100g.copper_mg, unit: "mg"},
  "Iron": {value: frontMatter.nutrition_per_100g.iron_mg, unit: "mg"},
  "Phosphorus": {value: frontMatter.nutrition_per_100g.phosphorus_mg, unit: "mg"},
  "Manganese": {value: frontMatter.nutrition_per_100g.manganese_mg, unit: "mg"},
}}

<FoodPageLeadSections>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 100 g portion weighed from a tempeh product similar to the USDA sample supplies about 20 g of protein and 266 mg of phosphorus (48% of the EFSA adult adequate intake). Use the label where the product differs. These figures are for the reference sample, before applying any cooking yield [[6]](#food-source-6).
- **Soya allergy.** Tempeh contains soya. If you have a soya allergy, check labels and ask about ingredients in prepared dishes [[8]](#food-source-8).

</NutritionalGuidanceAndSafety>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Slice or crumble tempeh. Follow the packet instructions for cooking and storage.

### Synergies

- Add tempeh to a bowl of grains and vegetables as a fermented soy protein option [[6]](#food-source-6) [[7]](#food-source-7).

</section>

<FoodRecipes tag="Tempeh" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**Fermentation and composition.** A food can be fermented without a defined live microbial dose or a demonstrated probiotic effect. The reference composition measures the food, not live microbes or a gut effect [[6]](#food-source-6) [[7]](#food-source-7). The bacterial vitamin-production review does not establish the vitamin content of this tempeh. The USDA value for vitamin B12 is small and should not be counted on to meet B12 needs [[1]](#food-source-1) [[6]](#food-source-6).

**Soy constituents.** The analytical records concern specific samples or preparations. They do not establish a product-specific dose or a food-level effect for genistein or spermidine [[2]](#food-source-2) [[3]](#food-source-3) [[4]](#food-source-4) [[5]](#food-source-5).

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  serving={benefitServing}
  consolidateByPm
  principalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM", "BRS3-FM2-PM4::PM4-DIT-3", "BRS4-FM1-PM1::PM1-DIT-1", "BRS4-FM1-PM1::PM1-DIT-6", "BRS4-FM2-PM5::PM5-DIT-MN"]}
  publicContributions={{
  "BRS1-FM1-PM3::PM3-DIT-RECOVERY-MAGNESIUM": "Magnesium is needed by an enzyme that helps break down dopamine, one of the ways the body regulates dopamine signalling.",
  "BRS3-FM2-PM4::PM4-DIT-3": "Copper helps an antioxidant enzyme neutralise a reactive form of oxygen, limiting damage to cells.",
  "BRS4-FM1-PM1::PM1-DIT-1": "Iron helps mitochondria move electrons as they produce ATP, the form of energy cells use to do work.",
  "BRS4-FM1-PM1::PM1-DIT-6": "The body uses phosphorus to make ATP, which supplies energy for work inside cells.",
  "BRS4-FM2-PM5::PM5-DIT-MN": "Manganese helps an antioxidant enzyme protect mitochondria while cells produce energy."
}}
  patternContributions={[{"pattern": "plant-diversity", "explanation": "Tempeh adds soya in a distinct form alongside the different plant foods in pulses, grains and greens."}, {"pattern": "fermented-foods", "explanation": "Tempeh adds fermented soybeans to meals that would otherwise use unfermented pulses or grains."}, {"pattern": "protein-diversity", "explanation": "Tempeh contributes soybean protein with lysine, which complements grains that contain less lysine relative to their protein."}]}
></BiologicalContributions>

## References

<span id="food-source-1" />

[1] LeBlanc et al. (2011). [B-group vitamin production by lactic acid bacteria](/docs/papers/BRAIN-Diet-References#leblanc_b-group_2011). General fermentation research, not a result for the represented tempeh.

<span id="food-source-2" />

[2] Muñoz-Esparza et al. (2021). [Occurrence of Polyamines in Foods and the Influence of Cooking Processes](/docs/papers/BRAIN-Diet-References#munoz_esparza_food_polyamines_2021). Analytical evidence for spermidine occurrence; food type and preparation affect composition.

<span id="food-source-3" />

[3] NTP-CERHR (2006). [Expert Panel Report on Genistein](/docs/papers/BRAIN-Diet-References#food_composition_16903d08234b). Includes soy-food composition data.

<span id="food-source-4" />

[4] Hever and Cronise (2017). [Plant-based nutrition for healthcare professionals, Table 2](/docs/papers/BRAIN-Diet-References#food_composition_ef7ae3829e4e). Provides dietary and food-composition context.

<span id="food-source-5" />

[5] Muñoz-Esparza et al. (2021). [Composition evidence for spermidine](/docs/papers/BRAIN-Diet-References#food_composition_ab43fb9a34b0). Cross-reference to the analytical study at [2].

<span id="food-source-6" />

[6] USDA FoodData Central (2019). [Tempeh, FDC 174272](/docs/papers/BRAIN-Diet-References#usda_tempeh_174272). Composition of the named tempeh entry.

<span id="food-source-7" />

[7] Marco et al. (2021). [ISAPP consensus statement on fermented foods](/docs/papers/BRAIN-Diet-References#marco_fermented_foods_2021). Distinguishes fermented food from an evidenced probiotic product.

<span id="food-source-8" />

[8] Food Standards Agency (2026). [Food allergen labelling and information requirements](/docs/papers/BRAIN-Diet-References#fsa_sesame_allergen_labelling). Technical guidance on identifying soya ingredients.
