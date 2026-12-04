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
  {brs: '3', heading: 'Inflammatory regulation', context: 'Fermented-food research provides dietary-pattern context for immune signalling.',
    id: 'immune-mixed', title: 'Mixed fermented-food diet', kind: 'Pattern', target: 'BRS3–FM3–PM7', url: mixedPm,
    status: '4/8 · Pattern context', contribution: 'Some circulating immune markers changed in a mixed fermented-food trial. The trial did not isolate kimchi.'},
  {brs: '5', heading: 'Gut–brain regulation', context: 'Fresh and fermented versions of the same vegetable dish can differ in their effects on stool microbial profiles.',
    id: 'whole-ecology', title: 'Fresh vs fermented kimchi', kind: 'Food', target: 'BRS5–FM2–PM4 candidate', url: ecologyPm,
    status: 'SEC pending · Candidate', contribution: 'A small human trial found different stool microbial profiles after the two preparations. Effects on microbial function and gut health remain unresolved.'},
  {brs: '6', heading: 'Adaptive energy regulation', context: 'Short feeding studies have measured blood glucose responses to whole kimchi.',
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
  const legacy = new Set(['overview', 'food-context', 'synergies', 'preparation']);
  return [
    {id: 'serving-and-preparation', value: 'Serving and preparation', level: 2},
    {id: 'biological-exploration', value: 'Biological exploration', level: 2},
    ...toc.filter(item => !legacy.has(item.id)),
  ];
}

export function KimchiIntro() {
  const [expanded, setExpanded] = useState(false);
  return <div className="kimchi-food-intro">
    <p>Kimchi is a Korean side dish made by fermenting vegetables such as cabbage or radish. It brings acidity, crunch and often chilli heat to a meal. As the vegetables ferment, microbes turn some of their sugars into acids, changing both the flavour and the composition of the food.</p>
    <button className="kimchi-intro-toggle" type="button" aria-expanded={expanded}
      aria-controls="kimchi-intro-context" onClick={() => setExpanded(current => !current)}>
      {expanded ? 'Read less' : 'Read more'}
    </button>
    <p id="kimchi-intro-context" data-expanded={expanded}>Fermentation changes what you eat and may also change how your gut microbes respond. A small human study found that fresh and fermented kimchi produced different stool microbial profiles. What those changes mean for health is still unclear. As part of a varied diet, kimchi offers another way to eat vegetables and explore fermented foods, with salt content and individual tolerance guiding how much you serve.</p>
  </div>;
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
          {row.refs.slice(0, 1).map(ref => <a key={ref} href={'#ref-' + ref}
            onClick={() => document.querySelector('.kimchi-study-references')?.setAttribute('open', '')}>Study [{ref}]</a>)}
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
      <p>Try about 30 g as a side with a meal if you enjoy it and tolerate it. That is a culinary portion. Studies have yet to establish an effective serving or frequency. A 30 g portion contains about 149 mg of sodium in the <a href="https://fdc.nal.usda.gov/food-details/170392/nutrients">USDA reference record</a>. Compare labels and follow the product’s storage instructions. Serve chilled for crunch or add it to a cooked dish for acidity. Heating and pasteurisation affect the viability of the microbes. For composition, see the nutrition table, including total <a href="/docs/substances/nutrients/micronutrients/vitamins/vitamin-b9">folate (vitamin B9)</a>.</p>
    </section>
    <h2 id="biological-exploration">Biological exploration</h2>
    {sections.map(section => <ScientificSection key={section.id} section={section} />)}
    <details className="kimchi-study-references">
      <summary>Study references</summary>
      <ul>{Object.entries(sources).map(([number, [label, url]]) =>
        <li id={'ref-' + number} key={number}><a href={url}>[{number}] {label}</a></li>)}</ul>
    </details>
  </div>;
}
