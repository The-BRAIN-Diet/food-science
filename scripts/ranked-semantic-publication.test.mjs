import test from 'node:test';
import assert from 'node:assert/strict';
import {selectRankedFoodSources, isRankEligibleObservation} from '../src/data/rankedFoodSources.mjs';
import {semanticPublication, compareSemanticPublication} from './lib/ranked-semantic-publication.mjs';

function source(id, value, overrides = {}) {
  const file = 'docs/foods/' + id + '.md';
  return {id, food_id:id, food_record:file, substance_id:'iron', observations:[{
    record:file+'#iron', value, unit:'mg', basis:'per 100 g edible portion',
    verified:true, rank_eligible:true, comparison_group:'edible::raw', source_url:'https://example.org/study',
    source_note:'Measured iron in raw material.', ...overrides,
  }]};
}

function project(sources, holds = [], resolveReference = (_, reference) => reference) {
  const result = selectRankedFoodSources(sources);
  const target = {...result, target_id:'PM1|iron',
    selected:result.selected.map(row=>({...row,source:{food_record:sources.find(s=>s.id===row.source_id).food_record}})),
    eligibleCompetitors:sources.flatMap(s=>s.observations.filter(o=>isRankEligibleObservation(s,o))
      .map(observation=>({file:s.food_record,observation}))),
  };
  return semanticPublication({targets:[target],policy:{holds},rankingPolicy:{maximum:10},resolveReference});
}

const baseline = [source('a',100),source('b',50)];

test('unranked enrichment and harmless display changes preserve publication',()=>{
  const edited = structuredClone(baseline);
  edited[0].observations[0].display = '100 mg';
  edited[0].observations.push({...edited[0].observations[0],record:'extra',rank_eligible:false,value:200});
  assert.deepEqual(compareSemanticPublication(project(baseline),project(edited)),
    {policyChanged:false,material:[],diagnostic:[]});
});

test('below-threshold compatible competitors are evaluated and reported diagnostically',()=>{
  assert.deepEqual(compareSemanticPublication(project(baseline),project([...baseline,source('c',1)])),
    {policyChanged:false,material:[],diagnostic:['PM1|iron']});
});

test('amount, supporting evidence, eligibility, comparability and holds require review',()=>{
  for (const change of [{value:70},{source_note:'Different tested material'},{source_url:'https://example.org/other'},
    {rank_eligible:false},{comparison_group:'dry::powder'},{ranking_hold:'Unresolved identity'}]) {
    assert.deepEqual(compareSemanticPublication(project(baseline),project([baseline[0],source('b',50,change)])).material,['PM1|iron']);
  }
  assert.equal(compareSemanticPublication(project(baseline),project(baseline,['hold'])).policyChanged,true);
});

test('new strongest competitor changes ordering and relative power',()=>{
  assert.deepEqual(compareSemanticPublication(project(baseline),project([...baseline,source('c',200)])).material,['PM1|iron']);
});

test('resolved reference content is protected across harmless anchor renumbering',()=>{
  const old = [baseline[0],source('b',50,{source_reference:'#food-source-1'})];
  const next = [baseline[0],source('b',50,{source_reference:'#food-source-2'})];
  const reference = (_, key) => key ? 'Same study and DOI' : undefined;
  assert.deepEqual(compareSemanticPublication(project(old,[],reference),project(next,[],reference)).material,[]);
  assert.deepEqual(compareSemanticPublication(project(old,[],reference),project(next,[],(_,key)=>key?'Different study':undefined)).material,['PM1|iron']);
});
