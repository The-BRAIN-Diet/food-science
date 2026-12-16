import React, {Children, createContext, useContext, useEffect, useRef, useState, type ReactNode} from 'react';
import AminoAcidComposition from '../AminoAcidComposition';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import AdvancedNutrition from '../AdvancedNutrition';
import {ADVANCED_QUERY_PARAM, REVIEW_QUERY_PARAM, THERAPEUTIC_QUERY_PARAM} from '../../data/frameworkQcPublic';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
import './styles.css';

export const FoodHeroMedia = createContext<ReactNode>(null);

export function FoodOverview({children, hasScience, squarePhoto = true}: {
  squarePhoto?: boolean;
  children?: ReactNode;
  hasScience?: boolean;
}) {
  const {metadata} = useDoc();
  const photo = useContext(FoodHeroMedia);
  const heroRef = useRef<HTMLElement>(null);
  const [landscape, setLandscape] = useState(false);
  const introduction = Children.toArray(children);
  const landscapeLayout = landscape && !squarePhoto;
  const splitAt = landscapeLayout && introduction.length > 2 ? 2 : 1;

  function updatePhotoOrientation(hero: HTMLElement | null) {
    const image = hero?.querySelector<HTMLImageElement>('.food-page-hero');
    if (image?.naturalWidth) setLandscape(image.naturalWidth > image.naturalHeight);
  }

  useEffect(() => {
    updatePhotoOrientation(heroRef.current);
  }, [photo]);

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

  return <section className="food-layout-food-hero" id="overview" ref={heroRef}
    data-landscape-photo={landscapeLayout ? '' : undefined}
    data-square-photo={squarePhoto ? '' : undefined}
    onLoadCapture={event => updatePhotoOrientation(event.currentTarget)}>
    <header><h1>{metadata.title}</h1></header>
    {introduction.slice(0, splitAt)}
    {photo}
    {introduction.slice(splitAt)}
    <nav className="food-layout-hero-links" aria-label="Explore this food">
      {hasScience && <a href="#biological-exploration">Explore the Science</a>}
      <a href="#recipes">Recipes</a>
      <a href="#substances">Substances</a>
    </nav>
  </section>;
}

export function NutritionalGuidanceAndSafety({children}: {children: ReactNode}) {
  return <section className="food-layout-practical" aria-labelledby="food-guidance-and-safety">
    <h2 id="food-guidance-and-safety">Nutritional Guidance &amp; Safety</h2>
    {children}
  </section>;
}

export function FoodAminoAcidProfile({children, details}: {
  children?: ReactNode;
  details: Record<string, unknown>;
}) {
  return <>
    <Heading as="h4" id="essential-amino-acid-profile">Essential Amino Acid Profile</Heading>
    {children}
    <AminoAcidComposition frontMatter={details} />
  </>;
}

function FoodDisclosure({id, title, preview, children, open}: {
  open?: boolean;
  id: string;
  title: string;
  preview?: ReactNode;
  children: ReactNode;
}) {
  return <details className="food-layout-page-disclosure" id={id} data-food-disclosure="" open={open}>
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

const biologicalSystemNames: Readonly<Record<string, string>> = {
  '1': 'Neurotransmitter regulation',
  '2': 'Methylation',
  '3': 'Inflammation & oxidative stress',
  '4': 'Mitochondrial function',
  '5': 'Gut–brain axis',
  '6': 'Metabolic regulation',
  X: 'Cross-BRS mechanisms',
};

type VerifiedFoodRelationship = ReturnType<typeof foodDietaryRelationships>[number];

function CompositionEvidenceGroups({relationships, publicContributions, advanced = false}: {
  relationships: readonly VerifiedFoodRelationship[];
  publicContributions?: Readonly<Record<string, string>>;
  advanced?: boolean;
}) {
  const groups = new Map<string, FoodEvidenceRow[]>();
  const prefix = advanced ? 'advanced-food-supply-' : 'food-supply-';
  for (const relationship of relationships) {
    const brs = relationship.brs.replace(/^BRS-?/, '');
    const evidence = <a href={relationship.pm_page}>PM evidence</a>;
    const row: FoodEvidenceRow = {
      id: prefix + relationship.id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase(),
      brs,
      heading: '',
      preview: '',
      context: '',
      kind: 'Substance',
      title: relationship.input,
      target: relationship.pm,
      url: relationship.pm_page,
      contribution: publicContributions?.[relationship.id] || relationship.biological_role ||
        'Verified composition linked to an admitted dietary input.',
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
          {food.presence_records?.filter(record => record.source_url).map((record, index) =>
            <p key={record.record + index}><a href={record.source_url}>Food composition evidence</a>{record.limitations && <> · {record.limitations}</>}</p>
          )}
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

  if (!groups.size) return <p>No admitted composition-linked dietary relationships are recorded for this food.</p>;
  return <section id={advanced ? undefined : 'food-dietary-relationships'} aria-label="BRS dietary relationship matrix">
    <p>These links trace verified food composition to existing PM admissions. Each PM defines the scope and evidence for the relationship.</p>
    {[...groups].sort(([first], [second]) => first.localeCompare(second)).map(([brs, entries]) =>
      <details className="food-layout-science-group" key={brs} id={prefix + 'brs-' + brs.toLowerCase()}
        data-brs={brs} data-food-disclosure="" open>
        <summary className="food-layout-science-header"><strong>BRS{brs === 'X' ? '-X' : brs}</strong> · {biologicalSystemNames[brs] ?? biologicalSystemNames.X} · {entries.length} {entries.length === 1 ? 'relationship' : 'relationships'}</summary>
        <EvidenceColumns />
        {entries.map(row => <EvidenceRow key={row.id} row={row} />)}
      </details>
    )}
  </section>;
}

export function BiologicalContributions({rows = [], foodId, children, principalRelationshipIds, publicContributions}: {
  publicContributions?: Readonly<Record<string, string>>;
  rows?: readonly FoodEvidenceRow[];
  principalRelationshipIds?: readonly string[];
  foodId: string;
  children?: ReactNode;
}) {
  const {metadata} = useDoc();
  const location = useLocation();
  const relationships = foodDietaryRelationships(scopes, foodId);
  const principalIds = new Set(principalRelationshipIds);
  const selected = relationships.filter(relationship => principalIds.has(relationship.id))
    .sort((a, b) => (principalRelationshipIds?.indexOf(a.id) ?? 0) - (principalRelationshipIds?.indexOf(b.id) ?? 0))
    .slice(0, Math.max(0, 6 - rows.length));
  const additional = relationships.length - selected.length;
  const params = new URLSearchParams(location.search);
  params.delete(REVIEW_QUERY_PARAM);
  params.delete(THERAPEUTIC_QUERY_PARAM);
  params.set(ADVANCED_QUERY_PARAM, '1');
  return <>
    <AdvancedNutrition tabOnly>
      <FoodDisclosure id="all-food-relationships" title="Verified biological relationships"
        open={location.hash === "#all-food-relationships"}>
        <CompositionEvidenceGroups relationships={relationships} advanced />
        {rows.length > 0 && <p>Food and pattern study summaries are available under <Link to={location.pathname + '#biological-exploration'}>Biological contributions</Link>.</p>}
      </FoodDisclosure>
    </AdvancedNutrition>
    <FoodDisclosure id="biological-exploration" title="Biological contributions" preview={
      rows.length > 0 && <span className="food-layout-brs-preview">{rows.slice(0, 6).map((row, index) =>
        <React.Fragment key={row.id}>
          {index > 0 && ' '}
          <span data-brs={row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
        </React.Fragment>
      )}</span>
    }>
      {rows.slice(0, 6).map(row => <EvidenceGroup key={row.id} row={row} />)}
      {children}
      {(selected.length > 0 || (!rows.length && !relationships.length)) && <CompositionEvidenceGroups relationships={selected}
        publicContributions={publicContributions} />}
      <p>{additional === 0 && (relationships.length > 0
        ? 'All verified biological relationships are shown above. '
        : 'No verified composition-linked biological relationships are currently recorded. ')}
        <Link to={location.pathname + '?' + params.toString() + '#all-food-relationships'}>
          {additional > 0
            ? `See the additional ${additional} ${metadata.title} biological ${additional === 1 ? 'relationship' : 'relationships'}`
            : 'Explore all relationships'}
        </Link>.
      </p>
    </FoodDisclosure>
  </>;
}
