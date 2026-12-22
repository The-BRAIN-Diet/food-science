import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {BRAIN_SYSTEMS} from '../components/BrainSystemsExplorer/systems';
import {DietaryPatternIcon} from '../components/PlatformIcons';
import {manuscript, manuscriptOrder} from '../components/DietaryPatternPages/manuscript';
import {systemLabels} from '../components/DietaryPatternPages/systemLabels';
import styles from '../components/DietaryPatternPages/styles.module.css';
import {patternDetailPath} from '../utils/dietaryPatternNavigation.mjs';
import patterns from '../../static/explore/food-wheel/two-ring/constituent-patterns.json';

const orderedPatterns = manuscriptOrder.map(id => {
  const pattern = patterns.find(entry => entry.id === id);
  if (!pattern) throw new Error(`Missing canonical dietary pattern: ${id}`);
  return pattern;
});

export default function DietaryPatternBlueprint() {
  return <Layout title="Dietary Pattern Blueprint">
    <main className={`container margin-vert--lg ${styles.content}`}>
      <h1>Dietary Pattern Blueprint</h1>
      <section aria-labelledby="how-we-arrived-at-the-patterns">
        <h2 id="how-we-arrived-at-the-patterns">How we arrived at the eight patterns</h2>
        <p>The BRAIN Framework began by studying biological regulation in the context of ADHD. The manuscript traces how foods supply nutrients and other compounds relevant to six regulatory systems. Grouping recurring, complementary contributions across those systems yielded eight dietary patterns.</p>
        <p>The mechanisms are relevant beyond ADHD, but the Blueprint describes nutritional provision and questions for further research. It does not establish that following a pattern treats ADHD or that every food in a pattern affects every linked system.</p>
        <p><Link to="#brs-overlap">See where the eight patterns overlap the biological systems</Link></p>
        <p><Link to="https://github.com/The-BRAIN-Diet/food-science/blob/main/review/dietary-pattern-recognition/constituent-pattern-supporting-register.md">Supporting scientific register</Link></p>
      </section>

      <section aria-labelledby="constituent-dietary-patterns-and-biological-relevance">
        <h2 id="constituent-dietary-patterns-and-biological-relevance">Constituent dietary patterns and biological relevance</h2>
        <div className={styles.cards}>{orderedPatterns.map(pattern => <article key={pattern.id} className={styles.card}>
          <h3 className={styles.cardTitle} id={pattern.id}><DietaryPatternIcon patternId={pattern.id} />
            <Link to={patternDetailPath(pattern.id)}>{pattern.name}</Link>
          </h3>
          <p>{manuscript[pattern.id as keyof typeof manuscript].summary}</p>
        </article>)}</div>
      </section>

      <section aria-labelledby="brs-overlap">
        <h2 id="brs-overlap">Overlap with the six biological regulatory systems</h2>
        <p id="brs-legend"><strong>P</strong> Principal relevance. <strong>W</strong> Wider potential relevance. <strong>—</strong> No connection mapped for the pattern.</p>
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
    </main>
  </Layout>;
}
