import {foodServingAssessment, foodServingProjection} from '../../utils/foodServingProjection.mjs';
import {pmDietaryInputAnchor} from '../../utils/pmInputAnchor.mjs';

export const systemLabels = {
  '1':'Neurotransmitter support', '2':'Methylation support', '3':'Oxidative stress support',
  '4':'Cellular energy', '5':'Gut barrier support', '6':'Metabolic regulation',
  ecs:'Endocannabinoid support', hormones:'Hormone signalling',
};

export function pmInputDestination(row) {
  return row.pm_page + '/#' + pmDietaryInputAnchor(row.id.split('::')[1]);
}

export function systemFor(row) {
  return row.brs === 'BRS-X' ? row.pm_page.split('/')[4] : row.brs.slice(3);
}

export function groupFoodSubstances(relationships, serving = {observations: {}}, presentation = {}) {
  const groups = new Map();
  for (const row of relationships) {
    const key = row.substance_page || row.input;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return [...groups].map(([key, rows]) => {
    const id = key.split('/').filter(Boolean).at(-1);
    const copy = presentation[id];
    const input = rows.find(row => serving.observations[row.input])?.input ?? rows[0].input;
    const observation = serving.observations[input];
    const {percentages} = foodServingAssessment(input, observation, serving.grams);
    const {percent,basis,scaled} = foodServingProjection(input, observation, serving.grams);
    const low = percentages.length ? Math.min(...percentages) : null;
    const band = low === null ? copy?.separateBasis ? 'approved' : 'unquantified'
      : low >= 10 ? 'major' : low >= 5 ? 'extended' : 'below';
    return {id, label: copy?.name || input, rows, copy, percent, basis, band, percentages, scaled,
      principal: Boolean(copy && (band === 'major' || band === 'approved'))};
  });
}
