import foodPresentation from '@generated/category-listing/default/food-presentation.json';
import recipePresentation from '@generated/category-listing/default/recipe-presentation.json';
import {recipePresentationKey} from '@site/src/utils/recipePresentationKey.mjs';
import {foodServingProjection} from '@site/src/utils/foodServingProjection.mjs';
import {EFSA_ADULT_REFERENCE_SOURCE} from '../../utils/nutrientReference.mjs';
import React, {Children, createContext, useContext, useEffect, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import {isRecipeMatrixValidated} from '../../utils/recipeMatrixGate.mjs';
import {usePluginData} from '@docusaurus/useGlobalData';
import {calculateRecipeNutrition} from '../../utils/recipeNutritionCalculate.mjs';
import AminoAcidComposition from '../AminoAcidComposition';
import Heading from '@theme/Heading';
import {BRAIN_SYSTEMS} from '../BrainSystemsExplorer/systems';
import Link from '@docusaurus/Link';
import AdvancedNutrition from '../AdvancedNutrition';
import {ADVANCED_QUERY_PARAM} from '../../data/frameworkQcPublic';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
import {constituentPattern, type PatternContribution} from '../../data/constituentPatternHealth';
import './styles.css';
import {DietaryPatternIcon, PlatformIcon, type PlatformIconName} from '../PlatformIcons';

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

function OverviewHero({children, squarePhoto = true, deemphasizeTitleQualifier, recipe, recipePhoto}:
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
        article.querySelector('content' in link ? link.content : '#' + link.id));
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
  }, [links]);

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
  portionSource?: {kind: 'illustrative'} | {kind: 'source-derived'; record: string; portionId: string};
};

export function FoodKeyNutritionalHighlights({children}: {children: ReactNode}) {
  const {collectAnchor} = useBrokenLinks();
  if (!Children.toArray(children).length) return null;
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
  const {collectAnchor} = useBrokenLinks();
  if (!Children.toArray(children).length) return null;
  collectAnchor('food-guidance-and-safety');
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
  provision?: ReactNode;
  reference?: number;
  evidence?: ReactNode;
  detail?: ReactNode;
};

const columns = ['PM target', 'Pattern / Food / Substance', 'Biological contribution', 'SEC / Status', 'Evidence'];
const referenceLink = (reference: number) => <a href={'#food-source-' + reference}>[{reference}]</a>;

function EvidenceRow({row, food = false}: {row: FoodEvidenceRow; food?: boolean}) {
  const hasDetail = Boolean(row.detail || (food && row.status));
  const qualification = row.proposedTarget ? 'PROPOSED' : /\bprovisional\b/i.test(row.status) ? 'PROVISIONAL' : /\bproposed\b/i.test(row.status) ? 'PROPOSED' : null;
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
        {(food ? qualification : row.proposedTarget ? 'PROPOSED' : null) && <><span className="food-layout-proposed-target">{food ? qualification : 'PROPOSED'}</span>{' '}</>}
        {row.url ? <a href={row.url}>{row.target}</a> : row.target}
      </div>
      <div className="food-layout-entity">
        {hasDetail ? <button type="button" className="brs-dietary-lever-trigger" aria-expanded={open}
          aria-controls={row.id + '-detail'} onClick={() => setOpen(current => !current)}>
          <span className="food-layout-disclosure-arrow" aria-hidden="true" />{row.title}
        </button> : <strong>{row.title}</strong>}
        <small>{row.kind}</small>
      </div>
      <div className="food-layout-contribution">{row.contribution}</div>
      {food ? <div className="food-layout-per-serving">{row.provision}</div>
        : <div className="food-layout-status">{row.status}</div>}
      <div className="food-layout-evidence">{row.reference === undefined ? row.evidence : referenceLink(row.reference)}</div>
      {hasDetail && <div className="food-layout-science-detail" id={row.id + '-detail'} hidden={!open}>
        {food && row.status && <p><strong>Evidence status</strong>{' · '}{row.status}</p>}
        {row.detail}
      </div>}
    </div>;
}

function EvidenceColumns({food = false}: {food?: boolean}) {
  return <div className="food-layout-matrix-columns" aria-hidden="true">
    {columns.map(column => <strong key={column}>{food && column === 'SEC / Status' ? 'Per serving' : column}</strong>)}
  </div>;
}

function EvidenceGroup({row, food = false}: {row: FoodEvidenceRow; food?: boolean}) {
  return <section className="food-layout-science-group" data-brs={row.accent ?? row.brs}>
    <div className="food-layout-science-header">
      <h3>BRS{row.brs} · {row.heading}</h3>
      {row.context && <p>{row.context}</p>}
    </div>
    <EvidenceColumns food={food} />
    <EvidenceRow row={row} food={food} />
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

function CompositionEvidenceGroups({relationships, serving, consolidatedRelationships}: {
  serving?: BenefitServing;
  relationships: readonly VerifiedFoodRelationship[];
  consolidatedRelationships?: ReadonlyMap<string, readonly VerifiedFoodRelationship[]>;
}) {
  const groups = new Map<string, FoodEvidenceRow[]>();
  const prefix = 'food-supply-';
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
      contribution: relationship.biological_role || '',
      status: relationship.type ? `Admitted PM relationship · Type ${relationship.type}` : 'Admitted PM relationship',
      evidence,
      provision: serving && <ServingProvision relationship={relationship} serving={serving} />,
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
  return <section id="food-dietary-relationships" aria-label="BRS dietary relationship matrix">
    {serving && relationships.some(({input}) =>
      foodServingProjection(input, serving.observations[input], serving.grams).percent !== null)
      && <p><FoodReferenceNote /></p>}
    {Array.from(groups.entries()).sort(([first], [second]) => first.localeCompare(second)).map(([brs, entries]) =>
      <details className="food-layout-science-group" key={brs} id={prefix + 'brs-' + brs.toLowerCase()}
        data-brs={brs} data-food-disclosure="" open>
        <summary className="food-layout-science-header"><strong>BRS{brs === 'X' ? '-X' : brs}</strong> · {biologicalSystemNames[brs] ?? biologicalSystemNames.X} · {entries.length} {entries.length === 1 ? 'relationship' : 'relationships'}</summary>
        <EvidenceColumns food />
        {entries.map(row => <EvidenceRow key={row.id} row={row} food />)}
      </details>
    )}
  </section>;
}

function foodSupplyAnchor(id: string) {
  return 'food-supply-' + id.replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
}

function FoodReferenceNote() {
  return <><a href={EFSA_ADULT_REFERENCE_SOURCE}>EFSA adult reference values</a>{' · '}<abbr title="Adequate intake">AI</abbr> = adequate intake{' · '}<abbr title="Population reference intake">PRI</abbr> = population reference intake</>;
}

function ServingProvision({relationship, serving, showQuantity = true}: {
  relationship: VerifiedFoodRelationship;
  serving: BenefitServing;
  showQuantity?: boolean;
}) {
  const observation = serving.observations[relationship.input];
  const {metadata} = useDoc();
  const cached = foodPresentation.foods[metadata.permalink];
  const row = cached?.rows[relationship.input];
  const {scaled, basis, percent} = cached?.grams === serving.grams && row &&
      JSON.stringify(row.observation) === JSON.stringify(observation)
    ? row.result : foodServingProjection(relationship.input, observation, serving.grams);
  if (!observation || scaled.status !== 'numeric') return null;
  const unit = relationship.input === 'Indispensable amino-acid supply' && observation.unit === 'g'
    ? 'g total protein'
    : observation.unit;
  const amount = <strong>{Number(scaled.value.toPrecision(3))} {unit}</strong>;
  if (percent === null) return amount;
  return showQuantity
    ? <>{amount}<small>{' '}{percent}% {basis}</small></>
    : <><strong>{percent}%</strong> <small>{basis}</small></>;
}

function ServingBenefitRow({relationship, serving, benefit}: {
  relationship: VerifiedFoodRelationship;
  serving: BenefitServing;
  benefit: ReactNode;
}) {
  const name = relationship.input === 'Indispensable amino-acid supply' ? 'Protein and indispensable amino acids' : relationship.input;
  const brs = relationship.brs.replace(/^BRS-?/, '');
  const evidenceHref = '#' + foodSupplyAnchor(relationship.id);
  const systemHref = BRAIN_SYSTEMS.find(system => system.id === 'BRS' + brs)?.href
    ?? '/docs/biological-targets/cross-system-regulation';
  return <tr key={relationship.id} data-brs={brs}>
    <td><a href={evidenceHref}><strong>{name}</strong></a>
      <small><Link to={systemHref}>{biologicalSystemNames[brs] ?? biologicalSystemNames.X}</Link></small></td>
    <td><a className="food-benefit-link" href={evidenceHref}>{benefit} <span aria-hidden="true">›</span></a></td>
    <td><ServingProvision relationship={relationship} serving={serving} showQuantity={false} /></td>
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

function PatternSystemLinks({contribution, displayName}: {contribution: PatternContribution; displayName?: string}) {
  const {name, connections} = foodPresentation.patternIndex[contribution.pattern]
    ?? constituentPattern(contribution.pattern);
  return (
      <small className="food-benefit-pattern-systems">
        <span>{displayName ?? name} supports:</span>
        {connections.map(({brs, relevance}) => {
          const system = BRAIN_SYSTEMS.find(candidate => candidate.id === brs);
          const label = `${system.title} · ${relevance === 'principal' ? 'Principal' : 'Wider potential'} relevance`;
          return <a key={brs} data-brs={brs.slice(3)} href={system.href} aria-label={label} title={label}>{patternSystemLabels[brs]}</a>;
        })}
      </small>
  );
}

function PatternContributionsBlock({patterns}: {patterns: readonly PatternContribution[]}) {
  return <section className="food-benefit-pattern-block food-layout-context-panel" aria-labelledby="dietary-pattern-contributions">
    <h3 id="dietary-pattern-contributions"><PlatformIcon name="dietaryPatterns" />Dietary Pattern Contributions</h3>
    <p>The BRAIN Framework identifies eight evidence-informed dietary patterns through its investigation of the biological mechanisms underlying brain health. These patterns highlight how different foods can complement one another within the broader dietary architecture.</p>
    <ul>
      {patterns.map(contribution => {
        const {name, href} = constituentPattern(contribution.pattern);
        const title = name.replace(/\b[a-z]/g, (letter, index) =>
          /^(and|of|the|in|for)\b/.test(name.slice(index)) && index > 0 ? letter : letter.toUpperCase());
        return <li key={contribution.pattern}>
          <strong><a href={href}><DietaryPatternIcon patternId={contribution.pattern} />{title}</a></strong>
          {contribution.alternativeDhaProvision && <small>Alternative DHA provision</small>}
          <p>{contribution.explanation}</p>
          {contribution.qualification && <small>{contribution.qualification}</small>}
          <PatternSystemLinks contribution={contribution} displayName={title} />
        </li>;
      })}
    </ul>
  </section>;
}

export function FoodPatternSummary({contributions}: {contributions: readonly PatternContribution[]}) {
  return <QualifiedStudySummary rows={[]} relationships={[]} summaries={{}} patternContributions={contributions} />;
}

function QualifiedStudySummary({rows, summaries, topics, relationships, serving, benefits, patternContributions = [], additionalRelationshipIds = []}: {
  rows: readonly FoodEvidenceRow[];
  topics?: Readonly<Record<string, string>>;
  relationships: readonly VerifiedFoodRelationship[];
  serving?: BenefitServing;
  benefits?: Readonly<Record<string, ReactNode>>;
  summaries: Readonly<Record<string, ReactNode>>;
  patternContributions?: readonly PatternContribution[];
  additionalRelationshipIds?: readonly string[];
}) {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById('food-benefit-summary-slot')), []);
  const [expanded, setExpanded] = useState(false);
  const selected = rows.filter(row => summaries[row.id])
    .sort((first, second) => first.brs.localeCompare(second.brs, undefined, {numeric: true}));
  const servingRows = serving ? relationships.filter(relationship => benefits?.[relationship.id]) : [];
  const additionalIds = new Set(additionalRelationshipIds);
  const asServingRow = (relationship: VerifiedFoodRelationship) => ({brs: relationship.brs.replace(/^BRS-?/, ''), relationship});
  const eligibleRows = [
    ...servingRows.filter(relationship => !additionalIds.has(relationship.id)).map(asServingRow),
    ...selected.map(row => ({brs: row.brs, study: row})),
    ...servingRows.filter(relationship => additionalIds.has(relationship.id)).map(asServingRow),
  ];
  const represented = new Set(eligibleRows.filter(entry => 'relationship' in entry).map(entry => 'BRS' + entry.brs));
  const patterns = patternContributions.filter(contribution => {
    const principal = constituentPattern(contribution.pattern).connections.filter(entry => entry.relevance === 'principal');
    return contribution.complementaryWhenCovered || !principal.length || principal.some(entry => !represented.has(entry.brs));
  });
  const visibleRows = (expanded ? eligibleRows : eligibleRows.slice(0, 6))
    .sort((a, b) => a.brs.localeCompare(b.brs, undefined, {numeric: true}));
  const additional = Math.max(0, eligibleRows.length - 6);
  if (!slot || (!eligibleRows.length && !patterns.length)) return null;

  const healthBenefits = <>
    <header className="food-layout-context-panel">
      <h2 id="food-benefit-summary"><PlatformIcon name="healthBenefits" />Health Benefits</h2>
      <p>The nutritional contributions described below form part of broader dietary support for the six Biological Regulatory Systems identified in the BRAIN Framework. Their significance should be understood within this comprehensive biological context rather than as isolated effects of individual foods.</p>
      {selected.length > 0 && <p>{topics ? 'Explore the evidence for the tested preparations and what the studies measured.'
        : 'These findings apply to the foods or formulations, doses and populations studied.'}</p>}
      {serving && servingRows.length > 0 && <>
        <p><strong>{serving.grams} g</strong> {serving.preparation}.</p>
        <p><FoodReferenceNote /></p>
      </>}
    </header>
    <table className="food-benefit-underlay">
      <thead><tr><th scope="col">Biological focus</th><th scope="col">Why it matters</th><th scope="col">Per serving</th></tr></thead>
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
            {row.proposedTarget || /\bproposed\b/i.test(row.status) ? <small>Proposed</small>
              : /\bprovisional\b/i.test(row.status) ? <small>Provisional</small> : null}
          </td>
          <td />
        </tr>;
      })}</tbody>
    </table>
    {additional > 0 && <button type="button" className="food-benefit-more" aria-expanded={expanded}
      onClick={() => setExpanded(current => !current)}>
      {expanded ? 'Show fewer biological contributions' : `Show more biological contributions (+${additional})`}
    </button>}
  </>;
  return createPortal(<div className="food-benefit-preview">
    {eligibleRows.length > 0 && <section className="food-benefit-card" aria-labelledby="food-benefit-summary">
      {healthBenefits}
    </section>}
    {patterns.length > 0 && <PatternContributionsBlock patterns={patterns} />}
  </div>, slot);
}

export function BiologicalContributions({pmStudies, ...props}: Parameters<typeof FoodBiologicalContributions>[0] & {
  pmStudies?: PmStudies;
}) {
  return <FoodPmEvidence.Provider value={pmStudies}>
    <FoodBiologicalContributions {...props} />
  </FoodPmEvidence.Provider>;
}

function FoodBiologicalContributions({rows = [], foodId, children, principalRelationshipIds, publicContributions, consolidateByPm = false, supportingPms, serving, summaryBenefits, studySummaries, studyTopics, patternContributions, additionalRelationshipIds = []}: {
  serving?: BenefitServing;
  summaryBenefits?: Readonly<Record<string, ReactNode>>;
  studySummaries?: Readonly<Record<string, ReactNode>>;
  studyTopics?: Readonly<Record<string, string>>;
  patternContributions?: readonly PatternContribution[];
  supportingPms?: Readonly<Record<string, readonly string[]>>;
  consolidateByPm?: boolean;
  publicContributions?: Readonly<Record<string, ReactNode>>;
  rows?: readonly FoodEvidenceRow[];
  principalRelationshipIds?: readonly string[];
  additionalRelationshipIds?: readonly string[];
  foodId: string;
  children?: ReactNode;
}) {
  const {metadata} = useDoc();
  const relationships = foodDietaryRelationships(scopes, foodId);
  const selectionIds = [...(principalRelationshipIds ?? []), ...additionalRelationshipIds];
  const byId = new Map(relationships.map(relationship => [relationship.id, relationship]));
  const selected = selectionIds.flatMap(id => {
    const relationship = byId.get(id);
    return relationship ? [relationship] : [];
  });
  const uniqueInputs = new Set<string>();
  const summaryRelationships = selected.filter(relationship => {
    const key = relationship.substance_page || relationship.input;
    if (uniqueInputs.has(key)) return false;
    uniqueInputs.add(key);
    return true;
  });
  const consolidatedRelationships = consolidateByPm ? groupFoodRelationshipsByPm(relationships) : undefined;
  const principalPms = new Set(selected.map(relationship => relationship.pm));
  if (consolidatedRelationships && supportingPms) {
    for (const relationship of selected) {
      const group = consolidatedRelationships.get(relationship.pm);
      const related = relationships.filter(input =>
        input.brs === relationship.brs && !principalPms.has(input.pm) &&
        supportingPms[relationship.id]?.includes(input.pm));
      if (!group || !related.length) continue;
      group.push(...related);
      related.forEach(input => principalPms.add(input.pm));

    }
  }
  // Preserve the explicit summary. Older public copy can fill a missing entry
  // only when the page also supplies its matching serving observation.
  const benefits = summaryBenefits ? {
    ...Object.fromEntries(summaryRelationships.flatMap(relationship =>
      serving?.observations[relationship.input] && publicContributions?.[relationship.id]
        ? [[relationship.id, publicContributions[relationship.id]]] : [])),
    ...summaryBenefits,
  } : publicContributions;
  const hasEvidence = Boolean(rows.length || relationships.length || Children.toArray(children).length);
  return <>
    <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics} patternContributions={patternContributions}
      relationships={summaryRelationships} serving={serving} benefits={benefits}
      additionalRelationshipIds={additionalRelationshipIds} />
    {hasEvidence && <AdvancedNutrition tabOnly>
      <p id="all-food-relationships">
        <Link to={metadata.permalink + '#nutritional-composition'}>Nutritional Composition</Link>
        {' · '}<Link to={metadata.permalink + '#biological-exploration'}>Explore the Evidence</Link>
      </p>
    </AdvancedNutrition>}
    {hasEvidence && <FoodDisclosure id="biological-exploration" icon="science" title="Explore the Evidence" preview={
      rows.length > 0 && <span className="food-layout-brs-preview">{rows.slice(0, 6).map((row, index) =>
        <React.Fragment key={row.id}>
          {index > 0 && ' '}
          <span data-brs={row.accent ?? row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
        </React.Fragment>
      )}</span>
    }>
      {relationships.length > 0 && <p><a href={`/explore/pm-explorer/?verifiedFood=${encodeURIComponent(foodId)}`}>
        Explore all verified mechanisms
      </a></p>}
      {rows.map(row => <EvidenceGroup key={row.id} row={row} food />)}
      {children}
      {selected.length > 0 && <CompositionEvidenceGroups relationships={selected} serving={serving}
        consolidatedRelationships={consolidatedRelationships} />}
    </FoodDisclosure>}
  </>;
}

type RecipeEvidenceUnit = 'mg' | 'g' | 'µg' | 'µg RAE';

type RecipeEvidenceSelection = {
  unit?: RecipeEvidenceUnit;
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
  unit: RecipeEvidenceUnit;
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

export function RecipeEvidencePreview({selections, ingredientLabels, ingredientNotes, groupAdditionalInAdvanced = false, children}: {
  groupAdditionalInAdvanced?: boolean;
  selections: readonly RecipeEvidenceSelection[];
  ingredientLabels?: Readonly<Record<string, string>>;
  ingredientNotes?: Readonly<Record<string, string>>;
  children?: ReactNode;
}) {
  const {frontMatter, metadata} = useDoc();
  const {collectAnchor} = useBrokenLinks();
  const allTags = usePluginData('category-listing') as Record<string, RecipeFoodDoc[]>;
  const validated = isRecipeMatrixValidated(frontMatter);
  if (!validated && process.env.NODE_ENV !== 'development') return null;

  const ingredients = Array.isArray(frontMatter.recipe_ingredients)
    ? frontMatter.recipe_ingredients as RecipeEvidenceIngredient[] : [];
  const foodDocs = new Map(Object.values(allTags).flat()
    .filter(doc => doc.permalink.includes('/foods/'))
    .map(doc => [String(doc.frontMatter.id ?? ''), doc]));
  const cached = recipePresentation[metadata.permalink];
  const nutrition = cached?.key === recipePresentationKey(frontMatter)
    ? cached.nutrition : calculateRecipeNutrition(frontMatter, [...foodDocs.values()]);
  if (nutrition.status !== 'calculated') return null;
  const servings = nutrition.servings;
  const formatAmount = (value: number, unit: RecipeEvidenceUnit) => new Intl.NumberFormat('en-GB', {
    maximumSignificantDigits: 4,
  }).format(value) + ' ' + unit;

  const roundEstimate = (value: number, unit: RecipeEvidenceUnit) => new Intl.NumberFormat('en-GB', {
    maximumFractionDigits: value < 10 ? 2 : 0,
  }).format(value) + ' ' + unit;

  const entries = selections.flatMap(({relationshipId, nutrientKey, ingredients: selected, explanation, unit = 'mg'}) => {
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
          && observation.unit === (unit === 'µg RAE' ? 'µg' : unit) && typeof observation.value === 'number' && Number.isFinite(observation.value)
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
        <p>Ingredients mapped to this PM supply an estimated {formatAmount(matches.reduce((sum, match) => sum + match.supply.amount, 0), unit)} per serving. This is a subtotal of the recipe’s provision.</p>
        <ul>{matches.map(({supply}) => <li key={supply.page}><a href={supply.page}>{supply.name}</a>
          {' · '}{supply.weight} g · USDA FDC {supply.fdc}</li>)}</ul>
        <FoodRelationshipDetail relationship={relationship} />
      </>,
    };
    return [{row, nutrientKey, unit}];
  }).sort((a, b) => a.row.brs.localeCompare(b.row.brs));

  if (!entries.length) return null;
  collectAnchor('food-benefit-summary');
  collectAnchor('biological-exploration');
  if (groupAdditionalInAdvanced) collectAnchor('recipe-additional-evidence');
  for (const {row} of entries) collectAnchor(row.id);
  const substances = new Map<string, typeof entries>();
  for (const entry of entries) {
    const group = substances.get(entry.nutrientKey) ?? [];
    group.push(entry);
    substances.set(entry.nutrientKey, group);
  }

  const principalEntries = groupAdditionalInAdvanced
    ? [...substances.values()].map(([first]) => first)
    : entries;
  const additionalEntries = entries.filter(entry => !principalEntries.includes(entry));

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
          const [{row: first, unit}] = group;
          const total = nutrition.perServing[key];
          const breakdown = rankRecipeContributors(nutrition.audit, key);
          const contributors = breakdown.filter(ingredient => ingredient.contributions[key] > 0);
          const ingredientLabel = (ingredient: typeof breakdown[number]) =>
            (ingredient.food_slug && ingredientLabels?.[ingredient.food_slug]) || ingredient.food;
          const incomplete = breakdown.some(ingredient => typeof ingredient.contributions[key] !== 'number');
          return <tr data-brs={first.brs} key={key}>
            <td><strong>{first.title}</strong>{contributors.length > 0 &&
              <> ({contributors.map(ingredientLabel).join(', ')})</>}</td>
            <td>{group.filter(entry => principalEntries.includes(entry)).map(({row}) => <p key={row.id}><small>{row.heading}</small>
              <a className="food-benefit-link" href={'#' + row.id}>{row.contribution} <span aria-hidden="true">›</span></a>
            </p>)}</td>
            <td><RecipeIngredientSources
              label={typeof total === 'number' ? `≈${roundEstimate(total, unit)}${incomplete ? ' known' : ''}` : 'Not established'}
              breakdown={breakdown} nutrientKey={key} unit={unit} servings={servings} foods={foodDocs}
              ingredientLabels={ingredientLabels} ingredientNotes={ingredientNotes} /></td>
          </tr>;
        })}</tbody>
      </table>
    </section>
    <FoodDisclosure id="biological-exploration" title="Explore the Evidence" icon="science">
      {principalEntries.map(({row}) => <EvidenceGroup key={row.id} row={row} />)}
      {additionalEntries.length > 0 && <p><Link to={metadata.permalink + '?' + ADVANCED_QUERY_PARAM + '=1#recipe-additional-evidence'}>
        See {additionalEntries.length} additional PM links in Advanced Nutrition
      </Link></p>}
      {children}
    </FoodDisclosure>
    {additionalEntries.length > 0 && <AdvancedNutrition tabOnly>
      <FoodDisclosure id="recipe-additional-evidence" title="Additional PM evidence" icon="science">
        {additionalEntries.map(({row}) => <EvidenceGroup key={row.id} row={row} />)}
      </FoodDisclosure>
    </AdvancedNutrition>}
  </>;
}
