---
id: oregano
title: Oregano
sidebar_label: Oregano
description: Polyphenol antimicrobial for SIBO suppression
tags:
  - Food
  - Oregano
  - Vegan
  - Vegetarian
  - Polyphenol
list_image: /img/foods/oregano/oregano_thumb.webp
nutrition_per_100g:
  kcal: 265
  protein_g: 9
  fat_g: 4.28
  carbs_g: 68.92
  fibre_g: 42.5
  ala_mg: 621
  calcium_mg: 1597
  iron_mg: 36.8
  magnesium_mg: 270
  potassium_mg: 1260
  zinc_mg: 2.69
  selenium_ug: 4.5
  vitamin_b6_mg: 1.044
  folate_ug: 237
  choline_mg: 32.3
  vitamin_b12_ug: 0
  sat_fat_g: 1.551
  epa_mg: 0
  dha_mg: 0
  omega3_mg: 621
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 621
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Spices, oregano, dried'
  fdc_id: 171328
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
complementary_pairings: Grains and legumes for balanced essential amino acid profile.
main_image: /img/foods/oregano/oregano_medium.webp
legacy_list_image: /img/foods/oregano/oregano_thumb.webp
legacy_main_image: /img/foods/oregano/oregano_medium.webp
nutrition_supplementary_sources:
  - key: "arginine_usda_171328"
    label: "Arginine"
    substance_id: "arginine"
    value: 0.449
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171328/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1601189."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_171328"
    label: "Serine"
    substance_id: "serine"
    value: 0.314
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/171328/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1601162."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_02027"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 2.1
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    source_note: "USDA Choline Release 2, NDB 02027, reports 2.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 02027, reports 2.1 mg of choline moiety in phosphatidylcholine per 100 g food (N = 1, confidence code B)."
    evidence_material: "Spices, oregano, dried"
    preparation_state: "dried"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=13"
    requires_supplementary_key: "pc_choline_moiety_usda_02027"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
food_page_layout: integrated
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodPageLeadSections} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Analyses of dried common oregano (*Origanum vulgare*) extracts identified rosmarinic acid and luteolin. Researchers tested the extracts for their ability to neutralise free radicals in the lab. In everyday meals, a pinch of oregano adds flavour and another botanical source of polyphenols.

</FoodOverview>

<FoodPageLeadSections>
</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Use oregano as a seasoning in sauces, beans or roasted vegetables.

</section>

<FoodRecipes tag="Oregano" withHeading />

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
    "pattern": "plant-diversity",
    "explanation": "Culinary oregano adds an herb to a varied plant diet, typically in small seasoning quantities."
  }
]}
>

**Phosphatidylcholine in dried oregano.** USDA measured the choline portion of phosphatidylcholine, rather than the mass of the intact molecule [[4]](#food-source-4). Dietary phosphatidylcholine can supply choline for [acetylcholine synthesis](/docs/biological-targets/brs1/fm2/brs1-fm2-pm6-acetylcholine-synthesis-support) and [phosphatidylcholine formation](/docs/biological-targets/brs2/fm3/brs2-fm3-pm7-phosphatidylcholine-formation). The measurement does not establish a nutritionally significant contribution from a pinch of oregano. The oregano extract experiments concern the compounds detected in the tested extract [[3]](#food-source-3).

</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Boots et al. (2008). [Health effects of quercetin: From antioxidant to nutraceutical](/docs/papers/BRAIN-Diet-References#boots_health_2008). Reviews quercetin research, without establishing an effect of eating culinary oregano.


<span id="food-source-2" />

[2] Bruni et al. (2021). [Herbal Remedies and Their Possible Effect on the GABAergic System and Sleep](/docs/papers/BRAIN-Diet-References#bruni_herbal_2021). Reviews herbal preparations and GABAergic or sleep research, without establishing an oregano seasoning dose.

<span id="food-source-3" />

[3] Mateus et al. (2024). [Beyond Thymol and Carvacrol: Phenolic Profiles and Antioxidant Capacity of Portuguese Oregano and Thyme](/docs/papers/BRAIN-Diet-References#mateus_oregano_thyme_2024). Identifies rosmarinic acid and luteolin in dried common oregano extracts. The generic USDA oregano record does not specify a species.


<span id="food-source-4" />

[4] Patterson et al. (2008). [USDA Database for the Choline Content of Common Foods, Release 2](/docs/papers/BRAIN-Diet-References#patterson_choline_2008). Reports the choline moiety of phosphatidylcholine in dried oregano.
