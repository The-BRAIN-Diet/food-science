import {addViewControls} from '../view-theme.mjs';

const id = new URLSearchParams(location.search).get('verifiedFood');
const root = document.querySelector('#verified-food');
document.querySelector('#overview').hidden = true;
document.querySelector('#explorer').hidden = true;
root.hidden = false;
document.querySelector('#foodJump').hidden = true;
document.querySelector('#back').hidden = true;
document.querySelector('#home').onclick = () => location.assign('./');

function add(parent, tag, content) {
  const element = document.createElement(tag);
  if (content) element.textContent = content;
  parent.append(element);
  return element;
}

function link(parent, text, href) {
  if (!href || !/^(?:\/(?!\/)|https?:\/\/)/i.test(href)) return;
  const element = add(parent, 'a', text);
  element.href = href;
}

function text(parent, value) {
  const content = [value].flat().filter(item => typeof item === 'string' && item.trim()).join(' ');
  if (content) add(parent, 'p', content);
}

function show(food, systemsIndex) {
  document.title = `${food.title} · Verified biological relationships`;
  root.replaceChildren();
  link(add(root, 'p'), `Back to ${food.title}`, `/docs/foods/${food.id}/`);
  add(root, 'h1', `${food.title} · Verified biological relationships`);
  text(root, `${food.relationships.length} verified relationships. Each record applies to the food form shown. Dietary provision does not establish a clinical effect.`);
  const systems = new Map();
  for (const row of food.relationships) {
    const subsystem = row.brs === 'BRS-X' ? row.pm_page?.match(/\/brs-x\/([^/]+)/)?.[1] : null;
    const systemId = subsystem ? `BRS-X/${subsystem}` : row.brs;
    if (!systems.has(systemId)) {
      const section = add(root, 'section');
      const system = systemsIndex.find(item => item.id === systemId);
      const label = subsystem ? `BRS-X(${subsystem === 'ecs' ? 'ECS' : subsystem[0].toUpperCase() + subsystem.slice(1)})` : systemId;
      add(section, 'h2', [label, system?.name].filter(Boolean).join(' · '));
      const table = add(section, 'table');
      table.className = 'scientific-matrix';
      const headings = add(add(table, 'thead'), 'tr');
      for (const title of ['Substance', 'Mechanism', 'Evidence']) {
        add(headings, 'th', title).scope = 'col';
      }
      systems.set(systemId, {body: add(table, 'tbody'), system});
    }
    const {body, system} = systems.get(systemId);
    const line = add(body, 'tr');
    if (system?.color) line.style.setProperty('--brs-accent-identity', system.color);
    add(line, 'td', row.input);
    link(add(line, 'td'), row.pm, row.pm_page);
    const entry = add(add(line, 'td'), 'details');
    entry.dataset.relationshipId = row.id;
    add(entry, 'summary', 'Evidence and food forms');
    text(entry, [row.inputType, row.type && `Type ${row.type}`, row.classification].filter(Boolean).join(' · '));
    text(entry, row.biological_role);
    text(entry, row.limitation);
    text(entry, row.dietaryInputNote);
    if (row.projectionStatus === 'blocked') {
      text(entry, 'Conversion remains unverified for the food forms shown. The verified observations below apply to the compounds measured in those forms.');
    }
    const evidence = add(entry, 'ul');
    for (const finding of row.evidence?.finding_ids ?? []) {
      link(add(evidence, 'li'), `Finding ${finding}`, `${row.pm_page}#${finding.toLowerCase()}`);
    }
    for (const citation of row.evidence?.citation_keys ?? []) {
      link(add(evidence, 'li'), `Citation · ${citation}`, `/docs/papers/BRAIN-Diet-References#${encodeURIComponent(citation)}`);
    }
    if (!evidence.children.length) link(add(evidence, 'li'), 'PM evidence', row.pm_page);

    for (const target of row.targets) {
      const form = add(entry, 'section');
      form.dataset.targetId = target.id;
      add(form, 'h4', [target.material, target.preparation, target.chemicalForm].filter(Boolean).join(' · ') || 'Food form');
      text(form, target.qualification);
      text(form, target.limitations);
      for (const source of [...(target.evidence ?? []), ...(target.presence ?? []), ...(target.observations ?? [])]) {
        const amount = source.value !== undefined ? [source.value, source.unit, source.basis].filter(Boolean).join(' · ') : '';
        const paragraph = add(form, 'p', [amount, source.source_note || source.evidence || source.notes, source.limitations].filter(Boolean).join(' '));
        if (source.source_reference?.startsWith('#')) {
          link(paragraph, ' Food source', `/docs/foods/${food.id}${source.source_reference}`);
        } else if (source.source_url) {
          link(paragraph, ' Source record', source.source_url);
        }
        if (!paragraph.textContent) paragraph.remove();
      }
    }
  }
}

try {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id ?? '')) throw new Error('Invalid food ID');
  const response = await fetch(`generated/verified-foods/${id}.json`);
  if (!response.ok) throw new Error('Food relationships unavailable');
  const food = await response.json();
  if (food.id !== id) throw new Error('Food identity mismatch');
  const {systems} = await fetch('pm-sources.json').then(response => response.json());
  show(food, systems);
} catch {
  root.replaceChildren();
  add(root, 'h1', 'Verified biological relationships');
  text(root, 'The relationships for this food could not be loaded.');
}
link(add(root, 'p'), 'Open Biology Explorer overview', new URL('./', location.href).pathname);
addViewControls({anchor: document.querySelector('header'), diagram: () => root, fileStem: 'brain-verified-food-relationships'});
