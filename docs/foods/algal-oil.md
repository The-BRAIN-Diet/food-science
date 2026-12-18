---
id: algal-oil
fcir_cases:
  - FCIR-013
title: Algal Oil
sidebar_label: Algal Oil
description: Vegetarian source of preformed DHA from cultivated microalgae
tags:
  - Food
  - Vegan
  - DHA
  - EPA
  - Algal Oil
overview_key_compounds:
  - DHA
  - EPA
nutrition_source:
  database: EU Union list of novel foods
  status: no_sr_legacy_match
  retrieval_method: specialist specification (not USDA)
  basis: authorised oil composition (g/100 g oil), not supplement serving size
  last_checked: '2026-08-16'
  note: >-
    SR Legacy has no algal-oil food. Do not use canola, fish oil, or any other
    oil as a proxy. Values below are regulatory product specifications, not USDA
    food-composition measurements. Per-serving milligrams vary by product and
    must be read from the label.
nutrition_authorised_specifications:
  title: Representative authorised algal-oil specifications
  caption: >-
    These are regulatory minimum specifications, not averages, measured ranges
    or guaranteed values for every commercial product.
  source_name: >-
    EU Union list of novel foods, Commission Implementing Regulation (EU)
    2017/2470 (consolidated 25 September 2024)
  source_url: https://eur-lex.europa.eu/eli/reg_impl/2017/2470/2024-09-25/eng
  accessed: '2026-08-16'
  rows:
    - formulation: DHA-rich Schizochytrium oil
      dha: ≥32 g/100 g oil
      epa: Not specified
      interpretation: Common DHA-focused specification
      supports:
        - DHA
    - formulation: Selected strain-specific DHA-rich oils
      dha: ≥35 g/100 g oil
      epa: Not specified
      interpretation: Strain-specific authorised specification
      supports:
        - DHA
    - formulation: DHA/EPA-rich Schizochytrium oil
      dha: ≥15 g/100 g oil
      epa: ≥10 g/100 g oil
      interpretation: Distinct combined formulation
      supports:
        - DHA
        - EPA
list_image: /img/foods/algal-oil/algal-oil_thumb.webp
main_image: /img/foods/algal-oil/algal-oil_large.webp
legacy_list_image: /img/foods/algal-oil/algal-oil_thumb.webp
substance_relationships:
  - substance: DHA
    relationship: contains
    description: >-
      DHA presence is supported by the authorised algal-oil specifications on
      this page. The amount is formulation-specific and is not established as
      one value for algal oil in general.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: algal-oil|DHA
    evidence_source: EU authorised algal oil specifications
    evidence_material: Authorised algal oils; formulation-specific
    source_url: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32017R2470
    presence_status: presence_supported_amount_unavailable
    source_reference: '#food-source-4'
  - substance: EPA
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: product_or_preparation_dependent
    evidence_source: >-
      EFSA (2014), Extension of use for DHA and EPA-rich algal oil from
      Schizochytrium sp.
    evidence_material: EPA-containing Schizochytrium algal oil products
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13136942/
    description: Present in EPA-containing algal oils; DHA-only products may differ.
    source_reference: '#food-source-5'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, FoodBenefitSummarySlot, NutritionalGuidanceAndSafety, BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview hasScience>

Algal oil is a vegetarian source of the long-chain omega-3 DHA, produced from cultivated microalgae. Most commonly available algal oils are designed primarily to provide DHA, while their EPA content is often absent or comparatively low. Separate formulations supplying both EPA and DHA are also available, so the product label is needed to determine the actual amount provided [[1]](#food-source-1) [[3]](#food-source-3).

Within the BRAIN Diet, algal oil provides an alternative to fish-derived omega-3 oils, particularly where direct DHA intake is required within a vegetarian or vegan dietary pattern.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **DHA** is the principal long-chain omega-3 in typical authorised algal oils [[1]](#food-source-1).
- **EPA** is formulation-specific and is not assumed to be present in DHA-focused oils [[1]](#food-source-1).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Product serving.** Use the product’s measured serving and check its declared DHA and EPA amounts. Algal omega-3 products are sold as capsules or measured liquids.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>


<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Distinguish **DHA-rich** oils from **combined EPA/DHA** oils; read DHA and EPA milligrams on the label [[1]](#food-source-1) [[3]](#food-source-3).
- Algal oil is a vegetarian omega-3 supplement source; available products cover a wide range of doses and forms [[3]](#food-source-3).

### Preparation

- Store away from heat and light and respect shelf-life guidance.

</section>

<FoodBenefitSummarySlot />

<span id="recipes" />

## Substances

DHA is the principal identity constituent of typical authorised algal oils and is supported by the DHA-rich specification rows. EPA is shown only as a formulation-specific substance, supported by the combined EPA/DHA row; it is not assumed to be present in meaningful amounts in DHA-focused oils.

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
  patternContributions={[
    {
      "pattern": "marine-foods",
      "alternativeDhaProvision": true,
      "explanation": "Algal oil supplies preformed DHA in diets that exclude fish. DHA is a structural fat in the nervous system.",
      "qualification": "A tested capsule and cooked salmon gave comparable DHA availability. EPA depends on formulation. Protein and micronutrients come from other foods."
    }
  ]}
  principalRelationshipIds={['BRS1-FM3-PM7::PM7-DIT-1']}
/>

## References

<span id="food-source-1" />

[1] European Commission (2024). [Commission Implementing Regulation (EU) 2017/2470 establishing the Union list of novel foods](/docs/papers/BRAIN-Diet-References#eu_2017_2470_union_list). Authorised algal-oil specifications distinguish DHA-rich Schizochytrium oils from a separate combined EPA/DHA formulation; the listed figures are regulatory minima, not product averages.

<span id="food-source-2" />

[2] Arterburn et al. (2008). [Algal-oil capsules and cooked salmon: nutritionally equivalent sources of docosahexaenoic acid](/docs/papers/BRAIN-Diet-References#arterburn_algal_2008). Randomized comparison of algal-oil capsules with cooked salmon found similar DHA bioavailability; the intervention was capsules, not culinary oil.

<span id="food-source-3" />

[3] NIH (2022). [Omega-3 Fatty Acids: Fact Sheet for Consumers](/docs/papers/BRAIN-Diet-References#nih_omega3_factsheet_consumer). Consumer fact sheet listing algal oil as a vegetarian omega-3 source; commercial products vary in dose and form.

<span id="food-source-4" />

[4] European Commission (2024). [EU authorised algal oil specifications](/docs/papers/BRAIN-Diet-References#eu_2017_2470_union_list). Composition limits apply to the individual authorised formulations.

<span id="food-source-5" />

[5] EFSA (2014). [Extension of use for DHA and EPA-rich algal oil from Schizochytrium sp.](/docs/papers/BRAIN-Diet-References#food_composition_981932cb4ec6). Documents the distinct DHA- and EPA-rich formulation.
