import React, {Children, createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import FoodDietaryRelationships from '../FoodDietaryRelationships';
import './styles.css';

export const FoodHeroMedia = createContext<ReactNode>(null);

export function FoodOverview({lead, children, hasScience}: {
  lead?: string;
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
      const panel = target.closest<HTMLDetailsElement>('details[data-food-disclosure]');
      if (panel && !panel.open) {
        panel.open = true;
        requestAnimationFrame(() => target.scrollIntoView());
      }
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
    {lead ? <p>{lead}</p> : first}
    {photo}
    {lead ? children : rest}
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
  reference: number;
  detail: ReactNode;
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

  return <section className="food-layout-science-group" data-brs={row.brs}>
    <div className="food-layout-science-header">
      <h3>BRS{row.brs} · {row.heading}</h3>
      <p>{row.context}</p>
    </div>
    <div className="food-layout-matrix-row" id={row.id}>
      <div className="food-layout-target">{row.url ? <a href={row.url}>{row.target}</a> : row.target}</div>
      <div className="food-layout-entity">
        <button type="button" className="brs-dietary-lever-trigger" aria-expanded={open}
          aria-controls={row.id + '-detail'} onClick={() => setOpen(current => !current)}>
          <span className="food-layout-disclosure-arrow" aria-hidden="true" />{row.title}
        </button>
        <small>{row.kind}</small>
      </div>
      <div className="food-layout-contribution">{row.contribution}</div>
      <div className="food-layout-status">{row.status}</div>
      <div className="food-layout-evidence">{referenceLink(row.reference)}</div>
      <div className="food-layout-science-detail" id={row.id + '-detail'} hidden={!open}>{row.detail}</div>
    </div>
  </section>;
}

export function BiologicalContributions({rows = [], foodId, children}: {
  rows?: readonly FoodEvidenceRow[];
  foodId: string;
  children?: ReactNode;
}) {
  return <FoodDisclosure id="biological-exploration" title="Biological contributions" preview={
    rows.length > 0 && <span className="food-layout-brs-preview">{rows.map(row =>
      <span key={row.id} data-brs={row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
    )}</span>
  }>
    {rows.length > 0 && <>
      <div className="food-layout-matrix-columns" aria-hidden="true">
        {columns.map(column => <strong key={column}>{column}</strong>)}
      </div>
      {rows.map(row => <EvidenceRow key={row.id} row={row} />)}
    </>}
    {children}
    <FoodDietaryRelationships foodId={foodId} />
  </FoodDisclosure>;
}
