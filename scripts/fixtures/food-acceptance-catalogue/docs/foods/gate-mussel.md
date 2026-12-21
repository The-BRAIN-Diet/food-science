---
id: gate-mussel
title: Mussel Gate Fixture
food_page_layout: integrated
eaa_profile_applicable: false
nutrition_per_100g:
  protein_g: 11.9
  epa_mg: 188
nutrition_source:
  database: USDA FoodData Central
  food_name: Mollusks, mussel, blue, raw
  preparation: raw
  fdc_id: 174216
  basis: per 100 g edible portion
nutrition_supplementary_sources:
  - key: protein_g
    label: Protein
    value: 11.9
    unit: g
    material: Mollusks, mussel, blue, raw
    preparation: raw
    basis: per 100 g edible portion
    source_url: https://fdc.nal.usda.gov/food-details/174216/nutrients
    portions:
      - id: "93959"
        measure: 3 oz
        grams: 85
        preparation: raw
        basis: edible portion
        source_reference: https://fdc.nal.usda.gov/food-details/174216/nutrients
  - key: protein_g
    label: Protein
    value: 23.8
    unit: g
    material: Mollusks, mussel, blue, cooked, moist heat
    preparation: cooked, moist heat
    basis: per 100 g edible portion
    source_url: https://fdc.nal.usda.gov/food-details/174217/nutrients
    portions:
      - id: "93960"
        measure: 3 oz
        grams: 85
        preparation: cooked, moist heat
        basis: edible portion
        source_reference: https://fdc.nal.usda.gov/food-details/174217/nutrients
---
import fixtureStudy from '@site/src/data/foodPresentation/gate-mussel';
import NutritionTable from '@site/src/components/NutritionTable';
import FoodSubstancesFromTable from '@site/src/theme/FoodSubstancesFromTable';
import {foodServingProjection} from '@site/src/utils/foodServingProjection.mjs';
import {FoodOverview,FoodPageLeadSections,FoodKeyNutritionalHighlights,NutritionalGuidanceAndSafety,FoodNutrition,FoodBenefitSummarySlot,BiologicalContributions} from '@site/src/components/FoodPagePresentation';

<FoodOverview>

<p id="oyster-claim">Raw and cooked blue mussels have separate composition records.</p>

</FoodOverview>

export const benefitServing = {grams:85, preparation:'cooked, moist heat', portionSource:{kind:'source-derived',record:'usda-fdc:174217',portionId:'93960'}, observations:{
  Protein: frontMatter.nutrition_supplementary_sources.find(row=>row.key==='protein_g' && row.source_url==='https://fdc.nal.usda.gov/food-details/174217/nutrients' && row.preparation==='cooked, moist heat' && row.basis==='per 100 g edible portion'),
}};

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

<p id="oyster-highlight">Compare only the named preparations. <a id="oyster-citation" href="#food-source-1">[1]</a></p>

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

<p id="oyster-guidance">The cooked portion is 85 g edible weight.</p>

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<FoodBenefitSummarySlot />

## Substances

<p id="mussel-substance">Protein.</p>

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<table><tbody>
<tr id="raw-panel"><th>Raw blue mussel</th><td>{frontMatter.nutrition_per_100g.protein_g} g protein per 100 g edible</td></tr>
<tr id="raw-epa"><th>Raw blue mussel EPA</th><td>{frontMatter.nutrition_per_100g.epa_mg} mg EPA per 100 g edible</td></tr>
<tr id="cooked-panel"><th>Cooked blue mussel</th><td>{benefitServing.observations.Protein.value} g protein per 100 g edible</td></tr>
<tr id="matched-serving"><th>{benefitServing.grams} g cooked blue mussel</th><td>{foodServingProjection('Protein', benefitServing.observations.Protein, benefitServing.grams).scaled.value.toFixed(1)} g protein</td></tr>
</tbody></table>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions foodId={frontMatter.id} serving={benefitServing} rows={fixtureStudy}
 principalRelationshipIds={['BRS3-FM3-PM8::PM8-DIT-1']}
 publicContributions={{'BRS3-FM3-PM8::PM8-DIT-1':'EPA is a substrate for specialised pro-resolving mediators.'}}>
<p id="gate-mussel-detail">The cooked source and raw source are separate observations. <a href="#food-source-1">[1]</a></p>
</BiologicalContributions>

## References

<span id="food-source-1" />

[1] USDA (2018). [Blue mussel, cooked, moist heat](/docs/papers/BRAIN-Diet-References#usda_sr_food_174217). The USDA source identifies cooked blue mussel.
