import React, {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import propositions from '../../../review/food-to-brs-kimchi-2026-12-04/propositions.json';
import './styles.css';

const columns = ['PM target', 'Pattern / Food / Substance', 'Biological contribution', 'SEC / Status', 'Evidence'];
const pmBase = '/docs/biological-targets/';
const mixedPm = pmBase + 'brs3/fm3/brs3-fm3-pm7-cytokine-network-modulation/';
const ecologyPm = pmBase + 'brs5/fm2/brs5-fm2-pm4-microbial-ecological-turnover-and-competitive-selection/';
const patternWheel = '/explore/food-wheel/two-ring/?view=constituent';
const sources = {
  2: ['Wastyk et al. (2021)', 'https://doi.org/10.1016/j.cell.2021.06.019'],
  4: ['Han et al. (2015)', 'https://doi.org/10.1002/mnfr.201400780'],
  6: ['Choi et al. (2013)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3598433/'],
  7: ['Kim et al. (2011)', 'https://pubmed.ncbi.nlm.nih.gov/21745625/'],
  8: ['An et al. (2013)', 'https://pubmed.ncbi.nlm.nih.gov/23969321/'],
  9: ['Kimchi systematic review', 'https://doi.org/10.1093/nutrit/nuae167'],
} as const;
const sections = [
  {brs: '3', heading: 'Inflammatory regulation', preview: 'Mixed fermented-food pattern', context: 'Fermented-food research provides dietary-pattern context for immune signalling.',
    id: 'immune-mixed', title: 'Mixed fermented-food diet', kind: 'Pattern', target: 'BRS3–FM3–PM7', url: mixedPm,
    status: '4/8 · Pattern context', contribution: 'In a mixed fermented-food trial, the primary cytokine outcome was null. Selected exploratory immune markers changed. The trial did not isolate kimchi.'},
  {brs: '5', heading: 'Gut–brain regulation', preview: 'Whole-kimchi microbial ecology', context: 'Fresh and fermented versions of the same vegetable dish can differ in their effects on stool microbial profiles.',
    id: 'whole-ecology', title: 'Fresh vs fermented kimchi', kind: 'Food', target: 'BRS5–FM2–PM4 candidate', url: ecologyPm,
    status: 'SEC pending · Candidate', contribution: 'A small human trial found different stool microbial profiles after the two preparations. Effects on microbial function and gut health remain unresolved.'},
  {brs: '6', heading: 'Adaptive energy regulation', preview: 'Whole-kimchi fasting glucose', context: 'Short feeding studies have measured blood glucose responses to whole kimchi.',
    id: 'fasting-dose', title: 'Whole fermented kimchi', kind: 'Food', target: 'PM unresolved', url: null,
    status: '4/8 provisional · Fasting glucose', contribution: 'After seven days, fasting glucose fell by 3.3 mg/dL more in the higher-intake group. The mechanism behind the difference remains unresolved.'},
] as const;

export function useKimchiFoodPreview() {
  const {siteConfig} = useDocusaurusContext();
  const {frontMatter, metadata} = useDoc();
  return siteConfig.customFields?.kimchiFoodPreview === true &&
    frontMatter.id === 'kimchi' && metadata.permalink.includes('/docs/foods/');
}

export function useKimchiFoodToc() {
  const {toc} = useDoc();
  if (!useKimchiFoodPreview()) return toc;
  const legacy = new Set(['overview', 'food-context', 'synergies', 'preparation', 'references', 'substances', 'recipes']);
  return [
    {id: 'serving-and-preparation', value: 'Serving and preparation', level: 2},
    {id: 'biological-exploration', value: 'Biological contributions', level: 2},
    {id: 'recipes', value: 'Recipes', level: 2},
    {id: 'nutritional-composition', value: 'Nutritional composition', level: 2},
    ...toc.filter(item => !legacy.has(item.id)),
  ];
}

function revealFoodAnchor(hash: string) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  let changed = false;
  for (let parent: HTMLElement | null = target; parent; parent = parent.parentElement) {
    if (parent instanceof HTMLDetailsElement && !parent.open && parent.dataset.foodDisclosure !== undefined) {
      parent.open = true;
      changed = true;
    }
  }
  if (changed) requestAnimationFrame(() => target.scrollIntoView());
}

export function KimchiIntro() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const followHash = () => revealFoodAnchor(window.location.hash);
    const followLink = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (link instanceof HTMLAnchorElement) revealFoodAnchor(link.hash);
    };
    followHash();
    window.addEventListener('hashchange', followHash);
    document.addEventListener('click', followLink, true);
    return () => {
      window.removeEventListener('hashchange', followHash);
      document.removeEventListener('click', followLink, true);
    };
  }, []);

  return <div className="kimchi-food-intro" id="scientific-summary" tabIndex={-1}>
    <p>Fermentation gives this Korean vegetable dish its tang and changes the microbes and organic acids it contains. In a small human study, people who ate fresh kimchi had different stool microbial profiles from those who ate fermented kimchi. Preparation can change how the same food interacts with the gut.</p>
    <p id="kimchi-intro-context" data-expanded={expanded}>A separate short trial found a modest fasting-glucose difference between two amounts of whole kimchi. Kimchi also belongs to a wider fermented-food pattern studied for immune regulation. The mixed-diet study tested several foods together, so kimchi’s individual contribution remains uncertain.</p>
    <nav className="kimchi-hero-links" aria-label="Explore this food">
      <a href="#scientific-summary">Scientific Summary</a>
      <a href="#biological-exploration">Explore the Science</a>
      <a href="#recipes">Recipes</a>
    </nav>
    <button className="kimchi-intro-toggle" type="button" aria-expanded={expanded}
      aria-controls="kimchi-intro-context" onClick={() => setExpanded(current => !current)}>
      {expanded ? 'Read less' : 'Read more'}
    </button>
  </div>;
}

export function FoodPreviewDisclosure({id, title, preview, children}: {
  id: string;
  title: string;
  preview?: React.ReactNode;
  children: React.ReactNode;
}) {
  if (!useKimchiFoodPreview()) return <>{children}</>;

  return <details className="kimchi-page-disclosure" id={id} data-food-disclosure="">
    <summary><span className="kimchi-section-title">{title}</span>{typeof preview === 'string' ? <span>{preview}</span> : preview}</summary>
    <div className="kimchi-disclosure-panel">{children}</div>
  </details>;
}

export function KimchiLegacyReferences({children}: {children: React.ReactNode}) {
  return useKimchiFoodPreview() ? null : <>{children}</>;
}

function ScientificSection({section}: {section: typeof sections[number]}) {
  const row = propositions.find(item => item.id === section.id)!;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const expandLinkedRow = () => {
      if (window.location.hash === '#' + section.id) setOpen(true);
    };
    expandLinkedRow();
    window.addEventListener('hashchange', expandLinkedRow);
    return () => window.removeEventListener('hashchange', expandLinkedRow);
  }, [section.id]);

  return <section className="kimchi-science-group" data-brs={section.brs}>
    <div className="kimchi-science-header">
      <h3>BRS{section.brs} · {section.heading}</h3>
      <p>{section.context}</p>
    </div>
    <div role="table" aria-label={section.heading}>
      <div className="kimchi-matrix-columns" role="row">
        {columns.map(column => <strong key={column} role="columnheader">{column}</strong>)}
      </div>
      <div className="kimchi-matrix-row" role="row" id={section.id}>
        <div className="kimchi-target" role="cell">{section.url ? <a href={section.url}>{section.target}</a> : <span>BRS6 · {section.target}</span>}</div>
        <div className="kimchi-entity" role="cell">
          <button type="button" className="brs-dietary-lever-trigger" aria-expanded={open}
            aria-controls={section.id + '-detail'} onClick={() => setOpen(current => !current)}>
            <span className="kimchi-disclosure-arrow" aria-hidden="true" />{section.title}
          </button>
          <small>{section.kind}</small>
        </div>
        <div className="kimchi-contribution" role="cell">{section.contribution}</div>
        <div className="kimchi-status" role="cell">{section.status}</div>
        <div className="kimchi-evidence" role="cell">
          {row.refs.slice(0, 1).map(ref => <a key={ref} href={'#ref-' + ref}>Study [{ref}]</a>)}
        </div>
      </div>
      <div className="kimchi-science-detail" id={section.id + '-detail'} hidden={!open}>
        {section.id === 'immune-mixed' ? <p>The admitted practice concerns the mixed diet and its exploratory markers. Its exact protocol and assessment are in the <a href={mixedPm + '#pm7-sop-fermented-food-1'}>canonical SOP</a> and <a href={mixedPm + '#sec-brs3-fm3-pm7-pm7-sop-fermented-food-1-assessment-v1'}>pinned SEC assessment</a>.</p> :
          <dl>{row.body.filter(([label]) => !label.startsWith('SEC')).map(([label, value]) => <React.Fragment key={label}>
            <dt>{label}</dt><dd dangerouslySetInnerHTML={{__html: value}} />
          </React.Fragment>)}</dl>}
        {section.id === 'fasting-dose' && <details>
          <summary>Explore the scoring · Provisional 4/8</summary>
          <p>{row.body.find(([label]) => label.startsWith('SEC'))?.[1]}</p>
        </details>}
        <p><a href={patternWheel}>Explore constituent dietary patterns</a> · <a href="/docs/foods/sauerkraut">Sauerkraut</a></p>
      </div>
    </div>
  </section>;
}

export default function KimchiFoodPreview({children}: {children: React.ReactNode}) {
  if (!useKimchiFoodPreview()) return <>{children}</>;

  return <div className="kimchi-food-preview">
    <section className="kimchi-practical">
      <h2 id="serving-and-preparation">Serving and preparation</h2>
      <p>Try about 30 g as a side if tolerated. Studies have yet to establish an effective serving or frequency. This portion contains about 149 mg of sodium in the <a href="https://fdc.nal.usda.gov/food-details/170392/nutrients">USDA reference record</a>. Compare labels and follow storage instructions. Serve chilled for crunch or add to cooked dishes for acidity. Heat affects microbial viability.</p>
    </section>
    <FoodPreviewDisclosure id="biological-exploration" title="Biological contributions" preview={
      <span className="kimchi-brs-preview">{sections.map(section =>
        <span key={section.brs} data-brs={section.brs}><strong>BRS{section.brs}</strong> {section.preview}</span>)}</span>
    }>
    {sections.map(section => <ScientificSection key={section.id} section={section} />)}
    <details className="kimchi-study-references" data-food-disclosure="">
      <summary>Study references</summary>
      <ul>{Object.entries(sources).map(([number, [label, url]]) =>
        <li id={'ref-' + number} key={number}><a href={url}>[{number}] {label}</a></li>)}</ul>
    </details>
    </FoodPreviewDisclosure>
  </div>;
}
