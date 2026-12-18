import React, {Children, createContext, useContext, useEffect, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {isRecipeMatrixValidated} from '../../utils/recipeMatrixGate.mjs';
import {usePluginData} from '@docusaurus/useGlobalData';
import {calculateRecipeNutrition, scaleNutrient} from '../../utils/recipeNutritionCalculate.mjs';
import AminoAcidComposition from '../AminoAcidComposition';
import Heading from '@theme/Heading';
import {BRAIN_SYSTEMS} from '../BrainSystemsExplorer/systems';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import AdvancedNutrition from '../AdvancedNutrition';
import {ADVANCED_QUERY_PARAM, REVIEW_QUERY_PARAM, THERAPEUTIC_QUERY_PARAM} from '../../data/frameworkQcPublic';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
import {constituentPattern, type PatternContribution} from '../../data/constituentPatternHealth';
import './styles.css';
import {PlatformIcon, type PlatformIconName} from '../PlatformIcons';

export const FoodHeroMedia = createContext<ReactNode>(null);

const foodHeroLinks = [
  {id: 'food-benefit-summary', label: 'Health Benefits', icon: 'healthBenefits'},
  {id: 'recipes', label: 'Recipes', icon: 'recipes', content: '#recipes + [data-food-recipes]'},
  {id: 'nutritional-composition', label: 'Nutritional Values', icon: 'nutrition'},
  {id: 'biological-exploration', label: 'Explore the Evidence', icon: 'science'},
] as const;

const recipeHeroLinks = [
  {id: 'food-benefit-summary', label: 'Nutritional & Biological Contributions', icon: 'healthBenefits'},
  {id: 'brain-health-notes', label: 'Health Benefits', icon: 'healthBenefits'},
  {id: 'ingredients', label: 'Ingredients', icon: 'ingredients'},
  {id: 'nutrition', label: 'Nutritional Values', icon: 'nutrition'},
  {id: 'biological-exploration', label: 'Explore the Evidence', icon: 'science'},
  {id: 'references', label: 'Explore the Evidence', icon: 'science'},
] as const;

type FoodOverviewProps = {
  squarePhoto?: boolean;
  deemphasizeTitleQualifier?: boolean;
  children?: ReactNode;
  hasScience?: boolean;
};

export function FoodOverview(props: FoodOverviewProps) {
  return <OverviewHero {...props} />;
}

export function RecipeOverview({children, image, imageAlt}: {
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
}) {
  const {frontMatter, metadata} = useDoc();
  const {collectAnchor} = useBrokenLinks();
  collectAnchor('overview');
  const src = image ?? (typeof frontMatter.list_image === 'string' ? frontMatter.list_image : undefined);
  const photo = src && <div className="food-page-hero-wrap">
    <img className="food-page-hero" src={src} alt={imageAlt ?? metadata.title} />
  </div>;
  return <OverviewHero recipePhoto={photo} recipe>{children}</OverviewHero>;
}

function OverviewHero({children, hasScience, squarePhoto = true, deemphasizeTitleQualifier, recipe, recipePhoto}:
  FoodOverviewProps & {recipe?: boolean; recipePhoto?: ReactNode}) {
  const {metadata} = useDoc();
  const titleParts = deemphasizeTitleQualifier ? metadata.title.match(/^(.*?) (\([^()]+\))$/) : null;
  const foodPhoto = useContext(FoodHeroMedia);
  const photo = recipe ? recipePhoto : foodPhoto;
  const links = recipe ? recipeHeroLinks : foodHeroLinks;
  const heroRef = useRef<HTMLElement>(null);
  const [landscape, setLandscape] = useState(false);
  const [availableLinks, setAvailableLinks] = useState<readonly string[]>([]);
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
    const article = heroRef.current?.closest('.markdown');
    if (!article) return;

    function updateLinks() {
      const available = links.filter(link =>
        (link.id !== 'biological-exploration' || recipe || hasScience) &&
        article?.querySelector('content' in link ? link.content : '#' + link.id));
      const ids = available.map(link => link.id);
      setAvailableLinks(previous =>
        previous.length === ids.length && previous.every((id, index) => id === ids[index]) ? previous : ids);
    }

    function reveal(hash: string) {
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      const recipes = id === 'recipes' && article?.querySelector<HTMLDetailsElement>(
        '#recipes + [data-food-recipes] > details');
      let opened = false;
      if (recipes && !recipes.open) {
        recipes.open = true;
        opened = true;
      }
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
    updateLinks();
    followHash();

    // The benefit summary mounts into its slot after hydration.
    const observer = new MutationObserver(updateLinks);
    observer.observe(article, {childList: true, subtree: true});
    window.addEventListener('hashchange', followHash);
    document.addEventListener('click', followAnchor);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', followHash);
      document.removeEventListener('click', followAnchor);
    };
  }, [hasScience, links, recipe]);

  return <section className="food-layout-food-hero" id="overview" ref={heroRef}
    data-recipe-hero={recipe ? '' : undefined}
    data-landscape-photo={landscapeLayout ? '' : undefined}
    data-square-photo={squarePhoto ? '' : undefined}
    onLoadCapture={event => updatePhotoOrientation(event.currentTarget)}>
    <header><h1 className={titleParts ? "food-layout-qualified-title" : undefined}>
      {titleParts ? <><span>{titleParts[1]}</span>{' '}<small>{titleParts[2]}</small></> : metadata.title}
    </h1></header>
    {introduction.slice(0, splitAt)}
    {photo}
    {introduction.slice(splitAt)}
    {availableLinks.length > 0 && <nav className="food-layout-hero-links" aria-label={recipe ? 'Explore this recipe' : 'Explore this food'}>
      {links.filter(link => availableLinks.includes(link.id))
        .filter(link => link.id !== 'brain-health-notes' || !availableLinks.includes('food-benefit-summary')).map(({id, icon, label}) =>
        <a key={id} href={'#' + id}><PlatformIcon name={icon} inline />{label}</a>
      )}
    </nav>}
  </section>;
}

type BenefitServing = {
  grams: number;
  preparation: string;
  observations: Record<string, {value: number; unit: string}>;
};

export function FoodKeyNutritionalHighlights({children}: {children: ReactNode}) {
  const {collectAnchor} = useBrokenLinks();
  collectAnchor('other-nutritional-highlights');
  return <section aria-labelledby="key-nutritional-highlights">
    <span id="other-nutritional-highlights" />
    <Heading as="h2" id="key-nutritional-highlights"><PlatformIcon name="highlights" />Key Nutritional Highlights</Heading>
    {children}
  </section>;
}

export function FoodPageLeadSections({children}: {children: ReactNode}) {
  const {frontMatter} = useDoc();
  const sections = Children.toArray(children);
  // Authored in default order. Switch these two sections in the DOM for safety-priority foods.
  return <>{frontMatter.safety_priority === true ? sections.reverse() : sections}</>;
}

export function NutritionalGuidanceAndSafety({children}: {children: ReactNode}) {
  return <section className="food-layout-practical" aria-labelledby="food-guidance-and-safety">
    <h2 id="food-guidance-and-safety"><PlatformIcon name="guidance" />Nutritional Guidance &amp; Safety</h2>
    {children}
  </section>;
}

export function FoodBenefitSummarySlot() {
  return <div id="food-benefit-summary-slot" />;
}

export function FoodAminoAcidProfile({children, details, headingLevel = "h4"}: {
  headingLevel?: "h3" | "h4";
  children?: ReactNode;
  details: Record<string, unknown>;
}) {
  return <>
    <Heading as={headingLevel} id="essential-amino-acid-profile">Essential Amino Acid Profile</Heading>
    {children}
    <AminoAcidComposition frontMatter={details} />
  </>;
}

function FoodDisclosure({id, title, icon, preview, children, open}: {
  open?: boolean;
  icon?: PlatformIconName;
  id: string;
  title: string;
  preview?: ReactNode;
  children: ReactNode;
}) {
  return <details className="food-layout-page-disclosure" id={id} data-food-disclosure="" open={open}>
    <summary><span className="food-layout-section-title">{icon && <PlatformIcon name={icon} />}{title}</span>{preview && <> {preview}</>}</summary>
    <div className="food-layout-disclosure-panel">{children}</div>
  </details>;
}

export function FoodNutrition({children}: {children: ReactNode}) {
  return <FoodDisclosure id="nutritional-composition" icon="nutrition" title="Nutritional composition"
    preview={<span>Nutrient amounts and reference intakes</span>}>{children}</FoodDisclosure>;
}

export function FoodStudyDetails({children}: {children: ReactNode}) {
  return <details className="food-layout-study-details">
    <summary>Study details</summary>
    {children}
  </details>;
}

export type FoodEvidenceRow = {
  id: string;
  brs: string;
  accent?: 'circadian';
  heading: string;
  preview: string;
  context: string;
  kind: 'Pattern' | 'Food' | 'Substance';
  title: string;
  target: string;
  proposedTarget?: boolean;
  url?: string;
  contribution: ReactNode;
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
    function followLink(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a')?.getAttribute('href') === '#' + row.id) setOpen(true);
    }
    revealLinkedRow();
    window.addEventListener('hashchange', revealLinkedRow);
    document.addEventListener('click', followLink);
    return () => {
      window.removeEventListener('hashchange', revealLinkedRow);
      document.removeEventListener('click', followLink);
    };
  }, [row.id]);

  return <div className="food-layout-matrix-row" id={row.id}>
      <div className="food-layout-target">
        {row.proposedTarget && <><span className="food-layout-proposed-target">PROPOSED</span>{' '}</>}
        {row.url ? <a href={row.url}>{row.target}</a> : row.target}
      </div>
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
  return <section className="food-layout-science-group" data-brs={row.accent ?? row.brs}>
    <div className="food-layout-science-header">
      <h3>BRS{row.brs} · {row.heading}</h3>
      {row.context && <p>{row.context}</p>}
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

type PmStudies = Readonly<Record<string, Readonly<Record<string, readonly {findingId: string; label: string}[]>>>>;

const FoodPmEvidence = createContext<PmStudies | undefined>(undefined);

function FoodRelationshipDetail({relationship}: {relationship: VerifiedFoodRelationship}) {
  const findings = relationship.evidence?.finding_ids ?? [];
  const citations = relationship.evidence?.citation_keys ?? [];
  const studyLinks = useContext(FoodPmEvidence)?.[relationship.id];

  return <dl>
    <dt>Input</dt>
    <dd>{relationship.substance_page ? <a href={relationship.substance_page}>{relationship.input}</a> : relationship.input}</dd>
    <dt>Input type</dt>
    <dd>{[relationship.inputType, relationship.type && `Type ${relationship.type}`, relationship.classification].filter(Boolean).join(' · ') || 'See the linked mechanism.'}</dd>
    <dt>Biological role</dt>
    <dd>{relationship.biological_role || 'See the linked mechanism.'}</dd>
    <dt>Evidence source</dt>
    <dd>
      {findings.length ? findings.map((id, index) => <React.Fragment key={id}>
        {index > 0 && ', '}<a href={`${relationship.pm_page}#${id.toLowerCase()}`}>{id}</a>
      </React.Fragment>) : <a href={relationship.pm_page}>PM evidence</a>}
      {citations.map((key, index) => {
        const breakdowns = studyLinks?.[key] ?? [];
        return <React.Fragment key={key}>
          {' · '}<a href={`/docs/papers/BRAIN-Diet-References#${encodeURIComponent(key)}`} aria-label={`Citation ${index + 1} (${key})`}>{breakdowns[0]?.label || `Citation ${index + 1}`}</a>
          {breakdowns.length > 0 && <>{' '}<FoodStudyDetails>
            {breakdowns.map(({findingId, label}) => <p key={findingId}>
              <a href={`${relationship.pm_page}#${findingId.toLowerCase()}`}>Read the PM evidence breakdown for {label} ({findingId})</a>.
              {' '}Open Explore the evidence to find the study.
            </p>)}
          </FoodStudyDetails></>}
        </React.Fragment>;
      })}
    </dd>
    <dt>Limitation</dt>
    <dd>{relationship.limitation || 'See the linked mechanism for evidence limits.'}</dd>
    <dt>Dietary input</dt>
    <dd>{relationship.dietaryInput ? 'Yes' : 'No'}{relationship.dietaryInputNote && ` · ${relationship.dietaryInputNote}`}</dd>
  </dl>;
}

function groupFoodRelationshipsByPm(relationships: readonly VerifiedFoodRelationship[]) {
  const groups = new Map<string, VerifiedFoodRelationship[]>();
  for (const relationship of relationships) {
    const group = groups.get(relationship.pm);
    if (group) group.push(relationship);
    else groups.set(relationship.pm, [relationship]);
  }
  return groups;
}

function CompositionEvidenceGroups({relationships, publicContributions, consolidatedRelationships, advanced = false, groupIdSuffix = ""}: {
  relationships: readonly VerifiedFoodRelationship[];
  publicContributions?: Readonly<Record<string, ReactNode>>;
  advanced?: boolean;
  groupIdSuffix?: string;
  consolidatedRelationships?: ReadonlyMap<string, readonly VerifiedFoodRelationship[]>;
}) {
  const groups = new Map<string, FoodEvidenceRow[]>();
  const prefix = advanced ? 'advanced-food-supply-' : 'food-supply-';
  for (const relationship of relationships) {
    const brs = relationship.brs.replace(/^BRS-?/, '');
    const evidence = <a href={relationship.pm_page}>PM evidence</a>;
    const consolidated = advanced && consolidatedRelationships?.get(relationship.pm);
    const row: FoodEvidenceRow = {
      id: prefix + relationship.id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase(),
      brs,
      heading: '',
      preview: '',
      context: '',
      kind: 'Substance',
      title: consolidated ? consolidated.map(input => input.input).join(' · ') : relationship.input,
      target: relationship.pm,
      url: relationship.pm_page,
      contribution: publicContributions?.[relationship.id] ||
        (consolidated && consolidated.length > 1 ? '' : relationship.biological_role || ''),
      status: consolidated && consolidated.length > 1 ? 'Admitted PM relationships' : relationship.type ? `Admitted PM relationship · Type ${relationship.type}` : 'Admitted PM relationship',
      evidence,
      detail: consolidatedRelationships
        ? (consolidatedRelationships.get(relationship.pm) ?? [relationship]).map(input =>
          <section key={input.id} aria-label={input.input}>
            <strong>{input.input} · <a href={input.pm_page}>{input.pm}</a></strong>
            <FoodRelationshipDetail relationship={input} />
          </section>)
        : <FoodRelationshipDetail relationship={relationship} />,
    };
    const entries = groups.get(brs);
    if (entries) entries.push(row);
    else groups.set(brs, [row]);
  }

  if (!groups.size) return <p>No admitted composition-linked dietary relationships are recorded for this food.</p>;
  return <section id={advanced ? undefined : 'food-dietary-relationships'} aria-label="BRS dietary relationship matrix">
    {[...groups].sort(([first], [second]) => first.localeCompare(second)).map(([brs, entries]) =>
      <details className="food-layout-science-group" key={brs} id={prefix + 'brs-' + brs.toLowerCase() + groupIdSuffix}
        data-brs={brs} data-food-disclosure="" open>
        <summary className="food-layout-science-header"><strong>BRS{brs === 'X' ? '-X' : brs}</strong> · {biologicalSystemNames[brs] ?? biologicalSystemNames.X} · {entries.length} {advanced && consolidatedRelationships ? (entries.length === 1 ? 'mechanism' : 'mechanisms') : (entries.length === 1 ? 'relationship' : 'relationships')}</summary>
        <EvidenceColumns />
        {entries.map(row => <EvidenceRow key={row.id} row={row} />)}
      </details>
    )}
  </section>;
}

// Adult references used in the existing EFSA dietary adequacy review.
const benefitReferences: Readonly<Record<string, {basis: 'AI' | 'PRI'; targets: readonly number[]}>> = {
  Choline: {basis: 'AI', targets: [400]},
  'Vitamin B9 (folate)': {basis: 'PRI', targets: [330]},
  'Vitamin B12 (cobalamin)': {basis: 'AI', targets: [4]},
  Copper: {basis: 'AI', targets: [1.3, 1.6]},
  Iron: {basis: 'PRI', targets: [11, 16]},
  'Vitamin A': {basis: 'PRI', targets: [650, 750]},
  Selenium: {basis: 'AI', targets: [70]},
  Magnesium: {basis: 'AI', targets: [300, 350]},
  Manganese: {basis: 'AI', targets: [3]},
  'Vitamin B6': {basis: 'PRI', targets: [1.6, 1.7]},
  'Vitamin C': {basis: 'PRI', targets: [95, 110]},
  'Vitamin E': {basis: 'AI', targets: [11, 13]},
};

function foodSupplyAnchor(id: string) {
  return 'food-supply-' + id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
}

function ServingBenefitRow({relationship, serving, benefit}: {
  relationship: VerifiedFoodRelationship;
  serving: BenefitServing;
  benefit: ReactNode;
}) {
  const name = relationship.input;
  const brs = relationship.brs.replace(/^BRS-?/, '');
  const observation = serving.observations[name];
  const scaled = scaleNutrient(observation?.value, serving.grams);
  const reference = benefitReferences[name];
  const amounts = scaled.status === 'numeric' && reference
    ? reference.targets.map(target => Math.round(scaled.value / target * 100)).sort((a, b) => a - b) : [];
  const percent = amounts.length ? (amounts[0] === amounts.at(-1) ? amounts[0] : amounts.join('–')) : null;
  const evidenceHref = '#' + foodSupplyAnchor(relationship.id);
  const systemHref = BRAIN_SYSTEMS.find(system => system.id === 'BRS' + brs)?.href
    ?? '/docs/biological-targets/cross-system-regulation';
  return <tr key={relationship.id} data-brs={brs}>
    <td><a href={evidenceHref}><strong>{name}</strong></a>
      <small><Link to={systemHref}>{biologicalSystemNames[brs] ?? biologicalSystemNames.X}</Link></small></td>
    <td><a className="food-benefit-link" href={evidenceHref}>{benefit} <span aria-hidden="true">›</span></a></td>
    <td>{percent !== null && reference ? <><strong>{percent}%</strong> <small>{reference.basis}</small></>
      : scaled.status === 'numeric' && observation ? <strong>{Number(scaled.value.toPrecision(3))} {observation.unit}</strong> : '—'}</td>
  </tr>;
}

const patternSystemLabels: Readonly<Record<string, string>> = {
  BRS1: 'Neurotransmitters',
  BRS2: 'Methylation',
  BRS3: 'Inflammation',
  BRS4: 'Mitochondria',
  BRS5: 'Gut–brain',
  BRS6: 'Metabolism',
};

function PatternBenefitRow({contribution}: {contribution: PatternContribution}) {
  const {name, connections, href} = constituentPattern(contribution.pattern);
  return <tr>
    <td>
      <strong><a href={href}>{name}</a></strong>
      <small>{contribution.alternativeDhaProvision ? 'Alternative DHA provision' : 'Pattern contribution'}</small>
    </td>
    <td>
      {contribution.explanation}
      {contribution.qualification && <small>{contribution.qualification}</small>}
      <small className="food-benefit-pattern-systems">
        <span>Pattern relevance</span>
        {connections.map(({brs, relevance}) => {
          const system = BRAIN_SYSTEMS.find(candidate => candidate.id === brs);
          const label = `${system.title} · ${relevance === 'principal' ? 'Principal' : 'Wider potential'} relevance`;
          return <a key={brs} data-brs={brs.slice(3)} href={system.href} aria-label={label} title={label}>{patternSystemLabels[brs]}</a>;
        })}
      </small>
    </td>
    <td />
  </tr>;
}

export function FoodPatternSummary({contributions}: {contributions: readonly PatternContribution[]}) {
  return <QualifiedStudySummary rows={[]} relationships={[]} summaries={{}} patternContributions={contributions} />;
}

function QualifiedStudySummary({rows, summaries, topics, relationships, serving, benefits, patternContributions = [], studyDetailsInEvidence}: {
  rows: readonly FoodEvidenceRow[];
  topics?: Readonly<Record<string, string>>;
  relationships: readonly VerifiedFoodRelationship[];
  serving?: BenefitServing;
  benefits?: Readonly<Record<string, ReactNode>>;
  summaries: Readonly<Record<string, ReactNode>>;
  patternContributions?: readonly PatternContribution[];
  studyDetailsInEvidence?: boolean;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById('food-benefit-summary-slot')), []);
  const selected = rows.slice(0, 6).filter(row => summaries[row.id])
    .sort((first, second) => first.brs.localeCompare(second.brs, undefined, {numeric: true}));
  if (!slot || (!selected.length && !patternContributions.length)) return null;
  const servingRows = serving ? relationships.filter(relationship => benefits?.[relationship.id]) : [];
  const visibleRows = [
    ...selected.map(row => ({brs: row.brs, study: row})),
    ...servingRows.map(relationship => ({brs: relationship.brs.replace(/^BRS-?/, ''), relationship})),
  ].sort((a, b) => a.brs.localeCompare(b.brs, undefined, {numeric: true}));

  return createPortal(<section className="food-benefit-preview" aria-labelledby="food-benefit-summary">
    <header className="food-layout-context-panel">
      <h2 id="food-benefit-summary"><PlatformIcon name="healthBenefits" />Health Benefits</h2>
      {patternContributions.length > 0 && <p>Pattern rows explain how this food fits into a wider diet. The BRS links describe relevance for the pattern as a whole.</p>}
      {selected.length > 0 && <p>{topics ? 'Explore the evidence for the tested preparations and what the studies measured.'
        : 'These findings apply to the foods or formulations, doses and populations studied.'}</p>}
      {serving && servingRows.length > 0 && <p><strong>{serving.grams} g</strong> {serving.preparation}.{' '}
        <a href="https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf">EFSA adult references</a>. AI means adequate intake.</p>}
    </header>
    <table>
      <thead><tr><th scope="col">{patternContributions.length ? 'Biological or dietary focus' : topics ? 'Biological focus' : 'Study focus'}</th><th scope="col">{topics || patternContributions.length ? 'Why it matters' : 'What researchers found'}</th><th scope="col">Per serving</th></tr></thead>
      <tbody>{visibleRows.map(entry => {
        if ('relationship' in entry && serving) {
          const {relationship} = entry;
          return <ServingBenefitRow key={relationship.id} relationship={relationship}
            serving={serving} benefit={benefits?.[relationship.id]} />;
        }
        if (!('study' in entry)) return null;
        const row = entry.study;
        const system = BRAIN_SYSTEMS.find(system => system.id === 'BRS' + row.brs);
        const evidenceHref = '#' + row.id;
        const systemHref = row.accent === 'circadian'
          ? '/docs/biological-targets/brs-x/circadian/brs-x-circadian'
          : system?.href;
        return <tr key={row.id} data-brs={row.accent ?? row.brs}>
          <td><a href={evidenceHref}><strong>{topics?.[row.id] ?? row.preview}</strong></a>
            <small>{systemHref ? <Link to={systemHref}>{row.heading}</Link> : row.heading}</small></td>
          <td>
            <a className="food-benefit-link" href={evidenceHref}>{summaries[row.id]} <span aria-hidden="true">›</span></a>
            {!studyDetailsInEvidence && <>
            <small>{row.reference === undefined ? row.evidence : referenceLink(row.reference)}</small>
            <small>{row.proposedTarget && <><span className="food-layout-proposed-target">PROPOSED</span>{' '}</>}{row.status}</small>
            </>}
          </td>
          <td />
        </tr>;
      })}{patternContributions.map(contribution => <PatternBenefitRow key={contribution.pattern} contribution={contribution} />)}</tbody>
    </table>
  </section>, slot);
}

function BenefitSummary({relationships, benefits, serving}: {
  relationships: readonly VerifiedFoodRelationship[];
  benefits?: Readonly<Record<string, ReactNode>>;
  serving: BenefitServing;
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById('food-benefit-summary-slot')), []);
  if (!slot) return null;
  const rows = relationships.filter(relationship => benefits?.[relationship.id])
    .sort((first, second) => first.brs.localeCompare(second.brs, undefined, {numeric: true}));
  if (!rows.length) return null;

  return createPortal(<section className="food-benefit-preview" aria-labelledby="food-benefit-summary">
    <header className="food-layout-context-panel">
      <h2 id="food-benefit-summary"><PlatformIcon name="healthBenefits" />Health Benefits</h2>
      <p className="food-benefit-serving"><strong>Serving suggestions &amp; portions:</strong>{' '}<b>{serving.grams} g</b>{' '}{serving.preparation}.</p>
      <p><a href="https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf">EFSA adult references</a>. PRI means population reference intake. AI means adequate intake.</p>
    </header>
    <table>
      <thead><tr><th scope="col">Substance</th><th scope="col">Health Benefit</th><th scope="col">Per serving</th></tr></thead>
      <tbody>{rows.map(relationship => <ServingBenefitRow key={relationship.id}
        relationship={relationship} serving={serving} benefit={benefits?.[relationship.id]} />)}</tbody>
    </table>
  </section>, slot);
}

export function BiologicalContributions({pmStudies, ...props}: Parameters<typeof FoodBiologicalContributions>[0] & {
  pmStudies?: PmStudies;
}) {
  return <FoodPmEvidence.Provider value={pmStudies}>
    <FoodBiologicalContributions {...props} />
  </FoodPmEvidence.Provider>;
}

function FoodBiologicalContributions({rows = [], foodId, children, principalRelationshipIds, publicContributions, consolidateByPm = false, supportingPms, serving, summaryBenefits, studySummaries, studyTopics, patternContributions, studyDetailsInEvidence}: {
  serving?: BenefitServing;
  summaryBenefits?: Readonly<Record<string, ReactNode>>;
  studySummaries?: Readonly<Record<string, ReactNode>>;
  studyTopics?: Readonly<Record<string, string>>;
  studyDetailsInEvidence?: boolean;
  patternContributions?: readonly PatternContribution[];
  supportingPms?: Readonly<Record<string, readonly string[]>>;
  consolidateByPm?: boolean;
  publicContributions?: Readonly<Record<string, ReactNode>>;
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
  const consolidatedRelationships = consolidateByPm ? groupFoodRelationshipsByPm(relationships) : undefined;
  const principalPms = new Set(selected.map(relationship => relationship.pm));
  const supportingLinks: {brs: string; input: string; anchor: string}[] = [];
  if (consolidatedRelationships && supportingPms) {
    for (const relationship of selected) {
      const group = consolidatedRelationships.get(relationship.pm);
      const related = relationships.filter(input =>
        input.brs === relationship.brs && !principalPms.has(input.pm) &&
        supportingPms[relationship.id]?.includes(input.pm));
      if (!group || !related.length) continue;
      group.push(...related);
      related.forEach(input => principalPms.add(input.pm));
      supportingLinks.push({
        brs: relationship.brs,
        input: relationship.input,
        anchor: foodSupplyAnchor(relationship.id),
      });
    }
  }
  const advancedRelationships = consolidatedRelationships
    ? [...consolidatedRelationships.values()].filter(([relationship]) => !principalPms.has(relationship.pm))
      .map(([relationship]) => relationship)
    : relationships;
  const routineAminoAcidRelationships = consolidateByPm ? advancedRelationships.filter(relationship =>
    consolidatedRelationships?.get(relationship.pm)?.every(input => ['Methionine', 'Tyrosine'].includes(input.input))) : [];
  const visibleAdvancedRelationships = advancedRelationships.filter(relationship => !routineAminoAcidRelationships.includes(relationship));
  const additional = consolidatedRelationships ? advancedRelationships.length : relationships.length - selected.length;
  const params = new URLSearchParams(location.search);
  params.delete(REVIEW_QUERY_PARAM);
  params.delete(THERAPEUTIC_QUERY_PARAM);
  params.set(ADVANCED_QUERY_PARAM, '1');
  return <>
    {(studySummaries || patternContributions?.length) ? <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics} patternContributions={patternContributions} studyDetailsInEvidence={studyDetailsInEvidence}
        relationships={selected} serving={serving} benefits={summaryBenefits ?? publicContributions} />
      : serving && <BenefitSummary relationships={selected} benefits={summaryBenefits ?? publicContributions} serving={serving} />}
    <AdvancedNutrition tabOnly>
      <FoodDisclosure id="all-food-relationships" title={consolidateByPm ? "Additional biological mechanisms" : "Verified biological relationships"}
        open={location.hash === "#all-food-relationships"}>
        {consolidateByPm && <p>Expand a mechanism’s inputs for the biological role, evidence and limitations.{' '}
          <a href={location.pathname + '#biological-exploration'}>View the principal contributions and their scientific details</a>.
        </p>}
        <CompositionEvidenceGroups relationships={visibleAdvancedRelationships} consolidatedRelationships={consolidatedRelationships} advanced />
        {supportingLinks.map(({brs, input, anchor}) => <p key={anchor}>
          {brs} · <a href={location.pathname + '#' + anchor}>See the {input} evidence in the principal contributions</a>.
        </p>)}
        {routineAminoAcidRelationships.length > 0 && <FoodDisclosure
          id="advanced-amino-acid-mechanisms" title="Protein and amino-acid detail">
          <CompositionEvidenceGroups relationships={routineAminoAcidRelationships}
            consolidatedRelationships={consolidatedRelationships} groupIdSuffix="-amino-acids" advanced />
        </FoodDisclosure>}
        {rows.length > 0 && <p>Food and pattern study summaries are available under <Link to={location.pathname + '#biological-exploration'}>Explore the Evidence</Link>.</p>}
      </FoodDisclosure>
    </AdvancedNutrition>
    <FoodDisclosure id="biological-exploration" icon="science" title="Explore the Evidence" preview={
      rows.length > 0 && <span className="food-layout-brs-preview">{rows.slice(0, 6).map((row, index) =>
        <React.Fragment key={row.id}>
          {index > 0 && ' '}
          <span data-brs={row.accent ?? row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
        </React.Fragment>
      )}</span>
    }>
      {rows.slice(0, 6).map(row => <EvidenceGroup key={row.id} row={row} />)}
      {children}
      {(selected.length > 0 || (!rows.length && !relationships.length)) && <CompositionEvidenceGroups relationships={selected}
        publicContributions={publicContributions} consolidatedRelationships={consolidatedRelationships} />}
      <p>{additional === 0 && (relationships.length > 0
        ? 'All verified biological relationships are shown above. '
        : 'No verified composition-linked biological relationships are currently recorded. ')}
        <Link to={location.pathname + '?' + params.toString() + '#all-food-relationships'}>
          {additional > 0
            ? consolidateByPm
              ? `Explore ${additional} additional ${metadata.title} biological ${additional === 1 ? 'mechanism' : 'mechanisms'}`
              : `See the additional ${additional} ${metadata.title} biological ${additional === 1 ? 'relationship' : 'relationships'}`
            : 'Explore all relationships'}
        </Link>.
      </p>
    </FoodDisclosure>
  </>;
}

type RecipeEvidenceSelection = {
  relationshipId: string;
  nutrientKey: string;
  ingredients: readonly string[];
  explanation: string;
};

type RecipeEvidenceIngredient = {
  food_slug?: string;
  included_in_default?: boolean;
  calculation_weight_g?: number;
  composition_basis?: string;
};

type RecipeFoodDoc = {
  title: string;
  permalink: string;
  frontMatter: Record<string, unknown>;
};

type RecipeIngredientContribution = {
  food: string;
  food_slug?: string | null;
  weight_g: number;
  composition_basis?: string;
  contributions: Record<string, number>;
};

export function rankRecipeContributors(audit: readonly RecipeIngredientContribution[], nutrientKey: string) {
  return [...audit].sort((a, b) =>
    (b.contributions[nutrientKey] ?? -Infinity) - (a.contributions[nutrientKey] ?? -Infinity));
}

export function RecipeIngredientSources({label, breakdown, nutrientKey, unit, servings, foods, ingredientLabels, ingredientNotes}: {
  label: string;
  breakdown: readonly RecipeIngredientContribution[];
  nutrientKey: string;
  unit: 'mg' | 'g';
  servings: number;
  foods: ReadonlyMap<string, RecipeFoodDoc>;
  ingredientLabels?: Readonly<Record<string, string>>;
  ingredientNotes?: Readonly<Record<string, string>>;
}) {
  const format = new Intl.NumberFormat('en-GB', {maximumSignificantDigits: 4});
  return <details className="recipe-provision-sources">
    <summary>{label} · ingredient sources</summary>
    <ul>{breakdown.map((ingredient, index) => {
      const slug = ingredient.food_slug;
      const food = slug ? foods.get(slug) : undefined;
      const name = (slug && ingredientLabels?.[slug]) || ingredient.food;
      const fdc = ingredient.composition_basis?.match(/^USDA FoodData Central (\d+)$/)?.[1];
      const value = ingredient.contributions[nutrientKey];
      return <li key={index}>
        {food ? <a href={food.permalink}>{name}</a> : name}
        {' · '}{ingredient.weight_g / servings} g · {typeof value === 'number' ? `${format.format(value / servings)} ${unit}` : 'not reported'}
        {fdc && <>{' · '}<a href={`https://fdc.nal.usda.gov/food-details/${fdc}/nutrients`}>USDA FDC {fdc}</a></>}
        {slug && ingredientNotes?.[slug] && <small>{ingredientNotes[slug]}</small>}
      </li>;
    })}</ul>
  </details>;
}

export function RecipeEvidencePreview({selections, ingredientLabels, ingredientNotes, children}: {
  selections: readonly RecipeEvidenceSelection[];
  ingredientLabels?: Readonly<Record<string, string>>;
  ingredientNotes?: Readonly<Record<string, string>>;
  children?: ReactNode;
}) {
  const {frontMatter} = useDoc();
  const {collectAnchor} = useBrokenLinks();
  const allTags = usePluginData('category-listing') as Record<string, RecipeFoodDoc[]>;
  const validated = isRecipeMatrixValidated(frontMatter);
  if (!validated && process.env.NODE_ENV !== 'development') return null;

  const ingredients = Array.isArray(frontMatter.recipe_ingredients)
    ? frontMatter.recipe_ingredients as RecipeEvidenceIngredient[] : [];
  const foodDocs = new Map(Object.values(allTags).flat()
    .filter(doc => doc.permalink.includes('/foods/'))
    .map(doc => [String(doc.frontMatter.id ?? ''), doc]));
  const nutrition = calculateRecipeNutrition(frontMatter, [...foodDocs.values()]);
  if (nutrition.status !== 'calculated') return null;
  const servings = nutrition.servings;
  const formatMg = (value: number) => new Intl.NumberFormat('en-GB', {
    maximumSignificantDigits: 4,
  }).format(value) + ' mg';

  const roundEstimate = (value: number) => new Intl.NumberFormat('en-GB', {
    maximumFractionDigits: value < 10 ? 2 : 0,
  }).format(value) + ' mg';

  const entries = selections.flatMap(({relationshipId, nutrientKey, ingredients: selected, explanation}) => {
    const matches = ingredients.flatMap(ingredient => {
      const slug = ingredient.food_slug;
      const weight = ingredient.calculation_weight_g;
      if (!slug || !selected.includes(slug) || ingredient.included_in_default !== true
        || typeof weight !== 'number' || !Number.isFinite(weight) || weight <= 0) return [];
      const relationship = foodDietaryRelationships(scopes, slug).find(row =>
        row.id === relationshipId && row.type === 'A');
      if (!relationship) return [];
      const observations = relationship.foods.flatMap(food => (food.observations ?? []).flatMap(observation =>
        observation.verified === true && observation.basis === 'per 100 g edible portion'
          && observation.unit === 'mg' && typeof observation.value === 'number' && Number.isFinite(observation.value)
          && ingredient.composition_basis === `USDA FoodData Central ${observation.nutrition_source?.fdc_id}`
          && food.food_page
          ? [{name: food.food_title, page: food.food_page, fdc: observation.nutrition_source.fdc_id,
            weight: weight / servings, amount: observation.value * weight / 100 / servings}] : []));
      return observations.length === 1 ? [{relationship, supply: observations[0]}] : [];
    });
    if (matches.length !== selected.length || !matches.length) return [];
    const {relationship} = matches[0];
    const brs = relationship.brs.replace(/^BRS-?/, '');
    const id = 'recipe-evidence-' + relationship.id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();

    const row: FoodEvidenceRow = {
      id, brs, heading: biologicalSystemNames[brs], preview: '', context: '', kind: 'Substance',
      title: relationship.input, target: relationship.pm, url: relationship.pm_page,
      contribution: explanation,
      status: 'Ingredient provision · Type A capacity',
      evidence: <a href={relationship.pm_page}>PM evidence</a>,
      detail: <>
        <p>Ingredients mapped to this PM supply an estimated {formatMg(matches.reduce((sum, match) => sum + match.supply.amount, 0))} per serving. This is a subtotal of the recipe’s provision.</p>
        <ul>{matches.map(({supply}) => <li key={supply.page}><a href={supply.page}>{supply.name}</a>
          {' · '}{supply.weight} g · USDA FDC {supply.fdc}</li>)}</ul>
        <FoodRelationshipDetail relationship={relationship} />
      </>,
    };
    return [{row, nutrientKey}];
  }).sort((a, b) => a.row.brs.localeCompare(b.row.brs));

  if (!entries.length) return null;
  collectAnchor('food-benefit-summary');
  collectAnchor('biological-exploration');
  for (const {row} of entries) collectAnchor(row.id);
  const substances = new Map<string, typeof entries>();
  for (const entry of entries) {
    const group = substances.get(entry.nutrientKey) ?? [];
    group.push(entry);
    substances.set(entry.nutrientKey, group);
  }

  return <>
    <section className="food-benefit-preview" aria-labelledby="food-benefit-summary">
      <header className="food-layout-context-panel">
        <h2 id="food-benefit-summary"><PlatformIcon name="healthBenefits" />Nutritional &amp; Biological Contributions</h2>
        {!validated && <p><strong>Local review preview.</strong> Ingredient and PM checks complete. Publication approval pending.</p>}
        <p>Estimated provision uses the included ingredients at their edible weights. The separate PM links describe normal biological functions. Effects of the combined meal remain untested.</p>
      </header>
      <table>
        <thead><tr><th scope="col">Substance</th><th scope="col">Biological roles and evidence</th><th scope="col">Provision per serving</th></tr></thead>
        <tbody>{[...substances].map(([key, group]) => {
          const [{row: first}] = group;
          const total = nutrition.perServing[key];
          const breakdown = rankRecipeContributors(nutrition.audit, key);
          const contributors = breakdown.filter(ingredient => ingredient.contributions[key] > 0);
          const ingredientLabel = (ingredient: typeof breakdown[number]) =>
            (ingredient.food_slug && ingredientLabels?.[ingredient.food_slug]) || ingredient.food;
          const incomplete = breakdown.some(ingredient => typeof ingredient.contributions[key] !== 'number');
          return <tr data-brs={first.brs} key={key}>
            <td><strong>{first.title}</strong>{contributors.length > 0 &&
              <> ({contributors.map(ingredientLabel).join(', ')})</>}</td>
            <td>{group.map(({row}) => <p key={row.id}><small>{row.heading}</small>
              <a className="food-benefit-link" href={'#' + row.id}>{row.contribution} <span aria-hidden="true">›</span></a>
            </p>)}</td>
            <td><RecipeIngredientSources
              label={typeof total === 'number' ? `≈${roundEstimate(total)}${incomplete ? ' known' : ''}` : 'Not established'}
              breakdown={breakdown} nutrientKey={key} unit="mg" servings={servings} foods={foodDocs}
              ingredientLabels={ingredientLabels} ingredientNotes={ingredientNotes} /></td>
          </tr>;
        })}</tbody>
      </table>
    </section>
    <FoodDisclosure id="biological-exploration" title="Explore the Evidence" icon="science">
      {entries.map(({row}) => <EvidenceGroup key={row.id} row={row} />)}
      {children}
    </FoodDisclosure>
  </>;
}
