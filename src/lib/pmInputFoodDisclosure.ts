import {scfaRelatedSources} from '../data/scfaRelatedSources.mjs';
import {relatedFoodsForInput, relatedViaLabel, renderRelatedFoodSources} from '../data/relatedSubstanceRelationships.mjs';
import {isCanonicalAnimalSource} from '../data/documentedFoodSources.mjs';
import publishedRanking from '../data/rankedFoodSources.generated.json';
// Local PM pages use the same review snapshot as the reference-pool viewers.
const rankedSnapshot = process.env.NODE_ENV === 'development'
    ? require('../../review/ranked-food-reconciliation/reference-pool/ranking.json')
    : publishedRanking;
import {rankedSourcesForRelationships} from '../data/rankedFoodSources.mjs';
import {informationIcon, renderCoverageWarning, foodTargetCoverageWarning, inputCoverageWarnings} from "./foodTargetTraceability.mjs";
import generatedScopes from "../data/inputMappingScopes.mjs";
import {formatAggregateSumForDropdown} from './aggregateFoodComposition.mjs';
import { selectBrsReviewData, canonicalInputSection } from "../data/inputSubstanceFoodSelection.mjs";
/** Read-only display of generated PM input joins; no hand-maintained food lists. */
export type MappingData = {
    pilot_pms: string[];
    relationships: any[];
    food_sources: any[];
    substances: any[];
};
const norm = (v: string) => String(v || '').toLowerCase().replace(/\s+/g, ' ').trim();
function esc(v: unknown) { return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
const isProbablyAnimalSource = isCanonicalAnimalSource;
function analyticalQualification(obs: any): string {
    const publicNotes = [obs.public_note, obs.material_limitations, obs.notes,
        obs.limitations !== obs.source_note ? obs.limitations : null].filter(Boolean);
    return [...new Set(publicNotes.length ? publicNotes : [obs.limitations || obs.source_note].filter(Boolean))].join(' ');
}
/** Provenance alone is not a public analytical qualification. Keep it on the food page. */
function hasCompactFoodMeasurement(obs: any): boolean {
    return obs?.verified === true && typeof obs.display === 'string' && !!obs.display.trim()
        && /^per\s*100\s*g\s+(edible portion|edible material|of food)$/i.test(obs.basis || '')
        && !obs.public_note && !obs.material_limitations && !obs.notes
        && (!obs.limitations || obs.limitations === obs.source_note);
}
function strongestAmount(source: any): number {
    const values = (source.observations || []).filter((o: any) => o.verified === true)
        .flatMap((o: any) => [o.high, o.low]).filter((v: any) => typeof v === 'number' && Number.isFinite(v));
    return values.length ? Math.max(...values) : -Infinity;
}
/** Keep measured observations distinct; qualitative provenance does not multiply food rows. */
export function selectFoodDisclosureSources(sources: any[]): any[] {
    if (sources.length && sources.every(source=>source.projection_kind === 'constituent-composition')) return [...sources].sort((a,b)=>strongestAmount(b)-strongestAmount(a)).slice(0,10);
    const seen = new Set<string>();
    const items = sources.flatMap(source => {
        const visible = (record: any) => !['internal-only', 'excluded-error', 'substance-only'].includes(record.public_display);
        if (source.observations?.length && !source.observations.some(visible)) return [];
        const observations = source.observations?.length ? source.observations.filter(visible) : (source.presence_records || [])
            .filter((record: any) => !['internal-only', 'excluded-error', 'substance-only'].includes(record.public_display))
            // All presence records remain on the source. One display row represents
            // this canonical food/substance/material/preparation identity.
            .slice(0, 1)
            .map((record: any) => ({ ...record, verified: false, source_note: record.source_note || record.evidence }));
        return (observations.length ? observations : [null]).flatMap((obs: any) => {
            const key = obs?.id || obs?.record || JSON.stringify([source.id, obs]);
            if (seen.has(key)) return [];
            seen.add(key);
            return [{ ...source, material: obs?.material ?? source.material,
                preparation: obs && Object.hasOwn(obs, 'preparation') ? obs.preparation : source.preparation,
                observations: obs ? [obs] : [] }];
        });
    });
    const ordinary = items.filter(item => !analyticalQualification(item.observations[0] || {}));
    const qualified = items.filter(item => analyticalQualification(item.observations[0] || {}));
    const alphabetical = (a: any, b: any) => String(a.food_title).localeCompare(String(b.food_title));
    ordinary.sort((a, b) => strongestAmount(b) - strongestAmount(a) || alphabetical(a, b));
    const groups = new Map<string, any[]>();
    for (const item of qualified) {
        const obs = item.observations[0];
        // Explicit adjudication plus identical analyte, units and full basis. Never citation matching.
        // Legacy preparation-only groups do not establish analytical comparability.
        const key = obs.verified === true && obs.rank_eligible === true && obs.comparison_group && !/^(edible|dry)::/.test(obs.comparison_group)
            ? JSON.stringify([item.substance_id, obs.unit, obs.basis, obs.comparison_group]) : '';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(item);
    }
    const qualifiedItems = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).flatMap(([key, group]) => {
        const validRanges = group.every(item => Number.isFinite(item.observations[0].low) &&
            Number.isFinite(item.observations[0].high) && item.observations[0].low <= item.observations[0].high);
        const overlaps = group.some((item, index) => group.slice(index + 1).some(other => {
            const a = item.observations[0], b = other.observations[0];
            return (a.low !== a.high || b.low !== b.high) && a.low <= b.high && b.low <= a.high;
        }));
        const comparable = !!key && validRanges && !overlaps;
        group.sort(comparable ? (a, b) => strongestAmount(b) - strongestAmount(a) || alphabetical(a, b) : alphabetical);
        return group.map(item => ({ ...item, comparisonNotice: comparable
            ? `Comparison group: ${group[0].observations[0].comparison_group}. Concentration order applies only within this analytical comparison group; it does not establish dietary availability or effectiveness.`
            : 'Analytical comparability is not established; no concentration ranking.' }));
    });
    // Preserve the ordinary top-five convention; never truncate distinct qualified observations.
    const ordinaryFoods = new Set(ordinary.slice(0, 5).map(item => item.food_id));
    const selectedOrdinary = ordinary.filter(item => ordinaryFoods.has(item.food_id));
    const measurements = qualifiedItems.filter(item => Number.isFinite(item.observations[0].value) || Array.isArray(item.observations[0].range));
    const presence = qualifiedItems.filter(item => !measurements.includes(item));
    const presenceFoods = new Set(presence.slice(0, Math.max(0, 5 - selectedOrdinary.length - measurements.length)).map(item => item.food_id));
    return [...selectedOrdinary, ...measurements, ...presence.filter(item => presenceFoods.has(item.food_id))];
}
/** Public label only. Stored bases keep their analytical wording for comparison. */
function publicFoodBasis(basis: string): string {
    return basis.replace(/\s+edible portion\b/gi, '').replace(/[ \t]{2,}/g, ' ').trim();
}
function formatFoodAmount(source: any): string {
    const obs = (source.observations || [])[0];
    if (obs?.verified !== true || !obs?.display) return 'value not known';
    if (source.projection_kind === 'constituent-composition' && source.aggregate_composition) {
        return `${formatAggregateSumForDropdown(source.aggregate_composition.eaa_g)} g per 100 g`;
    }
    const basis = publicFoodBasis(String(obs.basis || '').trim());
    if (analyticalQualification(obs)) return `${esc(obs.display)} (${esc(basis || 'measurement basis not established')})`;
    return `${esc(obs.display)}${/per\s*100\s*g/i.test(basis) ? ' per 100 g' : basis ? ` (${esc(basis)})` : ' (measurement basis not established)'}`;
}
function formatFoodPrep(source: any): string {
    const preparation = String(source.preparation || '').trim().toLowerCase();
    if (preparation === 'uncooked') return 'raw';
    if (preparation === 'oil') return 'oil';
    return esc(source.preparation || 'form not known');
}
function sourceReference(source: any, obs: any): string {
    const reference = String(obs.source_reference || '');
    const href = reference.startsWith('#') ? source.food_page + reference : obs.source_url;
    if (!href || !/^(?:https?:\/\/|\/docs\/)/.test(href)) return '';
    return ` · <a href="${esc(href)}">${esc(reference || 'Source')}</a>`;
}
function renderCompactFoodSourceItem(source: any): string {
    if (source.related_via) {
        return `<span class="pm-input-food-row" data-related-source="true" data-quantity="none"><span class="pm-input-food-name"><a href="${esc(source.food_page)}">${esc(source.food_title)}</a></span><span class="pm-input-food-source-meta"> via ${esc(source.related_via)}</span><span class="pm-input-food-source-meta pm-input-food-preparation"> - ${formatFoodPrep(source)}</span></span>`;
    }
    // Align comparable quantities without rewriting non-standard measurement bases.
    const amount = formatFoodAmount(source);
    const standard = amount.match(/^(.+?) (µg|μg|mg|g|kg|IU|kcal) per 100 g$/);
    const quantity = standard
        ? `<span class="pm-input-food-number">${standard[1]}</span> <span class="pm-input-food-unit">${standard[2]}</span> <span class="pm-input-food-basis">per 100 g</span>`
        : amount;
    return `<span class="pm-input-food-row"><span class="pm-input-food-name"><a href="${esc(source.food_page)}">${esc(source.food_title)}</a></span><span class="pm-input-food-source-meta pm-input-food-amount${standard ? ' pm-input-food-amount--standard' : ''}"> ${quantity}</span><span class="pm-input-food-source-meta pm-input-food-preparation"> - ${formatFoodPrep(source)}</span></span>`;
}
export function renderFoodSourceItem(source: any): string {
    const missingPreparation = !String(source.preparation || '').trim();
    const qualityAttrs = missingPreparation
        ? ` data-quality-flag="missing-preparation" data-food-source-id="${esc(source.id || '')}" data-food-id="${esc(source.food_id || '')}" data-substance-id="${esc(source.substance_id || '')}"`
        : '';
    const qualityClass = missingPreparation ? ' pm-input-food-source-meta--review' : '';
    const obs = (source.observations || [])[0] || {};
    if (hasCompactFoodMeasurement(obs)) {
        return `<a href="${esc(source.food_page)}">${esc(source.food_title)}</a><span class="pm-input-food-source-meta${qualityClass}"${qualityAttrs}> — ${esc(obs.display)} per 100 g · ${formatFoodPrep(source)}</span>`;
    }
    const qualification = analyticalQualification(obs);
    const detail = qualification ? ` · Studied material: ${esc(source.material || 'not reported')} · Analytical qualification: ${esc(qualification)}` : '';
    const comparison = source.comparisonNotice ? ` <span>${esc(source.comparisonNotice)}</span>` : '';
    const reference = sourceReference(source, obs);
    return `<a href="${esc(source.food_page)}">${esc(source.food_title)}</a><span class="pm-input-food-source-meta${qualityClass}"${qualityAttrs}> — ${formatFoodAmount(source)} · ${formatFoodPrep(source)}</span>${detail || comparison || reference ? `<details class="pm-input-food-analytical-detail"><summary>Source qualifications</summary><p>${detail}${reference}${comparison}</p></details>` : ''}`;
}
export function renderProvenance(_source: any): string {
    return '';
}
function updateFoodArrow(details: HTMLDetailsElement) {
    const arrow = details.querySelector<HTMLElement>('.pm-input-food-source-arrow');
    if (arrow) arrow.textContent = details.open ? '▼' : '▶';
}
function attachFoodDisclosureBehaviour(details: HTMLDetailsElement) {
    details.dataset.pmInputFoodPinned = 'false';
    const summary = details.querySelector('summary');
    details.addEventListener('toggle', () => updateFoodArrow(details));
    summary?.addEventListener('pointerenter', (event) => {
        if ((event as PointerEvent).pointerType === 'touch') return;
        details.open = true;
        updateFoodArrow(details);
    });
    details.addEventListener('pointerleave', (event) => {
        if ((event as PointerEvent).pointerType === 'touch') return;
        if (details.dataset.pmInputFoodPinned === 'true' || details.contains(document.activeElement)) return;
        details.open = false;
        updateFoodArrow(details);
    });
    summary?.addEventListener('click', (event) => {
        // Hover may already have opened the disclosure. The first click pins it
        // open instead of letting the native toggle immediately close it.
        event.preventDefault();
        details.open = details.dataset.pmInputFoodPinned !== 'true';
        details.dataset.pmInputFoodPinned = details.open ? 'true' : 'false';
        updateFoodArrow(details);
    });
}
export function renderFoodSourceSummary(kind: string, top?: any): string {
    return top
        ? `<span class="pm-input-food-source-arrow" aria-hidden="true">▶</span><span class="pm-input-food-source-kind">${esc(kind)} -</span> ${renderCompactFoodSourceItem(top)}`
        : `<span class="pm-input-food-source-arrow" aria-hidden="true">▶</span><span class="pm-input-food-source-kind">${esc(kind)} -</span> <span class="pm-input-food-source-empty">No verified sources yet</span>`;
}
export function renderFoodMappingNotes(sources: any[]): string {
    const warnings = [...new Set(sources.filter(source => source.mapping_status === 'research-supported-provisional')
        .map(source => foodTargetCoverageWarning(source)))];
    return warnings.length ? `<details class="pm-input-food-analytical-detail pm-input-food-mapping-notes"><summary>Food-source mapping notes</summary>${warnings.map(warning => renderCoverageWarning([warning])).join('')}</details>` : '';
}
function attachFoodMappingIcon(row: HTMLElement, source: any) {
    if (source?.mapping_status !== 'research-supported-provisional') return;
    row.querySelector('.pm-input-food-name a')?.insertAdjacentHTML('afterend', informationIcon(foodTargetCoverageWarning(source)));
}
function createFoodSourceDetails(kind: string, sources: any[], preselected = false): HTMLDetailsElement {
    const selected = preselected ? sources : selectFoodDisclosureSources(sources);
    const box = document.createElement('details');
    box.className = 'pm-input-food-sources';
    box.dataset.foodSourceKind = kind.toLowerCase().replace(/\s+/g, '-');
    if (preselected) box.dataset.rankedSnapshot = rankedSnapshot.snapshot_id;
    const summary = document.createElement('summary');
    const top = selected[0];
    const annotate = (el: HTMLElement, source: any) => { if (preselected && source) { el.dataset.foodId=source.food_id; el.dataset.substanceId=source.substance_id; el.dataset.rank=String(source.rank); el.dataset.relativePower=String(source.relative_power); el.dataset.observationId=source.observations[0]?.record; } };
    annotate(summary, top);
    summary.innerHTML = renderFoodSourceSummary(kind, top);
    if (preselected && !top) summary.querySelector('.pm-input-food-source-empty')!.textContent='No qualifying ranked sources';
    attachFoodMappingIcon(summary, top);
    summary.querySelectorAll('a').forEach((a) => a.addEventListener('click', (event) => event.stopPropagation()));
    box.append(summary);
    if (preselected && top) box.insertAdjacentHTML('beforeend', renderProvenance(top));
    if (selected.length > 1) {
        const list = document.createElement('ul');
        selected.slice(1).forEach(source => {
            const item = document.createElement('li');
            item.innerHTML = renderCompactFoodSourceItem(source);
            annotate(item, source);
            if (preselected) item.insertAdjacentHTML('beforeend', renderProvenance(source));
            attachFoodMappingIcon(item, source);
            item.title = source.material || '';
            list.append(item);
        });
        box.append(list);
    }
    const explained = selected.filter(source=>source.aggregate_composition || source.food_delivery_notes);
    if (explained.length) {
        const detail=document.createElement('details'); detail.className='pm-input-food-analytical-detail';
        const label=document.createElement('summary'); label.textContent=explained.some(s=>s.aggregate_composition)?'Amino-acid sum, protein & portions':'Composition & delivery qualification'; detail.append(label);
        if (explained.some(s=>s.aggregate_composition)) { const p=document.createElement('p'); p.textContent='Amounts sum nine separately reported amino acids per 100 g of the stated edible form. Water content and portions differ; this is not a protein-quality ranking, intervention dose or complete-meal requirement.'; detail.append(p); }
        for (const source of explained) {
            const p=document.createElement('p'), a=source.aggregate_composition;
            p.textContent=a?`${source.food_title}: ${a.eaa_g} g summed amino acids and ${a.protein_g} g protein per 100 g. ${a.profile.portion.label} (${a.portion_grams} g): ${a.portion_eaa_g} g amino acids and ${a.portion_protein_g} g protein.`:`${source.food_title}: ${source.chemical_form || ''}. ${source.food_delivery_notes}`;
            const link=document.createElement('a'); link.href=source.food_page+(a?'#amino-acid-composition':''); link.textContent=' Source and qualifications'; p.append(link); detail.append(p);
        }
        box.append(detail);
    }
    // Keep exact food-record qualifications accessible by click, tap and keyboard,
    // including records outside the compact first-five preview.
    box.insertAdjacentHTML('beforeend', renderFoodMappingNotes(sources));
    attachFoodDisclosureBehaviour(box);
    return box;
}
export function renderDocumentedFoodSources(sources: any[], label = "Documented, unranked sources"): string {
    if (!sources.length) return '';
    const items = sources.map(source => {
        const observation = source.observations?.[0];
        const measuredLabel = observation ? `${source.measurement_kind === 'estimated' ? 'Sequence-derived estimate' : source.measurement_kind === 'calculated' ? 'Calculated from measurements' : 'Measured'} — not ranked: ${observation.range ? observation.range.join('–') : observation.value} ${observation.unit} ${publicFoodBasis(String(observation.basis || ''))} · ${observation.unranked_reason}` : null;
        const notes = [...new Set([source.mapping_status === 'research-supported-provisional' ? 'Research-supported provisional food mapping; source-specific observation retained without asserting material equivalence.' : null, observation?.source_note, observation?.limitations, observation?.original_observation, observation?.calculation, source.chemical_form, source.material, source.food_delivery_notes,
            source.preparation_effects, source.absorption_evidence, ...(source.qualification || []),
            ...source.presence_records.flatMap((p:any) => [p.public_note, p.limitations, p.evidence, p.source_note])]
            .filter(Boolean).map(v => typeof v === 'string' ? v : JSON.stringify(v)))];
        const refs = [...source.presence_records, ...(source.observations || [])].map((p:any) => sourceReference(source,p)).join('');
        return `<li data-food-id="${esc(source.food_id)}" data-substance-id="${esc(source.substance_id)}"><a href="${esc(source.food_page)}">${esc(source.food_title)}</a> — ${measuredLabel ? esc(measuredLabel) : source.presence_records.some((p:any) => p.presence_status === 'product_or_preparation_dependent') ? 'Preparation-dependent — not ranked' : 'Quantity not established — not ranked'} · ${observation?.range && observation.notes ? esc(observation.notes) : formatFoodPrep(source)}<details class="pm-input-food-analytical-detail"><summary>Source qualifications</summary><p>${notes.map(esc).join(' ')}${refs}</p><a href="${esc(source.food_page)}">Canonical food record and references</a></details></li>`;
    }).join('');
    return `<details class="pm-input-food-sources pm-input-food-documented"><summary>${esc(label)} (${sources.length})</summary><ul>${items}</ul></details>`;
}
function attachDocumentedFoodSources(li: HTMLElement, data: MappingData, relationships: any[]) {
    li.insertAdjacentHTML('beforeend', renderRelatedFoodSources(scfaRelatedSources(relationships, data.food_sources)));
}
export function attachInputFoodDisclosure(li: HTMLLIElement, data: MappingData, pm: string, label: string, section: string) {
    section = canonicalInputSection(section);
    if (!data || !/^(BRS[1-6]-|BRS-X\()/.test(pm) || !/^3\.1\.[123]$/.test(section))
        return;
    li.querySelectorAll('.pm-input-food-sources, .pm-input-food-composition-note').forEach(el => el.remove());
    li.querySelectorAll('.food-target-info, .food-target-coverage-warning').forEach(el => el.remove());
    const scoped = selectBrsReviewData(data, generatedScopes, pm.startsWith('BRS-X(') ? 'BRS-X' : pm.split('-')[0]).data;
    const relationships = scoped.relationships.filter(r => r.pm === pm && (r.presentations || []).some((p: any) => norm(p.label) === norm(label) && p.section === section));
    if (!relationships.length)
        return;
    if (section === '3.1.1' && relationships.some((r:any) => 'food_targets' in r)) {
        const warnings = inputCoverageWarnings(relationships);
        const detail = li.querySelector('.brs-dietary-lever-detail-inner');
        const inputRow = detail && [...detail.querySelectorAll('p')].find(p => p.querySelector('.brs-dietary-lever-detail-k')?.textContent === 'Input');
        const identity = relationships.find((r:any) => r.substance_page);
        if (inputRow && identity && !inputRow.querySelector('a')) inputRow.innerHTML = `<span class="brs-dietary-lever-detail-k">Input</span> = <a href="${esc(identity.substance_page)}">${esc(identity.input)}</a>`;

        if (warnings.length) {
            const icon = document.createElement('span'); icon.innerHTML = informationIcon(warnings.join(' '));
            li.querySelector('.brs-dietary-lever-trigger')?.after(icon.firstElementChild!);
            if (detail) detail.insertAdjacentHTML('afterbegin', renderCoverageWarning(warnings));
        }
        // Related foods sit in the info area above the six atoms. They are indirect
        // sources for an input that is not itself present in food.
        const relatedFoods = relationships.some((r:any) => r.food_delivery_assessment?.status === 'no-ordinary-food-source')
            ? relatedFoodsForInput(relationships, scoped.food_sources) : [];
        const relatedHtml = renderRelatedFoodSources(relatedFoods);
        if (relatedHtml && detail) detail.insertAdjacentHTML('afterbegin', relatedHtml);
        const compositionTargets = relationships.flatMap((r: any) => (r.food_targets || []).filter((target: any) => target.delivery === "composition-context"));
        if (compositionTargets.length) {
            const note = document.createElement("p");
            note.className = "pm-input-food-composition-note";
            note.textContent = "Food ontology — composition context. Not a dietary requirement.";
            li.append(note);
            li.insertAdjacentHTML("beforeend", renderDocumentedFoodSources(compositionTargets));
            return;
        }
        if (pm === 'BRS5-FM1-PM1' && norm(label) === 'glutamine') {
            const food = (id: string, title: string) => ({
                id, food_title: title, food_page: `/docs/foods/${id}`,
            });
            const egg = {
                ...food('eggs', 'Eggs'),
                observations: [{
                    verified: true, display: '0.559 g', basis: 'per 100 g reference egg as food',
                    low: 0.559, high: 0.559,
                }],
                food_delivery_notes: 'Protein-sequence estimate for the reference egg in Lenders et al. (2009).',
            };
            const note = document.createElement('p');
            note.className = 'pm-input-food-composition-note';
            note.textContent = 'Unranked sources of protein-bound glutamine. The eight-week trial used free glutamine.';
            li.append(note, createFoodSourceDetails('Plant-based', [food('tofu', 'Tofu')]),
                createFoodSourceDetails('Animal-based', [egg, food('beef', 'Beef')]));
            return;
        }
        const targets = rankedSourcesForRelationships(rankedSnapshot, pm, relationships) as any[];
        const relatedOntology = [...new Map(relatedFoods.map((row: any) => [row.food_id, {
            ...row,
            related_via: relatedViaLabel(row.intermediate_label),
            id: [row.food_id, row.intermediate_id].join(':'),
        }])).values()];
        if (!targets.length && !relatedOntology.length) {
            const documented = [...new Map(relationships.flatMap(r =>
                (r.food_targets || []).filter((target: any) =>
                    target.mapping_status === 'verified' && target.delivery === 'direct-input-source')
            ).map((target: any) => [target.id, target])).values()];
            if (documented.length) {
                li.insertAdjacentHTML('beforeend', renderDocumentedFoodSources(
                    documented.filter(source => !isProbablyAnimalSource(source)), 'Plant-based · verified, unranked'));
                li.insertAdjacentHTML('beforeend', renderDocumentedFoodSources(
                    documented.filter(isProbablyAnimalSource), 'Animal-based · verified, unranked'));
                attachDocumentedFoodSources(li, scoped, relationships);
                return;
            }
        }
        for (const [kind, group] of [
            ['Plant-based', targets.filter(t => !isProbablyAnimalSource(t))],
            ['Animal-based', targets.filter(t => isProbablyAnimalSource(t))],
        ] as [string, any[]][]) {
            const ontology = group.length ? group : relatedOntology.filter((row: any) => (kind === 'Animal-based') === isProbablyAnimalSource(row));
            // Use the same first-food preview and aligned rows as cofactors/KCs.
            const compact = ontology.map(target => ({
                ...target,
                id: JSON.stringify([target.food_id, target.substance_id, target.material, target.preparation]),
                observations: target.observations?.length ? target.observations : target.amount ? [{verified: true,
                    display: `${target.amount.value} ${target.amount.unit}`,
                    basis: target.amount.basis}] : [],
            }));
            const box = createFoodSourceDetails(kind, compact, true);
            const noFood = relationships.find((r:any)=>r.food_delivery_assessment?.status==='no-ordinary-food-source');
            if (!compact.length && noFood) { const empty=box.querySelector('.pm-input-food-source-empty'); if(empty)empty.textContent='No verified ordinary-food source'; }
            li.append(box);
        }
        attachDocumentedFoodSources(li, scoped, relationships);
        return;
    }

    const sources = rankedSourcesForRelationships(rankedSnapshot, pm, relationships);
    const plantBox = createFoodSourceDetails('Plant-based', sources.filter(source => !isProbablyAnimalSource(source)), true);
    const animalBox = createFoodSourceDetails('Animal-based', sources.filter(source => isProbablyAnimalSource(source)), true);
    plantBox.dataset.relationshipIds = relationships.map(r => r.id).join(' ');
    li.append(plantBox);
    animalBox.dataset.relationshipIds = relationships.map(r => r.id).join(' ');
    li.append(animalBox);
    attachDocumentedFoodSources(li, scoped, relationships);
}
