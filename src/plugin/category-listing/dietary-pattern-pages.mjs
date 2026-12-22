import fs from 'node:fs';
import path from 'node:path';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
import {
  patternDetailPath, patternFoodAnchor, uniqueFoodSummaryInputs, visiblePatternContributions,
} from '../../utils/dietaryPatternNavigation.mjs';

const parser = unified().use(remarkParse).use(remarkMdx);
const expression = (node, name) =>
  node.attributes.find(attribute => attribute.name === name)?.value?.data?.estree?.body?.[0]?.expression;
const keyOf = property => property.key?.name ?? property.key?.value;
const properties = node => Object.fromEntries((node?.properties ?? []).map(property => [keyOf(property), property.value]));
const arrayValues = node => (node?.elements ?? []).map(element => element?.value);
const literalValue = value => value?.type === 'Literal' ? value.value : undefined;

function representedSystems(node, relationships, servingObservations) {
  if (node.name !== 'BiologicalContributions' || !expression(node, 'serving')) return new Set();
  const ids = [
    ...arrayValues(expression(node, 'principalRelationshipIds')),
    ...arrayValues(expression(node, 'additionalRelationshipIds')),
  ];
  const byId = new Map(relationships.map(row => [row.id, row]));
  const selected = uniqueFoodSummaryInputs(ids.map(id => byId.get(id)).filter(Boolean));
  const summary = expression(node, 'summaryBenefits');
  const publicCopy = properties(expression(node, 'publicContributions'));
  const layCopy = properties(summary);
  const hasCopy = node => Boolean(node && (node.type !== 'Literal' || node.value));
  return new Set(selected.filter(row => summary
    ? hasCopy(layCopy[row.id]) || Object.hasOwn(servingObservations, row.input) && hasCopy(publicCopy[row.id])
    : hasCopy(publicCopy[row.id])).map(row => row.brs.replace(/^BRS-?/, 'BRS')));
}

export function projectPatternFoodLinks(root, docs) {
  const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const blueprint = read('static/explore/food-wheel/two-ring/constituent-patterns.json');
  const byPattern = new Map(blueprint.map(pattern => [pattern.id, {pattern, foods: new Map()}]));
  const scopes = Object.fromEntries([1, 2, 3, 4, 5, 6, '-x'].map(system =>
    [system, read(`src/data/brs${system}InputMapping.generated.json`)]));
  for (const doc of docs) {
    const source = doc.source?.replace(/^@site\//, '');
    const foodId = doc.frontMatter?.id;
    if (!source?.startsWith('docs/foods/') || !foodId || doc.frontMatter.food_page_layout !== 'integrated') continue;
    const raw = fs.readFileSync(path.join(root, source), 'utf8');
    if (!raw.includes('patternContributions') && !raw.includes('<FoodPatternSummary')) continue;
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    const {children} = parser.parse(body);
    const relationships = foodDietaryRelationships(scopes, foodId);
    const declaration = children.flatMap(node => node.data?.estree?.body ?? [])
      .flatMap(node => node.declaration?.declarations ?? [])
      .find(node => node.id?.name === 'benefitServing');
    const servingObservations = properties(properties(declaration?.init).observations);
    for (const node of children) {
      if (node.name !== 'FoodPatternSummary' && node.name !== 'BiologicalContributions') continue;
      const authored = expression(node, node.name === 'FoodPatternSummary' ? 'contributions' : 'patternContributions');
      if (!authored) continue;
      if (authored.type !== 'ArrayExpression') throw new Error(`Expected literal pattern records in ${source}`);
      const contributions = authored.elements.map(element => {
        const record = Object.fromEntries(Object.entries(properties(element)).map(([key, value]) => [key, literalValue(value)]));
        if (!byPattern.has(record.pattern) || typeof record.explanation !== 'string') throw new Error(`Invalid pattern record in ${source}`);
        return record;
      });
      const visible = visiblePatternContributions(contributions,
        representedSystems(node, relationships, servingObservations), id => byPattern.get(id).pattern.connections);
      for (const contribution of visible) byPattern.get(contribution.pattern).foods.set(doc.permalink, {
        name: doc.title,
        href: `${doc.permalink}#${patternFoodAnchor(contribution.pattern)}`,
        explanation: contribution.explanation,
        qualification: contribution.qualification,
        alternativeDhaProvision: contribution.alternativeDhaProvision,
      });
    }
  }
  return [...byPattern.values()].map(({pattern, foods}) => ({
    pattern,
    foods: [...foods.values()].sort((a, b) => a.name.localeCompare(b.name, 'en')),
  }));
}

export async function registerPatternPages(root, docs, {createData, addRoute}) {
  for (const page of projectPatternFoodLinks(root, docs)) {
    const data = await createData(`dietary-pattern-${page.pattern.id}.json`, JSON.stringify(page));
    addRoute({
      path: patternDetailPath(page.pattern.id),
      component: '@site/src/components/DietaryPatternPages/Detail',
      modules: {data},
      exact: true,
    });
  }
}
