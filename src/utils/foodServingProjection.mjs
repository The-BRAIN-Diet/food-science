import {scaleNutrient} from './recipeNutritionCalculate.mjs';
import {efsaAdultReference} from './nutrientReference.mjs';

export const benefitReferenceKeys = {
  Choline: 'choline_mg',
  'Vitamin B9 (folate)': 'folate_ug',
  'Vitamin B12 (cobalamin)': 'vitamin_b12_ug',
  Copper: 'copper_mg',
  Iron: 'iron_mg',
  'Vitamin A': 'vitamin_a_rae_ug',
  Riboflavin: 'vitamin_b2_mg',
  'Vitamin B2': 'vitamin_b2_mg',
  'Vitamin B2 (riboflavin)': 'vitamin_b2_mg',
  'Vitamin B5': 'vitamin_b5_mg',
  'Vitamin B5 (pantothenic acid)': 'vitamin_b5_mg',
  Zinc: 'zinc_mg',
  Selenium: 'selenium_ug',
  Magnesium: 'magnesium_mg',
  Potassium: 'potassium_mg',
  Phosphorus: 'phosphorus_mg',
  Manganese: 'manganese_mg',
  'Vitamin B6': 'vitamin_b6_mg',
  'Vitamin C': 'vitamin_c_mg',
  'Vitamin C (ascorbate)': 'vitamin_c_mg',
  'Vitamin E': 'vitamin_e_mg',
};

export const benefitReferences = Object.fromEntries(
  Object.entries(benefitReferenceKeys).map(([name, key]) => {
    const {basis, targets} = efsaAdultReference(key);
    return [name, {basis: basis.toUpperCase(), targets}];
  }),
);

export function foodServingProjection(name, observation, grams) {
  const scaled = scaleNutrient(observation?.value, grams);
  const reference = benefitReferences[name];
  const amounts = scaled.status === 'numeric' && reference
    ? reference.targets.map(target => Math.round(scaled.value / target * 100)).sort((a, b) => a - b) : [];
  const percent = amounts.length ? (amounts[0] === amounts.at(-1) ? amounts[0] : amounts.join('–')) : null;
  return {scaled, basis: reference?.basis, percent};
}
