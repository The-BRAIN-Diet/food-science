import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {DietaryPatternIcon} from '../PlatformIcons';
import {BRAIN_SYSTEMS} from '../BrainSystemsExplorer/systems';
import {patternBlueprintPath} from '../../utils/dietaryPatternNavigation.mjs';
import {patternKnowledge, relevanceExplanation} from './patternKnowledge';
import styles from './styles.module.css';

type PatternId = keyof typeof patternKnowledge;
type Pattern = {
  id: PatternId;
  name: string;
  connections: {brs: string; relevance: string}[];
};
type Food = {
  name: string;
  href: string;
  explanation: string;
  qualification?: string;
  alternativeDhaProvision?: boolean;
};

function withCitations(paragraph: string) {
  return paragraph.split(/(\[\d+\])/).map((part, index) => {
    const number = /^\[(\d+)\]$/.exec(part)?.[1];
    return number ? <Link key={index} to={`#pattern-source-${number}`}>{part}</Link> : part;
  });
}

export default function Detail({data}: {data: {pattern: Pattern; foods: Food[]}}) {
  const {pattern, foods} = data;
  const entry = patternKnowledge[pattern.id];
  return <Layout title={pattern.name} description={entry.summary}>
    <main className={`container margin-vert--lg ${styles.content}`}>
      <nav aria-label="Dietary Pattern Blueprint">
        <Link to={`${patternBlueprintPath}/#${pattern.id}`}>← Dietary Pattern Blueprint</Link>
      </nav>
      <h1 className={styles.title}><DietaryPatternIcon patternId={pattern.id} />{pattern.name}</h1>
      <p className={styles.summary}>{entry.summary}</p>
      <section aria-labelledby="scientific-rationale">
        <h2 id="scientific-rationale">Reason for Establishing This Pattern</h2>
        {entry.rationale.map(paragraph => <p key={paragraph}>{withCitations(paragraph)}</p>)}
      </section>
      <section aria-labelledby="nutritional-complementarity">
        <h2 id="nutritional-complementarity">Constituent diversity and complementarity</h2>
        <p>{withCitations(entry.complementarity)}</p>
      </section>
      <section aria-labelledby="pattern-evidence">
        <h2 id="pattern-evidence">What the research shows</h2>
        {entry.evidence.map(paragraph => <p key={paragraph}>{withCitations(paragraph)}</p>)}
      </section>
      <section aria-labelledby="pattern-distinction">
        <h2 id="pattern-distinction">Distinction and Overlap with Other Patterns</h2>
        <p>{withCitations(entry.distinction)}</p>
      </section>
      <section aria-labelledby="evidence-limits">
        <h2 id="evidence-limits">What remains uncertain</h2>
        <p>{withCitations(entry.limits)}</p>
      </section>
      <section aria-labelledby="biological-overlap">
        <h2 id="biological-overlap">Biological regulatory systems</h2>
        <p>{relevanceExplanation}</p>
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
        <p>These foods have visible contributions to this pattern on their food pages.</p>
        {foods.length ? <ul className={styles.foods}>{foods.map(food => <li key={food.href}>
          <h3><Link to={food.href}>{food.name}</Link></h3>
          {food.alternativeDhaProvision && <p className={styles.qualification}>Alternative DHA provision</p>}
          <p>{food.explanation}</p>
          {food.qualification && <p className={styles.qualification}>{food.qualification}</p>}
        </li>)}</ul> : <p>No food pages in this edition show this contribution.</p>}
      </section>
      <section aria-labelledby="references">
        <h2 id="references">References and framework records</h2>
        <ul>{entry.references.map(([label, href], index) => <li id={`pattern-source-${index + 1}`} key={href}>[{index + 1}] <Link to={href}>{label}</Link></li>)}</ul>
      </section>
    </main>
  </Layout>;
}
