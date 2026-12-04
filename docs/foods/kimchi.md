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
import {FoodOverview, ServingSuggestion, BiologicalContributions, FoodNutrition} from '@site/src/components/FoodPagePresentation';
import kimchiEvidence from '@site/src/data/foodPresentation/kimchi';

<FoodOverview lead={"Kimchi is a vibrant Korean fermented vegetable dish that illustrates how the biological characteristics of a food can extend beyond its original ingredients. During fermentation, microorganisms transform vegetable sugars into organic acids and other metabolites, changing both the flavour and nutritional characteristics of the food. Alongside its plant fibres, these fermentation-derived compounds and microbial exposures provide different resources with which our intestinal ecosystem can interact."} hasScience>
  <p>As part of a diverse fermented-food pattern, kimchi complements foods such as kefir, yoghurt and sauerkraut, broadening the range of microbial and fermentation-derived exposures in our diet. Human research into fermented-food patterns suggests that these combined dietary exposures can influence gut microbial diversity and aspects of immune regulation.</p>
</FoodOverview>

<ServingSuggestion>
  <p>Serve about 30 g as a side if tolerated. Pair it with lightly seasoned vegetables and whole grains to add fibre to the meal without needing more kimchi. Serve it chilled or add it after cooking to keep its crunch and avoid prolonged heat exposure for any live cultures.</p>
</ServingSuggestion>

## Other Nutritional Highlights

- As cabbage kimchi matured in a fermentation study, free sugars declined and lactate, acetate and mannitol accumulated. Fermentation maturity can therefore change the mix of compounds in a serving [[1]](#food-source-1).

- A 30 g portion contains about 149 mg of sodium in the USDA cabbage-kimchi reference record. Sodium varies by product.

## Food Context

### Sourcing

- Compare sodium across products. If you avoid fish or shellfish, check the ingredient list for fish sauce or fermented seafood. The formulation studied by Jung et al. included fermented seafood [[1]](#food-source-1).

## Recipes

<FoodRecipes tag="Kimchi" />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<BiologicalContributions rows={kimchiEvidence} foodId={frontMatter.id}>
  <p>The whole-kimchi studies have yet to establish an effective serving or frequency <a href="#food-source-2">[2]</a> <a href="#food-source-3">[3]</a>.</p>
</BiologicalContributions>

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

## References

<span id="food-source-1" />

[1] Jung et al. (2011). [Metagenomic analysis of kimchi, a traditional Korean fermented food](/docs/papers/BRAIN-Diet-References#jung_metagenomic_kimchi_2011). Followed microbial and metabolite changes during fermentation of a cabbage kimchi preparation containing fermented seafood.

<span id="food-source-2" />

[2] Han et al. (2015). [Contrasting effects of fresh and fermented kimchi consumption on gut microbiota composition and gene expression related to metabolic syndrome in obese Korean women](/docs/papers/BRAIN-Diet-References#han_fresh_fermented_kimchi_2015). Compared stool microbial profiles and blood gene expression after eight weeks of fresh or fermented whole kimchi.

<span id="food-source-3" />

[3] Choi et al. (2013). [Kimchi, a fermented vegetable, improves serum lipid profiles in healthy young adults: randomized clinical trial](/docs/papers/BRAIN-Diet-References#choi_kimchi_lipids_2013). Compared 15 and 210 g/day for seven days and found a larger fasting-glucose decrease in the higher-intake group.

<span id="food-source-4" />

[4] Wastyk et al. (2021). [Gut-microbiota-targeted diets modulate human immune status](/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021). Studied a mixed fermented-food pattern. The primary cytokine outcome was null and selected exploratory markers changed. The study did not isolate kimchi.
