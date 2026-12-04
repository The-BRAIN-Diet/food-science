import React, {Children, createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
import './styles.css';

export const FoodHeroMedia = createContext<ReactNode>(null);

export function FoodOverview({children, hasScience}: {
  children?: ReactNode;
  hasScience?: boolean;
}) {
  const {metadata} = useDoc();
  const photo = useContext(FoodHeroMedia);
  const [first, ...rest] = Children.toArray(children);

  useEffect(() => {
    function reveal(hash: string) {
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      let opened = false;
      for (let parent: HTMLElement | null = target; parent; parent = parent.parentElement) {
        if (parent instanceof HTMLDetailsElement && parent.matches('[data-food-disclosure]') && !parent.open) {
          parent.open = true;
          opened = true;
        }
      }
      if (opened) requestAnimationFrame(() => target.scrollIntoView());
    }

    function followAnchor(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (link instanceof HTMLAnchorElement) reveal(link.hash);
    }

    const followHash = () => reveal(window.location.hash);
    followHash();
    window.addEventListener('hashchange', followHash);
    document.addEventListener('click', followAnchor);
    return () => {
      window.removeEventListener('hashchange', followHash);
      document.removeEventListener('click', followAnchor);
    };
  }, []);

  return <section className="food-layout-food-hero" id="overview">
    <header><h1>{metadata.title}</h1></header>
    {first}
    {photo}
    {rest}
    <nav className="food-layout-hero-links" aria-label="Explore this food">
      {hasScience && <a href="#biological-exploration">Explore the Science</a>}
      <a href="#recipes">Recipes</a>
      <a href="#substances">Substances</a>
    </nav>
  </section>;
}

export function ServingSuggestion({children}: {children: ReactNode}) {
  return <section className="food-layout-practical" aria-labelledby="serving-and-preparation">
    <h2 id="serving-and-preparation">Serving Suggestion</h2>
    {children}
  </section>;
}

function FoodDisclosure({id, title, preview, children}: {
  id: string;
  title: string;
  preview?: ReactNode;
  children: ReactNode;
}) {
  return <details className="food-layout-page-disclosure" id={id} data-food-disclosure="">
    <summary><span className="food-layout-section-title">{title}</span>{preview && <> {preview}</>}</summary>
    <div className="food-layout-disclosure-panel">{children}</div>
  </details>;
}

export function FoodNutrition({children}: {children: ReactNode}) {
  return <FoodDisclosure id="nutritional-composition" title="Nutritional composition"
    preview={<span>Nutrient amounts and reference intakes</span>}>{children}</FoodDisclosure>;
}

export type FoodEvidenceRow = {
  id: string;
  brs: string;
  heading: string;
  preview: string;
  context: string;
  kind: 'Pattern' | 'Food' | 'Substance';
  title: string;
  target: string;
  url?: string;
  contribution: string;
  status: string;
  reference?: number;
  evidence?: ReactNode;
  detail?: ReactNode;
};

const columns = ['PM target', 'Pattern / Food / Substance', 'Biological contribution', 'SEC / Status', 'Evidence'];
const referenceLink = (reference: number) => <a href={'#food-source-' + reference}>[{reference}]</a>;

function EvidenceRow({row}: {row: FoodEvidenceRow}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const revealLinkedRow = () => {
      if (window.location.hash === '#' + row.id) setOpen(true);
    };
    revealLinkedRow();
    window.addEventListener('hashchange', revealLinkedRow);
    return () => window.removeEventListener('hashchange', revealLinkedRow);
  }, [row.id]);

  return <div className="food-layout-matrix-row" id={row.id}>
      <div className="food-layout-target">{row.url ? <a href={row.url}>{row.target}</a> : row.target}</div>
      <div className="food-layout-entity">
        {row.detail ? <button type="button" className="brs-dietary-lever-trigger" aria-expanded={open}
          aria-controls={row.id + '-detail'} onClick={() => setOpen(current => !current)}>
          <span className="food-layout-disclosure-arrow" aria-hidden="true" />{row.title}
        </button> : <strong>{row.title}</strong>}
        <small>{row.kind}</small>
      </div>
      <div className="food-layout-contribution">{row.contribution}</div>
      <div className="food-layout-status">{row.status}</div>
      <div className="food-layout-evidence">{row.reference === undefined ? row.evidence : referenceLink(row.reference)}</div>
      {row.detail && <div className="food-layout-science-detail" id={row.id + '-detail'} hidden={!open}>{row.detail}</div>}
    </div>;
}

function EvidenceColumns() {
  return <div className="food-layout-matrix-columns" aria-hidden="true">
    {columns.map(column => <strong key={column}>{column}</strong>)}
  </div>;
}

function EvidenceGroup({row}: {row: FoodEvidenceRow}) {
  return <section className="food-layout-science-group" data-brs={row.brs}>
    <div className="food-layout-science-header">
      <h3>BRS{row.brs} · {row.heading}</h3>
      <p>{row.context}</p>
    </div>
    <EvidenceColumns />
    <EvidenceRow row={row} />
  </section>;
}

function CompositionEvidenceGroups({foodId, hasAuthoredEvidence, principalRelationshipIds}: {
  foodId: string;
  hasAuthoredEvidence: boolean;
  principalRelationshipIds?: readonly string[];
}) {
  const groups = new Map<string, FoodEvidenceRow[]>();
  const relationships = foodDietaryRelationships(scopes, foodId);
  const selected = principalRelationshipIds
    ? principalRelationshipIds.flatMap(id => relationships.filter(relationship => relationship.id === id))
    : relationships;
  for (const relationship of selected) {
    const brs = relationship.brs.replace(/^BRS-?/, '');
    const evidence = <a href={relationship.pm_page}>PM evidence</a>;
    const row: FoodEvidenceRow = {
      id: 'food-supply-' + relationship.id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase(),
      brs,
      heading: '',
      preview: '',
      context: '',
      kind: 'Substance',
      title: relationship.input,
      target: relationship.pm,
      url: relationship.pm_page,
      contribution: relationship.biological_role || 'Verified composition linked to an admitted dietary input.',
      status: relationship.type ? `Admitted PM relationship · Type ${relationship.type}` : 'Admitted PM relationship',
      evidence,
      detail: <dl>
        <dt>Dietary input</dt>
        <dd>{relationship.substance_page ? <a href={relationship.substance_page}>{relationship.input}</a> : relationship.input}</dd>
        <dt>Food composition</dt>
        <dd><ul>{relationship.foods.map(food => <li key={food.id}>
          {food.material}{food.preparation ? ` · ${food.preparation}` : ''}
          <ul>{food.observations?.filter(observation => observation.verified && observation.display).map(observation =>
            <li key={observation.id}>{observation.display} · {observation.basis}
              {observation.source_url && <> · <a href={observation.source_url}>Composition source</a></>}
            </li>
          )}</ul>
          {food.food_delivery_notes && <p>{food.food_delivery_notes}</p>}
          {food.limitations && <p>{food.limitations}</p>}
        </li>)}</ul></dd>
        <dt>Biological role</dt><dd>{relationship.biological_role || 'See the linked mechanism.'}</dd>
        <dt>Evidence source</dt><dd>{evidence}</dd>
        {relationship.limitation && <><dt>Limitation</dt><dd>{relationship.limitation}</dd></>}
      </dl>,
    };
    const entries = groups.get(brs);
    if (entries) entries.push(row);
    else groups.set(brs, [row]);
  }

  if (!groups.size) return hasAuthoredEvidence ? null : <p>No admitted composition-linked dietary relationships are recorded for this food.</p>;
  return <section id="food-dietary-relationships" aria-label="BRS dietary relationship matrix">
    <p>These links trace verified food composition to existing PM admissions. Each PM defines the scope and evidence for the relationship.</p>
    {[...groups].sort(([first], [second]) => first.localeCompare(second)).map(([brs, entries]) =>
      <details className="food-layout-science-group" key={brs} id={'food-supply-brs-' + brs.toLowerCase()}
        data-brs={brs} data-food-disclosure="" open={principalRelationshipIds !== undefined}>
        <summary className="food-layout-science-header"><strong>BRS{brs === 'X' ? '-X' : brs}</strong> · {entries.length} {entries.length === 1 ? 'relationship' : 'relationships'}</summary>
        <EvidenceColumns />
        {entries.map(row => <EvidenceRow key={row.id} row={row} />)}
      </details>
    )}
  </section>;
}

export function BiologicalContributions({rows = [], foodId, children, principalRelationshipIds}: {
  rows?: readonly FoodEvidenceRow[];
  principalRelationshipIds?: readonly string[];
  foodId: string;
  children?: ReactNode;
}) {
  return <FoodDisclosure id="biological-exploration" title="Biological contributions" preview={
    rows.length > 0 && <span className="food-layout-brs-preview">{rows.map((row, index) =>
      <React.Fragment key={row.id}>
        {index > 0 && ' '}
        <span data-brs={row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
      </React.Fragment>
    )}</span>
  }>
    {rows.map(row => <EvidenceGroup key={row.id} row={row} />)}
    {children}
    <CompositionEvidenceGroups foodId={foodId} hasAuthoredEvidence={rows.length > 0}
      principalRelationshipIds={principalRelationshipIds} />
  </FoodDisclosure>;
}
