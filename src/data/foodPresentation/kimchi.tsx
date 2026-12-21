import React from 'react';
import {FoodStudyDetails, type FoodEvidenceRow} from '../../components/FoodPagePresentation';

const mixedPm = '/docs/biological-targets/brs3/fm3/brs3-fm3-pm7-cytokine-network-modulation/';

const sections = [
  {brs: '3', heading: 'Inflammation & oxidative stress', preview: 'Mixed fermented-food pattern', context: 'Fermented-food research provides dietary-pattern context for immune signalling.',
    id: 'immune-mixed', reference: 4, title: 'Mixed fermented-food diet', kind: 'Pattern', target: 'BRS3–FM3–PM7', url: '/docs/biological-targets/brs3/fm3/brs3-fm3-pm7-cytokine-network-modulation/',
    status: '4/8 · Pattern context', contribution: 'Fermented foods can interact with the gut microbiota and immune signalling.'},
  {brs: '5', heading: 'Gut–brain axis', preview: 'Whole-kimchi microbial ecology', context: 'Fresh and fermented versions of the same vegetable dish can differ in their effects on stool microbial profiles.',
    id: 'whole-ecology', reference: 2, title: 'Fresh vs fermented kimchi', kind: 'Food', target: 'BRS5–FM2–PM4 candidate', url: '/docs/biological-targets/brs5/fm2/brs5-fm2-pm4-microbial-ecological-turnover-and-competitive-selection/',
    status: 'SEC pending · Candidate', contribution: 'Fermentation changes the microbes and compounds in kimchi, which can influence the gut microbial environment.'},
  {brs: '6', heading: 'Metabolic regulation', preview: 'Whole-kimchi fasting glucose', context: '',
    id: 'fasting-dose', reference: 3, title: 'Whole fermented kimchi', kind: 'Food', target: 'PM unresolved',
    status: '4/8 provisional · Fasting glucose', contribution: 'Fasting blood glucose reflects how the body balances glucose production and use between meals.'},
] as const;

const detail = {
  'immune-mixed': <dl>
      <dt>Input</dt><dd>Mixed fermented-food diet</dd>
      <dt>Input type</dt><dd>Dietary pattern</dd>
      <dt>Biological role</dt><dd>The gut microbiota and immune system can respond to dietary patterns.</dd>
      <dt>Evidence source</dt><dd><a href="#food-source-4">Wastyk et al. (2021)</a>{' '}<FoodStudyDetails><p>The pattern changed some exploratory immune markers. The main measure of immune signalling showed no detectable change.</p><p>See the <a href={mixedPm + '#pm7-sop-fermented-food-1'}>canonical SOP</a> and <a href={mixedPm + '#sec-brs3-fm3-pm7-pm7-sop-fermented-food-1-assessment-v1'}>pinned SEC assessment</a>. <a href="/explore/food-wheel/two-ring/?view=constituent">Explore constituent dietary patterns</a>.</p></FoodStudyDetails></dd>
      <dt>Limitation</dt><dd>The mixed-diet trial could not isolate a kimchi-specific effect.</dd>
      <dt>Dietary input</dt><dd>Admitted practice applies to the mixed dietary pattern.</dd>
    </dl>,
  'whole-ecology': <>
    <dl>
      <dt>Input</dt>
      <dd>180 g/day fresh or fermented kimchi for eight weeks; 24 Korean women with obesity, randomised parallel arms.</dd>
      <dt>Input type</dt>
      <dd>Food preparation comparison</dd>
      <dt>Biological role</dt>
      <dd>
        <p><strong>Mechanism of Action</strong> Unresolved. Maturation changes the food matrix, organisms and metabolites together.</p>

        <p><strong>PM Relevance</strong> The direct stool profile is relevant to ecological response. Engraftment, niche competition and host benefit remain unmeasured.</p>
      </dd>
      <dt>Evidence source</dt>
      <dd><a href="#food-source-2">Han et al. (2015)</a>{' '}<FoodStudyDetails>        <p>Faecal taxonomic profiles and correlations with blood gene-expression and clinical measures differed. The accessible primary abstract does not report usable between-arm effect sizes or intervals.</p></FoodStudyDetails></dd>
      <dt>Limitation</dt>
      <dd>
        <ul>
          <li>Bias and Precision: verify allocation, masking, attrition, resolved between-arm taxon estimates and correction for multiple taxa. Dose cross-checked from the review, with the primary full methods and supplement still needed for a formal score.</li>
          <li>No independent repeat of this exact exposure and endpoint confirmed. Other powders or formulations are complementary evidence.</li>
        </ul>
      </dd>
      <dt>Dietary input</dt>
      <dd>Unset — experimental candidate; no admission</dd>
    </dl>

  </>,
  'fasting-dose': <>
    <dl>
      <dt>Input</dt>
      <dd>Randomised controlled feeding comparison in 100 healthy young adults, 50 per group. 210 versus 15 g/day for seven days with common menus.</dd>
      <dt>Input type</dt>
      <dd>Dietary protocol</dd>
      <dt>Biological role</dt>
      <dd>
        <p><strong>Mechanism of Action</strong> Unresolved. The study did not isolate fermentation, insulin-sensitive disposal or hepatic glucose production.</p>

        <p><strong>PM Relevance</strong> Fasting glycaemia is a BRS6 outcome. PM3 is context only; clamp or tracer glucose disposal was not measured.</p>
      </dd>
      <dt>Evidence source</dt>
      <dd><a href="#food-source-3">Choi et al. (2013)</a>{' '}<FoodStudyDetails>        <p>Fasting glucose change: −5.3 ± 6.2 vs −2.0 ± 4.7 mg/dL (mean ± SD), between-group p = 0.003. Both groups ate kimchi.</p></FoodStudyDetails></dd>
      <dt>Limitation</dt>
      <dd>
        <ul>
          <li>Single short trial in healthy young adults; no no-kimchi arm or verified durable dose response.</li>
          <li>The fasting endpoint is distinct from glycaemic variability, glucose appearance and insulin-sensitive disposal.</li>
          <li>Trials using fresh versus fermented products and different populations do not replicate this exact dose comparison.</li>
        </ul>
      </dd>
      <dt>Dietary input</dt>
      <dd>Unset — experimental candidate; no admission</dd>
    </dl>
    <details><summary>Explore the scoring · Provisional 4/8</summary><p>D2 for fasting glucose only; B1 for randomisation, common menus and objective assays with an obvious serving-size contrast; P1 for usable group dispersion and a between-group result with limited duration and population; R0 for one exact protocol. Raw/adjusted 4/8, no ceiling applied. No external specialist review. No score for disposal.</p></details>
  </>,
};

// Owner-review propositions for the food-page pilot. Candidate status is local to this presentation.
const kimchiEvidence: FoodEvidenceRow[] = sections.map(row => ({
  ...row,
  detail: detail[row.id],
}));

export default kimchiEvidence;
