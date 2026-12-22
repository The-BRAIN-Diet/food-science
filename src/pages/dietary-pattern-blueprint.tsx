import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {BRAIN_SYSTEMS} from '../components/BrainSystemsExplorer/systems';
import {DietaryPatternIcon} from '../components/PlatformIcons';
import {patternKnowledge, patternOrder, relevanceExplanation} from '../components/DietaryPatternPages/patternKnowledge';
import {systemLabels} from '../components/DietaryPatternPages/systemLabels';
import styles from '../components/DietaryPatternPages/styles.module.css';
import {patternDetailPath} from '../utils/dietaryPatternNavigation.mjs';
import patterns from '../../static/explore/food-wheel/two-ring/constituent-patterns.json';

const orderedPatterns = patternOrder.map(id => {
  const pattern = patterns.find(entry => entry.id === id);
  if (!pattern) throw new Error(`Missing canonical dietary pattern: ${id}`);
  return pattern;
});

export default function DietaryPatternBlueprint() {
  return <Layout title="Dietary Pattern Blueprint">
    <main className={`container margin-vert--lg ${styles.content}`}>
      <h1>Dietary Pattern Blueprint</h1>
      <section aria-labelledby="how-we-arrived-at-the-patterns">
        <h2 id="how-we-arrived-at-the-patterns">Why the eight patterns were established</h2>
        <p>The BRAIN Framework began by asking how regulation in the brain and body might help explain biological vulnerability in ADHD and related brain disorders. It organises that inquiry around six Biological Regulatory Systems. The eight patterns grew out of a dietary question: what can different foods supply together when a regulatory process depends on several nutrients, substrates or food constituents?</p>
        <p>Allostatic theory provides the organising idea <Link to="#pattern-source-1">[1]</Link>. The body maintains stability by adjusting to changing demands. Producing energy, protecting cell membranes and responding to signals from the gut all require resources. The patterns examine how foods can complement one another across those demands. They describe biological and nutritional rationale, with effects on adaptive capacity and clinical outcomes still to be established.</p>
        <p>One example of studying diet across systems comes from a study of Mediterranean-diet adherence <Link to="#pattern-source-2">[2]</Link>. Among 201 community-dwelling older adults, greater Mediterranean-diet adherence was associated with lower composite allostatic load, measured using 16 neuroendocrine, immune, cardiovascular and metabolic biomarkers. The individual domains showed no statistically significant associations. The study was observational and did not test the BRAIN patterns or ADHD outcomes.</p>
        <p><Link to="#brs-overlap">See where the eight patterns overlap the biological systems</Link></p>
        <p><Link to="https://github.com/The-BRAIN-Diet/food-science/blob/main/review/dietary-pattern-recognition/constituent-pattern-supporting-register.md">Supporting scientific register</Link></p>
      </section>

      <section aria-labelledby="constituent-dietary-patterns-and-biological-relevance">
        <h2 id="constituent-dietary-patterns-and-biological-relevance">Constituent dietary patterns and biological relevance</h2>
        <div className={styles.cards}>{orderedPatterns.map(pattern => <article key={pattern.id} className={styles.card}>
          {pattern.id === 'fermented-foods' && <span id="fermented-foods--provisional" aria-hidden="true" />}
          <h3 className={styles.cardTitle} id={pattern.id}><DietaryPatternIcon patternId={pattern.id} />
            <Link to={patternDetailPath(pattern.id)}>{pattern.name}</Link>
          </h3>
          <p>{patternKnowledge[pattern.id as keyof typeof patternKnowledge].summary}</p>
        </article>)}</div>
      </section>

      <section aria-labelledby="brs-overlap">
        <h2 id="brs-overlap">Overlap with the six biological regulatory systems</h2>
        <div id="brs-legend">
          <p><strong>P</strong> Principal relevance, a central connection or substantial complementary provision. <strong>W</strong> Wider potential relevance, a more indirect or context-dependent connection. <strong>—</strong> No connection mapped for this pattern.</p>
          <p>{relevanceExplanation}</p>
        </div>
        <div className={styles.tableWrap} role="region" aria-label="Dietary pattern and BRS overlap" tabIndex={0}>
          <table className={styles.overlap} aria-describedby="brs-legend">
            <thead><tr><th scope="col">Pattern</th>{BRAIN_SYSTEMS.map(system =>
              <th scope="col" key={system.id}><Link to={system.href} title={system.title}>{systemLabels[system.id]}</Link></th>)}</tr></thead>
            <tbody>{orderedPatterns.map(pattern => <tr key={pattern.id}>
              <th scope="row"><Link to={patternDetailPath(pattern.id)}>{pattern.name}</Link></th>
              {BRAIN_SYSTEMS.map(system => {
                const relevance = pattern.connections.find(connection => connection.brs === system.id)?.relevance;
                const label = relevance === 'principal' ? 'Principal relevance' : relevance === 'wider' ? 'Wider potential relevance' : 'No connection mapped';
                return <td key={system.id}><abbr title={label}>{relevance === 'principal' ? 'P' : relevance === 'wider' ? 'W' : '—'}</abbr></td>;
              })}
            </tr>)}</tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="references">
        <h2 id="references">References</h2>
        <ul>
          <li id="pattern-source-1">[1] <Link to="https://pubmed.ncbi.nlm.nih.gov/12614627/">McEwen and Wingfield (2003) · The concept of allostasis in biology and biomedicine</Link></li>
          <li id="pattern-source-2">[2] <Link to="https://pubmed.ncbi.nlm.nih.gov/35752058/">Obomsawin et al. (2022) · Mediterranean diet adherence and allostatic load in older adults</Link></li>
        </ul>
      </section>
    </main>
  </Layout>;
}
