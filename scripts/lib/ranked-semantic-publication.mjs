import {createHash} from 'node:crypto';

export const SEMANTIC_PUBLICATION_VERSION = 1;

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.keys(value).sort()
    .filter(key => value[key] !== undefined)
    .map(key => [key, stable(value[key])]));
}

function digest(value) {
  return createHash('sha256').update(JSON.stringify(stable(value))).digest('hex');
}

function semanticObservation(observation, file, resolveReference) {
  const {display, source_reference: reference, nutrition_source: panel, ...measure} = observation;
  const nutritionSource = panel && Object.fromEntries(
    Object.entries(panel).filter(([key]) => !['last_checked', 'provenance_records', 'source_reference'].includes(key)),
  );
  return {
    ...measure,
    nutrition_source: nutritionSource,
    panel_reference: resolveReference(file, panel?.source_reference),
    reference: resolveReference(file, reference),
  };
}

export function semanticPublication({targets, policy, rankingPolicy, resolveReference}) {
  const protectedTargets = {}, competitors = {};
  for (const target of targets) {
    const {target_id: id, selected, eligibleCompetitors, comparisons, excluded} = target;
    competitors[id] = digest(eligibleCompetitors.map(({file, observation}) =>
      semanticObservation(observation, file, resolveReference)).map(digest).sort());

    const conflicts = excluded.filter(item =>
      /Conflicting comparable observations|Multiple incompatible qualifying pools/.test(item.reason));
    const pools = comparisons.filter(pool => pool.ranked > 0).map(pool => pool.key).sort();
    if (!selected.length && !conflicts.length && !pools.length) continue;
    protectedTargets[id] = digest({
      pools,
      conflicts: conflicts.map(digest).sort(),
      selected: selected.map(({source, observation, ...row}) => {
        const {food_title, food_page, ...scientificSource} = source;
        return {...row, source: scientificSource,
          observation: semanticObservation(observation, source.food_record, resolveReference)};
      }),
    });
  }
  return {
    version: SEMANTIC_PUBLICATION_VERSION,
    policy: digest({policy, rankingPolicy}),
    targets: protectedTargets,
    competitors,
  };
}

export function compareSemanticPublication(approved, candidate) {
  if (approved?.version !== SEMANTIC_PUBLICATION_VERSION || candidate.version !== approved.version) {
    throw new Error('Missing or unsupported ranked-food semantic publication version');
  }
  const changed = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])]
    .filter(id => a[id] !== b[id]).sort();
  const material = changed(approved.targets, candidate.targets);
  const diagnostic = changed(approved.competitors, candidate.competitors).filter(id => !material.includes(id));
  return {policyChanged: approved.policy !== candidate.policy, material, diagnostic};
}
