import {createHash, randomUUID} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {parseExpressionAt, tokenizer} from 'acorn';
import {foodServingProjection} from '../../utils/foodServingProjection.mjs';

const hash = data => createHash('sha256').update(data).digest('hex');
const unsupported = Symbol('unsupported serving expression');

// Resolve the canonical literal serving object without executing MDX code.
// Computed expressions still use the same renderer's calculation.
function literal(node, frontMatter) {
  if (node.type === 'Literal') return node.value;
  if (node.type === 'ArrayExpression') return node.elements.map(element => literal(element, frontMatter));
  if (node.type === 'Identifier' && node.name === 'frontMatter') return frontMatter;
  if (node.type === 'MemberExpression' && !node.computed) {
    const target = literal(node.object, frontMatter);
    return target && Object.hasOwn(target, node.property.name) ? target[node.property.name] : undefined;
  }
  if (node.type === 'ObjectExpression') return Object.fromEntries(node.properties.map(property => {
    if (property.type !== 'Property' || property.computed || property.kind !== 'init') throw unsupported;
    return [property.key.name ?? property.key.value, literal(property.value, frontMatter)];
  }));
  throw unsupported;
}

function servingExpression(body, offset) {
  const expression = body.slice(offset);
  const options = {ecmaVersion: 'latest'};
  let depth = 0;
  for (const token of tokenizer(expression, options)) {
    if (['{', '['].includes(token.type.label)) depth++;
    if (['}', ']'].includes(token.type.label) && --depth === 0) {
      return parseExpressionAt(expression.slice(0, token.end), 0, options);
    }
  }
  throw unsupported;
}

export function projectFoodPresentation(root, docs) {
  const selections = [];
  for (const doc of docs.filter(doc => doc.permalink.includes('/foods/'))) {
    const source = doc.source?.replace(/^@site\//, '');
    if (!source?.startsWith('docs/foods/') || !fs.existsSync(path.join(root, source))) continue;
    const body = fs.readFileSync(path.join(root, source), 'utf8');
    function authored(pattern) {
      const start = pattern.exec(body);
      if (!start) return undefined;
      try {
        return literal(servingExpression(body, start.index + start[0].length), doc.frontMatter);
      } catch (error) {
        if (error !== unsupported && !(error instanceof SyntaxError)) throw error;
        return undefined;
      }
    }
    const serving = authored(/^export const benefitServing\s*=\s*/m);
    const patterns = authored(/\bpatternContributions=\{\s*/);
    const principal = authored(/\bprincipalRelationshipIds=\{\s*/);
    if (serving || patterns || principal) selections.push([doc.permalink, {serving, patterns, principal}]);
  }
  const blueprint = JSON.parse(fs.readFileSync(path.join(root,
    'static/explore/food-wheel/two-ring/constituent-patterns.json'), 'utf8'));
  const patternIndex = Object.fromEntries(blueprint.map(({id, name, connections}) =>
    [id, {name, connections, href: '/dietary-pattern-blueprint#' + id}]));
  const code = ['package-lock.json', 'src/plugin/category-listing/food-presentation-artifact.mjs',
    'src/utils/foodServingProjection.mjs', 'src/utils/usda-vitamin-a-components.mjs',
    'src/utils/nutrientReference.mjs', 'src/utils/recipeNutritionCalculate.mjs'].map(file =>
    hash(fs.readFileSync(path.join(root, file))));
  const dependencies = hash(JSON.stringify([2, code, selections, patternIndex]));
  const dir = path.join(root, '.brain-build-cache/presentation');
  const file = path.join(dir, 'foods.json');
  try {
    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (saved?.dependencies === dependencies && saved.rows && saved.content === hash(JSON.stringify(saved.rows))) {
      console.log('[presentation artifact] food servings reused');
      return saved.rows;
    }
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }
  const rows = {patternIndex, foods: Object.fromEntries(selections.map(([url, selection]) => {
    const {serving, patterns, principal} = selection;
    return [url, {
      grams: serving?.grams,
      patterns,
      principal,
      rows: Object.fromEntries(Object.entries(serving?.observations ?? {}).map(([name, observation]) =>
        [name, {observation, result: foodServingProjection(name, observation, serving.grams)}])),
    }];
  }))};
  fs.mkdirSync(dir, {recursive: true});
  const temp = file + '.' + randomUUID();
  try {
    fs.writeFileSync(temp, JSON.stringify({dependencies, content: hash(JSON.stringify(rows)), rows}));
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, {force: true});
  }
  console.log('[presentation artifact] food servings generated');
  return rows;
}
