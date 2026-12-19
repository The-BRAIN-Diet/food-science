---
id: heart
title: Heart
sidebar_label: Heart
description: "Beef heart provides iron, vitamin B12 and protein."
tags:
  - Food
  - Heart
  - CoQ10
  - Iron
list_image: /img/foods/heart/heart_thumb.webp
nutrition_per_100g:
  calcium_mg: 7
  potassium_mg: 287
  zinc_mg: 1.7
  fat_g: 3.94
  vitamin_b3_mg: 7.53
  vitamin_b5_mg: 1.79
  vitamin_b6_mg: 0.279
  linoleic_g: 0.395
  protein_g: 17.72
  iron_mg: 4.31
  magnesium_mg: 21
  phosphorus_mg: 212
  sodium_mg: 98
  copper_mg: 0.396
  manganese_mg: 0.035
  sat_fat_g: 1.383
  ala_mg: 11
  lycopene_ug: 17
  vitamin_c_mg: 2
  vitamin_b1_mg: 0.238
  vitamin_b2_mg: 0.906
  vitamin_b12_ug: 8.55
  selenium_ug: 21.8
  vitamin_e_mg: 0.22
  folate_ug: 3
  carbs_g: 0.14
  kcal: 112
  omega3_mg: 11
omega3_components:
  - nutrient: ala_mg
    identity: '18:3 n-3 (ALA)'
    amount_mg: 11
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Beef, variety meats and by-products, heart, raw'
  fdc_id: 168625
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/heart/heart_medium.webp
legacy_list_image: /img/foods/heart/heart_thumb.webp
legacy_main_image: /img/foods/heart/heart_medium.webp
nutrition_supplementary_sources:
  - key: "creatine_harris_1997"
    label: "Creatine"
    substance_id: "creatine"
    value: 295
    unit: "mg"
    basis: "per 100 g edible portion"
    evidence_material: "Uncooked ox heart"
    preparation_state: "raw"
    source_url: "https://pubmed.ncbi.nlm.nih.gov/9160426/"
    source_note: "Harris et al. (1997) measured 22.5 mmol creatine/kg uncooked ox heart, approximately 295 mg/100 g using 131.13 g/mol."
    measurement_kind: "converted from measurement"
    rank_eligible: true
    comparison_group: "harris-1997-uncooked-ox-offal"
    public_display: "table"
    evidence_status: "supported"
  - key: coq10_qual
    label: CoQ10
    status: Present — quantity not established
    amount_display: Present — separate amount not established
    source_note: >-
      Primary abstract explicitly analyzes individual CoQ10 in beef steak and
      beef heart; no generic cut-specific amount inferred.
    public_note: >-
      Mattila et al. (2000) analysed CoQ10 in beef heart. A separate amount for
      this page’s preparation is not established.
    source_group: >-
      Mattila & Kumpulainen 2001 supports this qualitative constituent record.
      See technical provenance for food form and measurement details.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    source_url: 'https://pubmed.ncbi.nlm.nih.gov/10775376/'
    notes: Beef heart tissue
protein_profile_note: Complete essential amino acid profile.
substance_relationships:
  - substance: "Creatine"
    substance_id: "creatine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_material: "Uncooked ox heart"
    preparation_state: "raw"
    evidence_source: "Harris et al. (1997) measured 22.5 mmol creatine/kg uncooked ox heart, approximately 295 mg/100 g using 131.13 g/mol."
    source_url: "https://pubmed.ncbi.nlm.nih.gov/9160426/"
    requires_supplementary_key: "creatine_harris_1997"
  - substance: Iron
    relationship: contains
    description: >-
      USDA FoodData Central reports iron in Beef, variety meats and by-products,
      heart, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: heart|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: 'Beef, variety meats and by-products, heart, raw'
    source_url: 'https://fdc.nal.usda.gov/food-details/168625/nutrients'
    presence_status: presence_and_amount_supported
  - substance: CoQ10
    relationship: contains
    description: >-
      Mattila et al. (2000) analysed CoQ10 in beef heart. A separate amount for
      this page’s preparation is not established.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: heart|CoQ10
    evidence_source: 'Mattila, Lehtonen and Kumpulainen (2000), primary abstract, PMID 10775376'
    evidence_material: Beef heart tissue
    source_url: 'https://pubmed.ncbi.nlm.nih.gov/10775376/'
    presence_status: presence_supported_amount_unavailable
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodAminoAcidProfile, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';

export const benefitServing = {grams: 100, preparation: "beef heart, weighed raw before cooking", observations: {
  "Iron": {value: frontMatter.nutrition_per_100g.iron_mg, unit: "mg"},
}}

<FoodOverview>

Beef heart is an organ meat with a firm, muscular texture. It supplies protein, iron and vitamin B12. The page also records separate evidence on creatine and CoQ10 in defined materials [[1]](#food-source-1) [[2]](#food-source-2).

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Composition depends on the sample.** Heart also contains creatine. The Harris observation applies to uncooked ox heart and remains outside the published rankings pending analytical comparability review.

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3" />

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 100 g portion weighed raw provides about 4.3 mg iron, 8.55 µg vitamin B12 and 0.91 mg riboflavin on the beef-heart panel. Cook before serving and pair with vegetables or pulses to add fibre.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Trim tough connective tissue before cooking.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Heart" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  studyTopics={{'heart-creatine-provision': 'Creatine'}}
  studySummaries={{'heart-creatine-provision': 'Uncooked ox heart contains creatine, which cells use to form phosphocreatine, a short-term energy reserve.'}}
  rows={[{
    id: 'heart-creatine-provision',
    brs: '4',
    heading: 'Mitochondrial function',
    preview: 'Creatine',
    context: 'Sample-specific composition and biological role',
    kind: 'Substance',
    title: 'Creatine in uncooked ox heart',
    target: 'BRS4–FM1–PM3',
    url: '/docs/biological-targets/brs4/fm1/brs4-fm1-pm3-creatine-phosphocreatine-buffer/#pm3-f1',
    contribution: 'Uncooked ox heart contains creatine, which cells use to form phosphocreatine, a short-term energy reserve.',
    status: 'Composition evidence · Biological role',
    evidence: <><a href="https://pubmed.ncbi.nlm.nih.gov/9160426/">Harris et al. (1997)</a>{' · '}<a href="/docs/biological-targets/brs4/fm1/brs4-fm1-pm3-creatine-phosphocreatine-buffer/#pm3-f1">Read the PM evidence</a></>,
    detail: <p>Harris et al. reported 22.5 mmol/kg, approximately 295 mg per 100 g. The published ranking hold remains in place. The observation does not establish that eating the food changes tissue creatine or clinical outcomes.</p>,
  }]}
  serving={benefitServing}
  principalRelationshipIds={["BRS4-FM1-PM1::PM1-DIT-1"]}
  summaryBenefits={{"BRS4-FM1-PM1::PM1-DIT-1": "Iron helps mitochondria release energy from food."}}
  patternContributions={[
  {
    "pattern": "protein-diversity",
    "explanation": "Heart adds another animal protein option within a varied diet that also includes plant protein sources."
  },
  {
    "pattern": "mitochondrial-nutrient-complementarity",
    "complementaryWhenCovered": true,
    "explanation": "The beef heart reference provides riboflavin as well as iron. A 100 g portion weighed raw contains about 0.91 mg riboflavin, adding to the mix of nutrients involved in cellular energy metabolism."
  }
]}
/>

## References


<span id="food-source-1" />

[1] Heart is an organ meat often highlighted for its CoQ10 content, supporting mitochondrial electron transport and antioxidant function. Crane et al. 2001. [Biochemical functions of coenzyme Q10 in mitochondria](/docs/papers/BRAIN-Diet-References#crane_coq10_2001)

<span id="food-source-2" />

[2] Reviews of edible offal note that different organs concentrate different nutrients; in practice, heart is typically used as an occasional rotational offal food rather than a daily staple. Latoch & Stasiak 2024. [Edible offal as a valuable source of nutrients (review)](/docs/papers/BRAIN-Diet-References#latoch_edible_2024)
