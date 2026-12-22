import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {DietaryPatternIcon} from '../PlatformIcons';
import {BRAIN_SYSTEMS} from '../BrainSystemsExplorer/systems';
import {patternBlueprintPath} from '../../utils/dietaryPatternNavigation.mjs';
import {manuscript} from './manuscript';
import styles from './styles.module.css';

type PatternId = keyof typeof manuscript;
type Pattern = {
  id: PatternId;
  name: string;
  substances: string;
  connections: {brs: string; relevance: string}[];
};
type Food = {
  name: string;
  href: string;
  explanation: string;
  qualification?: string;
  alternativeDhaProvision?: boolean;
};

export default function Detail({data}: {data: {pattern: Pattern; foods: Food[]}}) {
  const {pattern, foods} = data;
  const entry = manuscript[pattern.id];
  return <Layout title={pattern.name} description={entry.summary}>
    <main className={`container margin-vert--lg ${styles.content}`}>
      <nav aria-label="Dietary Pattern Blueprint">
        <Link to={`${patternBlueprintPath}/#${pattern.id}`}>← Dietary Pattern Blueprint</Link>
      </nav>
      <h1 className={styles.title}><DietaryPatternIcon patternId={pattern.id} />{pattern.name}</h1>
      <p className={styles.summary}>{entry.summary}</p>
      <section aria-labelledby="scientific-rationale">
        <h2 id="scientific-rationale">Scientific rationale</h2>
        {entry.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <p><strong>Key constituents</strong> {pattern.substances}</p>
      </section>
      <section aria-labelledby="biological-overlap">
        <h2 id="biological-overlap">Biological regulatory systems</h2>
        <ul>{pattern.connections.map(connection => {
          const system = BRAIN_SYSTEMS.find(candidate => candidate.id === connection.brs);
          if (!system) return null;
          return <li key={system.id}><Link to={system.href}>{system.title}</Link>
            {' · '}{connection.relevance === 'principal' ? 'Principal relevance' : 'Wider potential relevance'}</li>;
        })}</ul>
        <p><Link to={`${patternBlueprintPath}/#brs-overlap`}>Compare all eight patterns</Link></p>
      </section>
      <section aria-labelledby="contributing-foods">
        <h2 id="contributing-foods">Contributing foods</h2>
        {foods.length ? <ul className={styles.foods}>{foods.map(food => <li key={food.href}>
          <h3><Link to={food.href}>{food.name}</Link></h3>
          {food.alternativeDhaProvision && <p className={styles.qualification}>Alternative DHA provision</p>}
          <p>{food.explanation}</p>
          {food.qualification && <p className={styles.qualification}>{food.qualification}</p>}
        </li>)}</ul> : <p>No food pages in this edition show this contribution.</p>}
      </section>
      <section aria-labelledby="references">
        <h2 id="references">References and framework records</h2>
        <ul>{entry.references.map(([label, href]) => <li key={href}><Link to={href}>{label}</Link></li>)}</ul>
      </section>
    </main>
  </Layout>;
}
