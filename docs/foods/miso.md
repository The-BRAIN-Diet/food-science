---
id: miso
fcir_cases:
  - FCIR-018
title: Miso
sidebar_label: Miso
description: Fermented soybean paste with savoury amino acids and a product-dependent sodium content.
tags:
  - Food
  - Miso
  - Vegan
  - Vegetarian
  - Sodium
list_image: /img/foods/miso/miso_thumb.webp
nutrition_per_100g:
  beta_carotene_ug: 52
  vitamin_e_mg: 0.01
  sugar_g: 6.2
  choline_mg: 72.2
  vitamin_a_rae_ug: 4
  vitamin_k_ug: 29.3
  sat_fat_g: 1.025
  protein_g: 12.79
  linoleic_g: 2.479
  carbs_g: 25.37
  kcal: 198
  vitamin_b1_mg: 0.098
  vitamin_b2_mg: 0.233
  folate_ug: 19
  vitamin_b12_ug: 0.08
  fibre_g: 5.4
  iron_mg: 2.49
  magnesium_mg: 48
  phosphorus_mg: 159
  sodium_mg: 3728
  copper_mg: 0.42
  manganese_mg: 0.859
  vitamin_b3_mg: 0.906
  vitamin_b5_mg: 0.337
  vitamin_b6_mg: 0.199
  calcium_mg: 57
  potassium_mg: 210
  zinc_mg: 2.56
  selenium_ug: 7
  fat_g: 6.01
  ala_mg: 405
  omega3_mg: 405
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA; USDA 1270 interpreted)'
    amount_mg: 405
public_display:
  ala_mg: internal-only
nutrition_source:
  database: USDA FoodData Central
  food_name: Miso
  fdc_id: 172442
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
  limitations: 'Unqualified 18:3 on this record is documented in FCIR-018.'
amino_acid_strengths: Relatively complete plant protein; good lysine and leucine.
complementary_pairings: Grains or other legumes for variety and balance.
main_image: /img/foods/miso/miso_medium.webp
legacy_list_image: /img/foods/miso/miso_thumb.webp
legacy_main_image: /img/foods/miso/miso_medium.webp
nutrition_supplementary_sources:
  - key: ala_interpreted
    label: 'Alpha-linolenic acid (ALA; 18:3 n-3)'
    value: 0.405
    unit: g
    notes: 'USDA 18:3 quantity; isomer from USDA soybean oil nutrient 1404'
    public_display: table
    exclude_from_recipe_sum: true
    fcir_case: FCIR-018
    source_note: This value uses a documented composition interpretation. See FCIR-018.
    public_note: This value uses a documented composition interpretation.
    source_group: This value uses a documented composition interpretation.
  - key: "arginine_usda_172442"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.784
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/172442/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1695451."
    evidence_material: "Miso"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_172442"
    label: "Serine"
    substance_id: "serine"
    value: 0.601
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/172442/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1695446."
    evidence_material: "Miso"
    preparation_state: "as described by USDA"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "l_carnitine_furusho_2026"
    label: "L-Carnitine"
    substance_id: "l-carnitine"
    value: 0.22
    unit: "mg"
    basis: "per 100 g food"
    source_url: "https://www.jstage.jst.go.jp/article/massspectrometry/15/1/15_A0191/_html/-char/en"
    source_note: "Furusho et al. (2026), Table 3. Chiral LC–MS/MS measured free L-carnitine; mean ± SE 0.22 ± 0.02 mg per 100 g (n = 3)."
    evidence_material: "Japanese grocery-store rice-koji miso"
    preparation_state: "as purchased"
    rank_eligible: false
    measurement_kind: measured
    unranked_reason: Study sample differs from the canonical cut or formulation.
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Sample-specific food composition. The study did not identify a matching canonical cut or formulation."
substance_relationships:
  - substance: Sodium
    relationship: contains
    description: USDA FoodData Central reports sodium in Miso.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: miso|Sodium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Miso
    source_url: 'https://fdc.nal.usda.gov/food-details/172442/nutrients'
    presence_status: presence_and_amount_supported
  - substance: "L-Carnitine"
    substance_id: "l-carnitine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "Furusho et al. (2026), Table 3. Chiral LC–MS/MS measured free L-carnitine; mean ± SE 0.22 ± 0.02 mg per 100 g (n = 3)."
    evidence_material: "Japanese grocery-store rice-koji miso"
    preparation_state: "as purchased"
    source_url: "https://www.jstage.jst.go.jp/article/massspectrometry/15/1/15_A0191/_html/-char/en"
    requires_supplementary_key: "l_carnitine_furusho_2026"
    material_limitations: "Sample-specific food composition. The study did not identify a matching canonical cut or formulation."
substance_review_candidates: []
food_page_layout: integrated
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

During miso fermentation, enzymes from koji break some soybean protein down into peptides and amino acids, including glutamate, which gives the paste its savoury flavour. Miso is usually used a little at a time as a seasoning, and its sodium still counts towards the salt in the meal. Live cultures depend on how the paste is made and heated.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

Miso provide a relatively complete plant protein (higher in lysine than most grains). Pairing with grains or other legumes still supports dietary variety and amino acid balance.

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** Use miso as a seasoning and taste before adding salt. An illustrative 10 g portion from the composition panel contains about 373 mg sodium. Check the label for your paste because sodium varies between products.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Stir miso into soup or use it to season vegetables or dressings. Product processing and heating affect whether live cultures are present in the dish [[3]](#food-source-3) [[4]](#food-source-4).

</section>

<FoodRecipes tag="Miso" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
  {
    "pattern": "fermented-foods--provisional",
    "explanation": "Miso adds fermented soybean paste in condiment-sized amounts. Salt content and preparation matter."
  }
]}
>

**Sodium in context.** The paste contributes sodium even when used as a seasoning. Sodium gradients help cells [take up choline](/docs/biological-targets/brs1/fm2/brs1-fm2-pm6-acetylcholine-synthesis-support), [transport a form of DHA](/docs/biological-targets/brs1/fm3/brs1-fm3-pm7-neuronal-membrane-dha-incorporation) and [clear glutamate](/docs/biological-targets/brs1/fm4/brs1-fm4-pm10-glutamate-clearance-and-recycling). These mechanisms do not show that consuming more sodium improves these functions.

**L-carnitine in the tested paste.** Furusho and colleagues measured free L-carnitine in a Japanese rice-koji miso sample [[5]](#food-source-5). L-carnitine participates in [transporting long-chain fatty acids into mitochondria](/docs/biological-targets/brs4/fm3/brs4-fm3-pm6-carnitine-mediated-fat-transport). The sample measurement does not establish an amount for the 10 g serving of a different paste or an effect of eating it.

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Bravo et al. (2011). [Ingestion of Lactobacillus strain regulates emotional behavior and central GABA receptor expression in a mouse via the vagus nerve](/docs/papers/BRAIN-Diet-References#bravo_ingestion_2011). A mouse study of an isolated Lactobacillus strain. It did not test miso.


<span id="food-source-2" />

[2] Jakobi et al. (2024). [The gut-microbiome in adult Attention-deficit/hyperactivity disorder - A Meta-analysis](/docs/papers/BRAIN-Diet-References#jakobi_gut-microbiome_2024). An adult ADHD microbiome meta-analysis, not a trial of miso or evidence of live cultures in a served product.

<span id="food-source-3" />

[3] Kusumoto et al. (2021). [Japanese Traditional Miso and Koji Making](/docs/papers/BRAIN-Diet-References#kusumoto_miso_koji_2021). Describes koji fermentation, soy protein breakdown and formation of flavour-active amino acids.

<span id="food-source-4" />

[4] Marco et al. (2021). [ISAPP consensus statement on fermented foods](/docs/papers/BRAIN-Diet-References#marco_fermented_foods_2021). Distinguishes fermentation and live-culture claims from demonstrated probiotic effects.


<span id="food-source-5" />

[5] Furusho et al. (2026). [Enantioselective determination of carnitine enantiomers in food and supplement samples](/docs/papers/BRAIN-Diet-References#furusho_carnitine_2026). Table 3 gives the free L-carnitine measurement in the tested rice-koji miso sample.
