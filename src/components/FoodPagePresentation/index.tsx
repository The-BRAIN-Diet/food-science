import {FoodBiologicalWheel, FoodSubstanceMatrix, beefSubstanceGroups, beefSubstanceOrder, algalOilSubstanceGroups} from "./BeefSubstancePilot";
import {groupFoodSubstances, systemFor} from "./substanceModel.mjs";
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
import {partitionFoodBenefits, patternFoodAnchor, uniqueFoodSummaryInputs, visiblePatternContributions} from '../../utils/dietaryPatternNavigation.mjs';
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

export function FoodStudyDetails({children, id, title = 'Study details'}: {
  children: ReactNode;
  id?: string;
  title?: string;
}) {
  const {collectAnchor} = useBrokenLinks();
  if (id) collectAnchor(id);
  return <details className="food-layout-study-details" id={id}>
    <summary>{title}</summary>
    {children}
  </details>;
}

export type FoodEvidenceRow = {
  id: string;
  supportingRelationshipId?: string;
  brs: string;
  accent?: 'circadian' | 'ecs';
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

function EvidenceGroup({row, additionalRows = [], food = false}: {
  row: FoodEvidenceRow;
  additionalRows?: readonly FoodEvidenceRow[];
  food?: boolean;
}) {
  return <section className="food-layout-science-group" data-brs={row.accent ?? row.brs}>
    <div className="food-layout-science-header">
      <h3>BRS{row.brs} · {row.heading}</h3>
      {additionalRows.length === 0 && row.context && <p>{row.context}</p>}
    </div>
    <EvidenceColumns food={food} />
    {[row, ...additionalRows].map(entry => <EvidenceRow key={entry.id} food={food}
      row={additionalRows.length && entry.context ? {
        ...entry,
        contribution: <><p>{entry.context}</p>{entry.contribution}</>,
      } : entry} />)}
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

function FoodRelationshipSources({relationship}: {relationship: VerifiedFoodRelationship}) {
  const findings = relationship.evidence?.finding_ids ?? [];
  const citations = relationship.evidence?.citation_keys ?? [];
  const studyLinks = useContext(FoodPmEvidence)?.[relationship.id];

  return <>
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
  </>;
}

function FoodRelationshipDetail({relationship}: {relationship: VerifiedFoodRelationship}) {
  return <dl>
    <dt>Input</dt>
    <dd>{relationship.substance_page ? <a href={relationship.substance_page}>{relationship.input}</a> : relationship.input}</dd>
    <dt>Input type</dt>
    <dd>{[relationship.inputType, relationship.type && `Type ${relationship.type}`, relationship.classification].filter(Boolean).join(' · ') || 'See the linked mechanism.'}</dd>
    <dt>Biological role</dt>
    <dd>{relationship.biological_role || 'See the linked mechanism.'}</dd>
    <dt>Evidence source</dt>
    <dd>
      <FoodRelationshipSources relationship={relationship} />
    </dd>
    {relationship.input === 'Indispensable amino-acid supply' && relationship.foods.length > 1 && <>
      <dt>Preparation-specific composition</dt>
      {relationship.foods.map(food => {
        const observation = food.observations?.[0];
        return <dd key={food.id}>
          {food.material}{observation && <> · {observation.value} {observation.unit} {observation.basis}</>}
          {observation?.source_reference && <>{' '}<a href={observation.source_reference}>Composition source</a></>}
        </dd>;
      })}
    </>}
    <dt>Limitation</dt>
    <dd>{relationship.limitation || 'See the linked mechanism for evidence limits.'}</dd>
    <dt>Dietary input</dt>
    <dd>{relationship.dietaryInput ? 'Yes' : 'No'}{relationship.dietaryInputNote && ` · ${relationship.dietaryInputNote}`}</dd>
  </dl>;
}

function FoodEvidenceMatrix({rows, relationships, serving, consolidatedRelationships}: {
  rows: readonly FoodEvidenceRow[];
  serving?: BenefitServing;
  relationships: readonly VerifiedFoodRelationship[];
  consolidatedRelationships?: ReadonlyMap<string, readonly VerifiedFoodRelationship[]>;
}) {
  const {collectAnchor} = useBrokenLinks();
  const hasSelected = relationships.length > 0;
  if (hasSelected) collectAnchor('food-dietary-relationships');
  const selectedRows = relationships.map((relationship): FoodEvidenceRow => {
    const id = foodSupplyAnchor(relationship.id);
    collectAnchor(id);
    const supporting = consolidatedRelationships?.get(relationship.id) ?? [];
    const brs = relationship.brs.replace(/^BRS-?/, '');
    const mechanisms = [relationship, ...supporting.filter(input => input.id !== relationship.id)];
    const finding = relationship.evidence?.finding_ids?.[0];
    return {
      id,
      brs,
      heading: biologicalSystemNames[brs] ?? biologicalSystemNames.X,
      preview: relationship.input,
      context: '',
      kind: 'Substance',
      title: relationship.input,
      target: relationship.pm,
      url: relationship.pm_page,
      contribution: relationship.biological_role,
      provision: serving && <ServingProvision relationship={relationship} serving={serving} />,
      status: 'Admitted dietary relationship',
      evidence: <a href={finding ? relationship.pm_page + '#' + finding.toLowerCase() : relationship.pm_page}>
        {finding ?? 'PM evidence'}
      </a>,
      detail: mechanisms.map(input => <section key={input.id}>
        <h4><a href={input.pm_page}>{input.pm}</a></h4>
        <FoodRelationshipDetail relationship={input} />
      </section>),
    };
  });
  const groups = new Map<string, FoodEvidenceRow[]>();
  for (const row of [...rows, ...selectedRows]) {
    const group = groups.get(row.brs) ?? [];
    group.push(row);
    groups.set(row.brs, group);
  }

  return <section id={hasSelected ? 'food-dietary-relationships' : undefined}
    aria-label="Food evidence">
    {hasSelected && <h3>Selected supporting evidence</h3>}
    {serving && relationships.some(({input}) =>
      foodServingProjection(input, serving.observations[input], serving.grams).percent !== null)
      && <p><FoodReferenceNote /></p>}
    {[...groups].map(([brs, [first, ...others]]) =>
      <EvidenceGroup key={brs} row={first} additionalRows={others} food />)}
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

function ServingBenefitRow({relationship, serving, benefit, evidencePage = ''}: {
  evidencePage?: string;
  relationship: VerifiedFoodRelationship;
  serving: BenefitServing;
  benefit: ReactNode;
}) {
  const name = relationship.input === 'Indispensable amino-acid supply' ? 'Protein and indispensable amino acids' : relationship.input;
  const brs = relationship.brs.replace(/^BRS-?/, '');
  const evidenceHref = evidencePage + '#' + foodSupplyAnchor(relationship.id);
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
  useEffect(() => {
    const fragment = window.location.hash.slice(1);
    const id = fragment === 'dietary-pattern-fermented-foods--provisional' ? patternFoodAnchor('fermented-foods') : fragment;
    if (!patterns.some(({pattern}) => patternFoodAnchor(pattern) === id)) return;
    // The food card mounts in a portal after the initial fragment navigation.
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [patterns]);
  return <section className="food-benefit-pattern-block food-layout-context-panel" aria-labelledby="dietary-pattern-contributions">
    <h3 id="dietary-pattern-contributions"><PlatformIcon name="dietaryPatterns" />Dietary Pattern Contributions</h3>
    <p>The BRAIN Framework identifies eight evidence-informed dietary patterns through its investigation of the biological mechanisms underlying brain health. These patterns highlight how different foods can complement one another within the broader dietary architecture.</p>
    <ul>
      {patterns.map(contribution => {
        const {name, href} = constituentPattern(contribution.pattern);
        const title = name.replace(/\b[a-z]/g, (letter, index) =>
          /^(and|of|the|in|for)\b/.test(name.slice(index)) && index > 0 ? letter : letter.toUpperCase());
        return <li key={contribution.pattern} id={patternFoodAnchor(contribution.pattern)}>
          {contribution.pattern === 'fermented-foods' && <span id="dietary-pattern-fermented-foods--provisional" aria-hidden="true" />}
          <strong><a href={href}><DietaryPatternIcon patternId={contribution.pattern} />{title}</a></strong>
          {contribution.alternativeDhaProvision && <small>Alternative DHA provision</small>}
          <p>{contribution.explanation}{contribution.sourceReferences?.map(reference =>
            <React.Fragment key={reference}>{' '}{referenceLink(reference)}</React.Fragment>)}</p>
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

function FoodAdvancedLink({count}: {count: number}) {
  const {metadata} = useDoc();
  if (!count) return null;
  return <Link className="food-benefit-more" data-food-advanced-count={count}
    to={metadata.permalink + '?' + ADVANCED_QUERY_PARAM + '=1#additional-nutritional-contributions'}>
    Explore {count} additional nutritional {count === 1 ? 'contribution' : 'contributions'}
  </Link>;
}

function FoodVerifiedInventoryLink({foodId}: {foodId: string}) {
  return <a className="food-verified-inventory-link"
    href={'/explore/pm-explorer/?verifiedFood=' + encodeURIComponent(foodId)}>
    View all verified relationships in Biology Explorer
  </a>;
}

function QualifiedStudySummary({rows, summaries, topics, relationships, serving, benefits, patternContributions = [], additionalRelationshipIds = [], integrated}: {
  integrated?: ReactNode;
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
  useEffect(() => {
    const fallback = document.getElementById('food-benefit-summary-slot');
    const page = fallback?.closest('.markdown');
    const afterRecipes = page?.querySelector<HTMLElement>('[data-food-benefits-after-recipes]');
    setSlot(afterRecipes ?? fallback);
  }, []);
  const {metadata} = useDoc();
  const selected = rows.filter(row => summaries[row.id])
    .sort((first, second) => first.brs.localeCompare(second.brs, undefined, {numeric: true}));
  const servingRows = serving ? relationships.filter(relationship => benefits?.[relationship.id]) : [];
  const {principal, overflow} = partitionFoodBenefits(
    servingRows.map(relationship => ({brs: relationship.brs.replace(/^BRS-?/, ''), relationship})),
    selected.map(row => ({brs: row.brs, study: row})),
    additionalRelationshipIds,
  );
  const eligibleRows = [...principal, ...overflow];
  const represented = new Set(eligibleRows.filter(entry => 'relationship' in entry).map(entry => 'BRS' + entry.brs));
  const patterns = visiblePatternContributions(patternContributions, represented,
    id => constituentPattern(id).connections);
  const bySystem = (a: typeof eligibleRows[number], b: typeof eligibleRows[number]) =>
    a.brs.localeCompare(b.brs, undefined, {numeric: true});
  const visibleRows = principal.slice(0, 6).sort(bySystem);
  overflow.sort(bySystem);
  if (!slot || (!integrated && !eligibleRows.length && !patterns.length)) return null;

  const matrix = (entries: typeof eligibleRows, evidencePage = '') =>
    <table className="food-benefit-underlay scientific-matrix">
      <thead><tr><th scope="col">Biological focus</th><th scope="col">Why it matters</th><th scope="col">Per serving</th></tr></thead>
      <tbody>{entries.map(entry => {
        if ('relationship' in entry && serving) {
          const {relationship} = entry;
          return <ServingBenefitRow key={relationship.id} relationship={relationship}
            serving={serving} evidencePage={evidencePage} benefit={benefits?.[relationship.id]} />;
        }
        if (!('study' in entry)) return null;
        const row = entry.study;
        const system = BRAIN_SYSTEMS.find(system => system.id === 'BRS' + row.brs);
        const evidenceHref = '#' + row.id;
        const systemHref = row.accent === 'circadian'
          ? '/docs/biological-targets/brs-x/circadian/brs-x-circadian'
          : row.accent === 'ecs' ? '/docs/biological-targets/brs-x/ecs/brs-x-ecs'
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
    </table>;

  const healthBenefits = <>
    <header className="food-layout-context-panel">
      <h2 id="food-benefit-summary"><PlatformIcon name="healthBenefits" />Health Benefits</h2>
      {!integrated && <>
      <p>The nutritional contributions described below form part of broader dietary support for the six Biological Regulatory Systems identified in the BRAIN Framework. Their significance should be understood within this comprehensive biological context rather than as isolated effects of individual foods.</p>
      {selected.length > 0 && <p>{topics ? 'Explore the evidence for the tested preparations and what the studies measured.'
        : 'These findings apply to the foods or formulations, doses and populations studied.'}</p>}
      {serving && servingRows.length > 0 && <>
        <p><strong>{serving.grams} g</strong> {serving.preparation}.</p>
        <p><FoodReferenceNote /></p>
      </>}
      </>}
      {integrated && serving && <><p><strong>{serving.grams} g</strong> {serving.preparation}.</p><p><FoodReferenceNote /></p></>}
    </header>
    {integrated || matrix(visibleRows)}
    {!integrated && <FoodAdvancedLink count={overflow.length} />}
  </>;
  return <>
    {createPortal(<div className="food-benefit-preview">
      {(integrated || visibleRows.length > 0) && <section className="food-benefit-card" aria-labelledby="food-benefit-summary">
        {healthBenefits}
      </section>}
      {patterns.length > 0 && <PatternContributionsBlock patterns={patterns} />}
    </div>, slot)}
    {!integrated && overflow.length > 0 && <AdvancedNutrition tabOnly>
      <div className="food-benefit-preview">
        <section className="food-benefit-card" aria-labelledby="additional-nutritional-contributions">
          <header className="food-layout-context-panel">
            <h2 id="additional-nutritional-contributions">Additional nutritional contributions</h2>
            {serving && <p><strong>{serving.grams} g</strong> {serving.preparation}.</p>}
            <p><FoodReferenceNote /></p>
          </header>
          {matrix(overflow, metadata.permalink)}
        </section>
      </div>
    </AdvancedNutrition>}
  </>;
}

export function BiologicalContributions({pmStudies, ...props}: Parameters<typeof FoodBiologicalContributions>[0] & {
  pmStudies?: PmStudies;
}) {
  return <FoodPmEvidence.Provider value={pmStudies}>
    <FoodBiologicalContributions {...props} />
  </FoodPmEvidence.Provider>;
}

function FoodBiologicalContributions({rows = [], foodId, children, presentation, wheelLabels, prospects, principalRelationshipIds, publicContributions, serving, summaryBenefits, studySummaries, studyTopics, patternContributions, additionalRelationshipIds = []}: {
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
  presentation?: 'substance-first';
  prospects?: React.ComponentProps<typeof FoodSubstanceMatrix>['prospects'];
  wheelLabels?: Readonly<Record<string, string>>;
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
  const summaryRelationships = uniqueFoodSummaryInputs(selected);
  const consolidatedRelationships = new Map<string, VerifiedFoodRelationship[]>();
  const principalIds = new Set(summaryRelationships.map(relationship => relationship.id));
  const substanceKey = (relationship: VerifiedFoodRelationship) => relationship.substance_page || relationship.input;
  for (const relationship of summaryRelationships) {
    const related = relationships.filter(input =>
      !principalIds.has(input.id) && substanceKey(input) === substanceKey(relationship));
    if (related.length) consolidatedRelationships.set(relationship.id, related);
  }
  // Preserve the explicit summary. Older public copy can fill a missing entry
  // only when the page also supplies its matching serving observation.
  const benefits = summaryBenefits ? {
    ...Object.fromEntries(summaryRelationships.flatMap(relationship =>
      serving?.observations[relationship.input] && publicContributions?.[relationship.id]
        ? [[relationship.id, publicContributions[relationship.id]]] : [])),
    ...summaryBenefits,
  } : publicContributions;
  if (foodId === 'beef' && serving) {
    const groups = beefSubstanceGroups(relationships, serving);
    return <>
      <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics}
        patternContributions={patternContributions} relationships={summaryRelationships}
        serving={serving} benefits={benefits} additionalRelationshipIds={additionalRelationshipIds}
        integrated={<FoodSubstanceMatrix groups={groups} order={beefSubstanceOrder} />} />
      <FoodBiologicalWheel groups={groups} foodName="Beef" preserveOverflowAnchor />
      {children}
    </>;
  }
  if (foodId === 'algal-oil' && relationships.length) {
    const groups = algalOilSubstanceGroups(relationships);
    return <>
      <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics}
        patternContributions={patternContributions} relationships={summaryRelationships}
        integrated={<FoodSubstanceMatrix groups={groups} />} />
      <FoodBiologicalWheel groups={groups} foodName="Algal Oil" servingViews={false}
        formulationNote="These connections depend on the product’s formulation. EPA links apply only to oils with documented EPA. Check the label for the amount of each fatty acid in your serving." />
      {children}
    </>;
  }
  if (presentation === 'substance-first') {
    const groups = groupFoodSubstances(relationships, serving);
    const groupKey = (relationship: VerifiedFoodRelationship) => relationship.substance_page || relationship.input;
    const displayedGroups = groups.flatMap(group => {
      const representative = summaryRelationships.find(relationship =>
        groupKey(relationship) === groupKey(group.rows[0]) && benefits?.[relationship.id]);
      if (!representative || !serving) return [];
      const label = representative.input === 'Indispensable amino-acid supply'
        ? 'Protein and indispensable amino acids' : representative.input;
      const summaries = Object.fromEntries(group.rows.flatMap(row =>
        benefits?.[row.id] ? [[systemFor(row), benefits[row.id]]] : []));
      return [{
        ...group,
        label,
        principal: true,
        summaries,
        supportingStudies: rows.filter(row => row.supportingRelationshipId === representative.id),
        overflow: additionalRelationshipIds.includes(representative.id),
        provision: <ServingProvision relationship={representative} serving={serving} showQuantity={false} />,
      }];
    });
    const studyRows = rows.filter(row => studySummaries?.[row.id]);
    const principalGroups = displayedGroups.filter(group => !group.overflow);
    const overflowGroups = displayedGroups.filter(group => group.overflow);
    const studySummariesMatrix = studyRows.map(row => <tr key={row.id} data-contextual-study={row.id}>
      <td><strong>{studyTopics?.[row.id] ?? row.preview}</strong></td>
      <td data-brs={row.accent ?? row.brs}>
        <strong className="beef-system-label">{row.heading}</strong> — {studySummaries?.[row.id]}{' '}
        <a href={'#'+row.id}>Study evidence</a>
      </td>
      <td>{row.provision}</td>
    </tr>);
    const integrated = displayedGroups.length || studyRows.length || prospects?.length
      ? <FoodSubstanceMatrix groups={principalGroups} expandableGroups={overflowGroups} studyRows={studySummariesMatrix} prospects={prospects} /> : undefined;
    const wheelGroups = groups.map(group => ({
      ...group,
      label: wheelLabels?.[group.id] ?? (group.id === 'indispensable-amino-acids' ? 'Indispensable amino acids' : group.label),
      band: group.band === 'unquantified' && displayedGroups.some(displayed => displayed.id === group.id)
        ? 'approved' : group.band,
    }));
    const foodName = metadata.title;
    return <>
      <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics}
        patternContributions={patternContributions} relationships={summaryRelationships}
        serving={serving} benefits={benefits} additionalRelationshipIds={additionalRelationshipIds}
        integrated={integrated} />
      {relationships.length > 0 && <FoodBiologicalWheel foodName={foodName} groups={wheelGroups} servingViews={Boolean(serving)} />}
      <span id="food-dietary-relationships" />
      {rows.filter(row => studySummaries?.[row.id] || displayedGroups.some(group => group.supportingStudies.includes(row))).map(row => <FoodDisclosure key={row.id} id={row.id} title={row.title}>
        {row.context && <p>{row.context}</p>}
        <p>{row.status}{row.url && <> · <a href={row.url}>{row.target}</a></>}</p>
        <p>{row.contribution}{row.evidence && <> {row.evidence}</>}</p>
        {row.detail}
      </FoodDisclosure>)}
      {children}
    </>;
  }
  const hasEvidence = Boolean(rows.length || selected.length || Children.toArray(children).length);
  const overflowCount = serving ? summaryRelationships.filter(relationship =>
    additionalRelationshipIds.includes(relationship.id) && benefits?.[relationship.id]).length : 0;
  const hasInventory = relationships.length > 0;
  return <>
    <QualifiedStudySummary rows={rows} summaries={studySummaries ?? {}} topics={studyTopics} patternContributions={patternContributions}
      relationships={summaryRelationships} serving={serving} benefits={benefits}
      additionalRelationshipIds={additionalRelationshipIds} />
    {hasEvidence && <FoodDisclosure id="biological-exploration" icon="science" title="Explore the Evidence" preview={
      rows.length > 0 && <span className="food-layout-brs-preview">{rows.slice(0, 6).map((row, index) =>
        <React.Fragment key={row.id}>
          {index > 0 && ' '}
          <span data-brs={row.accent ?? row.brs}><strong>BRS{row.brs}</strong> {row.preview}</span>
        </React.Fragment>
      )}</span>
    }>
      {(rows.length > 0 || selected.length > 0) && <FoodEvidenceMatrix rows={rows}
        relationships={summaryRelationships} serving={serving}
        consolidatedRelationships={consolidatedRelationships} />}
      {children}
      {(overflowCount > 0 || hasInventory) && <nav aria-label="Further food evidence" data-food-evidence-navigation="">
        {overflowCount > 0 && <p><FoodAdvancedLink count={overflowCount} /></p>}
        {hasInventory && <p><FoodVerifiedInventoryLink foodId={foodId} /></p>}
      </nav>}
    </FoodDisclosure>}
    {!hasEvidence && hasInventory && <p><FoodVerifiedInventoryLink foodId={foodId} /></p>}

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
