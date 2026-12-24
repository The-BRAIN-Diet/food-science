import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import matter from 'gray-matter';
import ts from 'typescript';
import {unified} from 'unified';
import remarkParse from 'remark-parse';
import remarkMdx from 'remark-mdx';
import {foodDietaryRelationships} from '../../src/lib/foodDietaryProjection.mjs';
import {uniqueFoodSummaryInputs} from '../../src/utils/dietaryPatternNavigation.mjs';
import {efsaAdultReference} from '../../src/utils/nutrientReference.mjs';
import {benefitReferenceKeys, foodServingAssessment, foodServingReferenceKey} from '../../src/utils/foodServingProjection.mjs';

import {usdaVitaminAReferenceAmount} from '../../src/utils/usda-vitamin-a-components.mjs';

const {rows: usdaHouseholdMeasures, archiveSha256: usdaHouseholdArchiveDigest} = JSON.parse(fs.readFileSync(
  new URL('../data/usda-household-measures.json', import.meta.url), 'utf8',
));

const rootDefault = fileURLToPath(new URL('../..', import.meta.url));
const parser = unified().use(remarkParse).use(remarkMdx);
// Only the 92 frozen A–L pages may omit portion provenance for existing servings.
const frozenPortionPages = new Set(`
  algal-oil almonds amaranth anchovies apples asparagus aubergine avocado avocado-oil bananas
  barley beef beetroot bell-peppers black-beans black-goji black-pepper black-tea blueberries
  brazil-nuts broccoli broccoli-sprouts brussels-sprouts buckwheat butter cabbage cacao-nibs-raw
  cacao-powder capers carrots cashews cauliflower chamomile-tea cheddar-cheese cherries
  chia-seeds chicken chicken-liver chickpeas chicory-root chlorella cilantro cinnamon clams
  cloves cockles cocoa coconut-oil cod coffee cordyceps-mushroom corn crab cranberries cucumber
  dandelion-greens dark-chocolate dark-meat-poultry duck-fat edamame egg-yolks eggs
  extra-virgin-olive-oil fermented-hot-sauce fermented-vegetables flax-seeds
  fortified-plant-milks garlic ghee ginger grapes grass-fed-butter greek-yogurt green-tea heart
  herring jerusalem-artichokes kale kefir kidney kidney-beans kimchi kombucha lamb leeks lemon
  lemon-balm-tea lentils lions-mane-mushroom liver lumpfish-roe lupins
`.trim().split(/\s+/));

const nutrientNames = {
  'Vitamin C (ascorbate)': 'Vitamin C', Riboflavin: 'Vitamin B2', 'Vitamin B2 (riboflavin)': 'Vitamin B2',
  'Vitamin B5 (pantothenic acid)': 'Vitamin B5',
};
const establishedReference = /^(?:Vitamin |Zinc$|Calcium$|Sodium$|Folate$|Riboflavin$|Thiamine$|Niacin$|Pantothenic acid$|Protein$|Indispensable amino-acid supply$)/i;
const distinctive = /kaempferol|eriocitrin|hesperidin|polysaccharides|fructan|malvidin|petunidin|egcg|theanine|gingerol|shogaol|allicin|sulforaphane|glucoraphanin|creatine|carnitine|coenzyme q10|coq10|ubiquinol|ubiquinone|carotenoid|carotene|lutein|zeaxanthin|lycopene|anthocyanin|cyanidin|delphinidin|peonidin|polyphenol|flavanol|flavonol|catechin|quercetin|ellagitannin|resveratrol|genistein|isoflavone|oleocanthal|oleacein|hydroxytyrosol|tyrosol|chlorogenic|phospholipid|phosphatidyl|lecithin/i;
const provisionRows = {
  'beef-creatine-energy-buffering': {substance: 'Creatine', compositionKey: 'creatine_polak_longissimus_24h'},
  'lamb-creatine-provision': {substance: 'Creatine', compositionKey: 'creatine_qual'},
  'heart-creatine-provision': {substance: 'Creatine', compositionKey: 'creatine_harris_1997'},
  'herring-creatine-provision': {substance: 'Creatine', compositionKey: 'creatine_hughes_atlantic_flesh'},
  'chicken-creatine-provision': {substance: 'Creatine', compositionKey: 'creatine_raw_minced_leg_processes_2025'},
};
const evidenceCompanion = {
  'broccoli-sprouts-sulforaphane-airway': 'Sulforaphane',
  'broccoli-mustard-sulforaphane': 'Sulforaphane',
};
const preparationClass = text => {
  const value = (text ?? '').toLowerCase();
  if (/before (?:cooking|milling)|\b(?:uncooked|unprepared|raw)\b/.test(value)) return 'uncooked';
  if (/boiled|braised|cooked|steamed|roasted|fried/.test(value)) return 'cooked';
  if (/dried|weighed dry|\bdry\b/.test(value)) return 'dry';
  return undefined;
};

export const dispositionReasons = {
  'selected-additional': ['Advanced nutritional contributions', 'Authored qualifying nutrient contribution beyond the six-row principal matrix.'],
  'amino-acid-provision-review': ['Advanced', 'Verify meaningful serving-level protein provision and explain any decision to omit the mapped indispensable amino-acid class.'],
  'selected-nutrient': ['Principal', 'Existing authored nutrient selection under the serving or verified provision route.'],
  'selected-study': ['Principal', 'Existing scoped study or composition-linked biological explanation, with an empty serving cell.'],
  'study-detail': ['Advanced', 'The authored finding remains in Explore the Evidence at its stated evidence status.'],
  'same-substance': ['Advanced', 'A principal row already explains this substance or the tested preparation. The additional mechanism remains accessible.'],
  'below-five': ['Composition only', 'The comparable serving supplies less than 5% of the applicable EFSA reference.'],
  'below-ten': ['Advanced', 'The comparable serving supplies at least 5% and less than 10% of the applicable EFSA reference.'],
  'threshold-review': ['Advanced', 'The comparable serving reaches 10%. Review distinctiveness and prioritisation before changing the main table.'],
  'assay-or-serving-gap': ['Advanced', 'The available record lacks a verified, preparation-matched observation and serving for a reference comparison.'],
  'reference-context': ['Advanced', 'A reference route applies, but this audit lacks the reference context needed for a comparable percentage.'],
  'ranked-routine-advanced': ['Advanced', 'Approved ranked provision adds no distinct food-specific explanation at this serving. Retain the technical mechanisms.'],
  'ranked-bioactive-review': ['Advanced', 'The approved ranking includes the food. Review the dose, specific evidence and relevance before promoting a food-level claim.'],
  'specific-bioactive-evidence': ['Advanced', 'Distinctive bioactive to review. Verify form, serving or studied preparation and endpoint before promotion.'],
  'composition-no-pm': ['Composition only', 'Canonical food composition documents the substance. This page has no verified food–PM relationship or assessed food finding for it.'],
  'distinctive-evidence-gap': ['Composition only', 'A distinctive constituent is flagged for review. Its food-specific evidence record is incomplete.'],
  'composition-quantity-gap': ['Composition only', 'Canonical records identify a constituent or precursor. A comparable food quantity is missing or still under review, and no scoped food outcome is established.'],
  'other-evidence': ['Advanced', 'Keep the substance relationship accessible. Current evidence does not establish a distinctive contribution at the stated serving.'],
};

function property(object, name) {
  return object?.properties?.find(p => !p.computed && (p.key?.name ?? p.key?.value) === name)?.value;
}

function importedStudyRecords(root, nodes, localName) {
  const declaration = nodes.find(node => node.type === 'ImportDeclaration' &&
    node.specifiers.some(specifier => specifier.type === 'ImportDefaultSpecifier' && specifier.local.name === localName));
  const moduleName = declaration?.source.value;
  if (!/^@site\/src\/data\/foodPresentation\/[a-z-]+$/.test(moduleName ?? '')) return undefined;
  const filename = path.join(root, moduleName.slice('@site/'.length) + '.tsx');
  if (!fs.existsSync(filename)) return undefined;
  const source = ts.createSourceFile(filename, fs.readFileSync(filename, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declarations = source.statements.filter(ts.isVariableStatement)
    .flatMap(statement => [...statement.declarationList.declarations]);
  const initOf = name => declarations.find(item => item.name.getText(source) === name)?.initializer;
  const exported = source.statements.find(ts.isExportAssignment)?.expression;
  let overlay = [];
  let array = exported && ts.isIdentifier(exported) ? initOf(exported.text) : exported;
  if (array && ts.isCallExpression(array) && ts.isPropertyAccessExpression(array.expression) &&
      array.expression.name.text === 'map' && ts.isIdentifier(array.expression.expression)) {
    const mapper = array.arguments[0];
    const body = mapper && ts.isArrowFunction(mapper) && ts.isParenthesizedExpression(mapper.body)
      ? mapper.body.expression : undefined;
    if (!body || !ts.isObjectLiteralExpression(body) || mapper.parameters.length !== 1 ||
        !body.properties.some(prop => ts.isSpreadAssignment(prop) &&
          prop.expression.getText(source) === mapper.parameters[0].name.getText(source)) ||
        body.properties.some(prop => prop.name?.getText(source) === 'id') ||
        body.properties.filter(ts.isSpreadAssignment).length !== 1) return undefined;
    overlay = body.properties.filter(ts.isPropertyAssignment);
    if (overlay.some(prop => ['url','reference'].includes(prop.name?.getText(source)) &&
        !(ts.isStringLiteral(prop.initializer) || /^\d+$/.test(prop.initializer.getText(source))))) return undefined;
    array = initOf(array.expression.expression.text);
  }
  if (array && ts.isAsExpression(array)) array = array.expression;
  if (!array || !ts.isArrayLiteralExpression(array)) return undefined;
  return array.elements.map(row => {
    if (!ts.isObjectLiteralExpression(row) || row.properties.some(ts.isSpreadAssignment)) return {};
    const field = name => [...row.properties,...overlay].filter(prop=>ts.isPropertyAssignment(prop) &&
      (prop.name.text ?? prop.name.getText(source))===name).at(-1)?.initializer;
    const id = field('id'), url = field('url'), ref = field('reference');
    if ((url && !ts.isStringLiteral(url)) || (ref && !ts.isNumericLiteral(ref))) return {};
    return {id:id && ts.isStringLiteral(id) ? id.text : undefined,
      links:[url?.text,ref ? '#food-source-'+ref.text : null].filter(Boolean)};
  });
}

function readPage(raw, root) {
  const {data, content} = matter(raw);
  const children = parser.parse(content).children;
  const block = children.find(node => node.name === 'BiologicalContributions');
  const attr = name => block?.attributes?.find(a => a.name === name)?.value?.data?.estree?.body?.[0]?.expression;
  const selectedNode = attr('principalRelationshipIds');
  const additionalNode = attr('additionalRelationshipIds');
  const studiesNode = attr('rows');
  const summariesNode = attr('studySummaries');
  const principals = (selectedNode?.elements ?? []).map(x => x?.value);
  const additional = (additionalNode?.elements ?? []).map(x => x?.value);
  const benefitKeys = object => (object?.properties ?? []).map(p => p.key?.value ?? p.key?.name);
  const summaryBenefits = attr('summaryBenefits');
  const publicBenefitIds = benefitKeys(attr('publicContributions'));
  const imported = studiesNode?.type === 'Identifier'
    ? importedStudyRecords(root, children.flatMap(n => n.data?.estree?.body ?? []), studiesNode.name)
    : undefined;
  const studyIds = imported?.map(record=>record.id) ?? (studiesNode?.elements ?? []).map(row => property(row, 'id')?.value);
  const studyDestinations = Object.fromEntries(imported ? imported.filter(record=>record.id).map(record=>[record.id,record.links]) : (studiesNode?.elements ?? []).flatMap(row => {
    const id = property(row,'id')?.value;
    const url = property(row,'url')?.value;
    const reference = property(row,'reference')?.value;
    const links = [url,Number.isInteger(reference) ? '#food-source-' + reference : null].filter(Boolean);
    return id && links.length ? [[id,links]] : [];
  }));
  const summaryIds = (summariesNode?.properties ?? []).map(p => p.key?.value ?? p.key?.name);
  const declarations = children.flatMap(n => n.data?.estree?.body ?? [])
    .flatMap(n => n.declaration?.declarations ?? []);
  const declared = declarations.find(n => n.id?.name === 'benefitServing')?.init;
  const portionSource = property(declared, 'portionSource');
  // A migrated serving must be readable as written, without executable or overriding fields.
  const staticServing = declared?.type === 'ObjectExpression' &&
    declared.properties.every(p => p.type === 'Property' && !p.computed) &&
    new Set(declared.properties.map(p => p.key.name ?? p.key.value)).size === declared.properties.length;
  const servingValues = new Map((property(declared, 'observations')?.properties ?? []).map(entry => {
    const observation = entry.value?.type === 'Identifier'
      ? declarations.find(n => n.id?.name === entry.value.name)?.init : entry.value;
    const value = property(observation, 'value');
    const mainKey = value?.object?.object?.name === 'frontMatter' &&
      value.object.property?.name === 'nutrition_per_100g' ? value.property?.name : undefined;
    const profileCall = value?.property?.name === 'protein_g' && !value.computed ? value.object : undefined;
    const profileSelector = profileCall?.arguments?.[0];
    const comparison = profileSelector?.body;
    const profileId = profileCall?.callee?.object?.object?.name === 'frontMatter' &&
      profileCall.callee.object.property?.name === 'nutrition_amino_acid_profiles' &&
      profileCall.callee.property?.name === 'find' && profileSelector?.type === 'ArrowFunctionExpression' &&
      comparison?.operator === '===' && comparison.left?.type === 'MemberExpression' && !comparison.left.computed &&
      comparison.left.object?.name === profileSelector.params?.[0]?.name && comparison.left.property?.name === 'id' &&
      typeof comparison.right?.value === 'string' ? comparison.right.value : undefined;
    const selector = observation?.arguments?.[0];
    const matches = [];
    function recordTests(node) {
      if (node?.type === 'LogicalExpression' && node.operator === '&&') {
        return recordTests(node.left) && recordTests(node.right);
      }
      const lhs = node?.left;
      if (node?.operator !== '===' || lhs?.type !== 'MemberExpression' || lhs.computed ||
          lhs.object?.name !== selector?.params?.[0]?.name || node.right?.type !== 'Literal' ||
          !['key','record_id','source_url','source_reference','material','evidence_material','preparation','basis'].includes(lhs.property?.name) ||
          matches.some(([key])=>key===lhs.property.name)) return false;
      matches.push([lhs.property.name,node.right.value]);
      return true;
    }
    const sourceSelector = observation?.callee?.object?.object?.name === 'frontMatter' &&
      observation.callee.object.property?.name === 'nutrition_supplementary_sources' &&
      observation.callee.property?.name === 'find' && selector?.type === 'ArrowFunctionExpression' &&
      recordTests(selector.body) && matches.some(([key])=>key==='key') ? Object.fromEntries(matches) : undefined;
    const sourceKey = sourceSelector?.key;
    return [entry.key?.value ?? entry.key?.name, {
      vitaminAForm: property(observation, 'vitaminAForm')?.value,
      vitaminAReferenceFdcId: property(observation, 'vitaminAReferenceFdcId')?.value,
      mainKey, sourceKey, ...(profileId ? {profileId} : {}), ...(sourceSelector ? {sourceSelector} : {}), value: mainKey ? data.nutrition_per_100g?.[mainKey] : value?.value,
    }];
  }));
  const portion = content.match(/^\s*- \*\*Portions & frequency\.\*\*([^\n]+)/m)?.[1];
  const guidanceGrams = portion?.split(/\b(?:provides?|supplies|contains|yields|contributes?)\b/i, 1)[0].match(/\b(\d+(?:\.\d+)?)\s*g\b/)?.[1];
  const grams = property(declared, 'grams')?.value ?? Number(guidanceGrams);
  return {
    data, principals, additional, benefitIds: summaryBenefits ? benefitKeys(summaryBenefits) : publicBenefitIds,
    publicBenefitIds, usesExplicitSummary: Boolean(summaryBenefits), studyIds, studyDestinations, summaryIds, grams,
    hasAuthoredServing: Boolean(staticServing && attr('serving')?.name === 'benefitServing' &&
      property(declared, 'grams')?.type === 'Literal' &&
      (!guidanceGrams || portion.includes('{benefitServing.grams}') || Number(guidanceGrams) === grams)),
    servingValues, content,
    portionSource: portionSource?.type === 'ObjectExpression' &&
      portionSource.properties.every(p => p.type === 'Property' && !p.computed) &&
      new Set(portionSource.properties.map(p => p.key.name ?? p.key.value)).size === portionSource.properties.length
      ? Object.fromEntries(portionSource.properties.map(p => [p.key.name ?? p.key.value, p.value.value]))
      : portionSource ? {} : undefined,
    preparation: property(declared, 'preparation')?.value ?? portion,
    unsupported: (selectedNode && selectedNode.type !== 'ArrayExpression')
      || (additionalNode && additionalNode.type !== 'ArrayExpression')
      || (studiesNode && studiesNode.type !== 'ArrayExpression' && !imported)
      || (summariesNode && summariesNode.type !== 'ObjectExpression')
      || [...principals, ...additional, ...studyIds, ...summaryIds].some(x => typeof x !== 'string'),
  };
}

function inputName(input) {
  if (/^(?:DHA|docosahexaenoic acid)\b/i.test(input)) return 'DHA';
  if (/^(?:EPA|eicosapentaenoic acid)\b/i.test(input)) return 'EPA';
  return nutrientNames[input] ?? input;
}

function candidateReason(r, page, slug, ranked, selectedInputs) {
  const name = inputName(r.input);
  if (selectedInputs.has(name)) return 'same-substance';
  if (name === 'Indispensable amino-acid supply' && page.grams > 0 && page.data.nutrition_per_100g?.protein_g > 0) return 'amino-acid-provision-review';
  const key = benefitReferenceKeys[name];
  const reference = key && efsaAdultReference(foodServingReferenceKey(name));
  if (reference) {
    const prep = preparationClass(page.preparation);
    const reviewedPair = reviewedPanelPairs[slug];
    const matches = r.foods.flatMap(f => f.observations ?? []).filter(o => o.verified &&
      Number.isFinite(o.value) && o.record === `docs/foods/${slug}.md#nutrition_per_100g/${key}` &&
      o.basis === 'per 100 g edible portion' &&
      (!prep || preparationClass(o.preparation ?? o.material) === prep ||
        (prep === 'dry' && preparationClass(o.preparation ?? o.material) === 'uncooked') ||
        (reviewedPair && page.preparation === reviewedPair[0] &&
          o.nutrition_source?.food_name === reviewedPair[1] && panelSourceIdentity(o.nutrition_source) === reviewedPair[2])));
    if (!page.grams || !page.preparation || !matches.length) return 'assay-or-serving-gap';
    const value = Math.min(...matches.map(o => o.value));
    const source = page.data.nutrition_source;
    if (name === 'Vitamin A' && usdaVitaminAReferenceAmount(source?.fdc_id, value, source?.food_name) === null) {
      return 'assay-or-serving-gap';
    }
    return foodServingAssessment(name, {value, vitaminAReferenceFdcId: source?.fdc_id}, page.grams).eligibility ?? 'assay-or-serving-gap';
  }
  if (establishedReference.test(name)) return 'reference-context';
  if (ranked.get(r.id)?.has(slug)) {
    const reviewed = (slug === 'almonds' && name === 'Linoleic acid')
      || (['anchovies', 'cheddar-cheese'].includes(slug) && name === 'Tyrosine')
      || (slug === 'chicken' && name === 'Methionine');
    return reviewed ? 'ranked-routine-advanced' : 'ranked-bioactive-review';
  }
  return distinctive.test(name) ? 'specific-bioactive-evidence' : 'other-evidence';
}

// Existing cited, preparation-specific values authored directly in food pages.
const reviewedInlineServing = {
  asparagus: {'Vitamin B9 (folate)': {citation: 'usda_asparagus_cooked_168390', grams: 60, value: 149, preparation: 'boiled, drained asparagus'}},
  liver: {'Vitamin A': {citation: 'usda_beef_liver_raw_169451', grams: 30, value: 4948, preparation: 'beef liver, weighed raw before cooking'}},
};

// Exact previously reviewed serving labels and named reference panels.
// This list records food-specific source decisions. It does not authorise other forms.
const saltedIkuraMaterial = 'Chum salmon (Oncorhynchus keta), salted roe (ikura)';
const reviewedPanelPairs = {
  'parmesan-cheese': ['hard Parmesan, grated, edible portion', 'Cheese, parmesan, hard', 170848],
  'whey-protein': ['of the USDA reference whey-based powder', 'Beverages, Protein powder whey based', 173180],
  tempeh: ["Tempeh (USDA 174272)", "Tempeh", 174272],
  walnuts: ["English walnut kernels (USDA 170187)", "Nuts, walnuts, english", 170187],
  parsley: ["fresh parsley, raw", "Parsley, fresh", 170416],
  'salmon-roe': [saltedIkuraMaterial, saltedIkuraMaterial, 'https://fooddb.mext.go.jp/details/details.pl?ITEM_NO=10_10140_7'],
  almonds: ['raw almonds', 'Nuts, almonds', 170567],
  anchovies: ['canned anchovies, drained', 'Fish, anchovy, european, canned in oil, drained solids', 174183],
  amaranth: ['amaranth, weighed dry before cooking', 'Amaranth grain, uncooked', 170682],
  barley: ['hulled barley, weighed dry before cooking', 'Barley, hulled', 170283],
  'brazil-nuts': ['Brazil nut, illustrative edible weight', 'Nuts, brazilnuts, dried, unblanched', 170569],
  buckwheat: ['buckwheat, weighed dry before cooking', 'Buckwheat', 170286],
  cashews: ['plain cashews', 'Nuts, cashew nuts, raw', 170162],
  'cheddar-cheese': ['Cheddar cheese', "Cheese, cheddar (Includes foods for USDA's Food Distribution Program)", 173414],
  chickpeas: ['chickpeas, weighed dry before cooking', 'Chickpeas (garbanzo beans, bengal gram), mature seeds, raw', 173756],
  'dark-chocolate': ['Chocolate, dark, 70-85% cacao solids', 'Chocolate, dark, 70-85% cacao solids', 170273],
  'flax-seeds': ['flax seeds, weighed before milling or cooking', 'Seeds, flaxseed', 169414],
  'kidney-beans': ['kidney beans, weighed dry before cooking', 'Beans, kidney, all types, mature seeds, raw', 175193],
  lentils: ['lentils, weighed dry before cooking', 'Lentils, raw', 172420],
};

function panelSourceIdentity(source) {
  return source?.fdc_id ?? source?.source_url;
}

function servingPreparationSignature(label) {
  const value = (label ?? '').toLowerCase();
  if (value === 'milk, whole, 3.25% milkfat, with added vitamin d') return value;
  // Describe the state at weighing. Cooking instructions can follow that state.
  const before = value.split(/\bbefore (?:cooking|milling|preparing)\b/, 1)[0];
  const frozen = /\bfrozen\b/.test(before);
  const raw = /\b(?:uncooked|unprepared|raw)\b/.test(before);
  const dry = /\b(?:dried|dry(?![ -]heat))\b/.test(before);
  const canned = /\b(?:canned|tinned)\b/.test(before);
  const brewed = /\b(?:brewed|infused)\b/.test(before);
  const methods = [...new Set(before.match(/\b(?:boiled|braised|steamed|roasted|fried|baked|grilled|poached|simmered|toasted)\b/g))];
  const cooked = methods.length > 0 || /\b(?:cooked|after cooking)\b/.test(before);
  if ([raw, dry, canned, brewed, cooked].filter(Boolean).length > 1 || methods.length > 1) return null;
  if (frozen && !(raw || cooked || /\bweighed frozen\b/.test(before))) return null;

  const state = canned ? 'canned' : brewed ? 'brewed' : dry ? 'dry' :
    cooked ? (methods[0] ?? 'cooked') : raw || frozen ? 'unprepared' : null;
  if (!state) return null;
  const medium = canned ? /\b(?:in|packed in)\s+(oil|water|brine|juice|sauce)\b/.exec(before)?.[1] : '';
  if (canned && !medium) return null;
  const powder = /\b(?:ground|milled|powder(?:ed)?)\b/.test(before);
  const whole = dry && /\bwhole\b/.test(before);
  if (powder && whole) return null;
  const treatments = ['smoked', 'salted', 'pickled', 'fermented', 'pasteurised']
    .filter(treatment => new RegExp(`\\b${treatment}\\b`).test(before.replaceAll('pasteurized', 'pasteurised')));
  return JSON.stringify([state, frozen, medium, powder, whole, /\bdrained\b/.test(before), treatments]);
}

export function servingPreparationMatches(serving, material, reviewedPair) {
  if (reviewedPair && serving === reviewedPair[0] && material === reviewedPair[1]) return true;
  const signature = servingPreparationSignature(serving);
  return signature !== null && signature === servingPreparationSignature(material);
}

function compositionPortionIdentity(record) {
  const fdcId = record?.fdc_id ?? /^https:\/\/fdc\.nal\.usda\.gov\/food-details\/(\d+)(?:[/?#]|$)/
    .exec(record?.source_url ?? '')?.[1];
  return fdcId ? `usda-fdc:${fdcId}` : record?.record_id;
}

export function portionSourceMatches(page, slug, record, material, reviewedPair) {
  const provenance = page.portionSource;
  if (!provenance) return frozenPortionPages.has(slug);
  if (provenance.kind === 'illustrative') return Object.keys(provenance).length === 1;
  if (provenance.kind !== 'source-derived' || typeof provenance.record !== 'string' ||
      typeof provenance.portionId !== 'string' || !provenance.portionId.trim() ||
      Object.keys(provenance).length !== 3 || provenance.record !== compositionPortionIdentity(record)) return false;

  if (!Array.isArray(record.portions)) return false;
  const portions = record.portions.filter(portion => portion.id === provenance.portionId);
  if (portions.length !== 1) return false;
  const [portion] = portions;
  const verified = Object.hasOwn(usdaHouseholdMeasures, provenance.portionId)
    ? usdaHouseholdMeasures[provenance.portionId] : undefined;
  return Boolean(verified && verified.record === provenance.record && verified.material === material &&
    verified.measure === portion.measure && verified.grams === portion.grams &&
    verified.source_reference === portion.source_reference &&
    portion.basis === 'edible portion' && portion.grams === page.grams &&
    servingPreparationMatches(portion.preparation, material, reviewedPair) &&
    servingPreparationMatches(page.preparation, portion.preparation));
}

export function resolveServingSupplementary(records, observation) {
  const selector = observation?.sourceSelector ?? (observation?.sourceKey ? {key:observation.sourceKey} : null);
  if (!selector) return null;
  const matches = (records ?? []).filter(record=>Object.entries(selector).every(([key,value])=>record[key]===value));
  return matches.length === 1 ? matches[0] : null;
}

function matchesAminoAcidProfileServing(page, slug, profileId) {
  const profiles = page.data.nutrition_amino_acid_profiles?.filter(profile => profile.id === profileId);
  if (profiles?.length !== 1 || page.portionSource?.kind !== 'source-derived') return false;
  const [profile] = profiles;
  const {material, preparation, portion, source} = profile;
  const state = preparationClass(preparation);
  const measure = usdaHouseholdMeasures[portion?.source_row_id];
  if (!measure || portion.multiplier !== 1 || !Number.isInteger(source?.fdc_id) ||
      source.download_sha256 !== usdaHouseholdArchiveDigest ||
      source.source_url !== measure.source_reference ||
      !Number.isFinite(profile.protein_g) || profile.protein_g <= 0 ||
      profile.basis !== 'per 100 g edible portion' || profile.unit !== 'g' ||
      !state || state !== preparationClass(material) || state !== preparationClass(page.preparation) ||
      !['histidine', 'isoleucine', 'leucine', 'lysine', 'methionine', 'phenylalanine', 'threonine', 'tryptophan', 'valine']
        .every(name => Number.isFinite(profile.amino_acids?.[name]?.value) && profile.amino_acids[name].value > 0)) return false;
  return portionSourceMatches(page, slug, {
    fdc_id: source.fdc_id,
    portions: [{
      id: portion.source_row_id, measure: portion.label, grams: portion.source_grams,
      preparation: material, basis: 'edible portion', source_reference: source.source_url,
    }],
  }, material);
}

function selectedServingAssessment(relationship, page, slug) {
  const name = inputName(relationship.input);
  const key = benefitReferenceKeys[name];
  if (!key) return null;
  const authored = page.servingValues.get(relationship.input) ?? page.servingValues.get(name);
  if (!page.hasAuthoredServing || !(page.grams > 0) || !page.preparation) return {missing: true};
  const source = page.data.nutrition_source;
  const panel = reviewedPanelPairs[slug];
  const reviewedPair = panelSourceIdentity(source) === panel?.[2] ? panel : undefined;
  const matchesPreparation = servingPreparationMatches(page.preparation, source?.food_name, reviewedPair);
  const verifiedEngevitaLabel = slug === 'nutritional-yeast' && page.grams === 5 &&
    source?.database === 'Marigold Health Foods label' &&
    source?.food_name === 'Marigold Engevita Nutritional Yeast Flakes with B12, dried inactive Saccharomyces cerevisiae' &&
    source?.source_url === 'https://www.marigoldhealthfoods.co.uk/engevita' &&
    source?.source_reference === '#food-source-3' &&
    source?.basis === 'per 100 g dry product; the label serving is 5 g' &&
    page.preparation === source.food_name;
  const verifiedObservation = relationship.foods.flatMap(food => food.observations ?? []).some(observation =>
    (source?.fdc_id != null || Boolean(source?.source_url && observation.nutrition_source?.source_url === source.source_url &&
      observation.nutrition_source?.database === source.database)) &&
    observation.verified && observation.record === `docs/foods/${slug}.md#nutrition_per_100g/${key}` &&
    observation.value === authored?.value &&
    (observation.basis === 'per 100 g edible portion' ||
      (verifiedEngevitaLabel && observation.basis === source.basis &&
        observation.source_url === source.source_url && observation.source_reference === source.source_reference)) &&
    observation.nutrition_source?.fdc_id === source?.fdc_id &&
    observation.nutrition_source?.food_name === source?.food_name);
  // Brazil nuts have an admitted presence edge and a separately cited USDA amount.
  const citedBrazilNutPanel = slug === 'brazil-nuts' && key === 'selenium_ug' &&
    source?.fdc_id === 170569 && reviewedPair && page.grams === 5 &&
    authored?.value === 1917 && page.content.includes('#usda_brazil_nuts_170569');
  if (authored?.mainKey === key && (source?.basis === 'per 100 g edible portion' || verifiedEngevitaLabel) &&
      matchesPreparation && portionSourceMatches(page, slug, source, source.food_name, reviewedPair) &&
      (verifiedObservation || citedBrazilNutPanel) && Number.isFinite(authored.value)) {
    if (name === 'Vitamin A' && (authored.vitaminAForm !== undefined ||
        authored.vitaminAReferenceFdcId !== source.fdc_id ||
        usdaVitaminAReferenceAmount(source.fdc_id, authored.value, source.food_name) === null)) return {missing: true};
    return foodServingAssessment(name, authored, page.grams);
  }
  const inline = reviewedInlineServing[slug]?.[name];
  if (inline && page.grams === inline.grams && page.preparation === inline.preparation && authored?.value === inline.value &&
      page.content.includes(inline.citation) && portionSourceMatches(page, slug) &&
      (name !== "Vitamin A" || authored.vitaminAForm === "retinol" && authored.vitaminAReferenceFdcId === undefined)) {
    return foodServingAssessment(name, authored, page.grams);
  }
  const observation = resolveServingSupplementary(page.data.nutrition_supplementary_sources,authored);
  const material = observation?.evidence_material ?? observation?.material ?? observation?.preparation_state;
  if (name !== 'Vitamin A' && observation?.substance_id === relationship.foods[0]?.substance_id &&
      observation?.evidence_status === 'supported' && observation.verified === true &&
      (observation.source_url || observation.source_reference) && observation.basis === 'per 100 g edible portion' &&
      Number.isFinite(observation.value) &&
      servingPreparationMatches(page.preparation, material) &&
      (portionSourceMatches(page, slug, observation, material) ||
        (observation.source_url === usdaHouseholdMeasures[page.portionSource?.portionId]?.source_reference &&
          material === usdaHouseholdMeasures[page.portionSource?.portionId]?.material &&
          compositionPortionIdentity(observation) === page.portionSource?.record &&
          matchesAminoAcidProfileServing(page, slug, page.servingValues.get('Indispensable amino-acid supply')?.profileId)))) {
    return foodServingAssessment(name, observation, page.grams);
  }
  return {missing: true};
}

export function selectionInventory(root, foodsDir, slugs) {
  const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
  const scopes = Object.fromEntries([1, 2, 3, 4, 5, 6, '-x'].map(n =>
    [n, read(`src/data/brs${n}InputMapping.generated.json`)]));
  const approved = read('src/data/rankedFoodSources.generated.json');
  const ranked = new Map(approved.targets.flatMap(r => (r.relationship_ids ?? []).map(id =>
    [id, new Map(r.selected.map(food => [food.food_id, food.relative_power]))])));
  return Object.fromEntries(slugs.map(slug => {
    const page = readPage(fs.readFileSync(path.join(foodsDir, slug + '.md'), 'utf8'), root);
    const relationships = foodDietaryRelationships(scopes, page.data.id);
    const selectedIds = new Set([...page.principals, ...page.additional]);
    if (page.usesExplicitSummary) {
      for (const relationship of relationships) {
        if (page.publicBenefitIds.includes(relationship.id) &&
            page.servingValues.has(relationship.input) && !page.benefitIds.includes(relationship.id)) {
          page.benefitIds.push(relationship.id);
        }
      }
    }
    const inputs = new Set(relationships.filter(r => selectedIds.has(r.id)).map(r => inputName(r.input)));
    for (const id of page.summaryIds) if (Object.hasOwn(evidenceCompanion, id)) inputs.add(evidenceCompanion[id]);
    const unverifiedProvision = [];
    for (const id of page.summaryIds) {
      const expected = provisionRows[id];
      if (expected) {
        const supported = page.data.nutrition_supplementary_sources?.some(record =>
          record.key === expected.compositionKey && record.evidence_status === 'supported');
        if (supported) inputs.add(expected.substance);
        else unverifiedProvision.push(id);
      }
      if (id === `${slug}-epicatechin-provision`) {
        if (relationships.some(r => r.input === 'Epicatechin')) inputs.add('Epicatechin');
        else unverifiedProvision.push(id);
      }
    }
    const contributions = relationships.map(r => [r.id, page.principals.includes(r.id) ? 'selected-nutrient' :
      page.additional.includes(r.id) ? 'selected-additional' : candidateReason(r, page, slug, ranked, inputs)]);
    for (const id of page.studyIds) contributions.push([`study:${id}`, page.summaryIds.includes(id) ? 'selected-study' : 'study-detail']);
    const normalise = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]/g, '')
      .replace(/^coenzymeq10$|^ubiquinone$/, 'coq10');
    const mapped = new Set(relationships.map(r => normalise(r.input)));
    const composition = new Map();
    for (const entry of [...(page.data.nutrition_supplementary_sources ?? []),
      ...(page.data.substance_relationships ?? [])]) {
      const label = entry.substance_id ?? entry.substance ?? entry.label;
      const key = normalise(label);
      if (!key || !distinctive.test(label) || mapped.has(key)) continue;
      const hasRange = Array.isArray(entry.range) && entry.range.length === 2
        && entry.range.every(Number.isFinite) && entry.range[0] <= entry.range[1];
      const panelKey = key === 'betacarotene' ? 'beta_carotene_ug' : key === 'lycopene' ? 'lycopene_ug' : undefined;
      const panelMaterial = page.data.nutrition_source?.food_name;
      const preparationMatchesPanel = entry.preparation_state == null ||
        (servingPreparationMatches(entry.preparation_state, panelMaterial) &&
          /\bjuice\b/i.test(entry.preparation_state) === /\bjuice\b/i.test(panelMaterial));
      const panelCarotenoid = panelKey &&
        page.data.nutrition_source?.basis === 'per 100 g edible portion' &&
        entry.evidence_material === panelMaterial &&
        preparationMatchesPanel &&
        Number.isFinite(page.data.nutrition_per_100g?.[panelKey]);
      const quantified = (panelCarotenoid || Number.isFinite(entry.value) || hasRange) &&
        entry.evidence_status === 'supported' && !entry.quantity_citation_pending && !entry.pending;
      composition.set(key, quantified || composition.get(key) === true);
    }
    for (const [key, quantified] of composition) {
      contributions.push([`composition:${key}`, inputs.has('Creatine') && key === 'creatine' ? 'same-substance' : quantified ? 'composition-no-pm' : 'composition-quantity-gap']);
    }

    for (const label of page.data.substance_review_candidates ?? []) {
      if (typeof label !== 'string' || !distinctive.test(label)) continue;
      const key = normalise(label);
      if (!composition.has(key) && !mapped.has(key)) {
        contributions.push([`candidate:${key}`, 'distinctive-evidence-gap']);
      }
    }

    // The owner retained liver iron for its educational role at the reviewed 30 g raw portion.
    const retainedLiverIron = slug === 'liver' && page.grams === 30 && preparationClass(page.preparation) === 'uncooked';
    const principalAssessments = relationships.filter(r => selectedIds.has(r.id))
      .map(r => [r, selectedServingAssessment(r, page, slug)]);
    const belowPrincipalThreshold = principalAssessments.filter(([r, assessment]) =>
      !(retainedLiverIron && r.id === 'BRS4-FM1-PM1::PM1-DIT-1') &&
      ['below-five', 'below-ten'].includes(assessment?.eligibility)).map(([r]) => r);
    const principalServingGaps = principalAssessments.filter(([, assessment]) => assessment?.missing).map(([r]) => r);
    const invalidAdditional = principalAssessments.filter(([r, assessment]) => page.additional.includes(r.id) &&
      (assessment ? assessment.eligibility !== 'threshold-review'
        : !['threshold-review', 'amino-acid-provision-review'].includes(candidateReason(r, page, slug, ranked, new Set()))))
      .map(([r]) => r);
    const principalCount = uniqueFoodSummaryInputs(relationships.filter(row => page.principals.includes(row.id) &&
      page.benefitIds.includes(row.id))).length + new Set(page.summaryIds).size;
    return [slug, {page, contributions, belowPrincipalThreshold, invalidAdditional, unverifiedProvision, principalServingGaps, principalCount}];
  }));
}

export function acceptedPrincipalIssues(food, actual, baseline) {
  const present = new Set(actual);
  return (baseline.foods[food] ?? []).flatMap(id => {
    const approval = baseline.approvedDemotions?.[food]?.[id];
    if (present.has(id) || (approval?.approvalReference?.trim() && approval?.reason?.trim())) return [];
    return [`Accepted principal contribution removed without recorded owner approval: ${id}.`];
  });
}

export function runHealthBenefitSelectionValidation(foodsDir = 'docs/foods', slug = null, root = rootDefault) {
  const ledger = JSON.parse(fs.readFileSync(path.join(root, 'review/food-health-benefit-dispositions.json'), 'utf8'));
  const accepted = JSON.parse(fs.readFileSync(path.join(root, 'review/food-health-benefit-accepted-principals.json'), 'utf8'));
  const completed = fs.readdirSync(foodsDir).filter(file => file.endsWith('.md')).flatMap(file => {
    const {data} = matter(fs.readFileSync(path.join(foodsDir, file), 'utf8'));
    return data.food_page_layout === 'integrated' && /^[A-L]/i.test(data.title ?? '')
      ? [file.slice(0, -3)] : [];
  });
  const scope = slug ? [slug] : [...new Set([...completed, ...Object.keys(ledger.foods), ...Object.keys(accepted.foods)])];
  const inventory = selectionInventory(root, foodsDir, scope);
  return Object.entries(inventory).flatMap(([name, {page, contributions, belowPrincipalThreshold, invalidAdditional, unverifiedProvision, principalServingGaps, principalCount}]) => {
    if (page.data.food_page_layout !== 'integrated' && !ledger.foods[name]) return [];
    const issues = unverifiedProvision.map(id => `Qualitative provision row lacks its supporting source relationship or composition record: ${id}.`);
    if (!ledger.foods[name]) issues.push('Health Benefits dispositions are missing.');
    if (principalCount > 6) issues.push('Health Benefits allows at most six distinct principal nutrient and study rows. Keep further studies in Explore the Evidence.');
    const currentPrincipals = contributions.filter(([, reason]) =>
      reason === 'selected-nutrient' || reason === 'selected-additional' || reason === 'selected-study').map(([id]) => id);
    issues.push(...acceptedPrincipalIssues(name, currentPrincipals, accepted));
    const expected = new Map(contributions);
    const seen = new Set();
    if (page.unsupported) issues.push('Principal relationships and study rows require traceable source identifiers.');
    const configuredIds = [...page.principals, ...page.additional];
    if (new Set(configuredIds).size !== configuredIds.length) issues.push('A Health Benefits relationship is configured more than once.');
    for (const id of page.additional) {
      if (!expected.has(id)) issues.push(`Additional relationship is not verified: ${id}.`);
      if (!page.hasAuthoredServing || !page.benefitIds.includes(id)) issues.push(`Additional relationship lacks a serving or authored explanation: ${id}.`);
    }
    for (const r of invalidAdditional) issues.push(`Additional relationship does not meet the serving or amino-acid provision criteria: ${r.id}.`);
    for (const r of principalServingGaps) issues.push('Selected nutrient lacks a preparation-matched serving observation: ' + r.id + '.');
    for (const r of belowPrincipalThreshold) issues.push(`Principal selection below the 10% threshold: ${r.id}.`);
    for (const id of page.principals) if (!expected.has(id)) issues.push(`Principal relationship is not verified: ${id}.`);
    const aminoAcidId = 'BRS1-FM1-PM1::PM1-DIT-1';
    const proteinSource = page.data.nutrition_source;
    const proteinServing = page.servingValues.get('Indispensable amino-acid supply');
    const supplementaryProtein = resolveServingSupplementary(page.data.nutrition_supplementary_sources, proteinServing);
    const supplementaryMaterial = supplementaryProtein?.evidence_material;
    const supplementaryPreparation = preparationClass(supplementaryProtein?.preparation_state);
    const matchedSupplementaryProtein = supplementaryProtein?.nutrient_id === '1003' &&
      supplementaryProtein.unit === 'g' && Number.isFinite(supplementaryProtein.value) && supplementaryProtein.value > 0 &&
      supplementaryProtein.verified === true && supplementaryProtein.evidence_status === 'supported' &&
      supplementaryProtein.basis === 'per 100 g edible portion' &&
      supplementaryPreparation !== undefined &&
      supplementaryPreparation === preparationClass(supplementaryMaterial) &&
      supplementaryPreparation === preparationClass(page.preparation) &&
      supplementaryProtein.nutrition_source?.database === 'USDA FoodData Central' &&
      supplementaryProtein.nutrition_source.food_name === supplementaryMaterial &&
      compositionPortionIdentity(supplementaryProtein) === `usda-fdc:${supplementaryProtein.nutrition_source.fdc_id}` &&
      servingPreparationMatches(page.preparation, supplementaryMaterial) &&
      page.portionSource?.kind === 'source-derived' &&
      portionSourceMatches(page, name, supplementaryProtein, supplementaryMaterial);
    const reviewedProteinPanel = reviewedPanelPairs[name];
    const proteinPanelPair = proteinSource?.fdc_id === reviewedProteinPanel?.[2] ? reviewedProteinPanel : undefined;
    const proteinMaterialMatches = frozenPortionPages.has(name) && !page.portionSource ||
      (proteinSource?.basis === 'per 100 g edible portion' &&
        servingPreparationMatches(page.preparation, proteinSource.food_name, proteinPanelPair));
    const matchedProtein = proteinServing?.profileId ? matchesAminoAcidProfileServing(page, name, proteinServing.profileId) :
      proteinServing?.sourceSelector ? matchedSupplementaryProtein :
      page.data.nutrition_per_100g?.protein_g > 0 && proteinMaterialMatches &&
      portionSourceMatches(page, name, proteinSource, proteinSource?.food_name, proteinPanelPair);
    if (configuredIds.includes(aminoAcidId) && (!page.hasAuthoredServing || !page.benefitIds.includes(aminoAcidId) ||
      !(page.grams > 0) || !matchedProtein)) {
      issues.push('Indispensable amino-acid provision requires a realistic serving, documented protein provision and an authored explanation.');
    }
    for (const id of page.summaryIds) if (!expected.has(`study:${id}`)) issues.push(`Summary has no assessed study row: ${id}.`);
    for (const [reason, ids] of Object.entries(ledger.foods[name] ?? {})) {
      if (!Object.hasOwn(dispositionReasons, reason)) issues.push(`Unknown disposition reason: ${reason}.`);
      for (const id of ids) {
        if (seen.has(id)) issues.push(`Duplicate disposition: ${id}.`);
        seen.add(id);
        if (!expected.has(id)) issues.push(`Disposition has no active relationship or study: ${id}.`);
        else if (reason !== expected.get(id)) issues.push(`Review disposition for ${id}: recorded ${reason}, current source suggests ${expected.get(id)}.`);
      }
    }
    for (const id of ledger.foods[name] ? expected.keys() : []) if (!seen.has(id)) issues.push(`Missing Health Benefits disposition: ${id}.`);
    return issues.length ? [{slug: name, issues}] : [];
  });
}
