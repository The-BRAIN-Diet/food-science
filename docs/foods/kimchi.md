---
id: kimchi
title: Kimchi
food_page_layout: integrated
sidebar_label: Kimchi
description: 'Korean fermented vegetables, with research on microbial profiles, food preparation and short-term metabolic responses.'
tags:
  - Food
  - Kimchi
  - Iron
  - Vitamin B2
  - Vitamin B6
  - Vitamin B9
  - Vitamin K
  - Vegan
  - Vegetarian
list_image: /img/foods/kimchi/kimchi_thumb.webp
nutrition_per_100g:
  fat_g: 0.5
  carbs_g: 2.4
  kcal: 15
  sugar_g: 1.06
  calcium_mg: 33
  potassium_mg: 151
  zinc_mg: 0.22
  selenium_ug: 0.5
  vitamin_e_mg: 0.11
  lutein_zeaxanthin_ug: 49
  vitamin_b3_mg: 1.1
  vitamin_b6_mg: 0.213
  choline_mg: 15.5
  linoleic_g: 0.104
  protein_g: 1.1
  fibre_g: 1.6
  iron_mg: 2.5
  magnesium_mg: 14
  phosphorus_mg: 24
  sodium_mg: 498
  copper_mg: 0.024
  vitamin_a_rae_ug: 5
  beta_carotene_ug: 55
  vitamin_b1_mg: 0.01
  vitamin_b2_mg: 0.21
  folate_ug: 52
  vitamin_k_ug: 43.6
  sat_fat_g: 0.067
nutrition_source:
  database: USDA FoodData Central
  food_name: 'Cabbage, kimchi'
  fdc_id: 170392
  retrieval_method: SR Legacy bulk (April 2018)
  basis: per 100 g edible portion
  last_checked: '2026-08-15'
main_image: /img/foods/kimchi/kimchi_medium.webp
legacy_list_image: /img/foods/kimchi/kimchi_thumb.webp
legacy_main_image: /img/foods/kimchi/kimchi_medium.webp
nutrition_supplementary_sources:
  - key: vitamin_k2_qual
    label: Vitamin K2
    status: Present — quantity not established
    amount_display: Present — quantity not established
    source_note: >-
      Kimchi is a documented dietary source of menaquinones (vitamin K2). USDA
      SR Legacy reports phylloquinone (vitamin K1), not K2, so K2 quantity is
      not established here.
    public_display: internal-only
    omit_substance_card: true
    evidence_status: unresolved
substance_relationships:
  - substance: Iron
    relationship: contains
    evidence_status: supported
    evidence_source: USDA FoodData Central SR Legacy, FDC 170392, nutrient 1089
    evidence_material: Cabbage, kimchi
    source_url: https://fdc.nal.usda.gov/food-details/170392/nutrients
    source_reference: '#food-source-5'
    presence_status: presence_and_amount_supported
  - substance: Vitamin B9
    relationship: contains
    evidence_status: supported
    evidence_source: USDA FoodData Central SR Legacy, FDC 170392, nutrient 1190
    evidence_material: Cabbage, kimchi
    source_url: https://fdc.nal.usda.gov/food-details/170392/nutrients
    source_reference: '#food-source-5'
    presence_status: presence_and_amount_supported
  - substance: Vitamin K2
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: unresolved
    recovery_audit: kimchi|Vitamin K2
    presence_status: identity_or_presence_genuinely_unresolved
    internal_review_reason: >-
      A recent review names K2 in kimchi, while the food-assay source reports
      phylloquinone and does not establish a positive menaquinone result in the
      accessible record. Bacterial isolate production is not evidence for the
      finished food. Conflicting source support requires preparation-specific
      resolution, not an assumption of absence.
substance_review_candidates:
  - Vitamin K2
---
import {FoodOverview, FoodPageLeadSections, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety, FoodBenefitSummarySlot, BiologicalContributions, FoodNutrition} from '@site/src/components/FoodPagePresentation';
import kimchiEvidence from '@site/src/data/foodPresentation/kimchi';

<FoodOverview hasScience>

Kimchi is a vibrant Korean fermented vegetable dish that illustrates how the biological characteristics of a food can extend beyond its original ingredients. Fermentation gives kimchi its tang as microbes use some of the vegetables’ sugars to produce compounds such as lactic and acetic acids [[1]](#food-source-1). The vegetables still supply fibre, so kimchi brings both plant fibre and fermentation products to a meal.

</FoodOverview>

<span id="overview-continued" />

<span id="serving-and-preparation" />

export const benefitServing = {grams: 30, preparation: 'chilled cabbage kimchi'}

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Fermentation changes the mix.** Young and more mature cabbage kimchi can differ in their balance of sugars, organic acids and mannitol. Mannitol is a sugar alcohol that can form during fermentation [[1]](#food-source-1).
- **Plant fibre stays in the vegetables.** Kimchi is eaten with the cabbage, so the dish supplies plant fibre alongside compounds formed during fermentation [[1]](#food-source-1) [[5]](#food-source-5).

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** About {benefitServing.grams} g of cabbage kimchi is a small portion. Compare sodium on labels if you eat it regularly.
- **Sodium.** That serving provides about {Math.round(frontMatter.nutrition_per_100g.sodium_mg * benefitServing.grams / 100)} mg of sodium in the USDA cabbage-kimchi reference. Sodium varies by product.
- **Ingredients.** If you avoid fish or shellfish, check the label for fish sauce or fermented seafood. The formulation studied by Jung et al. included fermented seafood [[1]](#food-source-1).

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>


<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Serving suggestions

- Add chilled kimchi to a grain bowl or serve it with a [savoury greens and egg breakfast skillet](/docs/recipes/breakfast/savoury-greens-egg-breakfast-skillet/). Add it after cooking to keep its crunch and limit heat exposure for any live cultures.

</section>

<FoodBenefitSummarySlot />

## Recipes

<FoodRecipes tag="Kimchi" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  rows={kimchiEvidence}
  studyDetailsInEvidence
  studyTopics={{
    'immune-mixed': 'Immune signalling in a mixed fermented-food diet',
    'whole-ecology': 'Fresh and fermented kimchi and gut microbes',
    'fasting-dose': 'Kimchi intake and fasting blood glucose',
  }}
  studySummaries={{
    'immune-mixed': 'Immune signals help regulate inflammation. Research on a mixed fermented-food diet leaves kimchi’s individual contribution unknown.',
    'whole-ecology': 'Researchers compared gut microbial profiles after eating fresh or fermented kimchi. Whether differences in those profiles translate into improved gut function remains unresolved.',
    'fasting-dose': 'Fasting glucose reflects how the body manages blood sugar between meals. The effect of a customary serving of kimchi remains unestablished.',
  }}
  foodId={frontMatter.id}
  patternContributions={[
    {
      "pattern": "fermented-foods--provisional",
      "explanation": "Kimchi complements other fermented foods by adding fermentation-derived compounds and, depending on processing and storage, live microbes.",
      "qualification": "Pattern evidence is provisional. The best combination and frequency remain unestablished."
    },
    {
      "pattern": "plant-diversity",
      "explanation": "Kimchi provides fibre from cabbage and other vegetables in fermented form, complementing the different fibres in pulses, grains and fresh produce."
    }
  ]}
  pmStudies={{
    'BRS2-FM1-PM1::PM1-DIT-2': {froese_vitamin_2019: [{findingId: 'PM1-F1', label: 'Froese et al. (2019)'}]},
    'BRS4-FM1-PM1::PM1-DIT-1': {vercellino_respiratory_chain_2022: [{findingId: 'PM1-F1', label: 'Vercellino and Sazanov (2022)'}]},
  }}
>
  <p>The whole-kimchi studies have yet to establish an effective serving or frequency <a href="#food-source-2">[2]</a> <a href="#food-source-3">[3]</a>.</p>
</BiologicalContributions>

## References

<span id="food-source-1" />

[1] Jung et al. (2011). [Metagenomic analysis of kimchi, a traditional Korean fermented food](/docs/papers/BRAIN-Diet-References#jung_metagenomic_kimchi_2011). Followed microbial and metabolite changes during fermentation of a cabbage kimchi preparation containing fermented seafood.

<span id="food-source-2" />

[2] Han et al. (2015). [Contrasting effects of fresh and fermented kimchi consumption on gut microbiota composition and gene expression related to metabolic syndrome in obese Korean women](/docs/papers/BRAIN-Diet-References#han_fresh_fermented_kimchi_2015). Compared stool microbial profiles and blood gene expression after eight weeks of fresh or fermented whole kimchi.

<span id="food-source-3" />

[3] Choi et al. (2013). [Kimchi, a fermented vegetable, improves serum lipid profiles in healthy young adults: randomized clinical trial](/docs/papers/BRAIN-Diet-References#choi_kimchi_lipids_2013). Compared 15 and 210 g/day for seven days and found a larger fasting-glucose decrease in the higher-intake group.

<span id="food-source-4" />

[4] Wastyk et al. (2021). [Gut-microbiota-targeted diets modulate human immune status](/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021). In a mixed fermented-food pattern, gut microbial diversity increased. The primary cytokine outcome was null and selected exploratory markers changed. The study did not isolate kimchi.

<span id="food-source-5" />

[5] USDA (2018). [Cabbage, kimchi, FDC 170392](/docs/papers/BRAIN-Diet-References#usda_kimchi_170392). SR Legacy composition for the edible food, including iron and folate DFE.
