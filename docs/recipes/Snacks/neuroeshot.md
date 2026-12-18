---
id: neuroeshot-roe
slug: /recipes/snacks/neuroeshot-roe
title: 'Neuroeshot (Roe, Lemon, Hot Sauce)'
sidebar_label: Neuroeshot
description: >-
  A small savory shot of roe, lemon juice, and fermented hot sauce for
  concentrated omega-3s and choline.
tags:
  - Recipe
  - Snacks
  - Salmon Roe
  - Lemon
  - Fermented Hot Sauce
  - Omega-3 Fatty Acids
list_image: /img/recipes/neuroeshot/neuroeshot_thumb.webp
servings: 1
recipe_ingredients:
  - display: 15 g (1 tbsp) salmon roe
    food_slug: salmon-roe
    quantity: 15
    unit: g
    calculation_weight_g: 15
    included_in_default: true
    preparation_state: salted
    composition_basis: >-
      MEXT Standard Tables of Food Composition in Japan (2023 supplement), food
      10140, chum salmon (Oncorhynchus keta), salted roe (ikura), per 100 g
      edible portion.
    conversion_source: recipe-stated edible grams
    formulation_note: Cured ikura. The calculation uses the Japanese standard for salted chum-salmon ikura.
  - display: 7.5 ml (1½ tsp) lemon juice
    food_slug: null
    quantity: 7.5
    unit: ml
    calculation_weight_g: 7.7
    included_in_default: true
    preparation_state: raw
    composition_ref: lemon-juice-raw
    composition_basis: >-
      USDA SR Legacy FDC 167747 (Lemon juice, raw). The Lemon food page records
      lemon flesh without peel, which is not lemon juice.
    conversion_source: >-
      USDA SR Legacy FDC 167747 food_portion: 1 cup = 244 g, i.e. 1.031 g/ml;
      7.5 ml = 7.7 g.
  - display: 2 ml fermented hot sauce (Tabasco-style)
    food_slug: fermented-hot-sauce
    quantity: 2
    unit: ml
    calculation_weight_g: 2
    included_in_default: true
    composition_basis: >-
      named food-page record (Sauce, ready-to-serve, pepper, TABASCO; FDC
      174528)
    conversion_source: 'estimated density of 1 g/ml; 2 ml approximated as 2 g'
    formulation_note: hot-sauce sodium varies widely by brand
nutrition_unresolved:
  - key: sodium_mg
    reason: >-
      Fermented hot sauce sodium varies by brand, so no sodium total is
      published for this recipe. Roe sodium is the salted chum-salmon ikura
      figure on the salmon roe page.
recipe_page_layout: integrated
---

import {RecipeOverview} from '@site/src/components/FoodPagePresentation';

<RecipeOverview image="/img/recipes/neuroeshot/neuroeshot_medium.webp" imageAlt="Neuroeshot with roe and lemon">

Neuroeshot is a one- or two-mouthful appetiser that makes a small serving of salmon roe feel distinctive rather than dutiful. Chilled roe pearls bring salinity, umami and a delicate pop; bright lemon acidity follows, with a brief fermented-chilli finish.

This recipe uses a small portion of cured salmon roe. The nutrition panel uses salted chum-salmon ikura. No sodium total is published, because the hot sauce varies by brand.

</RecipeOverview>

<RegisteredAnchor as="span" id="ingredients" />

## Ingredients (1 serving)

- 15 g (1 tbsp) **salmon roe**
- 7.5 ml (1 1/2 tsp) **lemon juice**
- 2 ml **fermented hot sauce** (Tabasco-style)

<RecipeCalculationDefault details={frontMatter} />

## Method

1. Add roe to a small shot glass or spoon.
2. Top with lemon juice.
3. Add 2 ml of fermented hot sauce.
4. Serve immediately.

## Nutrition

<RecipeNutrition details={frontMatter} />

## Biological Regulatory Systems — Ingredient Evidence Matrix

Amounts are per ingredient serving. ‘Meaningful’ and ‘minor’ describe nutritional contribution, not a demonstrated BRS effect or statistical significance. Unestablished contributions have insufficient serving-level information; they are not zero or proven biologically insignificant. Sensory action is identified separately. Scroll tables horizontally on narrow screens.

**Ingredients per recipe serving:** 15 g salted salmon roe; 7.5 ml raw lemon juice (7.7 g for calculation); 2 ml fermented hot sauce (Tabasco-style; approximately 2 g for calculation, using an estimated density of 1 g/ml).

<details>
<summary>Meaningful Nutritional Contributions</summary>

| Food | Substance | BRS–PM / research context | Biological role / studied effect | Source evidence | Limitation |
| --- | --- | --- | --- | --- | --- |
| **Salmon roe** | DHA — **300 mg**; meaningful EPA+DHA contribution | [BRS1-FM3-PM7](/docs/biological-targets/brs1/fm3/brs1-fm3-pm7-neuronal-membrane-dha-incorporation) | Neuronal membrane phospholipid constituent. | [MEXT 10140](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7); [Liu 2014: piglets](/docs/papers/BRAIN-Diet-References#liu_higher_2014) | Piglet tracer evidence; roe-specific human incorporation and effects unmeasured. |
| Salmon roe | EPA — **240 mg**; meaningful EPA+DHA contribution | [BRS3-FM3-PM8](/docs/biological-targets/brs3/fm3/brs3-fm3-pm8-eicosanoid-spm-balance) | Substrate for inflammatory and pro-resolving lipid mediators. | [MEXT 10140](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7); [Barden 2014](/docs/papers/BRAIN-Diet-References#barden_short-term_2014) | Mixed omega-3 trial; this serving’s target engagement untested. |
| Salmon roe | B12 — **7.05 µg**; meaningful (294% RDA) | [BRS2-FM1-PM1](/docs/biological-targets/brs2/fm1/brs2-fm1-pm1-folate-b12-dependent-homocysteine-remethylation) — precursor | Methylcobalamin enables homocysteine remethylation. | [MEXT 10140](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7); [Drennan 1994](/docs/papers/BRAIN-Diet-References#drennan_b12_structure_1994); [Froese 2019](/docs/papers/BRAIN-Diet-References#froese_vitamin_2019) | Bacterial structural evidence; extra intake need not increase human enzyme activity. |

</details>

<details>
<summary>Minor or Unestablished Serving Contributions</summary>

| Food | Substance | BRS–PM / research context | Biological role / studied effect | Source evidence | Limitation |
| --- | --- | --- | --- | --- | --- |
| Salmon roe | Phosphatidylcholine — present; amount/relevance unestablished | [BRS1-FM2-PM6](/docs/biological-targets/brs1/fm2/brs1-fm2-pm6-acetylcholine-synthesis-support) — Derived | Membrane structure; Derived choline provision. | [Composition review 2018](/docs/papers/BRAIN-Diet-References#food_composition_61edf925ad9f); [Böckmann 2023](/docs/papers/BRAIN-Diet-References#bockmann_choline_supplements_2023) | Roe quantity/species unknown; no demonstrated increase in brain acetylcholine. |
| Salmon roe | Astaxanthin — present; amount/relevance unestablished | Research context; PM unassigned | Limits lipid peroxidation in experimental cells. | [Yamaguchi 2012](/docs/papers/BRAIN-Diet-References#food_composition_838f60c581a0); [Rizzardi 2022](/docs/papers/BRAIN-Diet-References#rizzardi_astaxanthin_2022) | Algal extract in cells, not roe; serving exposure unknown. |
| Salmon roe | Folate — **15 µg**; minor (3.75% RDA) | [BRS2-FM1-PM1](/docs/biological-targets/brs2/fm1/brs2-fm1-pm1-folate-b12-dependent-homocysteine-remethylation) — Derived | Supplies one-carbon metabolism and the 5-MTHF pathway. | [MEXT 10140](https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7); [Evans 2004](/docs/papers/BRAIN-Diet-References#evans_methionine_domains_2004); [Froese 2019](/docs/papers/BRAIN-Diet-References#froese_vitamin_2019) | Food folate ≠ measured 5-MTHF; increased human flux unproven. |
| **Lemon juice** | Vitamin C — **2.98 mg**; minor (3.31% reference RDA) | [BRS3-FM2-PM6](/docs/biological-targets/brs3/fm2/brs3-fm2-pm6-antioxidant-network-recycling) | Regenerates vitamin E from its radical. | [USDA FDC 167747](https://fdc.nal.usda.gov/food-details/167747/nutrients); [Packer 1979](/docs/papers/BRAIN-Diet-References#packer_direct_1979) | Chemical experiment; serving-level physiological effect unestablished. |
| Lemon juice | Eriocitrin — present; amount/relevance unestablished | Research context; PM unassigned | Potential hepatic lipid and mitochondrial modulation. | [Caristi 2003](/docs/papers/BRAIN-Diet-References#food_composition_9a4748b52289); [Hiramitsu 2014](/docs/papers/BRAIN-Diet-References#hiramitsu_eriocitrin_2014) | Zebrafish/cell evidence; juice dose and human response unknown. |
| Lemon juice | Hesperidin — present; amount/relevance unestablished | Research context; PM unassigned | May modulate microvascular reactivity. | [Caristi 2003](/docs/papers/BRAIN-Diet-References#food_composition_9a4748b52289); [Morand 2011](/docs/papers/BRAIN-Diet-References#morand_hesperidin_2011) | Orange-juice/control-drink trial; lemon serving exposure unknown. |
| **Fermented hot sauce** | Capsaicin — amount unknown; documented sensory action, serving response unquantified | TRPV1 sensory signalling — PM unassigned | TRPV1 activation: heat sensation and possible autonomic responses. | [Henquet 2016](/docs/papers/BRAIN-Diet-References#henquet_functional_2016); [Caterina 1997](/docs/papers/BRAIN-Diet-References#caterina_capsaicin_1997); [Kawakami 2016](/docs/papers/BRAIN-Diet-References#kawakami_capsaicin_2016) | **Capsaicin dose and physiological response magnitude from 2 ml of sauce are unquantified.** |

</details>

**Serving interpretation — this recipe only.** “Meaningful” and “minor” describe nutritional contribution, not PM efficacy or a score. Vitamin comparisons use the site’s adult reference basis: [B12 2.4 µg/day](/docs/papers/BRAIN-Diet-References#nih_ods_b12_reference), [folate 400 µg dietary folate equivalents/day](/docs/papers/BRAIN-Diet-References#nih_ods_folate_reference) and [vitamin C 90 mg/day](/docs/papers/BRAIN-Diet-References#nih_ods_vitc_reference) (adult male value, following the site’s higher-sex-value convention; women’s RDA is 75 mg). Naturally occurring food folate converts 1:1 to dietary folate equivalents. These comparisons concern non-pregnant, non-lactating adults and intake, not the amount absorbed. The roe provides **540 mg EPA+DHA combined**, compared with [EFSA’s adult adequate intake of 250 mg/day](/docs/papers/BRAIN-Diet-References#efsa_fats_drv_2010); this is one combined benchmark, not separate EPA and DHA requirements or a target for brain effects. No universal percentage cutoff is applied. Capsaicin’s sensory action is supported experimentally, but this sauce serving has not been tested for perceived intensity or systemic effects. Unknown quantities remain unestablished, not zero.

Food composition establishes constituent supply, while mechanistic studies explain possible biological roles. Neither alone demonstrates that this completed recipe changes a pathway or produces a clinical benefit.

## Extra Guidance

- The calculation applies to salted chum-salmon roe; another roe preparation must not inherit these nutrient quantities.
- Serve as a one- or two-mouthful appetiser, not as a meal or a supplement-style dose.
- Keep the roe chilled and mix immediately before serving so the pearls retain their texture against the lemon and chilli.
- This composition record does not report total choline. Phosphatidylcholine is reported separately as present in salmon roe.
- Fermented hot sauce is salted, and the salt varies by brand, so the recipe does not publish a sodium total. Roe sodium is the salted ikura figure on the salmon roe page.
- Fermented hot sauce contributes flavour at this quantity. Because products vary and may be pasteurised, this small serving is a flavouring, not a probiotic intervention.

## Brain Health Notes

- **Roe is the nutritional centre of the recipe.** It combines preformed EPA and DHA, documented phosphatidylcholine occurrence, vitamin B12, astaxanthin and high-quality protein at unusually high density for such a small serving.
- **The evidence has clear limits.** EPA, DHA and vitamin B12 in the panel come from the salted chum-salmon ikura table. That table does not report total choline or a phospholipid-class distribution. Astaxanthin is present in salmon roe; its amount in a particular commercial product is not established without product-relevant analysis.
- **Lemon and hot sauce primarily improve flavour and acceptability** at these quantities. No cognitive, treatment or clinical outcome can be inferred from one serving.

## Chilli and sensory neuroscience

Heston Blumenthal’s exploration of chilli and perception in *In Search of Perfection* provides a culinary context: in a [2016 first-person interview](/docs/papers/BRAIN-Diet-References#hilleary_blumenthal_2016), he recalls filming the 2007 chilli episode and discussing how heat felt. Separately, [TRPV1 receptor experiments](/docs/papers/BRAIN-Diet-References#caterina_capsaicin_1997) and [human oral-stimulation research](/docs/papers/BRAIN-Diet-References#kawakami_capsaicin_2016) explain why small capsaicin exposures can produce noticeable sensations. The human study measured blood-oxygenation signals and fingertip temperature, not dopamine or endorphin release. This is not an endorsement of Neuroeshot.

## Explore the foods and substances

<RecipeFoods details={frontMatter} />
