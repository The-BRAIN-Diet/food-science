const recipeFields = ['recipe_ingredients', 'servings', 'recipe_nutrition', 'servings_unresolved',
  'nutrition_assumptions', 'nutrition_unresolved', 'nutrition_pending_reason'];

export function recipePresentationKey(details) {
  return JSON.stringify(recipeFields.map(key => details?.[key] ?? null));
}
