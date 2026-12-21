import React from 'react';
export default function Fixture({name, claim, pattern, quantitative = false}) {
  const panel = {record:'fixture-cooked', material:'Pacific oyster', preparation:'cooked', basis:'100 g edible', epaMg:876};
  const portion = {record:panel.record, preparation:panel.preparation, grams:85};
  const perServing = panel.epaMg * portion.grams / 100;
  return <main>
    <section className="food-layout-food-hero" id="overview">
      <h1>{name}</h1><p id="reviewed-claim">{claim}</p>
      <nav><a href="#nutritional-composition">Nutrition</a> <a href="#biological-exploration" onClick={()=>{document.getElementById('biological-exploration').open=true}}>Evidence</a></nav>
    </section>
    <section id="key-nutritional-highlights"><h2>Key Nutritional Highlights</h2><p id="reviewed-highlight">{claim} <a href="#food-source-1">[1]</a></p></section>
    <section id="food-guidance-and-safety"><h2>Nutritional Guidance &amp; Safety</h2><p id="reviewed-guidance">{quantitative?'Use the cooked portion when comparing dietary provision.':'Check the formulation before comparing amounts.'}</p></section>
    <section id="dietary-pattern-contributions"><h2>Dietary Pattern Contributions</h2><p id="reviewed-pattern">{pattern}</p></section>
    <section id="substances"><h2>Substances</h2><p id="reviewed-substance">DHA and EPA</p></section>
    <section id="nutritional-composition"><h2>Nutritional Composition</h2>
      {quantitative ? <table><tbody><tr id="raw-panel"><th>Raw Eastern oyster</th><td>177 mg EPA per 100 g edible</td></tr>
      <tr id="cooked-panel"><th>Cooked Pacific oyster</th><td>{panel.epaMg} mg EPA per {panel.basis}</td></tr>
      <tr id="matched-serving"><th>{portion.grams} g cooked Pacific oyster</th><td>{perServing.toFixed(1)} mg EPA</td></tr></tbody></table>
      : <p id="algal-panel">Formulation-specific DHA provision.</p>}
    </section>
    <details id="biological-exploration"><summary>Explore the Evidence</summary>
      <details><summary>Evidence source</summary><p id="reviewed-study">Composition identifies provision for the named material.</p>
      <a href="#food-source-1">[1]</a> <a href="/docs/biological-targets/fixture-pm#finding">PM finding</a></details>
    </details>
    <section id="references"><h2>References</h2><p id="food-source-1">[1] Matched preparation and formulation source.</p></section>
  </main>;
}
