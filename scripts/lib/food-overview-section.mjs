export const LEGACY_FOOD_OVERVIEW = /^##[ \t]+Overview[ \t]*$/m
export const INTEGRATED_FOOD_OVERVIEW = /^<FoodOverview\b[^>\n]*>[ \t]*$/m
export const INTEGRATED_FOOD_OVERVIEW_END = /^<\/FoodOverview>[ \t]*$/m

export function foodOverviewHeading(content) {
  return INTEGRATED_FOOD_OVERVIEW.test(content) ? INTEGRATED_FOOD_OVERVIEW : LEGACY_FOOD_OVERVIEW
}
