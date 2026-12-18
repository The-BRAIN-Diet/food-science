import {createHash, randomUUID} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {calculateRecipeNutrition} from '../../utils/recipeNutritionCalculate.mjs';
import {recipePresentationKey} from '../../utils/recipePresentationKey.mjs';

const hash = data => createHash('sha256').update(data).digest('hex');

export function projectRecipePresentation(root, docs, foods) {
  const dir = path.join(root, '.brain-build-cache/presentation');
  const file = path.join(dir, 'recipes.json');
  const version = 1;
  const code = [
    'package-lock.json',
    'src/plugin/category-listing/index.js',
    'src/plugin/category-listing/recipe-presentation-artifact.mjs',
    'src/utils/recipePresentationKey.mjs',
    'src/utils/recipeNutritionCalculate.mjs',
    'src/utils/nutrientDisplay.mjs',
    'src/utils/nutrientReference.mjs',
    'src/data/recipeCompositionSnapshots.mjs',
  ].map(name => hash(fs.readFileSync(path.join(root, name))));
  // Match the existing tag index's food lookup order and fields.
  const composition = foods.map(({title, permalink, frontMatter}) => ({
    title, permalink,
    frontMatter: Object.fromEntries(['id', 'composition_status', 'nutrition_per_100g',
      'nutrition_supplementary_sources', 'tags'].map(key => [key, frontMatter[key]])),
  }));
  const recipes = docs.filter(doc => doc.permalink.includes('/recipes/'));
  const keys = recipes.map(doc => [doc.permalink, recipePresentationKey(doc.frontMatter)]);
  const dependencies = hash(JSON.stringify([version, code, composition, keys]));
  let previous;
  try {
    previous = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }
  if (previous?.version === version && previous.dependencies === dependencies &&
      previous.recipes && previous.content === hash(JSON.stringify(previous.recipes))) {
    console.log('[presentation artifact] recipes reused');
    return previous.recipes;
  }
  const projections = Object.fromEntries(recipes.map((doc, index) => [doc.permalink, {
    key: keys[index][1],
    nutrition: calculateRecipeNutrition(doc.frontMatter, composition),
  }]));
  const content = hash(JSON.stringify(projections));
  fs.mkdirSync(dir, {recursive: true});
  const temp = file + '.' + randomUUID();
  try {
    fs.writeFileSync(temp, JSON.stringify({version, dependencies, content, recipes: projections}));
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, {force: true});
  }
  console.log('[presentation artifact] recipes generated');
  return projections;
}
