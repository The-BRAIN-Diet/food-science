---
id: liver
food_page_layout: integrated
safety_priority: true
title: Liver (beef)
sidebar_label: Liver (beef)
description: Nutrient-dense organ meat with bioavailable B12, retinol, iron, and CoQ10
tags:
  - Food
  - Liver
  - Vitamin B12
  - Vitamin A
  - Iron
  - Vitamin B9
  - Choline
  - CoQ10
  - Creatine
  - Cysteine
public_display:
  cystine_mg: internal-only
list_image: /img/foods/liver/liver_thumb.webp
nutrition_per_100g:
  tyrosine_g: 0.807
  vitamin_a_rae_ug: 4968
  vitamin_c_mg: 1.3
  ala_mg: 7
  calcium_mg: 5
  potassium_mg: 313
  zinc_mg: 4
  selenium_ug: 39.7
  vitamin_e_mg: 0.38
  vitamin_b3_mg: 13.175
  vitamin_b5_mg: 7.173
  vitamin_b6_mg: 1.083
  fat_g: 3.63
  linoleic_g: 0.299
  vitamin_b1_mg: 0.189
  vitamin_b2_mg: 2.755
  folate_ug: 290
  vitamin_b12_ug: 59.3
  vitamin_k_ug: 3.1
  beta_carotene_ug: 232
  protein_g: 20.36
  cystine_mg: 376
  iron_mg: 4.9
  magnesium_mg: 18
  phosphorus_mg: 387
  sodium_mg: 69
  copper_mg: 9.755
  manganese_mg: 0.31
  vitamin_d_ug: 1.2
  carbs_g: 3.89
  kcal: 135
  choline_mg: 333.3
  sat_fat_g: 1.233
  omega3_mg: 7
omega3_components:
  - nutrient: ala_mg
    identity: 18:3 n-3 (ALA)
    amount_mg: 7
nutrition_source:
  database: USDA FoodData Central
  food_name: Beef, variety meats and by-products, liver, raw
  fdc_id: 169451
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
protein_profile_note: Complete essential amino acid profile.
main_image: /img/foods/chicken-liver/chicken-liver_medium.webp
legacy_list_image: /img/foods/liver/liver_thumb.webp
legacy_main_image: /img/foods/liver/liver_medium.webp
nutrition_supplementary_sources:
  - key: coq10_qual
    label: CoQ10
    value: 3.92
    unit: mg
    basis: per 100 g
    measurement_kind: measured
    source_note: Mattila and Kumpulainen (2001) reported 39.2 µg/g fresh weight, equivalent to 3.92 mg per 100 g.
    public_note: Fresh beef liver. Mattila and Kumpulainen (2001) reported 39.2 µg/g fresh weight, equivalent to 3.92 mg per 100 g.
    source_group: liver-coq10_qual
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_and_amount_supported
    source_url: https://doi.org/10.1006/jfca.2000.0983
    notes: Fresh beef liver. Sample-specific value.
    source_reference: '#food-source-15'
  - key: creatine_qual
    label: Creatine
    value: 30
    unit: mg
    basis: per 100 g edible portion
    substance_id: creatine
    evidence_material: Uncooked ox liver
    preparation_state: raw
    rank_eligible: true
    comparison_group: harris-1997-uncooked-ox-offal
    measurement_kind: converted from measurement
    source_note: Harris et al. (1997) reported 2.3 mmol/kg creatine, equivalent to about 30 mg per 100 g.
    public_note: Uncooked ox liver. Harris et al. (1997) reported 2.3 mmol/kg creatine, equivalent to about 30 mg per 100 g.
    source_group: liver-creatine_qual
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_and_amount_supported
    source_url: https://pubmed.ncbi.nlm.nih.gov/9160426/
    notes: Uncooked ox liver. Sample-specific value.
    source_reference: '#food-source-16'
  - key: "arginine_usda_169451"
    label: "Arginine"
    substance_id: "arginine"
    value: 1.241
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169451/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1443246."
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "serine_usda_169451"
    label: "Serine"
    substance_id: "serine"
    value: 0.905
    unit: "g"
    basis: "per 100 g edible portion"
    source_url: "https://fdc.nal.usda.gov/food-details/169451/nutrients"
    source_note: "USDA SR Legacy food-nutrient row 1443249."
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    preparation_state: "raw"
    comparison_group: "edible::source-specific"
    rank_eligible: true
    public_display: "table"
    evidence_status: "supported"
  - key: "pc_choline_moiety_usda_13325"
    label: "Phosphatidylcholine (choline moiety)"
    substance_id: "phosphatidylcholine"
    value: 170
    unit: "mg"
    basis: "per 100 g food (choline moiety)"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=26"
    source_note: "USDA Choline Release 2, NDB 13325, reports 170 mg of choline moiety in phosphatidylcholine per 100 g food (N = 4, confidence code A)."
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    preparation_state: "raw"
    rank_eligible: false
    measurement_kind: "measured"
    unranked_reason: "Choline-moiety basis differs from intact phosphatidylcholine mass."
    public_display: "table"
    evidence_status: "supported"
    presence_status: "presence_and_amount_supported"
    notes: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_relationships:
  - {"substance": "Vitamin B6", "substance_id": "vitamin-b6", "relationship": "contains", "evidence_status": "supported", "presence_status": "presence_and_amount_supported", "evidence_source": "USDA FoodData Central SR Legacy", "evidence_material": "Beef, variety meats and by-products, liver, raw", "source_url": "https://fdc.nal.usda.gov/food-details/169451/nutrients", "description": "Vitamin B6 measured in Beef, variety meats and by-products, liver, raw.", "material_limitations": "Total dietary vitamin B6. Limit to upstream precursor provision. Neither measured PLP nor a neurotransmitter response."}
  - {"substance": "Vitamin B2", "substance_id": "vitamin-b2", "relationship": "contains", "evidence_status": "supported", "presence_status": "presence_and_amount_supported", "evidence_source": "USDA FoodData Central SR Legacy", "evidence_material": "Beef, variety meats and by-products, liver, raw", "source_url": "https://fdc.nal.usda.gov/food-details/169451/nutrients", "description": "Vitamin B2 measured in Beef, variety meats and by-products, liver, raw.", "material_limitations": "Dietary riboflavin. Limit to precursor supply. No direct FAD/FMN measurement or response above adequacy."}
  - {"substance": "Phosphorus", "substance_id": "phosphorus", "relationship": "contains", "evidence_status": "supported", "presence_status": "presence_and_amount_supported", "evidence_source": "USDA FoodData Central SR Legacy", "evidence_material": "Beef, variety meats and by-products, liver, raw", "source_url": "https://fdc.nal.usda.gov/food-details/169451/nutrients", "description": "Phosphorus measured in Beef, variety meats and by-products, liver, raw.", "material_limitations": "Total phosphorus. No absorbed inorganic phosphate amount. Plant phytate and preparation can change bioavailability. No change to existing ranking hold."}
  - {"substance": "Selenium", "substance_id": "selenium", "relationship": "contains", "evidence_status": "supported", "presence_status": "presence_and_amount_supported", "evidence_source": "USDA FoodData Central SR Legacy", "evidence_material": "Beef, variety meats and by-products, liver, raw", "source_url": "https://fdc.nal.usda.gov/food-details/169451/nutrients", "description": "Selenium measured in Beef, variety meats and by-products, liver, raw.", "material_limitations": "Total selenium. No measured selenium species, selenocysteine concentration, enzyme activity or dose equivalence."}
  - substance: Copper
    substance_id: copper
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    preparation_state: raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    source_reference: "#food-source-4"
    description: "USDA reports 9.755 mg copper per 100 g edible portion of raw beef liver."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1443311, nutrient 1098. Applies to raw beef liver on an edible-weight basis."
  - substance: Tyrosine
    substance_id: tyrosine
    relationship: contains
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: USDA SR Legacy April 2018
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    description: "USDA reports 807 mg tyrosine per 100 g edible portion of the specified food."
    material_limitations: "USDA SR Legacy (April 2018), food-nutrient row 1443230, nutrient 1218; Analytical. Data points: 1. Exact database food: Beef, variety meats and by-products, liver, raw. Amount applies per 100 g edible portion of this recorded material, not a different species, cut or preparation. Total food tyrosine is not free supplemental L-tyrosine, absorbed dose or clinical effect."
  - substance: Cysteine
    relationship: contains
    description: >-
      Cystine 376 mg per 100 g of Beef, variety meats and by-products, liver,
      raw (FDC 169451). A 113 g (4 oz) portion is about 425 mg. Composition
      only; not a glutathione-synthesis result.
  - substance: Retinoic acid
    relationship: dietary-precursor
    input: Preformed vitamin A (retinol and retinyl esters)
    process: Oxidation to retinal, then to retinoic acid
    description: >-
      Beef liver records 4,968 µg RAE vitamin A per 100 g, with 232 µg
      beta-carotene. The dominant precursor is preformed vitamin A. The food is
      not recorded as containing retinoic acid.
    citation_keys:
      - duester_retinoic_acid_2008
      - harrison_vitamin_a_absorption_2012
  - substance: Choline
    relationship: contains
    description: >-
      USDA FoodData Central reports choline in Beef, variety meats and
      by-products, liver, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: liver|Choline
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Beef, variety meats and by-products, liver, raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Iron
    relationship: contains
    description: >-
      USDA FoodData Central reports iron in Beef, variety meats and by-products,
      liver, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: liver|Iron
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Beef, variety meats and by-products, liver, raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Vitamin A
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin A as retinol activity equivalents in
      Beef, variety meats and by-products, liver, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: liver|Vitamin A
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Beef, variety meats and by-products, liver, raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Vitamin B12
    relationship: contains
    description: >-
      USDA FoodData Central reports vitamin B12 in Beef, variety meats and
      by-products, liver, raw.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: liver|Vitamin B12
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Beef, variety meats and by-products, liver, raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: Vitamin B9
    relationship: contains
    description: >-
      USDA FoodData Central reports folate in Beef, variety meats and
      by-products, liver, raw.  The recorded analyte is folate.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: liver|Vitamin B9
    evidence_source: USDA SR Legacy April 2018
    evidence_material: Beef, variety meats and by-products, liver, raw
    source_url: https://fdc.nal.usda.gov/food-details/169451/nutrients
    presence_status: presence_and_amount_supported
    source_reference: '#food-source-4'
  - substance: CoQ10
    relationship: contains
    description: Mattila and Kumpulainen (2001) reported 39.2 µg/g fresh weight, equivalent to 3.92 mg per 100 g.
    recovery_origin: legacy-tag-migration
    recovery_audit: liver|CoQ10
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: Mattila and Kumpulainen (2001)
    evidence_material: Fresh beef liver
    source_url: https://doi.org/10.1006/jfca.2000.0983
    source_reference: '#food-source-15'
  - substance: Creatine
    relationship: contains
    description: Harris et al. (1997) reported 2.3 mmol/kg creatine, equivalent to about 30 mg per 100 g.
    recovery_origin: legacy-tag-migration
    recovery_audit: liver|Creatine
    evidence_status: supported
    presence_status: presence_and_amount_supported
    evidence_source: Harris et al. (1997)
    evidence_material: Uncooked ox liver
    source_url: https://pubmed.ncbi.nlm.nih.gov/9160426/
    source_reference: '#food-source-16'
  - substance: "Phosphatidylcholine"
    substance_id: "phosphatidylcholine"
    relationship: "contains"
    evidence_status: "supported"
    evidence_source: "USDA Choline Release 2, NDB 13325, reports 170 mg of choline moiety in phosphatidylcholine per 100 g food (N = 4, confidence code A)."
    evidence_material: "Beef, variety meats and by-products, liver, raw"
    preparation_state: "raw"
    source_url: "https://www.ars.usda.gov/ARSUserFiles/80400525/data/choline/choln02.pdf#page=26"
    requires_supplementary_key: "pc_choline_moiety_usda_13325"
    material_limitations: "Values are expressed as choline moiety; intact phosphatidylcholine mass was not reported."
substance_review_candidates: []
---
import {FoodOverview, FoodPageLeadSections, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety, FoodBenefitSummarySlot, FoodAminoAcidProfile, BiologicalContributions, FoodNutrition, FoodStudyDetails} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

Beef liver provides substantial vitamin B12 and preformed vitamin A even in a small portion. B12 helps maintain myelin around nerve fibres, and vitamin A supports vision. The concentrated preformed vitamin A makes portion and frequency especially important.

</FoodOverview>

export const benefitServing = {grams: 30, preparation: 'beef liver, weighed raw before cooking', observations: {
    "Vitamin B6": {value: frontMatter.nutrition_per_100g.vitamin_b6_mg, unit: "mg"},
    "Vitamin B2 (riboflavin)": {value: frontMatter.nutrition_per_100g.vitamin_b2_mg, unit: "mg"},
    "Phosphorus": {value: frontMatter.nutrition_per_100g.phosphorus_mg, unit: "mg"},
    "Selenium": {value: frontMatter.nutrition_per_100g.selenium_ug, unit: "µg"},
  Choline: {value: frontMatter.nutrition_per_100g.choline_mg, unit: 'mg'},
  'Vitamin B9 (folate)': {value: frontMatter.nutrition_per_100g.folate_ug, unit: 'µg'},
  'Vitamin B12 (cobalamin)': {value: frontMatter.nutrition_per_100g.vitamin_b12_ug, unit: 'µg'},
  Copper: {value: frontMatter.nutrition_per_100g.copper_mg, unit: 'mg'},
  Iron: {value: frontMatter.nutrition_per_100g.iron_mg, unit: 'mg'},
  'Vitamin A': {value: 4948, unit: 'µg', vitaminAForm: 'retinol'}, // Measured retinol in the raw USDA comparator below.
}}

<span id="overview-continued" />

<span id="health-notice" />

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Coenzyme Q10.** Beef liver contains CoQ10, a compound involved in energy production in mitochondria [[2]](#food-source-2). One analysis measured 3.92 mg per 100 g of fresh beef liver [[15]](#food-source-15). <FoodStudyDetails><p>Mattila and Kumpulainen (2001) reported 3.92 mg of CoQ10 per 100 g of fresh beef liver.</p></FoodStudyDetails>

<FoodAminoAcidProfile details={frontMatter} headingLevel="h3">

- Raw beef liver supplies about 20.4 g of protein per 100 g and contains all nine indispensable amino acids [[4]](#food-source-4).

</FoodAminoAcidProfile>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portion.** Keep portions small, around 30 g weighed raw before cooking. That provides about 17.79 µg vitamin B12 (445% of the EFSA adult adequate intake) and 0.83 mg riboflavin (52% of the adult population reference intake). B12 helps maintain myelin around nerve fibres, and riboflavin supplies cofactors cells use to release energy from food [[4]](#food-source-4).

- **Preformed vitamin A (retinol).** A 30 g portion weighed raw provides approximately 1,484 µg of retinol, equivalent to **198–228% of the EFSA adult population reference intake** and **49% of the 3,000 µg/day adult tolerable upper intake level**. Plant foods such as carrots provide provitamin A carotenoids, which the body can convert into retinol. The body stores retinol primarily in the liver. Excessive intake over time can cause liver damage, fatigue and joint pain. Excess during pregnancy can cause birth defects. The upper level is for habitual intake from all sources. It is separate from the reference intake used to assess nutritional adequacy. A 100 g raw-weight portion alone provides **165%** of the adult upper level, which is why routinely eating larger portions can raise habitual intake too far [[4]](#food-source-4) [[6]](#food-source-6). [NIH vitamin A safety review](https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/#h18)
- **Copper.** The same 30 g portion provides **2.93 mg**, about **183–225% of the EFSA adult adequate intake** and **60% of the safe level for a 70 kg adult** (4.9 mg/day). Sustained excessive copper exposure can lead to copper retention in the liver and eventually liver damage. Consider all food and supplement sources when deciding portion size and frequency [[4]](#food-source-4) [[7]](#food-source-7).
- **Frequency and supplements.** EFSA’s 2024 exposure assessment found that European populations were unlikely to exceed the preformed vitamin A upper level when they ate liver, other offal and related products once a month or less. That is a more conservative population estimate than the NHS advice to eat liver no more than once a week. The NHS also advises against vitamin A supplements, including fish liver oil, if you eat liver weekly. [[6]](#food-source-6).
- **Pregnancy.** UK NHS guidance advises avoiding liver and liver products during pregnancy or when planning pregnancy [[6]](#food-source-6).
- **Gout.** Liver is rich in purines, which the body breaks down into uric acid. If you have gout, follow NHS advice to limit offal such as liver [[8]](#food-source-8).
- **Cooking.** US USDA guidance advises cooking organ meats to an internal temperature of 71 °C (160 °F) [[14]](#food-source-14).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

- Garlic and thyme complement liver’s strong flavour.

### Serving suggestions

- Serve with caramelised onions and vegetables, or spread [beef liver pâté with caramelised onions and thyme](/docs/recipes/lunch/beef-liver-pate/) on wholegrain toast.

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Liver" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

**How to read %RDA.** It measures contribution to daily requirements. Retinol and copper have separate safety references. Vitamin B12 has no established upper intake level [[6]](#food-source-6) [[7]](#food-source-7) [[10]](#food-source-10).

<span id="cooked-liver-a-150-g-comparison" />

### Portion and preparation notes

USDA values for braised beef liver and pan-fried chicken liver come from separate samples. A portion weighed after cooking needs a preparation-matched record [[5]](#food-source-5) [[12]](#food-source-12).

Kaneko et al. (2014) measured **219.8 mg of total purines per 100 g** in raw beef liver. A separate USDA and NIH cooked sample contained **211.3 mg per 100 g**. These measurements do not establish the purine content of braised liver [[9]](#food-source-9) [[13]](#food-source-13).


</FoodNutrition>

<BiologicalContributions
  additionalRelationshipIds={["BRS1-FM1-PM3::PM3-DIT-3", "BRS4-FM1-PM1::PM1-DIT-3", "BRS4-FM1-PM1::PM1-DIT-6", "BRS3-FM2-PM4::PM4-DIT-1"]}
  pmStudies={{
    "BRS1-FM1-PM1::PM1-DIT-4": {"matthews_phenylalanine_2007":[{"findingId":"PM1-F3","label":"Matthews (2007)"}],"stage2-ref-pm1-extrusion2024":[{"findingId":"PM1-F5","label":"High-moisture extrusion crossover (2024)"}]},
    "BRS1-FM1-PM3::PM3-DIT-1": {"erikson_iron_2000":[{"findingId":"PM3-F1","label":"Erikson et al. (2000)"}]},
    "BRS1-FM1-PM3::PM3-DIT-5": {"fanet_tetrahydrobioterin_2021":[{"findingId":"PM3-F1","label":"Fanet et al. (2021)"}],"fernstrom_lnna_2013":[{"findingId":"PM3-F13","label":"Fernstrom (2013)"}]},
    "BRS1-FM1-PM4::PM4-DIT-1": {"beard_iron_2003":[{"findingId":"PM4-F2","label":"Beard et al. (2003)"}]},
    "BRS1-FM1-PM4::PM4-DIT-4": {"goldstein_catecholamine_2026":[{"findingId":"PM4-F4","label":"Goldstein and Eisenhofer (2026)"}],"vendelboe_dbh_2016":[{"findingId":"PM4-F4","label":"Vendelboe et al. (2016)"}]},
    "BRS1-FM1-PM5::PM5-DIT-5": {"fitzpatrick_aromatic_1999":[{"findingId":"PM5-F2","label":"Fitzpatrick (1999)"}],"fanet_tetrahydrobioterin_2021":[{"findingId":"PM5-F2","label":"Fanet et al. (2021)"}]},
    "BRS1-FM2-PM6::PM6-DIT-1": {"oda_choline_1999":[{"findingId":"PM6-F2","label":"Oda (1999)"}],"ojiakor_choline_transporter_2020":[{"findingId":"PM6-F2","label":"Ojiakor and Rylett (2020)"}]},
    "BRS1-FM2-PM6::PM6-DIT-2": {"bockmann_choline_supplements_2023":[{"findingId":"PM6-F4","label":"Böckmann et al. (2023)"}]},
    "BRS1-FM5-PM12::PM12-DIT-1": {"ulus_uridine_cdp_choline_2006":[{"findingId":"PM12-F6","label":"Ulus et al. (2006)"}],"wurtman_uridine_dha_phospholipids_2006":[{"findingId":"PM12-F6","label":"Wurtman et al. (2006)"}]},
    "BRS2-FM1-PM1::PM1-DIT-2": {"froese_vitamin_2019":[{"findingId":"PM1-F1","label":"Froese et al. (2019)"}]},
    "BRS2-FM1-PM1::PM1-DIT-4": {"froese_vitamin_2019":[{"findingId":"PM1-F1","label":"Froese et al. (2019)"}]},
    "BRS2-FM1-PM2::PM2-DIT-2": {"evans_betaine_2002":[{"findingId":"PM2-F1","label":"Evans et al. (2002)"}],"obeid_metabolic_2013":[{"findingId":"PM2-F1","label":"Obeid (2013)"},{"findingId":"PM2-F2","label":"Obeid (2013)"}],"salvi_choline_2013":[{"findingId":"PM2-F2","label":"Salvi and Gadda (2013)"}]},
    "BRS2-FM1-PM4::PM4-DIT-3": {"finkelstein_homocysteine_1998":[{"findingId":"PM4-F1","label":"Finkelstein (1998)"}]},
    "BRS2-FM3-PM7::PM7-DIT-3": {"bockmann_choline_supplements_2023":[{"findingId":"PM7-F7","label":"Böckmann et al. (2023)"}]},
    "BRS2-FM3-PM7::PM7-DIT-4": {"bockmann_choline_supplements_2023":[{"findingId":"PM7-F7","label":"Böckmann et al. (2023)"}]},
    "BRS3-FM2-PM4::PM4-DIT-3": {"uauy_superoxide_1985":[{"findingId":"PM4-F4","label":"Uauy et al. (1985)"}]},
    "BRS3-FM2-PM4::PM4-DIT-RECOVERY-IRON": {"stangl_iron_enzyme_capacity_1998":[{"findingId":"PM4-F6","label":"Stangl & Kirchgessner (1998)"}]},
    "BRS4-FM1-PM1::PM1-DIT-1": {"vercellino_respiratory_chain_2022":[{"findingId":"PM1-F1","label":"Vercellino and Sazanov (2022)"}]},
    "BRS4-FM1-PM1::PM1-DIT-5": {"vercellino_respiratory_chain_2022":[{"findingId":"PM1-F1","label":"Vercellino and Sazanov (2022)"}]},
    "BRS4-FM1-PM10::PM10-DIT-1": {"banh_coq_2021":[{"findingId":"PM10-F1","label":"Banh et al. (2021)"}]},
    "BRS4-FM1-PM10::PM10-DIT-4": {"wang_coq7_2022":[{"findingId":"PM10-F2","label":"Wang and Hekimi (2022)"}]},
    "BRS4-FM1-PM3::PM3-DIT-1": {"beard_creatine_cns_2010":[{"findingId":"PM3-F1","label":"Béard & Braissant (2010)"}],"dolan_beyond_muscle_2019":[{"findingId":"PM3-F3","label":"Dolan et al. (2019)"}]},
    "BRS5-FM1-PM1::PM1-DIT-4": {"cantorna_vitamin_2019":[{"findingId":"PM1-F5","label":"Cantorna et al. (2019)"}],"li_retinoid_junction_2017":[{"findingId":"PM1-F5","label":"Li et al. (2017)"}]},
  }}
  serving={benefitServing}
  foodId={frontMatter.id}
  publicContributions={{
    "BRS1-FM1-PM3::PM3-DIT-3": "Vitamin B6 provides precursors for PLP, which an enzyme uses to make dopamine from L-DOPA.",
    "BRS4-FM1-PM1::PM1-DIT-3": "Riboflavin supplies a cofactor used by mitochondria as they transfer electrons and release energy from food.",
    "BRS4-FM1-PM1::PM1-DIT-6": "Absorbed dietary phosphate contributes to the phosphate pool. Cells use inorganic phosphate to make ATP, which supplies energy for cellular work.",
    "BRS3-FM2-PM4::PM4-DIT-1": "Selenium supports enzymes that clear hydroperoxides and help protect cells from oxidative damage.",

    'BRS1-FM2-PM6::PM6-DIT-1': 'Choline is a building block for acetylcholine, a brain messenger involved in attention, learning and memory.',
    'BRS2-FM1-PM1::PM1-DIT-2': 'Folate works with vitamin B12 to recycle homocysteine into methionine. This helps keep methylation, a basic process cells use to modify molecules, running.',
    'BRS2-FM1-PM1::PM1-DIT-4': 'Vitamin B12 helps cells recycle homocysteine into methionine, supporting the methylation reactions that cells, including nerve cells, rely on.',
    'BRS3-FM2-PM4::PM4-DIT-3': 'Copper is needed by an antioxidant enzyme that helps protect cells from oxidative damage.',
    'BRS4-FM1-PM1::PM1-DIT-1': 'Iron helps mitochondria turn energy from food into ATP, the form of energy cells use to do their work.',
    'BRS5-FM1-PM1::PM1-DIT-4': 'Vitamin A supports the renewal and maintenance of the cells that form the protective lining of the intestine.',
  }}
  principalRelationshipIds={[
    'BRS1-FM2-PM6::PM6-DIT-1',
    'BRS2-FM1-PM1::PM1-DIT-2',
    'BRS2-FM1-PM1::PM1-DIT-4',
    'BRS3-FM2-PM4::PM4-DIT-3',
    'BRS4-FM1-PM1::PM1-DIT-1',
    'BRS5-FM1-PM1::PM1-DIT-4',
  ]}
  patternContributions={[
    {"pattern": "one-carbon-and-phospholipid-support", "explanation": "A small portion of beef liver brings folate, vitamin B12 and choline together. Folate-rich vegetables and pulses can contribute alongside it across the wider diet.", "qualification": "Liver is a concentrated food for occasional use. See the page’s portion, frequency and pregnancy guidance.", "complementaryWhenCovered": true}
  ]}
/>

## References

[1] Latoch et al. (2024). [Edible offal as a valuable source of nutrients](/docs/papers/BRAIN-Diet-References#latoch_edible_2024). Review of edible offal composition.

[2] <span id="food-source-2" />Crane et al. (2001). [Biochemical functions of coenzyme Q10 in mitochondria](/docs/papers/BRAIN-Diet-References#crane_coq10_2001)

<span id="food-source-3" />

[3] Kulczynski et al. (2019). [Antioxidative and bioactive compounds in meat and animal products](/docs/papers/BRAIN-Diet-References#food_composition_8249db9abe99). Table 7 lists a separate liver creatine value.

<span id="food-source-4" />

[4] USDA (2018). [Raw beef liver, FDC 169451](/docs/papers/BRAIN-Diet-References#usda_beef_liver_raw_169451). SR Legacy composition values per 100 g edible raw food.

<span id="food-source-5" />

[5] USDA (2015). [SR28 beef liver, braised (NDB 13326)](/docs/papers/BRAIN-Diet-References#usda_liver_cooked_sr28). The separate [SR28 pan-fried chicken liver record (NDB 05661)](https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg05.pdf) supplies the chicken comparator. Both sources report values per 100 g of edible cooked food.

<span id="food-source-6" />

[6] EFSA (2024). [Upper intake level for preformed vitamin A and beta-carotene](/docs/papers/BRAIN-Diet-References#efsa_preformed_vitamin_a_2024). See conclusions and section 3.8.1. Compare [NHS vitamin A guidance](/docs/papers/BRAIN-Diet-References#nhs_vitamin_a_2020) for consumption frequency and pregnancy advice.

<span id="food-source-7" />

[7] EFSA (2023). [Copper health-based guidance and exposure from all sources](/docs/papers/BRAIN-Diet-References#efsa_copper_guidance_2023). Habitual intake reference for copper from all sources.

<span id="food-source-8" />

[8] West Suffolk NHS Foundation Trust (2026). [Gout and diet](/docs/papers/BRAIN-Diet-References#wsh_nhs_gout_diet). Undated guidance accessed in 2026. Organ-meat advice applies to gout.

<span id="food-source-9" />

[9] Kaneko et al. (2014). [Purines in common foods](/docs/papers/BRAIN-Diet-References#kaneko_purines_food_2014). Table 4 provides the raw liver values.

<span id="food-source-10" />

[10] NIH Office of Dietary Supplements (2026). [Vitamin B12 health professional fact sheet](/docs/papers/BRAIN-Diet-References#nih_ods_b12_reference). Reference consulted in 2026.

<span id="food-source-11" />

[11] Zhang et al. (2012). [Purine-rich foods and recurrent gout attacks](/docs/papers/BRAIN-Diet-References#zhang_purines_gout_2012). Online publication in 2012.

<span id="food-source-12" />

[12] USDA (2018). [Raw chicken liver, FDC 171060](/docs/papers/BRAIN-Diet-References#usda_chicken_liver_raw_171060). The raw beef comparator uses the separate [USDA beef liver record](#food-source-4).

<span id="food-source-13" />

[13] USDA and NIH Office of Dietary Supplements (2026). [Database for the Purine Content of Foods, release 3.0](/docs/papers/BRAIN-Diet-References#usda_nih_purine_foods_release3). Tables 1 and 2. The cooked beef liver result is from a separate sample.

<span id="food-source-14" />

[14] USDA Food Safety and Inspection Service (2026). [To what temperature should I cook beef?](/docs/papers/BRAIN-Diet-References#usda_fsis_beef_cooking_temperature). Guidance consulted in 2026. The 71 °C recommendation applies to organ meats.

<span id="food-source-15" />

[15] Mattila and Kumpulainen (2001). [Coenzymes Q9 and Q10: Contents in Foods and Dietary Intake](/docs/papers/BRAIN-Diet-References#mattila_coq_foods_2001). Fresh beef liver result.

<span id="food-source-16" />

[16] Harris et al. (1997). [Creatine in meat and offal](/docs/papers/BRAIN-Diet-References#harris_creatine_meat_offal_1997). Uncooked ox liver result. The separate review in [reference 3](#food-source-3), Table 7, lists 16 mg per 100 g for beef liver. The table uses the Harris measurement alone.
