const systems = ['BRS1', 'BRS2', 'BRS3', 'BRS4', 'BRS5', 'BRS6'];
const interventionLabels = new Map([
  ['PM3-SOP-1', 'Vitamin C with non-haem iron'],
  ['ascorbate-with-non-haem-iron', 'Vitamin C with non-haem iron'],
  ['lower-phytate-rye-iron', 'Lower-phytate rye bread'],
  ['pork-or-salmon-with-phytate-rich-meals', 'Pork or salmon with phytate-rich meals'],
  ['PM7-SOP-FISH-CAPSULES-1', 'Tested fish meals for DHA'],
  ['PM3-LP-1', 'Single session of aerobic exercise'],
  ['PM3-LP-2', 'Avoiding total sleep deprivation'],
  ['PM1-SOP-FOLATE-STEAM-1', 'Steaming spinach or broccoli'],
  ['PM2-SOP-MALTED-OATS-1', 'Malted and soaked oat porridge'],
  ['PM5-SOP-PHENOLIC-OLIVE-OIL-1', 'Higher-phenolic olive oil'],
  ['PM7-SOP-FERMENTED-FOOD-1', 'High-fermented-food pattern'],
  ['PM1-SOP-1', 'Fat with raw vegetable meals'],
  ['PM1-SOP-11', 'Bran-enriched pasta vs wheat bread'],
  ['PM3-SOP-EARLY-EATING-1', 'Six-hour early eating window'],
  ['PM3-SOP-BLUEBERRY-1', 'Whole-blueberry powder smoothies'],
  ['PM8-SOP-2', 'Milled flaxseed'],
  ['broccoli-vitamin-c-retention', 'Steaming broccoli for vitamin C'],
  ['cooled-reheated-starch', 'Cooling and reheating rice or chickpea pasta'],
  ['carbohydrate-last-type-2-diabetes', 'Carbohydrate-last meal sequence'],
  ['PM4-LIFE-EX', 'Aerobic retraining after inactivity'],
  ['PM8-LP-DEFERRED-1', 'Progressive exercise in type 2 diabetes'],
  ['PM9-LP-DEFERRED-1', 'Low-volume interval cycling'],
  ['PM2-LIFE-3', 'Brief bouts of vigorous activity'],
  ['PM6-LP-GUIDED-BREATHING-1', 'Guided breathing after a stressor'],
  ['PM7-LP-DEFERRED-1', 'Twelve-week aerobic conditioning'],
  ['PM8-LL-1', 'Aerobic exercise and adiponectin'],
]);
const tau = 2 * Math.PI;
const substanceRadius = 285;
const interventionRadius = 580;
const foodRadius = 432;
const substanceLabels = new Map(Object.entries({
  '5-methyltetrahydrofolate': '5-MTHF',
  'caprylic-triglyceride': 'Trioctanoin',
  'coq10': 'CoQ10',
  'dha-docosahexaenoic-acid': 'DHA',
  'ellagitannins': 'Ellagitann.',
  'epa-eicosapentaenoic-acid': 'EPA',
  'flavin-adenine-dinucleotide': 'FAD',
  'flavin-mononucleotide': 'FMN',
  'fructo-galacto-oligosaccharides': 'FOS/GOS',
  'indispensable-amino-acids': 'IAA pool',
  'linoleic-acid': 'LA (n-6)',
  'n-acetylcysteine': 'NAC',
  'nad-plus': 'NAD⁺',
  'nicotinamide-riboside': 'NR',
  'nicotinic-acid': 'Niacin (NA)',
  'oligofructose': 'Fructo-oligo',
  'phenylalanine': 'Phe',
  'phosphatidylcholine': 'Phos*choline (PC)',
  'pyridoxal-5-phosphate': 'PLP',
  'resistant-starch': 'Resist. starch',
  's-adenosylmethionine': 'SAM',
  'scfas': 'SCFAs',
  'vitamin-a': 'Vitamin A',
  'vitamin-b12': 'B12',
  'vitamin-b2': 'Riboflavin',
  'vitamin-b5': 'B5',
  'vitamin-b6': 'B6',
  'vitamin-b9': 'Folate (B9)',
  'vitamin-c': 'Vitamin C',
  'vitamin-e': 'Vitamin E'
}));
const foodPlacement = new Map([
  ['salmon', {brs: 'BRS1', substance: 'indispensable-amino-acids'}],
  ['salmon-roe', {brs: 'BRS3', substance: 'epa-eicosapentaenoic-acid'}]
]);

export function twoRingModel(data) {
  const pairMap = new Map();
  const mechanismMap = new Map();
  const ranked = data.displaySelections.filter(edge =>
    edge.status === 'admitted' && Number.isFinite(edge.relative_power));
  const documented = (data.documentedUnranked ?? []).filter(edge =>
    edge.status === 'documented-unranked' && ['approved', 'provisional'].includes(edge.network));
  for (const edge of [...ranked, ...documented]) {
    const {food_id: food, substance_id: substance, brs, pm_id: pm, relative_power: power} = edge;
    if (!systems.includes(brs)) continue;
    const scored = edge.status === 'admitted';
    const key = JSON.stringify([food, substance, scored]);
    if (!pairMap.has(key)) pairMap.set(key, {food, substance, systems: new Set(), power: null, destinations: new Map()});
    const pair = pairMap.get(key);
    pair.systems.add(brs);
    if (!pair.destinations.has(brs)) pair.destinations.set(brs, {power: null, layers: new Set()});
    const destination = pair.destinations.get(brs);
    if (scored) {
      pair.power = Math.max(pair.power ?? 0, power);
      destination.power = Math.max(destination.power ?? 0, power);
    } else if (edge.layer) {
      destination.layers.add(edge.layer);
    }
    if (!mechanismMap.has(substance)) mechanismMap.set(substance, new Map());
    const bySystem = mechanismMap.get(substance);
    if (!bySystem.has(brs)) bySystem.set(brs, new Set());
    bySystem.get(brs).add(pm);
  }

  const inventory = new Map(data.network.inventory.map(item => [item.id, item]));
  const substanceIds = new Set([
    ...mechanismMap.keys(),
    ...data.network.inventory
      .filter(item => item.inclusion === 'included' && systems.includes(item.primary))
      .map(item => item.id)
  ]);
  const substances = [...substanceIds].map(id => {
    const item = inventory.get(id);
    const bySystem = mechanismMap.get(id) ?? new Map();
    const primary = [...bySystem.keys()].sort((a, b) =>
      bySystem.get(b).size - bySystem.get(a).size ||
      Number(b === item?.primary) - Number(a === item?.primary) ||
      systems.indexOf(a) - systems.indexOf(b))[0] ?? item.primary;
    // Give the vitamin C cluster more space in its existing BRS3 home.
    const home = id === 'vitamin-c' && bySystem.has('BRS3') ? 'BRS3' : primary;
    return {id, name: item?.name ?? id, primary, home, systems: bySystem, hasChords: bySystem.size > 0};
  });
  const names = new Map(substances.map(item => [item.id, item.name]));
  const pairs = [...pairMap.values()];
  const foods = data.foods.flatMap(food => {
    const links = pairs.filter(pair => pair.food === food.id);
    if (!links.length) return [];
    links.sort((a, b) =>
      (b.power ?? -1) - (a.power ?? -1) || b.systems.size - a.systems.size ||
      names.get(a.substance).localeCompare(names.get(b.substance)) ||
      a.substance.localeCompare(b.substance));
    return [{id: food.id, name: food.title, primary: links[0].substance, links}];
  });
  assignFoodHomes(foods, substances);
  const foodIds = new Set(foods.map(food => food.id));
  return {foods, substances, pairs: pairs.filter(pair => foodIds.has(pair.food))};
}

export function withCanonicalLinks(base, additions) {
  const foods = new Map([...additions.foods, ...base.foods].map(food => [food.id, food]));
  return {
    ...base,
    foods: [...foods.values()],
    displaySelections: [...base.displaySelections, ...additions.ranked],
    documentedUnranked: [...(base.documentedUnranked ?? []), ...additions.unranked]
  };
}

function assignFoodHomes(foods, substances) {
  const bySubstance = new Map(substances.map(item => [item.id, item]));
  const counts = new Map(systems.map(system => [system, 0]));
  const choices = new Map();
  for (const food of foods) {
    const preferred = bySubstance.get(food.primary).home;
    const alternatives = new Map();
    for (const link of food.links) {
      for (const system of link.systems) {
        if (!alternatives.has(system)) alternatives.set(system, link);
      }
    }
    // Keep the preferred substance cluster together unless another documented home is useful.
    food.home = {brs: alternatives.has(preferred) ? preferred : alternatives.keys().next().value, substance: food.primary};
    if (!food.links[0].systems.has(food.home.brs)) food.home.substance = alternatives.get(food.home.brs).substance;
    // Reserve BRS6 for foods whose displayed links only support that placement.
    if (food.home.brs === 'BRS6') {
      const alternative = [...alternatives].find(([brs]) => brs !== 'BRS6');
      if (alternative) food.home = {brs: alternative[0], substance: alternative[1].substance};
    }
    const placement = foodPlacement.get(food.id);
    if (placement && food.links.some(link => link.substance === placement.substance && link.systems.has(placement.brs))) {
      food.home = {...placement, moved: true};
    }
    counts.set(food.home.brs, counts.get(food.home.brs) + 1);
    choices.set(food.id, alternatives);
  }
  const ordered = [...foods].sort((a,b) => a.name.localeCompare(b.name));
  while (true) {
    let move = null;
    for (const food of ordered) {
      if (food.primary === 'vitamin-c' || food.home.moved) continue;
      for (const [brs,link] of choices.get(food.id)) {
        if (brs === 'BRS6') continue;
        const gain = counts.get(food.home.brs) - counts.get(brs);
        const power = link.power ?? -1;
        if (gain > 2 && (!move || gain > move.gain || (gain === move.gain && power > move.power))) {
          move = {food,brs,link,gain,power};
        }
      }
    }
    if (!move) break;
    const {food,brs,link} = move;
    counts.set(food.home.brs, counts.get(food.home.brs) - 1);
    counts.set(brs, counts.get(brs) + 1);
    food.home = {brs, substance:link.substance, moved:true};
  }
}

const point = (radius, angle) => [radius * Math.cos(angle), radius * Math.sin(angle)];
const coordinates = (radius, angle) => point(radius, angle).map(value => value.toFixed(2)).join(' ');
const arc = (radius, a, b) => `A ${radius} ${radius} 0 ${Math.abs(b-a) > Math.PI ? 1 : 0} ${b > a ? 1 : 0} ${coordinates(radius,b)}`;
const shortest = (a, b) => ((b - a + 3 * Math.PI) % tau) - Math.PI;

function ribbon(outer, inner) {
  const delta = shortest(outer, inner);
  const departure = outer + delta * .22;
  const arrival = outer + delta * .78;
  const middle = (foodRadius + substanceRadius) / 2;
  const outerControl = (foodRadius + middle) / 2;
  const innerControl = substanceRadius + (middle - substanceRadius) * .4;
  return `M ${coordinates(foodRadius,outer)} C ${coordinates(outerControl,outer)} ${coordinates(middle,departure)} ${coordinates(middle,departure)} ${arc(middle,departure,arrival)} C ${coordinates(middle,inner)} ${coordinates(innerControl,inner)} ${coordinates(substanceRadius,inner)}`;
}

export function matchesPatternTarget(pattern, pair) {
  return pattern.targetSubstances.includes(pair.substance) &&
    (!pattern.targetFoods || pattern.targetFoods.includes(pair.food));
}

function draw(data, interventions, patterns, svg, readout, clear, selectAll, minimumPower, powerValue, showDocumented, initialFood) {
  const {foods, substances, pairs} = twoRingModel(data);
  // Composition-only targets get visual space in the pattern's principal sector.
  // Their chords have no BRS destination and cannot light a BRS on selection.
  for (const pattern of patterns ?? []) {
    const home = pattern.connections.find(link => link.relevance === 'principal').brs;
    for (const target of pattern.compositionTargets ?? []) {
      if (!substances.some(item => item.id === target.substance)) {
        substances.push({id: target.substance, name: target.substanceName, home, hasChords: true});
      }
      if (!foods.some(item => item.id === target.food)) {
        foods.push({id: target.food, name: target.foodName, home: {brs: home, substance: target.substance}, compositionOnly: true});
      }
      pairs.push({...target, compositionOnly: true, power: null, destinations: new Map()});
    }
  }
  const colors = new Map(systems.map(id => [id, data.network.colors[data.network.systems.indexOf(id)]]));
  const systemNames = new Map(systems.map(id => [id, data.network.names[data.network.systems.indexOf(id)]]));
  const shortNames = ['Neurochemicals', 'Methylation', 'Inflammation', 'Mitochondria', 'Gut–brain axis', 'Metabolic reg.'];
  const substanceNames = new Map(substances.map(item => [item.id,item.name]));
  const substanceByName = id => substanceNames.get(id);
  const groups = systems.map(id => {
    const items = substances.filter(item => item.home === id).sort((a,b) => a.name.localeCompare(b.name));
    const foodItems = foods.filter(food => food.home.brs === id).sort((a,b) =>
      substanceByName(a.home.substance).localeCompare(substanceByName(b.home.substance)) || a.name.localeCompare(b.name));
    return {id, items, foods: foodItems, weight: Math.max(5, items.length * 2, foodItems.length)};
  });
  const total = groups.reduce((sum,g) => sum + g.weight, 0);
  const north = -Math.PI / 2;
  const brs6 = groups.find(group => group.id === 'BRS6');
  // BRS6 is the final sector, so move its midpoint to twelve o'clock.
  const substanceOffset = Math.PI * brs6.weight / total;
  let start = north;
  for (const group of groups) {
    group.start = start;
    group.end = start + tau * group.weight / total;
    for (const [items, offset] of [[group.items, substanceOffset], [group.foods, 0]]) {
      items.forEach((item,i) => {
        item.angle = start + offset + (group.end-start) * (i+.5) / items.length;
      });
    }
    start = group.end;
  }

  function add(parent, tag, attributes, content) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,value);
    if (content) el.textContent=content;
    parent.append(el);
    return el;
  }
  const groupLayer = add(svg,'g',{'aria-hidden':'true'});
  for (const group of groups) {
    for (const [radius, offset] of [[substanceRadius, substanceOffset], [foodRadius, 0]]) {
      const start = group.start + offset + .012;
      const end = group.end + offset - .012;
      add(groupLayer,'path',{
        d:`M ${coordinates(radius,start)} ${arc(radius,start,end)}`,
        fill:'none',stroke:colors.get(group.id),'stroke-width':4,'stroke-opacity':.59
      });
    }
  }
  const pathLayer = add(svg,'g',{'aria-hidden':'true'});
  const foodById = new Map(foods.map(item => [item.id,item]));
  const substanceById = new Map(substances.map(item => [item.id,item]));
  const paths = pairs.map(pair => {
    const substance = substanceById.get(pair.substance);
    const food = foodById.get(pair.food);
    const node = add(pathLayer, 'path', {
      class: pair.compositionOnly ? 'chord composition-chord' : 'chord', d: ribbon(food.angle, substance.angle),
      stroke: pair.compositionOnly ? '#52665d' : colors.get(food.home.brs),
      'data-food': food.id, 'data-substance': substance.id, ...(!pair.compositionOnly && {'data-brs': food.home.brs})
    });
    return {...pair, node};
  });

  const midpointRadius = (foodRadius + substanceRadius) / 2;
  const interventionLayer = add(svg, 'g', {'aria-hidden': 'true'});
  const midpointLayer = add(interventionLayer, 'g', {class: 'intervention-midpoint'});
  const interventionChords = [];
  const anchorLayer = add(svg, 'g', {'aria-hidden': 'true'});

  const nodeLayer = add(svg,'g',{});
  const nodes = [];
  const preview = document.querySelector('#intervention-preview');
  function bindInterventionPreview(node, item) {
    const finding = preview.querySelector('strong');
    const intervention = preview.querySelector('span');
    const show = () => {
      finding.textContent = item.finding || '';
      finding.hidden = !item.finding;
      intervention.textContent = item.intervention || item.name;
      preview.hidden = false;
      node.setAttribute('aria-describedby', preview.id);
    };
    const hide = () => {
      if (!node.hasAttribute('aria-describedby')) return;
      preview.hidden = true;
      node.removeAttribute('aria-describedby');
    };
    node.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(); });
    node.addEventListener('pointerleave', () => { if (document.activeElement !== node) hide(); });
    node.addEventListener('focus', show);
    node.addEventListener('blur', hide);
    node.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  }
  function addNode(kind,item,attrs) {
    const label = kind === 'system' ? `${item.id} · ${systemNames.get(item.id)}` : kind === 'intervention' && item.citations?.length ? `${item.citations[0]} · ${item.name}` : item.name;
    const node = add(nodeLayer,'g',{class:`node ${kind}`,role:'button',tabindex:0,'aria-label':label,'aria-pressed':'false',...attrs});
    nodes.push({kind,item,node,label});
    if (kind === 'intervention') bindInterventionPreview(node, item);
    else add(node,'title',{},label);
    return node;
  }
  function radialLabel(kind,item) {
    const isFood = kind === 'food';
    const radius = isFood ? foodRadius : substanceRadius;
    const degrees = item.angle * 180 / Math.PI;
    const flip = Math.cos(item.angle) < 0;
    const sign = (isFood ? 1 : -1) * (flip ? -1 : 1);
    const node = addNode(kind,item,{transform:`translate(${coordinates(radius,item.angle)}) rotate(${degrees+(flip?180:0)})`});
    const system = isFood ? item.home.brs : item.home;
    const noChords = !isFood && !item.hasChords;
    add(node,'circle',{r:3.2,fill:noChords?'var(--white)':colors.get(system),stroke:colors.get(system)});
    const label = isFood
      ? (item.name.length > 31 ? item.name.slice(0, 30) + '…' : item.name)
      : (substanceLabels.get(item.id) ?? item.name);
    add(node,'text',{x:sign*8,dy:'.34em','text-anchor':sign>0?'start':'end'},label);
  }
  foods.forEach(item => radialLabel('food',item));
  substances.forEach(item => radialLabel('substance',item));
  const centreInner = 67;
  const centreOuter = 176;
  const centreHalfGap = 2.5;
  const innerGapAngle = Math.asin(centreHalfGap / centreInner);
  const outerGapAngle = Math.asin(centreHalfGap / centreOuter);
  const sectorAngle = tau / systems.length;
  const systemAngle = index => north + (index + 1) * sectorAngle;
  groups.forEach((group, i) => {
    const angle = systemAngle(i);
    const start = angle - sectorAngle / 2;
    const end = angle + sectorAngle / 2;
    const node = addNode('system', group, {});
    add(node, 'path', {
      d: `M ${coordinates(centreOuter, start + outerGapAngle)} ${arc(centreOuter, start + outerGapAngle, end - outerGapAngle)} L ${coordinates(centreInner, end - innerGapAngle)} ${arc(centreInner, end - innerGapAngle, start + innerGapAngle)} Z`,
      fill: colors.get(group.id), 'fill-opacity': .22, stroke: colors.get(group.id), 'stroke-width': 1.4
    });
    const [labelX, labelY] = point((centreInner + centreOuter) / 2, angle);
    const horizontalOffset = group.id === 'BRS1' ? 5 : 0;
    const label = add(node, 'g', {transform: `translate(${(labelX + horizontalOffset).toFixed(2)} ${labelY.toFixed(2)})`});
    add(label, 'text', {'text-anchor': 'middle', y: -2}, group.id);
    add(label, 'text', {class: 'system-name', 'text-anchor': 'middle', y: 15}, shortNames[i]);
  });

  const title = add(svg, 'g', {class: 'wheel-legend'});
  add(title, 'text', {y: -4}, 'BRAIN');
  add(title, 'text', {y: 17}, patterns ? 'Dietary Patterns' : 'Food Wheel');

  const patternChords = [];
  if (patterns) {
    patterns.forEach((item, index) => {
      const angle = north + tau * (index + .5) / patterns.length;
      const radius = 520;
      const color = colors.get(item.connections.find(connection => connection.relevance === 'principal')?.brs) ?? '#52665d';
      for (const {brs, relevance} of item.connections) {
        const destination = systemAngle(systems.indexOf(brs));
        const control = (radius + midpointRadius) / 2;
        const chord = add(interventionLayer, 'path', {
          class: `pattern-chord ${relevance}`, stroke: colors.get(brs),
          d: `M ${coordinates(radius, angle)} C ${coordinates(control, angle)} ${coordinates(control, destination)} ${coordinates(midpointRadius, destination)}`,
          'data-pattern': item.id, 'data-brs': brs, 'data-relevance': relevance,
        });
        patternChords.push({item, brs, relevance, chord});
      }

      const [x, y] = point(radius, angle);
      const node = addNode('pattern', item, {'data-pattern': item.id, transform: `translate(${x} ${y})`});
      add(node, 'circle', {r: 12, fill: 'transparent'});
      add(node, 'circle', {r: 5, fill: color});
      const lines = item.name.replace(' — provisional', '|Provisional')
        .replace(' and phospholipid', '|and phospholipid')
        .replace('network support', '|network support')
        .replace('nutrient complementarity', 'nutrient|complementarity').split('|');
      const sign = x < 0 ? -1 : 1;
      const label = add(node, 'text', {x: 10 * sign, y: -3 * (lines.length - 1), 'text-anchor': sign > 0 ? 'start' : 'end'});
      lines.forEach((line, i) => add(label, 'tspan', {x: 10 * sign, dy: i ? '1.1em' : '.33em'}, line.trim()));
    });
  }

  for (const group of groups) {
    const entries = interventions.filter(item => item.brs === group.id);
    const middle = systemAngle(systems.indexOf(group.id));
    const halfSpan = (sectorAngle - .11) / 2;
    const start = middle - halfSpan;
    const end = middle + halfSpan;
    const color = colors.get(group.id);
    const platform = add(nodeLayer, 'g', {class: 'intervention-platform', 'data-brs': group.id, 'aria-hidden': 'true'});
    if (!patterns) add(platform, 'path', {
      d: `M ${coordinates(interventionRadius, start)} ${arc(interventionRadius, start, end)}`,
      fill: 'none', stroke: color, 'stroke-width': 3, 'stroke-opacity': entries.length ? .88 : .48
    });
    const anchor = coordinates(midpointRadius, middle);
    const marker = add(anchorLayer, 'g', {
      class: 'intervention-anchor', 'data-brs': group.id,
      transform: `translate(${anchor})`
    });
    add(marker, 'circle', {r: 7, fill: color, stroke: '#111', 'stroke-width': 1.8});
    add(midpointLayer, 'path', {
      'data-brs': group.id, stroke: color,
      d: `M ${coordinates(midpointRadius, start)} ${arc(midpointRadius, start, end)}`
    });
    const lowerHalf = Math.sin(middle) > .0001;
    const textRadius = midpointRadius - (lowerHalf ? 17 : 20);
    const [textStart, textEnd] = lowerHalf ? [end, start] : [start, end];
    const textPathId = `midpoint-label-${group.id.toLowerCase()}`;
    add(anchorLayer, 'path', {
      id: textPathId, fill: 'none', stroke: 'none',
      d: `M ${coordinates(textRadius, textStart)} ${arc(textRadius, textStart, textEnd)}`
    });
    const anchorLabel = add(anchorLayer, 'text', {class: 'midpoint-tags', 'text-anchor': 'middle'});
    add(anchorLabel, 'textPath', {href: `#${textPathId}`, startOffset: '50%'}, patterns ? '' : '• Patterns • Interventions • Preparation');
    const [numberX, numberY] = point(27, middle);
    add(marker, 'text', {
      class: 'anchor-number', x: numberX.toFixed(2), y: numberY.toFixed(2), dy: '.34em',
      fill: '#111', 'text-anchor': 'middle'
    }, group.id);
    entries.forEach((item, index) => {
      const angle = start + (end - start) * (index + .5) / entries.length;
      const controlRadius = (interventionRadius + midpointRadius) / 2;
      const chord = add(interventionLayer, 'path', {
        class: 'intervention-chord', stroke: color,
        d: `M ${coordinates(interventionRadius, angle)} C ${coordinates(controlRadius, angle)} ${coordinates(controlRadius, middle)} ${anchor}`,
        'data-brs': item.brs, 'data-intervention': item.id
      });
      interventionChords.push({item, chord});
      const degrees = angle * 180 / Math.PI;
      const flip = Math.cos(angle) < 0;
      const sign = flip ? -1 : 1;
      const node = addNode('intervention', item, {
        transform: `translate(${coordinates(interventionRadius, angle)}) rotate(${degrees + (flip ? 180 : 0)})`
      });
      add(node, 'circle', {r: 9, fill: 'transparent'});
      add(node, 'circle', {r: 4, fill: color});
      add(node, 'text', {x: 8 * sign, dy: '.34em', 'text-anchor': flip ? 'end' : 'start'},
        interventionLabels.get(item.id.split('::').at(-1)) ?? item.name);
    });
  }

  let selected = null;
  function update(active) {
    const cutoff = Number(minimumPower.value);
    const visible = [];
    for (const path of paths) {
      const qualifying = [...path.destinations].filter(([, destination]) =>
        destination.power === null ? showDocumented.checked : destination.power >= cutoff);
      const matching = qualifying.filter(([brs]) => !active || (active.kind === 'food' ? path.food === active.item.id :
        active.kind === 'substance' ? path.substance === active.item.id :
        active.kind === 'pattern' ? matchesPatternTarget(active.item, path) : brs === active.item.id));
      const compositionMatch = path.compositionOnly && showDocumented.checked && (!active ||
        (active.kind === 'pattern' && matchesPatternTarget(active.item, path)) ||
        (active.kind === 'food' && path.food === active.item.id) ||
        (active.kind === 'substance' && path.substance === active.item.id));
      const matches = compositionMatch || matching.length > 0;
      path.node.classList.toggle('is-filtered', !qualifying.length && !(path.compositionOnly && showDocumented.checked));
      path.node.classList.toggle('is-muted', Boolean(active) && !matches);
      path.node.classList.toggle('is-active', Boolean(active) && matches);
      if (matches) visible.push({...path, matching});
    }
    const rankedCount = visible.filter(path => path.power !== null).length;
    const documentedCount = visible.length - rankedCount;
    powerValue.value = `${cutoff}%`;
    minimumPower.setAttribute('aria-valuetext', `${cutoff}% minimum source power`);
    const visibleNodes = new Set(visible.flatMap(path => active?.kind === 'pattern'
      ? [path.food, path.substance]
      : [path.food, path.substance, ...path.matching.map(([brs]) => brs)]));
    if (active?.kind === 'system') {
      for (const item of interventions.filter(item => item.brs === active.item.id)) visibleNodes.add(item.id);
    }
    if (active?.kind === 'intervention') visibleNodes.add(active.item.brs);
    for (const {item, brs, chord} of patternChords) {
      const matches = active?.kind === 'pattern' ? active.item === item : active?.kind === 'system' && active.item.id === brs;
      chord.classList.toggle('is-active', matches);
      chord.classList.toggle('is-muted', Boolean(active) && !matches);
      if (matches) {
        visibleNodes.add(item.id);
        visibleNodes.add(brs);
      }
    }
    for (const node of nodes) {
      if (['intervention', 'pattern'].includes(node.kind) && !active) visibleNodes.add(node.item.id);
      node.node.classList.toggle('is-muted',(Boolean(active) || cutoff > 0 || !showDocumented.checked) && !visibleNodes.has(node.item.id) && node.item !== active?.item);
      node.node.classList.toggle('is-active', node.item === active?.item ||
        (active?.kind === 'pattern' && ['food', 'substance'].includes(node.kind) && visibleNodes.has(node.item.id)));
      node.node.setAttribute('aria-pressed', String(node.item === selected?.item));
    }
    for (const {item, chord} of interventionChords) {
      const matches = active?.kind === 'intervention' ? active.item === item :
        active?.kind === 'system' && active.item.id === item.brs;
      chord.classList.toggle('is-active', matches);
      chord.classList.toggle('is-muted', Boolean(active) && !matches);
    }
    clear.disabled = !selected;
    if (!active) {
      if (patterns) {
        const principal = patternChords.filter(link => link.relevance === 'principal').length;
        readout.textContent = `${patterns.length} constituent patterns · ${principal} principal links · ${patternChords.length - principal} wider links`;
        return;
      }
      readout.textContent = `${foods.length} foods · ${substances.length} substances · ${rankedCount} ranked chords · ${documentedCount} documented unranked chords · ${substances.filter(item=>!item.hasChords).length} substances without a food link`;
      return;
    }
    if (active.kind === 'pattern') {
      const {item} = active;
      readout.replaceChildren();
      for (const [label, value] of [
        [item.name, ''],
        ['Representative substances', item.substances],
        ['Principal food targets', item.foods],
        ['Visible food–substance targets', visible.length ? `${new Set(visible.map(path => path.food)).size} foods · ${new Set(visible.map(path => path.substance)).size} substances · ${new Set(visible.map(path => `${path.food}|${path.substance}`)).size} connections` : 'No documented connections in this wheel under the current filters.'],
        ['Principal relevance', item.connections.filter(link => link.relevance === 'principal').map(link => link.brs).join(', ')],
        ['Wider potential relevance', item.connections.filter(link => link.relevance === 'wider').map(link => link.brs).join(', ')],
      ]) {
        if (label !== item.name && !value) continue;
        const line = document.createElement('p');
        const heading = document.createElement('strong');
        heading.textContent = label;
        line.append(heading);
        if (value) line.append(' · ', value);
        readout.append(line);
      }
      return;
    }
    if (active.kind === 'intervention') {
      const item = active.item;
      const source = document.createElement('a');
      source.href = item.source;
      source.textContent = item.citation;
      const studies = item.citations?.length ? ` Studies: ${item.citations.join(', ')}.` : '';
      readout.replaceChildren(`${item.name} · ${item.brs}. ${item.context}${studies} `, source);
      return;
    }
    if (visible.length && visible.every(path => path.compositionOnly)) {
      readout.replaceChildren(`${active.label} · Documented food composition. `);
      for (const path of visible) {
        const source = document.createElement('a');
        source.href = path.source;
        source.textContent = `${path.foodName} → ${path.substanceName}`;
        readout.append(source, ' ');
      }
      return;
    }
    const brs = systems.filter(id => visible.some(path => path.matching.some(([brs]) => brs === id)));
    const placement = active.kind === 'food' ? ` · Placed with ${substanceById.get(active.item.home.substance).name} in ${active.item.home.brs}` :
      active.kind === 'substance' ? ` · Placed in ${active.item.home}` : '';
    const evidence = [...new Set(visible.flatMap(path => path.matching.flatMap(([, destination]) => [...destination.layers])))];
    const summary = visible.length ? `${rankedCount} ranked · ${documentedCount} unranked · ${brs.join(' · ')}` :
      active.kind === 'substance' && !active.item.hasChords ? 'No food link in this snapshot' : 'No connections with these filters';
    readout.textContent = `${active.label}${placement} · ${summary}${evidence.length ? ` · ${evidence.join('; ')}` : ''}`;
  }
  function select(node) {
    selected = selected?.item === node.item ? null : node;
    update(selected);
  }
  for (const node of nodes) {
    node.node.addEventListener('click', () => select(node));
    node.node.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      select(node);
    });
  }
  minimumPower.addEventListener('input', () => update(selected));
  showDocumented.addEventListener('change', () => update(selected));
  clear.addEventListener('click', () => {selected = null; update(null);});
  selectAll.addEventListener('click', () => {
    selected = null;
    minimumPower.value = minimumPower.min;
    showDocumented.checked = true;
    update(null);
  });
  svg.addEventListener('keydown', event => {if (event.key === 'Escape') {selected = null; update(null);}});
  selected = nodes.find(node => node.kind === 'food' && node.item.id === initialFood) ?? null;
  update(selected);
  if (initialFood && !selected) {
    readout.textContent = 'This food is outside the current Food Wheel snapshot. Select another food to explore its connections.';
  }
}

if (typeof document !== 'undefined') {
  const readout = document.querySelector('#readout');
  const params = new URLSearchParams(location.search);
  const view = params.get('view');
  const constituentView = view === 'constituent';
  const lifestyleView = view === 'lifestyle';
  const combinedView = view === 'combined';
  if (!constituentView) document.querySelector('#wheel').setAttribute('viewBox', '-740 -740 1480 1480');
  if (lifestyleView) {
    document.title = 'BRAIN Food Wheel · Lifestyle Levers';
    document.querySelector('h1').textContent = 'Lifestyle Levers';
    document.querySelector('#sop-view').removeAttribute('aria-current');
    document.querySelector('#lifestyle-view').setAttribute('aria-current', 'page');
  }
  if (combinedView) {
    document.title = 'BRAIN Food Wheel · SOPs and Lifestyle Levers';
    document.querySelector('h1').textContent = 'SOPs and Lifestyle Levers';
    document.querySelector('#sop-view').removeAttribute('aria-current');
    document.querySelector('#combined-view').setAttribute('aria-current', 'page');
  }
  if (constituentView) {
    document.title = 'BRAIN Dietary Pattern Wheel · Constituent Dietary Patterns';
    document.querySelector('h1').textContent = 'Constituent Dietary Patterns';
    document.querySelector('#wheel').setAttribute('aria-label', 'Constituent dietary patterns around six biological regulatory systems');
    document.querySelector('#wheel-intro').textContent = 'Select a pattern to see its representative substances, food targets and highlighted food–substance and BRS connections.';
    document.querySelector('#sop-view').removeAttribute('aria-current');
    document.querySelector('#constituent-view').setAttribute('aria-current', 'page');
    document.querySelector('#pattern-legend').hidden = false;
    document.querySelector('footer').textContent = 'Pattern lines show biological relevance from the Blueprint matrix. Food composition links show documented presence. The source-power filter applies to ranked food connections.';
  }
  try {
    const responses = await Promise.all([fetch('../display-network.json'), fetch('./canonical-links.json'), fetch(constituentView ? './constituent-patterns.json' : './interventions.generated.json')]);
    for (const response of responses) {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
    }
    const [base, additions, viewData] = await Promise.all(responses.map(response => response.json()));
    const interventions = constituentView ? [] : combinedView
      ? [...viewData.sop, ...viewData.lifestyle]
      : viewData[lifestyleView ? 'lifestyle' : 'sop'];
    draw(withCanonicalLinks(base, additions), interventions, constituentView ? viewData : null, document.querySelector('#wheel'), readout, document.querySelector('#clear'), document.querySelector('#select-all'),
      document.querySelector('#minimum-power'), document.querySelector('#power-value'), document.querySelector('#show-documented'), params.get('food'));
  } catch (error) {
    readout.textContent = 'Food Wheel data could not be loaded.';
    console.error(error);
  }
}
