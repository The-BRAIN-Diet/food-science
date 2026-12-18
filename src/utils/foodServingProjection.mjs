import {scaleNutrient} from './recipeNutritionCalculate.mjs';

// Adult references used in the existing EFSA dietary adequacy review.
export const benefitReferences = {
  Choline: {basis: 'AI', targets: [400]},
  'Vitamin B9 (folate)': {basis: 'PRI', targets: [330]},
  'Vitamin B12 (cobalamin)': {basis: 'AI', targets: [4]},
  Copper: {basis: 'AI', targets: [1.3, 1.6]},
  Iron: {basis: 'PRI', targets: [11, 16]},
  'Vitamin A': {basis: 'PRI', targets: [650, 750]},
  'Vitamin B2': {basis: 'PRI', targets: [1.6]},
  'Vitamin B2 (riboflavin)': {basis: 'PRI', targets: [1.6]},
  // Use the highest adult PRI as a conservative comparison across phytate intakes.
  Zinc: {basis: 'PRI', targets: [16.3]},
  Selenium: {basis: 'AI', targets: [70]},
  Magnesium: {basis: 'AI', targets: [300, 350]},
  Manganese: {basis: 'AI', targets: [3]},
  'Vitamin B6': {basis: 'PRI', targets: [1.6, 1.7]},
  'Vitamin C': {basis: 'PRI', targets: [95, 110]},
  'Vitamin E': {basis: 'AI', targets: [11, 13]},
};

export function foodServingProjection(name, observation, grams) {
  const scaled = scaleNutrient(observation?.value, grams);
  const reference = benefitReferences[name];
  const amounts = scaled.status === 'numeric' && reference
    ? reference.targets.map(target => Math.round(scaled.value / target * 100)).sort((a, b) => a - b) : [];
  const percent = amounts.length ? (amounts[0] === amounts.at(-1) ? amounts[0] : amounts.join('–')) : null;
  return {scaled, basis: reference?.basis, percent};
}
