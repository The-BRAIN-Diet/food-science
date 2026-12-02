import {readFileSync, writeFileSync} from 'node:fs';

const matrix = new URL('../review/dietary-pattern-recognition/constituent-pattern-table.md', import.meta.url);
const output = new URL('../static/explore/food-wheel/two-ring/constituent-patterns.json', import.meta.url);
const relevance = {'●': 'principal', '○': 'wider'};
// Use canonical wheel IDs for pattern resources. Limit foods where membership
// defines the pattern. Existing wheel evidence supplies the actual connections.
const targets = {
  'protein-diversity': {substances: 'indispensable-amino-acids tryptophan phenylalanine methionine tyrosine glycine serine'},
  'marine-foods': {
    substances: 'epa-eicosapentaenoic-acid dha-docosahexaenoic-acid indispensable-amino-acids vitamin-b12 choline iron copper vitamin-b2',
    foods: 'anchovies clams cockles cod herring lumpfish-roe mackerel mussels oysters salmon salmon-roe sardines shrimp trout-roe tuna',
  },
  'plant-diversity': {
    substances: 'resistant-starch pectin inulin arabinan fructo-galacto-oligosaccharides oligofructose indispensable-amino-acids vitamin-b9 betaine vitamin-c vitamin-b2 iron magnesium zinc',
    foods: 'almonds amaranth apples asparagus bananas beetroot bell-peppers black-beans broccoli broccoli-sprouts brussels-sprouts carrots cashews cauliflower chia-seeds chickpeas dandelion-greens edamame flax-seeds grapes kale kidney-beans lemon lentils lupins mankai oranges parsley peanuts pears peas pistachios pomegranates potatoes pumpkin-seeds quinoa romaine-lettuce sesame-seeds soy spinach strawberries sunflower-seeds sweet-potatoes swiss-chard tahini tempeh tofu walnuts wheat-germ',
  },
  'one-carbon-and-phospholipid-support': {substances: 'vitamin-b9 vitamin-b12 vitamin-b2 vitamin-b6 methionine betaine choline phosphatidylcholine'},
  'antioxidant-network-support': {substances: 'vitamin-c vitamin-e glycine glutamate cysteine selenium manganese'},
  'mitochondrial-nutrient-complementarity': {substances: 'vitamin-b2 nicotinic-acid iron copper manganese magnesium vitamin-e creatine l-carnitine coq10 arginine glycine methionine'},
  'polyphenol-rich-foods': {
    substances: 'ellagitannins epicatechin anthocyanins chlorogenic-acids',
    compositionTargets: [
      {food: 'blueberries', foodName: 'Blueberries', substance: 'anthocyanins', substanceName: 'Anthocyanins', source: '/docs/foods/blueberries'},
      {food: 'coffee', foodName: 'Coffee', substance: 'chlorogenic-acids', substanceName: 'Chlorogenic acids', source: '/docs/foods/coffee'},
    ],
  },
  'fermented-foods--provisional': {
    substances: 'acetic-acid',
    foods: 'cheddar-cheese miso parmesan-cheese sauerkraut sourdough-bread tempeh vinegar vinegar-pickles',
  },
};
const rows = readFileSync(matrix, 'utf8').split('\n');
const systems = rows.find(row => row.startsWith('| Constituent dietary pattern')).split('|').slice(3, -1).map(cell => cell.trim());

const patterns = rows.filter(row => row.startsWith('| **[')).map(row => {
  const [, label, foods, ...symbols] = row.split('|').slice(0, -1).map(cell => cell.trim());
  const [, name, id, substances] = label.match(/^\*\*\[([^\]]+)\]\([^#]+#\d+-([a-z0-9-]+)\)\*\* · (.+)$/) ?? [];
  if (!name || symbols.length !== systems.length || symbols.some(symbol => !Object.hasOwn(relevance, symbol) && symbol !== '—')) {
    throw new Error('Invalid constituent dietary pattern row: ' + row);
  }
  const target = targets[id];
  if (!target) throw new Error("Missing wheel targets for " + id);
  return {
    id, name, substances, foods,
    targetSubstances: target.substances.split(" "),
    ...(target.foods && {targetFoods: target.foods.split(" ")}),
    ...(target.compositionTargets && {compositionTargets: target.compositionTargets}),
    connections: systems.flatMap((brs, index) => relevance[symbols[index]] ? [{brs, relevance: relevance[symbols[index]]}] : []),
  };
});

if (systems.join() !== 'BRS1,BRS2,BRS3,BRS4,BRS5,BRS6' || new Set(patterns.map(pattern => pattern.id)).size !== 8 || patterns.length !== 8) {
  throw new Error('Expected eight distinct patterns and six BRS columns');
}
const json = JSON.stringify(patterns, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== json) throw new Error('Constituent wheel data differs from the Blueprint matrix');
} else {
  writeFileSync(output, json);
}
