---
id: beef-liver-pate
slug: /recipes/lunch/beef-liver-pate
title: Beef liver pâté with caramelised onions and thyme
sidebar_label: Beef liver pâté
description: Smooth beef liver pâté with gently caramelised onions and thyme, served on toasted wholegrain sourdough.
list_image: /img/recipes/beef-liver-pate.webp
tags:
  - Recipe
  - Lunch
  - Liver
  - Onions
  - Garlic
  - Butter
  - Extra Virgin Olive Oil
  - Thyme
  - Lemon
  - Sourdough Bread
servings: 6
recipe_ingredients:
  - display: 300 g beef liver, trimmed
    food_slug: liver
    quantity: 300
    unit: g
    calculation_weight_g: 300
    included_in_default: true
    preparation_state: raw
    composition_basis: USDA FoodData Central 169451
    conversion_source: Recipe-stated trimmed raw weight
  - display: 150 g onion, finely sliced
    food_slug: onions
    quantity: 150
    unit: g
    calculation_weight_g: 150
    included_in_default: true
    preparation_state: raw
    conversion_source: Recipe-stated edible grams
  - display: 2 cloves garlic
    food_slug: garlic
    quantity: 2
    unit: cloves
    calculation_weight_g: 6
    conversion_source: USDA FDC 169230, 3 g per clove
    included_in_default: true
    preparation_state: raw
  - display: 40 g unsalted butter
    food_slug: butter
    quantity: 40
    unit: g
    calculation_weight_g: 40
    included_in_default: true
    conversion_source: Recipe-stated grams
  - display: 1 tbsp extra virgin olive oil
    food_slug: extra-virgin-olive-oil
    quantity: 1
    unit: tbsp
    calculation_weight_g: 13.5
    conversion_source: USDA FDC 171413, 13.5 g per tablespoon
    included_in_default: true
  - display: 50 ml crème fraîche
    food_slug: null
    quantity: 50
    unit: ml
    calculation_weight_g: 50
    conversion_source: Kendall Farms label, 30 g per two US tablespoons, scaled to 50 ml and rounded
    included_in_default: true
    composition_basis: Kendall Farms Crème Fraîche, Sierra Nevada Cheese Company nutrition label
    nutrition_per_100g:
      kcal: 333.333333
      protein_g: 3.33333333
      carbs_g: 3.33333333
      sugar_g: 3.33333333
      fibre_g: 0
      fat_g: 36.6666667
      sat_fat_g: 23.3333333
      sodium_mg: 33.3333333
      vitamin_d_ug: 0
      calcium_mg: 50
      iron_mg: 0
      potassium_mg: 76.6666667
  - display: 1 tsp Dijon mustard
    food_slug: null
    quantity: 1
    unit: tsp
    calculation_weight_g: 5
    conversion_source: Grey Poupon label, 5 g per teaspoon
    included_in_default: true
    composition_basis: Grey Poupon Dijon Mustard, Kraft Heinz 10 oz nutrition label
    nutrition_per_100g:
      kcal: 100
      protein_g: 0
      carbs_g: 0
      sugar_g: 0
      fibre_g: 0
      fat_g: 0
      sat_fat_g: 0
      sodium_mg: 2300
      vitamin_d_ug: 0
      calcium_mg: 0
      iron_mg: 0
      potassium_mg: 0
  - display: 1 tsp fresh thyme leaves
    food_slug: thyme
    composition_ref: thyme-fresh
    quantity: 1
    unit: tsp
    calculation_weight_g: 0.8
    conversion_source: USDA FDC 173470 household measure, 0.8 g per teaspoon
    included_in_default: true
    preparation_state: raw
  - display: 1 tbsp lemon juice
    food_slug: lemon
    composition_ref: lemon-juice-raw
    quantity: 1
    unit: tbsp
    calculation_weight_g: 15.5
    included_in_default: true
    preparation_state: raw
    conversion_source: USDA FDC 167747 household measure, 244 g per cup, scaled to 15 ml
  - display: Salt and freshly ground black pepper, to taste
    food_slug: null
    calculation_weight_g: null
    included_in_default: false
    excluded_reason: Seasoning is added to taste.
  - display: Wholegrain sourdough, to serve
    food_slug: sourdough-bread
    calculation_weight_g: null
    included_in_default: false
    excluded_reason: Bread is a serving accompaniment with no specified weight.
nutrition_reference_profile: efsa-adult
nutrition_key_micronutrients:
  - key: vitamin_a_rae_ug
    reason: EFSA uses retinol equivalents, so this mixed-food RAE estimate is shown without a percentage.
nutrition_assumptions:
  - One serving is one-sixth of the pâté. Ingredient weights are measured before cooking, and the calculation assumes the pan contents are retained. The final cooked weight and nutrient retention were not measured.
  - Crème fraîche and mustard use rounded manufacturer label values. The amount provided by other brands may vary. Unreported nutrients are unknown.
  - Toast, cornichons, salad and seasoning to taste are outside the calculation. Added salt will increase sodium.
recipe_page_layout: integrated
---

import {RecipeOverview} from '@site/src/components/FoodPagePresentation';

import {frontMatter as liver, benefitServing as liverServing} from '@site/docs/foods/liver.md';
import {scaleNutrient} from '@site/src/utils/recipeNutritionCalculate.mjs';

import {efsaAdultComparison} from '@site/src/utils/nutrientReference.mjs';
import {formatPercent} from '@site/src/utils/nutrientDisplay.mjs';

export const liverPerPortion = frontMatter.recipe_ingredients.find(ingredient => ingredient.food_slug === 'liver').calculation_weight_g / frontMatter.servings;
export const liverAmount = key => scaleNutrient(liver.nutrition_per_100g[key], liverPerPortion).value;
export const liverRetinol = scaleNutrient(liverServing.observations['Vitamin A'].value, liverPerPortion).value;

export const liverReference = (key, amount = liverAmount(key)) => {
  const {basis, percentages} = efsaAdultComparison(key, amount);
  return percentages.map(formatPercent).join('–') + ' ' + basis.toUpperCase();
};

<RecipeOverview imageAlt="Beef liver p\u00e2t\u00e9 with caramelised onions and thyme">

Gently caramelised onions balance the stronger flavour of beef liver in this smooth pâté. Serve it on toasted wholegrain sourdough with cornichons and a lightly dressed green salad.

**Makes:** {frontMatter.servings} portions<br />
**Preparation:** 15 minutes<br />
**Cooking:** 25 minutes<br />
**Chilling:** 2 hours

</RecipeOverview>

## Ingredients

- 300 g beef liver, trimmed
- 150 g onion, finely sliced
- 2 cloves garlic
- 40 g unsalted butter
- 1 tbsp extra virgin olive oil
- 50 ml crème fraîche
- 1 tsp Dijon mustard
- 1 tsp fresh thyme leaves
- 1 tbsp lemon juice
- Salt and freshly ground black pepper, to taste
- Wholegrain sourdough, to serve

<RecipeCalculationDefault details={frontMatter} />

## Method

1. Remove any tough membranes from the liver. Weigh out 300 g of trimmed liver and cut it into small, evenly sized pieces.
2. Heat the olive oil and half the butter in a frying pan. Cook the onions gently for 12–15 minutes until soft and golden.
3. Add the garlic and thyme and cook for another minute.
4. Add the liver and cook over medium heat until the centre of the thickest piece reaches 71 °C on a food thermometer. Use the temperature to judge doneness. [USDA cooking guidance](/docs/foods/liver/#food-source-14)
5. Transfer the contents of the pan to a food processor. Add the remaining butter, crème fraîche, Dijon mustard and lemon juice.
6. Blend until completely smooth, then season to taste.
7. Divide into shallow, covered containers to cool promptly. Refrigerate within two hours of cooking and chill for at least two hours before serving. [Food Standards Agency chilling guidance](https://www.food.gov.uk/safety-hygiene/chilling)

## Serving suggestions & portions

Serve one-sixth of the pâté on toasted wholegrain sourdough, with cornichons and a lightly dressed green salad. Each portion starts with {liverPerPortion} g of trimmed raw beef liver.

## Nutrition

One portion is one-sixth of the pâté. The estimate includes all weighed ingredients before cooking and excludes toast, cornichons, salad and seasoning to taste. Cooking may change the amounts retained.

<RecipeNutrition details={frontMatter} />

For the volume conversions and composition estimates, see the [Kendall Farms crème fraîche label](https://sierranevadacheese.com/products/kendall-farms-7-5oz-creme-fraiche), [Grey Poupon Dijon mustard label](https://www.kraftheinz.com/grey-poupon/products/00054400015034-dijon-mustard) and [USDA thyme household measure](https://www.ars.usda.gov/ARSUserFiles/80400525/Data/SR27/reports/sr27fg02.pdf#page=142).

### Liver-only contribution

These estimates use the [USDA raw beef liver record](/docs/foods/liver/#food-source-4) and describe the liver ingredient before cooking. They exclude the other ingredients and any changes during cooking. Reference percentages use [EFSA adult values](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf). AI means adequate intake and PRI means population reference intake.

| Nutrient | From the liver in one portion | EFSA adult reference |
| --- | ---: | ---: |
| Vitamin B12 | {liverAmount('vitamin_b12_ug').toLocaleString('en-GB', {maximumFractionDigits: 1})} µg | {liverReference('vitamin_b12_ug')} |
| Folate | {Math.round(liverAmount('folate_ug'))} µg | {liverReference('folate_ug')} |
| Choline | {Math.round(liverAmount('choline_mg'))} mg | {liverReference('choline_mg')} |
| Iron | {liverAmount('iron_mg').toFixed(2)} mg | {liverReference('iron_mg')} |
| Vitamin A | {Math.round(liverAmount('vitamin_a_rae_ug')).toLocaleString('en-GB')} µg RAE | {liverReference('vitamin_a_rae_ug', liverRetinol)} from retinol |

## Nutritional Guidance & Safety

- **Frequency.** Enjoy occasionally, at most once a week. Liver is concentrated in preformed vitamin A and copper. Consider other food and supplement sources of vitamin A. [Beef Liver guidance](/docs/foods/liver/#food-guidance-and-safety)
- **Pregnancy.** Avoid liver and liver pâté during pregnancy or when planning pregnancy. [NHS vitamin A guidance](https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-a/)
- **Storage.** Keep refrigerated and eat within 48 hours of cooking, or freeze. [Food Standards Agency chilling guidance](https://www.food.gov.uk/safety-hygiene/chilling)

## Explore the foods and substances

<RecipeFoods details={frontMatter} />
