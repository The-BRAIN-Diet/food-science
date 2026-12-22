import fs from 'node:fs';
import path from 'node:path';
import {createHash, verify} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';

export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
export const viewports = {desktop:{width:1440,height:1000}, mobile:{width:390,height:844}};

export function readApproval(directory, trustedKey, candidateTree) {
  if (!directory || !trustedKey) throw Error('FP-02: protected reviewer approval is unavailable');
  const bytes = fs.readFileSync(path.join(directory,'approval.json'));
  const signature = fs.readFileSync(path.join(directory,'approval.sig'));
  if (!verify(null,bytes,trustedKey,signature)) throw Error('FP-02: independent approval signature is invalid');
  const approval = JSON.parse(bytes);
  if (approval.version !== 3 || approval.candidateTree !== candidateTree) {
    throw Error('FP-02: stale approval for another candidate or policy');
  }
  const readArtifact = file => {
    const bytes = fs.readFileSync(path.join(directory,file));
    if (digest(bytes) !== approval.artifacts?.[file]) throw Error('FP-12: artifact digest mismatch: ' + file);
    return bytes;
  };
  const renders = JSON.parse(readArtifact('render-probes.json'));
  if (renders.candidateTree !== candidateTree ||
      renders.contractDigest !== digest(JSON.stringify(approval.contracts))) {
    throw Error('FP-12: browser results do not match the candidate and reviewed contract');
  }
  if (!approval.contracts || !renders.pages ||
      !isDeepStrictEqual(Object.keys(renders.pages).sort(),Object.keys(approval.contracts).sort())) {
    throw Error('FP-12: browser report scope does not match the reviewed contracts');
  }
  return {approval, renders:renders.pages, buildDigest:renders.buildDigest, mode:renders.mode, readArtifact};
}

export function validContract(contract) {
  return contract && Array.isArray(contract.sections) && contract.sections[0] === 'overview' &&
    new Set(contract.sections).size === contract.sections.length &&
    Array.isArray(contract.heroLinks) && new Set(contract.heroLinks).size === contract.heroLinks.length &&
    contract.heroLinks.every(link => link.startsWith('#') && contract.sections.includes(link.slice(1))) &&
    Array.isArray(contract.evidenceLinks) &&
    (contract.evidenceCounterparts === undefined || Array.isArray(contract.evidenceCounterparts) &&
      new Set(contract.evidenceCounterparts).size === contract.evidenceCounterparts.length &&
      contract.evidenceCounterparts.every(id => typeof id === 'string' && /^[a-z0-9-]+$/.test(id))) &&
    (contract.substanceLinks === undefined || Array.isArray(contract.substanceLinks) &&
      new Set(contract.substanceLinks).size === contract.substanceLinks.length &&
      contract.substanceLinks.every(href => typeof href === 'string' && /^\/docs\/substances\/[a-z0-9/-]+$/.test(href))) &&
    contract.sections.includes('biological-exploration') === contract.heroLinks.includes('#biological-exploration') &&
    (!contract.evidenceLinks.length || contract.sections.includes('biological-exploration')) &&
    (contract.visibleText ?? []).every(check => contract.sections.includes(check.section) &&
      (check.quantity ? (check.rowId || check.selector) && check.quantity.cell?.trim() &&
        Number.isFinite(check.quantity.value) && check.quantity.unit?.trim() &&
        Number.isInteger(check.quantity.decimals) && check.quantity.decimals >= 0 && check.quantity.decimals <= 8
        : check.text?.trim()));
}

export function assertRendered(slug, contract, rendered, readArtifact) {
  if (!validContract(contract)) throw Error('FP-12: missing or invalid required contract: ' + slug);
  for (const [view, viewport] of Object.entries(viewports)) {
    const row = rendered?.[view];
    const capture = slug + '-' + view + '.png';
    if (row?.passed !== true || row.capture !== capture ||
        !isDeepStrictEqual(row.viewport, viewport) ||
        !isDeepStrictEqual(row.sections, contract.sections) ||
        !isDeepStrictEqual(row.heroLinks, contract.heroLinks) ||
        !isDeepStrictEqual(row.evidenceLinks, [...new Set(contract.evidenceLinks)].sort()) ||
        !isDeepStrictEqual(row.visibleText, contract.visibleText ?? []) ||
        !isDeepStrictEqual(row.citations ?? [], contract.citations ?? []) ||
        !isDeepStrictEqual(row.evidenceCounterparts, contract.evidenceCounterparts) ||
        !isDeepStrictEqual(row.substanceLinks, contract.substanceLinks && [...contract.substanceLinks].sort()) ||
        !isDeepStrictEqual(row.populatedSections ?? [], contract.populatedSections ?? [])) {
      throw Error('FP-12: missing or failed functional acceptance: ' + slug + ' ' + view);
    }
    const image = readArtifact(capture);
    if (!image.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))) {
      throw Error('FP-12: invalid capture: ' + capture);
    }
  }
}

export function assertRoster(roster, historical, current) {
  if (!roster || Array.isArray(roster)) throw Error('FP-01: independent route roster missing');
  for (const slug of new Set([...historical,...current,...Object.keys(roster)])) {
    const route = roster[slug];
    if (!route || !['active','retired','excluded','utility','redirect'].includes(route.status) ||
        (route.status !== 'active' && (!route.basis || !route.reason)) ||
        (route.status === 'redirect' && (!route.replacement || roster[route.replacement]?.status !== 'active')) ||
        (route.status === 'active' && !current.has(slug))) {
      throw Error('FP-01: missing or invalid route disposition: ' + slug);
    }
  }
}

export function panelIssues(panels, servings, sourceData) {
  const issues = [];
  if (!Array.isArray(panels) || !Array.isArray(servings)) return ['Missing reviewed panel or serving inventory.'];
  const identity = panel => ['record','material','preparation','basis'].map(key => panel?.[key]);
  const ids = new Set();
  for (const panel of panels) {
    if (!panel.id || ids.has(panel.id) || identity(panel).some(value => typeof value !== 'string' || !value.trim()) ||
        !Array.isArray(panel.values) || !panel.values.length ||
        panel.values.some(value => !value.nutrient || !['g','mg','µg','kcal','kJ','IU'].includes(value.unit) ||
          !Number.isFinite(value.amount))) issues.push('Invalid quantitative panel identity or units: ' + panel.id);
    ids.add(panel.id);
  }
  if (sourceData) {
    const currentValues = Object.entries(sourceData.nutrition_per_100g ?? {})
      .filter(([, value]) => Number.isFinite(value));
    const preparation = material => /\b(?:cooked|boiled|braised|steamed|baked|fried)\b/i.test(material ?? '')
      ? 'cooked' : /\braw\b/i.test(material ?? '') ? 'raw' : null;
    const weight = {g:1000,mg:1,'µg':0.001};
    const amountMatches = (a, au, b, bu) => au === bu ? a === b :
      Boolean(weight[au] && weight[bu] && Math.abs(a*weight[au]-b*weight[bu]) < 1e-9);
    const primary = panels.filter(panel => panel.role === 'primary');
    if (currentValues.length) {
      const record = sourceData.nutrition_source;
      const panel = primary[0];
      const sourceId = record?.fdc_id ? 'FDC ' + record.fdc_id : record?.source_url ?? record?.record_id;
      if (primary.length !== 1 || !sourceId || panel?.record !== sourceId ||
          panel.material !== record.food_name || panel.basis !== record.basis ||
          panel.preparation !== (record.preparation ?? preparation(record.food_name)) ||
          !currentValues.every(([key, amount]) => panel.values.some(value => value.sourceKey === key &&
            amountMatches(value.amount,value.unit,amount,key.split('_').at(-1).replace(/^ug$/,'µg'))))) {
        issues.push('Primary quantitative panel differs from the canonical preparation-specific source.');
      }
    }
    for (const record of sourceData.nutrition_supplementary_sources ?? []) {
      if (!Number.isFinite(record.value)) continue;
      if (!record.source_url || !record.material || !record.preparation || !record.basis ||
          !panels.some(panel => panel.role !== 'primary' && panel.record === record.source_url &&
          panel.material === record.material && panel.preparation === record.preparation && panel.basis === record.basis &&
          panel.values.some(value => value.sourceKey === record.key &&
            amountMatches(value.amount,value.unit,record.value,record.unit === 'ug' ? 'µg' : record.unit)))) {
        issues.push('Quantitative supplementary observation lacks a separate reviewed source: ' + record.key);
      }
    }
  }
  for (const serving of servings) {
    const panel = panels.find(item => item.id === serving.panelId);
    if (!panel || !Number.isFinite(serving.grams) || serving.grams <= 0 ||
        serving.basis !== 'edible weight' || !serving.portionRecord ||
        !isDeepStrictEqual(identity(panel).slice(0,3), identity(serving).slice(0,3))) {
      issues.push('Serving does not match its quantitative material: ' + serving.panelId);
    }
  }
  return issues;
}
