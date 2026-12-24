---
id: oysters
title: Oysters
sidebar_label: Oysters
description: Shellfish providing zinc, vitamin B12 and the long-chain omega-3 fats EPA and DHA.
tags:
  - Food
  - Oysters
  - Zinc
  - Vitamin B12
  - Iron
  - Selenium
  - Omega-3 Fatty Acids
  - EPA
  - DHA
  - Phosphatidylcholine
list_image: /img/foods/oysters/oysters_thumb.webp
nutrition_per_100g:
  tyrosine_g: 0.202
  iron_mg: 4.61
  magnesium_mg: 18
  phosphorus_mg: 97
  sodium_mg: 85
  copper_mg: 2.858
  manganese_mg: 0.296
  vitamin_a_rae_ug: 13
  vitamin_b1_mg: 0.018
  vitamin_b2_mg: 0.09
  folate_ug: 7
  vitamin_b12_ug: 8.75
  vitamin_k_ug: 1
  sat_fat_g: 0.474
  dha_mg: 136
  epa_mg: 177
  protein_g: 5.71
  linoleic_g: 0.041
  sugar_g: 0.62
  calcium_mg: 59
  zinc_mg: 39.3
  selenium_ug: 19.7
  vitamin_e_mg: 0.85
  vitamin_b3_mg: 0.925
  vitamin_b5_mg: 0.223
  vitamin_b6_mg: 0.031
  choline_mg: 65
  fat_g: 1.71
  carbs_g: 2.72
  kcal: 51
  potassium_mg: 156
  omega3_mg: 323
  pufa_18_3_unresolved_mg: 84
omega3_components:
  - nutrient: dha_mg
    identity: 22:6 n-3 (DHA)
    amount_mg: 136
  - nutrient: epa_mg
    identity: 20:5 n-3 (EPA)
    amount_mg: 177
  - nutrient: dpa_mg
    identity: 22:5 n-3 (DPA)
    amount_mg: 10
nutrition_source:
  database: USDA FoodData Central
  food_name: Mollusks, oyster, eastern, wild, raw
  fdc_id: 171978
  portions:
    - id: "89667"
      measure: 6 medium
      grams: 84
      basis: edible portion
      preparation: "Mollusks, oyster, eastern, wild, raw"
      source_reference: https://fdc.nal.usda.gov/food-details/171978/nutrients
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
nutrition_supplementary_sources:
  - key: epa_cooked_usda_174250
    label: "EPA (cooked Pacific oysters)"
    substance_id: epa-eicosapentaenoic-acid
    value: 876
    unit: mg
    basis: per 100 g edible portion
    evidence_material: "Mollusks, oyster, Pacific, cooked, moist heat"
    preparation_state: cooked
    nutrition_source:
      database: USDA FoodData Central
      fdc_id: 174250
      food_name: "Mollusks, oyster, Pacific, cooked, moist heat"
    source_url: https://fdc.nal.usda.gov/food-details/174250/nutrients
    source_reference: "#food-source-3"
    source_note: "USDA SR Legacy (April 2018), food-nutrient row 1843337."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    verified: true
    rank_eligible: false
    exclude_from_recipe_sum: true
    unranked_reason: "Separate cooked Pacific composition panel. The approved ranking uses the raw wild Eastern record."
  - key: dha_cooked_usda_174250
    label: "DHA (cooked Pacific oysters)"
    substance_id: dha-docosahexaenoic-acid
    value: 500
    unit: mg
    basis: per 100 g edible portion
    evidence_material: "Mollusks, oyster, Pacific, cooked, moist heat"
    preparation_state: cooked
    nutrition_source:
      database: USDA FoodData Central
      fdc_id: 174250
      food_name: "Mollusks, oyster, Pacific, cooked, moist heat"
    source_url: https://fdc.nal.usda.gov/food-details/174250/nutrients
    source_reference: "#food-source-3"
    source_note: "USDA SR Legacy (April 2018), food-nutrient row 1843335."
    evidence_status: supported
    presence_status: presence_and_amount_supported
    verified: true
    rank_eligible: false
    exclude_from_recipe_sum: true
    unranked_reason: "Separate cooked Pacific composition panel. The approved ranking uses the raw wild Eastern record."
  - key: phosphatidylcholine_qual
    label: Phosphatidylcholine
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Exploitable Lipids in Crassostrea gigas on the French Atlantic Coast
      (2016). Primary study separately identifies phosphatidylcholine in oyster
      tissue across seasons; lipid fractions not food-mass quantities.
    public_note: Reported in Pacific oyster edible tissue.
    source_group: oyster-pc
    public_display: internal-only
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4926063/
    notes: Pacific oyster edible tissue
    source_reference: '#food-source-4'
main_image: /img/foods/oysters/oysters_medium.webp
legacy_list_image: /img/foods/oysters/oysters_thumb.webp
legacy_main_image: /img/foods/oysters/oysters_medium.webp
substance_relationships:
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Mollusks, oyster, eastern, wild, raw"
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    description: "USDA reports 202 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1655303, nutrient 1218; Recipe; Approximate ingredient proportions (ex. combination of several recipes). Data points: 0. Exact database food: Mollusks, oyster, eastern, wild, raw. Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: DHA
    relationship: contains
    description: USDA FoodData Central reports DHA in Mollusks, oyster, eastern, wild, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|DHA
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: EPA
    relationship: contains
    description: USDA FoodData Central reports EPA in Mollusks, oyster, eastern, wild, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|EPA
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Omega-3 Fatty Acids
    relationship: contains
    description: >-
      USDA FoodData Central reports EPA, DHA, total omega-3 in Mollusks, oyster,
      eastern, wild, raw. This class link does not treat a combined total as
      EPA, DHA or ALA.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Omega-3 Fatty Acids
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_supported_amount_unavailable
    source_reference: '#food-source-5'
  - substance: Iron
    relationship: contains
    description: >-
      USDA FoodData Central reports iron in Mollusks, oyster, eastern, wild,
      raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Selenium
    relationship: contains
    description: >-
      USDA FoodData Central reports selenium in Mollusks, oyster, eastern, wild,
      raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Selenium
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Zinc
    relationship: contains
    description: >-
      USDA FoodData Central reports zinc in Mollusks, oyster, eastern, wild,
      raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Zinc
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Vitamin B12
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin B12 in Mollusks, oyster, eastern,
      wild, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Vitamin B12
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Mollusks, oyster, eastern, wild, raw
    source_url: https://fdc.nal.usda.gov/food-details/171978/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-5'
  - substance: Phosphatidylcholine
    relationship: contains
    description: Reported in Pacific oyster edible tissue.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: oysters|Phosphatidylcholine
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Exploitable Lipids in Crassostrea gigas on the French Atlantic Coast
      (2016)
    evidence_material: Pacific oyster edible tissue
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4926063/
    source_reference: '#food-source-4'
substance_review_candidates: []
safety_priority: true
food_page_layout: integrated
---

import {BiologicalContributions, FoodOverview, FoodNutrition, FoodBenefitSummarySlot, FoodAminoAcidProfile, FoodKeyNutritionalHighlights, FoodPageLeadSections, NutritionalGuidanceAndSafety} from '@site/src/components/FoodPagePresentation';

import {foodEpaDhaServing} from '@site/src/utils/foodServingProjection.mjs';

<FoodOverview>

Oysters combine marine omega-3 fats with unusually concentrated zinc and substantial vitamin B12. Zinc supports immune defences and vitamin B12 helps maintain the insulation around nerve fibres. EPA and DHA content differs by species and preparation, so the reference figures depend on which oysters you choose [[3]](#food-source-3) [[5]](#food-source-5) [[8]](#food-source-8).

</FoodOverview>

export const benefitServing = {
  grams: 84,
  preparation: 'Mollusks, oyster, eastern, wild, raw',
  portionSource: {kind: 'source-derived', record: 'usda-fdc:171978', portionId: '89667'},
  observations: {
    Iron: {value: frontMatter.nutrition_per_100g.iron_mg, unit: 'mg'},
    'Vitamin B12 (cobalamin)': {value: frontMatter.nutrition_per_100g.vitamin_b12_ug, unit: 'µg'},
    Zinc: {value: frontMatter.nutrition_per_100g.zinc_mg, unit: 'mg'},
    Selenium: {value: frontMatter.nutrition_per_100g.selenium_ug, unit: 'µg'},
    EPA: {value: frontMatter.nutrition_per_100g.epa_mg, unit: 'mg'},
    DHA: {value: frontMatter.nutrition_per_100g.dha_mg, unit: 'mg'},
  },
}

export const omega3Serving = foodEpaDhaServing(frontMatter.nutrition_per_100g.epa_mg, frontMatter.nutrition_per_100g.dha_mg, benefitServing.grams);

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Marine omega-3s.** The USDA raw Pacific record reports more than twice the combined EPA and DHA per 100 g in the raw wild Eastern estimate. Species and preparation matter when comparing oyster records [[5]](#food-source-5) [[8]](#food-source-8).

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

This food provides a complete essential amino acid profile typical of animal proteins.

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** For six medium raw wild Eastern oysters ({benefitServing.grams} g edible flesh), USDA estimates about {Math.round(omega3Serving.amountMg)} mg of EPA and DHA combined, just over the [EFSA adult adequate intake for EPA and DHA combined](https://www.efsa.europa.eu/en/efsajournal/pub/1461) [[5]](#food-source-5). The same portion provides about 33 mg of zinc, above the European adult upper level of 25 mg/day for habitual intake from all sources. Sustained excessive zinc intake can impair copper absorption and lead to copper deficiency. The upper level concerns habitual intake from all sources. Factor in other foods and supplements when deciding how often to eat a portion this size [[7]](#food-source-7). [NIH zinc safety review](https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/)

- **Raw and cooked oysters.** Thorough cooking is the safer option. Approved sourcing reduces some risks but cannot eliminate Vibrio in raw oysters. People at higher risk of severe infection, including those with liver disease or weakened immunity, should avoid raw oysters [[6]](#food-source-6).

- **Pregnancy.** UK NHS guidance advises avoiding raw oysters and other raw shellfish during pregnancy. Choose thoroughly cooked oysters [[9]](#food-source-9).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Sourcing

- Choose oysters from reputable producers that harvest from monitored coastal waters with active testing for biotoxins and contaminants.
- Farmed oysters typically have a low environmental footprint and can help maintain water quality by filter-feeding, but they should still be sourced from regions with robust safety monitoring.

### Preparation

- Pair oysters with vegetable-rich accompaniments such as lemon, herbs, and leafy greens to integrate their concentrated mineral content into balanced meals.

</section>

<FoodRecipes tag="Oysters" withHeading />

<FoodBenefitSummarySlot />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

export const oysterOmega3Keys = ['epa_mg', 'dha_mg', 'epa_cooked_usda_174250', 'dha_cooked_usda_174250']

export const oysterOmega3Records = [
  {label: 'Eastern, raw (USDA estimate)', chartLabel: 'Eastern, raw*', reference: '#food-source-5', epa: frontMatter.nutrition_per_100g.epa_mg, dha: frontMatter.nutrition_per_100g.dha_mg},
  {label: 'Pacific, raw', reference: '#food-source-8', epa: 438, dha: 250},
  {label: 'Pacific, cooked (USDA estimate)', reference: '#food-source-3',
    epa: frontMatter.nutrition_supplementary_sources.find(row => row.source_reference === '#food-source-3' && ['epa_mg', 'epa_cooked_usda_174250'].includes(row.key)).value,
    dha: frontMatter.nutrition_supplementary_sources.find(row => row.source_reference === '#food-source-3' && ['dha_mg', 'dha_cooked_usda_174250'].includes(row.key)).value},
]

export const oysterNutritionDisplay = {
  ...frontMatter,
  nutrition_per_100g: Object.fromEntries(Object.entries(frontMatter.nutrition_per_100g).filter(([key]) => !oysterOmega3Keys.includes(key))),
  nutrition_supplementary_sources: frontMatter.nutrition_supplementary_sources.filter(row => !oysterOmega3Keys.includes(row.key)),
}

export const oysterOmega3ChartRecords = oysterOmega3Records.slice(0, 2)

export const oysterOmega3BarScale = 280 / 700

<FoodNutrition>

<NutritionTable details={oysterNutritionDisplay} />

### EPA and DHA across oyster records

Amounts are in mg per 100 g of edible oyster flesh. The raw wild Eastern and cooked Pacific EPA and DHA entries are USDA estimates with zero analytical data points. The raw Pacific entries have two data points each. These separate records do not measure changes caused by cooking [[3]](#food-source-3) [[5]](#food-source-5) [[8]](#food-source-8).

<table>
  <thead><tr><th scope="col">USDA oyster record</th><th scope="col">EPA</th><th scope="col">DHA</th><th scope="col">EPA + DHA</th></tr></thead>
  <tbody>
    {oysterOmega3Records.map(({label, reference, epa, dha}) => (
      <tr key={label}>
        <th scope="row"><a href={reference}>{label}</a></th>
        <td>{epa}</td><td>{dha}</td><td>{(epa + dha).toLocaleString('en-GB')}</td>
      </tr>
    ))}
  </tbody>
</table>

<figure className="scientific-lesson-concept-chart">
  <figcaption>EPA and DHA in the two raw USDA records (mg per 100 g edible portion). *Eastern values are USDA estimates.</figcaption>
  <svg viewBox="0 0 474 120" role="img" aria-labelledby="oyster-omega3-title oyster-omega3-desc" fontSize="13">
    <title id="oyster-omega3-title">EPA and DHA in the raw Eastern and Pacific oyster records</title>
    <desc id="oyster-omega3-desc">{oysterOmega3ChartRecords.map(({label, epa, dha}) => label + ': ' + epa + ' mg EPA and ' + dha + ' mg DHA').join('. ')}</desc>
    {oysterOmega3ChartRecords.map(({label, chartLabel, epa, dha}, index) => {
      const y = 10 + index * 36;
      const epaWidth = epa * oysterOmega3BarScale;
      const dhaWidth = dha * oysterOmega3BarScale;
      return <g key={label}>
        <text x="0" y={y + 15} fill="currentColor">{chartLabel ?? label}</text>
        <rect x="124" y={y} width={epaWidth} height="20" fill="var(--ifm-color-primary)" />
        <rect x={124 + epaWidth} y={y} width={dhaWidth} height="20" fill="currentColor" opacity="0.45" />
        <text x={132 + epaWidth + dhaWidth} y={y + 15} fill="currentColor">{(epa + dha).toLocaleString('en-GB')}</text>
      </g>;
    })}
    <rect x="124" y="90" width="13" height="13" fill="var(--ifm-color-primary)" />
    <text x="143" y="101" fill="currentColor">EPA</text>
    <rect x="189" y="90" width="13" height="13" fill="currentColor" opacity="0.45" />
    <text x="208" y="101" fill="currentColor">DHA</text>
  </svg>
</figure>

**Comparison by oyster.** USDA lists one medium Pacific oyster as 50 g raw or 25 g cooked. Both reference entries give about 344 mg of EPA and DHA combined per medium oyster [[3]](#food-source-3) [[8]](#food-source-8). These are database household measures. The cooked estimate does not establish how much omega-3 an oyster retains during cooking.

</FoodNutrition>

<BiologicalContributions
  patternContributions={[
  {
    "pattern": "marine-foods",
    "complementaryWhenCovered": true,
    "explanation": "Oysters diversify marine food intake by providing EPA and DHA alongside particularly rich contributions of zinc and vitamin B12. They complement oily fish with a different mix of nutrients."
  }
]}
  foodId={frontMatter.id}
  serving={benefitServing}
  principalRelationshipIds={[
    'BRS1-FM1-PM3::PM3-DIT-1',
    'BRS1-FM3-PM7::PM7-DIT-1',
    'BRS2-FM1-PM1::PM1-DIT-4',
    'BRS3-FM2-PM4::PM4-DIT-2',
    'BRS3-FM2-PM4::PM4-DIT-1',
    'BRS3-FM3-PM8::PM8-DIT-1',
  ]}
  consolidateByPm
  supportingPms={{
    'BRS1-FM3-PM7::PM7-DIT-1': ['BRS1-FM5-PM12'],
    'BRS2-FM1-PM1::PM1-DIT-4': ['BRS2-FM1-PM4'],
    'BRS3-FM2-PM4::PM4-DIT-1': ['BRS3-FM2-PM5', 'BRS3-FM2-PM6'],
    'BRS3-FM3-PM8::PM8-DIT-1': ['BRS-X(ECS-PM2)'],
  }}
  summaryBenefits={{
    'BRS1-FM3-PM7::PM7-DIT-1': 'DHA is a structural fat in nerve-cell membranes, where cells receive and send signals.',
    'BRS1-FM1-PM3::PM3-DIT-1': 'Iron helps an enzyme make L-DOPA, the starting material for dopamine and other nerve-cell messengers.',
    'BRS2-FM1-PM1::PM1-DIT-4': 'Vitamin B12 works with folate to turn homocysteine back into methionine. This lets cells reuse the building blocks they need for normal function.',
    'BRS3-FM2-PM4::PM4-DIT-2': 'Zinc helps hold the shape of an antioxidant enzyme that protects cells by converting a reactive oxygen compound into a form other enzymes can clear. The percentage uses the highest EFSA adult population reference intake for zinc.',
    'BRS3-FM2-PM4::PM4-DIT-1': 'Selenium helps enzymes clear peroxides, which can damage cells when they accumulate.',
    'BRS3-FM3-PM8::PM8-DIT-1': 'EPA provides a building block for signalling molecules that help bring inflammation to a close.',
  }}
/>

## References

<span id="food-source-1" />

[1] FAO (2013). [Dietary protein quality evaluation in human nutrition (DIAAS report)](/docs/papers/BRAIN-Diet-References#fao_diaas_2013). Reviews how to evaluate dietary protein quality. Zinc and B12 in the raw Eastern oyster panel come from USDA [[5]](#food-source-5).


<span id="food-source-2" />

[2] Zinc concentrations vary materially by species and environment, but oysters remain among the most zinc-dense commonly eaten foods even with that variability. Yang & Li 2024. [Understanding the variable metal concentrations in estuarine oysters Crassostrea hongkongensis: A biokinetic analysis](/docs/papers/BRAIN-Diet-References#yang_metal_oysters_2024)

<span id="food-source-3" />

[3] USDA Agricultural Research Service (2018). [Mollusks, oyster, Pacific, cooked, moist heat](/docs/papers/BRAIN-Diet-References#usda_sr_food_174250). The cooked EPA and DHA rows (1843337 and 1843335) have zero data points. The SR28 report describes zero-point values as calculated or estimated. USDA household row 94021 uses 25 g for one medium cooked Pacific oyster. [USDA SR28 table and data-point note](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg15.pdf#page=700).

<span id="food-source-4" />

[4] Dagorn et al. (2016). [Exploitable Lipids in Crassostrea gigas on the French Atlantic Coast (2016)](/docs/papers/BRAIN-Diet-References#food_composition_491acbc23c17). Characterises lipids in Pacific oysters from the French Atlantic coast, a different species from the main panel.

<span id="food-source-5" />

[5] USDA Agricultural Research Service (2018). [Mollusks, oyster, eastern, wild, raw](/docs/papers/BRAIN-Diet-References#usda_sr_food_171978). Matches the raw wild Eastern oyster headline composition panel. EPA (row 1655319) and DHA (row 1655315) have zero analytical data points and USDA derivation code RA, a recipe-based estimate.

<span id="food-source-6" />

[6] US Centers for Disease Control and Prevention (2026). [Preventing Vibrio Infection](/docs/papers/BRAIN-Diet-References#cdc_vibrio_prevention). US guidance on raw oyster infection risk and thorough cooking.


<span id="food-source-7" />

[7] European Food Safety Authority (2025). [Overview of tolerable upper intake levels](/docs/papers/BRAIN-Diet-References#efsa_ul_summary_2025). Table 1 lists the European adult zinc upper level for habitual total intake, including food and supplements.

<span id="food-source-8" />

[8] USDA Agricultural Research Service (2018). [Mollusks, oyster, Pacific, raw, FDC 174219](/docs/papers/BRAIN-Diet-References#usda_sr_food_174219). SR Legacy composition for the raw edible portion. EPA and DHA rows 1841300 and 1841298 each report two data points. Household row 93962 lists 50 g for one medium raw Pacific oyster.

<span id="food-source-9" />

[9] NHS (2026). [Foods to avoid in pregnancy](/docs/papers/BRAIN-Diet-References#nhs_foods_to_avoid_in_pregnancy). UK guidance on raw and cooked shellfish.
