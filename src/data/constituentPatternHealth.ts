import {patternDetailPath} from '../utils/dietaryPatternNavigation.mjs';
import blueprint from '../../static/explore/food-wheel/two-ring/constituent-patterns.json';

export type PatternContribution = {
  pattern: string;
  explanation: string;
  qualification?: string;
  sourceReferences?: readonly number[];
  complementaryWhenCovered?: boolean;
  alternativeDhaProvision?: boolean;
};

export function constituentPattern(id: PatternContribution['pattern']) {
  const entry = blueprint.find(pattern => pattern.id === id);
  if (!entry) throw new Error(`Unknown constituent dietary pattern: ${id}`);
  return {
    name: entry.name,
    connections: entry.connections,
    href: patternDetailPath(entry.id),
  };
}
