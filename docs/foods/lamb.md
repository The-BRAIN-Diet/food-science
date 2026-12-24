---
id: lamb
title: Lamb
sidebar_label: Lamb
description: Creatine and bioavailable heme iron
tags:
  - Food
  - Lamb
  - Creatine
  - Iron
  - Zinc
list_image: /img/foods/lamb/lamb_thumb.webp
protein_profile_note: Complete essential amino acid profile.
nutrition_per_100g:
  tyrosine_g: 0.556
  vitamin_k_ug: 3.6
  vitamin_d_ug: 0.1
  fat_g: 23.41
  kcal: 282
  vitamin_e_mg: 0.2
  capric_g: 0.06
  linoleic_g: 1.36
  vitamin_b3_mg: 5.96
  vitamin_b5_mg: 0.65
  vitamin_b6_mg: 0.13
  calcium_mg: 16
  potassium_mg: 222
  zinc_mg: 3.41
  protein_g: 16.56
  iron_mg: 1.55
  magnesium_mg: 21
  phosphorus_mg: 157
  sodium_mg: 59
  copper_mg: 0.101
  manganese_mg: 0.019
  vitamin_b1_mg: 0.11
  vitamin_b2_mg: 0.21
  folate_ug: 18
  vitamin_b12_ug: 2.31
  sat_fat_g: 10.19
  selenium_ug: 18.8
  choline_mg: 69.3
  pufa_18_3_unresolved_mg: 420
nutrition_source:
  database: USDA FoodData Central
  food_name: Lamb, ground, raw
  fdc_id: 174370
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/lamb/lamb_medium.webp
legacy_list_image: /img/foods/lamb/lamb_thumb.webp
legacy_main_image: /img/foods/lamb/lamb_medium.webp
nutrition_supplementary_sources:
  - key: creatine_qual
    label: Creatine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Kulczynski et al. (2019), Characteristics of Selected Antioxidative and
      Bioactive Compounds in Meat and Animal Origin Products. Table 7 separately
      lists positive creatine for beef muscle, lamb, pork ham, beef liver and
      tuna. No range assigned across different foods or cuts.
    public_note: Contains creatine; amounts vary with the cut and cooking.
    source_group: creatine
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6769838/
    notes: the named meat or fish tissue
    source_reference: '#food-source-7'
  - key: "arginine_usda_174370"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.984
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/174370/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1852538."
    evidence_material: "Lamb, ground, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_174370"
    label: "Serine"
    substance_id: "serine"
    value: 0.615
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/174370/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1852541."
    evidence_material: "Lamb, ground, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
substance_relationships:
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Lamb, ground, raw"
    source_url: https://fdc.nal.usda.gov/food-details/174370/nutrients
    description: "USDA reports 556 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1852565, nutrient 1218; No derivation code supplied in this USDA row; not asserted to be an independent assay. Data points: 0. Exact database food: Lamb, ground, raw. Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: Iron
    relationship: contains
    description: USDA FoodData Central reports iron in Lamb, ground, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lamb|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Lamb, ground, raw
    source_url: https://fdc.nal.usda.gov/food-details/174370/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-8'
  - substance: Zinc
    relationship: contains
    description: USDA FoodData Central reports zinc in Lamb, ground, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lamb|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Lamb, ground, raw
    source_url: https://fdc.nal.usda.gov/food-details/174370/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-8'
  - substance: Creatine
    relationship: contains
    description: Contains creatine; amounts vary with the cut and cooking.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lamb|Creatine
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Kulczynski et al. (2019), Characteristics of Selected Antioxidative and
      Bioactive Compounds in Meat and Animal Origin Products
    evidence_material: the named meat or fish tissue
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC6769838/
    source_reference: '#food-source-7'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 100, preparation: "ground lamb, weighed raw before cooking", observations: {
  "Zinc": {value: frontMatter.nutrition_per_100g.zinc_mg, unit: "mg"},
}}

<FoodOverview>

Lamb combines protein with zinc, vitamin B12 and iron. Like other muscle meats it contains creatine, whose amount depends on cut and preparation.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Reference cut.** The main composition figures describe ground lamb weighed raw. They cannot be applied directly to a cooked cut or processed product.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 100 g portion weighed raw provides around 3.4 mg zinc and 2.3 µg of vitamin B12 (about 58% of the EFSA adult adequate intake) in the reference panel.

- **Frequency and colorectal cancer risk.** Plain ground lamb remains red meat after mincing. IARC classifies red meat as probably carcinogenic to humans (Group 2A), and the strongest evidence links higher habitual intake to colorectal cancer [[9]](#food-source-9). If you eat red meat, the World Cancer Research Fund recommends limiting habitual intake to about three portions per week, equivalent to **350–500 g cooked weight in total across all red meats** [[10]](#food-source-10). IARC classifies processed meats such as bacon and ham as carcinogenic to humans (Group 1) [[9]](#food-source-9). The World Cancer Research Fund advises eating very little processed meat, if any. The BRAIN Diet excludes processed meats.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

<span id="preparation" />

### Serving suggestions

Pair lamb with lentils, vegetables and whole grains for variety and fibre.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Lamb" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  studyTopics={{'lamb-creatine-provision': 'Creatine'}}
  studySummaries={{'lamb-creatine-provision': 'Lamb muscle supplies creatine, which cells use to form phosphocreatine, a short-term energy reserve.'}}
  rows={[{
    id: 'lamb-creatine-provision',
    brs: '4',
    heading: 'Mitochondrial function',
    preview: 'Creatine provision',
    context: 'Composition evidence and biological role',
    kind: 'Substance',
    title: 'Creatine in lamb muscle',
    target: 'BRS4–FM1–PM3',
    url: '/docs/biological-targets/brs4/fm1/brs4-fm1-pm3-creatine-phosphocreatine-buffer/#pm3-f1',
    contribution: 'Lamb muscle supplies creatine, which cells use to form phosphocreatine, a short-term energy reserve.',
    status: 'Qualitative provision',
    evidence: <><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6769838/">Kulczyński et al. (2019)</a>{' · '}<a href="/docs/biological-targets/brs4/fm1/brs4-fm1-pm3-creatine-phosphocreatine-buffer/#pm3-f1">Read the PM evidence</a></>,
    detail: <p>The source documents presence in lamb muscle. It gives no matching amount for the ground-lamb serving, and the biological role does not establish a dietary effect.</p>,
  }]}
  serving={benefitServing}
  principalRelationshipIds={["BRS5-FM1-PM1::PM1-DIT-5"]}
  summaryBenefits={{"BRS5-FM1-PM1::PM1-DIT-5": "Zinc helps maintain the intestinal barrier. The comparison uses the highest adult reference because zinc needs vary with dietary phytate."}}
  patternContributions={[
  {
    "pattern": "protein-diversity",
    "explanation": "Lamb supplies indispensable amino acids alongside fish, eggs and pulse proteins."
  },
  {
    "pattern": "one-carbon-and-phospholipid-support",
    "explanation": "Lamb supplies vitamin B12 alongside folate-rich vegetables and pulses. The amount depends on cut and preparation."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Beard et al. (2003). [Iron deficiency and neural functioning](/docs/papers/BRAIN-Diet-References#beard_iron_2003). Reviews iron deficiency and nervous system function.

<span id="food-source-2" />

[2] Avgerinos et al. (2018). [Creatine supplementation and cognitive performance](/docs/papers/BRAIN-Diet-References#avgerinos_creatine_2018). Reviews creatine supplementation and cognitive outcomes. The lamb composition reference is [7].

<span id="food-source-3" />

[3] FAO (2013). [Dietary protein quality evaluation in human nutrition (DIAAS report)](/docs/papers/BRAIN-Diet-References#fao_diaas_2013)

<span id="food-source-4" />

[4] Ahn et al. (2007). [Effects of plant extracts on microbial growth, colour change and lipid oxidation in cooked beef](/docs/papers/BRAIN-Diet-References#ahn_plant_extracts_beef_2007). Measured lipid oxidation and colour in cooked ground beef. The experiment did not test lamb.

<span id="food-source-5" />

[5] Gibson et al. (2006). [Improving the bioavailability of nutrients in plant foods at the household level](/docs/papers/BRAIN-Diet-References#gibson_improving_bioavailability_2006). Reviews household methods for improving nutrient bioavailability in plant foods.

<span id="food-source-6" />

[6] Toldrá et al. (2010). [Handbook of Meat Processing](/docs/papers/BRAIN-Diet-References#toldra_meat_processing_2010). General reference on meat processing.

<span id="food-source-7" />

[7] Kulczyński et al. (2019). [Kulczynski et al. (2019), Characteristics of Selected Antioxidative and Bioactive Compounds in Meat and Animal Origin Products](/docs/papers/BRAIN-Diet-References#food_composition_8249db9abe99). Table 7 documents creatine occurrence in lamb without establishing a ground-lamb serving amount.

<span id="food-source-8" />

[8] USDA (2018). [FoodData Central 174370, raw ground lamb](/docs/papers/BRAIN-Diet-References#usda_lamb_raw_174370). Preparation basis for the main composition panel.

<span id="food-source-9" />

[9] WHO/IARC (2026). [Carcinogenicity of red and processed meat](https://www.who.int/news-room/questions-and-answers/item/cancer-carcinogenicity-of-the-consumption-of-red-meat-and-processed-meat). Scope, hazard classifications and colorectal cancer evidence.

<span id="food-source-10" />

[10] World Cancer Research Fund. [Limit consumption of red and processed meat](https://www.wcrf.org/research-policy/evidence-for-our-recommendations/limit-red-processed-meat/). Weekly cooked-weight recommendation across red meats.
