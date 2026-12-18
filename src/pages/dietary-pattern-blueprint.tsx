import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {BRAIN_SYSTEMS} from '../components/BrainSystemsExplorer/systems';
import patterns from '../../static/explore/food-wheel/two-ring/constituent-patterns.json';

const source = 'https://github.com/The-BRAIN-Diet/food-science/blob/main/review/dietary-pattern-recognition/constituent-pattern-supporting-register.md';

export default function DietaryPatternBlueprint() {
  return <Layout title="Dietary Pattern Blueprint">
    <main className="container margin-vert--lg">
      <h1>Dietary Pattern Blueprint</h1>
      <h2 id="constituent-dietary-patterns-and-biological-relevance">Constituent dietary patterns and biological relevance</h2>
      <p>These patterns describe how foods complement each other across the diet. Principal and wider potential relevance describe the pattern as a whole.</p>
      <ul>{patterns.map(pattern => <li key={pattern.id}><a href={'#' + pattern.id}>{pattern.name}</a></li>)}</ul>
      {patterns.map((pattern, index) => <section key={pattern.id} aria-labelledby={pattern.id} className="margin-bottom--lg">
        <h3 id={pattern.id}>{pattern.name}</h3>
        <p>{pattern.substances}</p>
        <p>{pattern.foods}</p>
        <ul>{pattern.connections.map(connection => {
          const system = BRAIN_SYSTEMS.find(candidate => candidate.id === connection.brs);
          if (!system) return null;
          return <li key={connection.brs}><Link to={system.href}>{system.title}</Link>
            {' · '}{connection.relevance === 'principal' ? 'Principal relevance' : 'Wider potential relevance'}</li>;
        })}</ul>
        <a href={`${source}#${index + 1}-${pattern.id}`}>Supporting scientific register</a>
      </section>)}
    </main>
  </Layout>;
}
