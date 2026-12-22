export const patternBlueprintPath = '/dietary-pattern-blueprint';

export function patternDetailPath(id) {
  return `${patternBlueprintPath}/${id}/`;
}

export function patternFoodAnchor(id) {
  return `dietary-pattern-${id}`;
}

export function uniqueFoodSummaryInputs(relationships) {
  const seen = new Set();
  return relationships.filter(relationship => {
    const key = relationship.substance_page || relationship.input;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function visiblePatternContributions(contributions, represented, connectionsFor) {
  return contributions.filter(contribution => {
    const principal = connectionsFor(contribution.pattern).filter(entry => entry.relevance === 'principal');
    return contribution.complementaryWhenCovered || !principal.length ||
      principal.some(entry => !represented.has(entry.brs));
  });
}

export function partitionFoodBenefits(servingRows, studyRows, additionalRelationshipIds = []) {
  const additional = new Set(additionalRelationshipIds);
  return {
    principal: [...servingRows.filter(row => !additional.has(row.relationship.id)), ...studyRows],
    overflow: servingRows.filter(row => additional.has(row.relationship.id)),
  };
}
