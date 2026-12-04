import React from 'react';
import type {FoodEvidenceRow} from '../../components/FoodPagePresentation';

const mixedPm = '/docs/biological-targets/brs3/fm3/brs3-fm3-pm7-cytokine-network-modulation/';
const ecologyPm = '/docs/biological-targets/brs5/fm2/brs5-fm2-pm4-microbial-ecological-turnover-and-competitive-selection/';

const sections = [
  {brs: '3', heading: 'Inflammatory regulation', preview: 'Mixed fermented-food pattern', context: 'Fermented-food research provides dietary-pattern context for immune signalling.',
    id: 'immune-mixed', reference: 4, title: 'Mixed fermented-food diet', kind: 'Pattern', target: 'BRS3–FM3–PM7', url: mixedPm,
    status: '4/8 · Pattern context', contribution: 'In a mixed fermented-food trial, the primary cytokine outcome was null. Selected exploratory immune markers changed. The trial did not isolate kimchi.'},
  {brs: '5', heading: 'Gut–brain regulation', preview: 'Whole-kimchi microbial ecology', context: 'Fresh and fermented versions of the same vegetable dish can differ in their effects on stool microbial profiles.',
    id: 'whole-ecology', reference: 2, title: 'Fresh vs fermented kimchi', kind: 'Food', target: 'BRS5–FM2–PM4 candidate', url: ecologyPm,
    status: 'SEC pending · Candidate', contribution: 'A small human trial found different stool microbial profiles after the two preparations. Effects on microbial function and gut health remain unresolved.'},
  {brs: '6', heading: 'Adaptive energy regulation', preview: 'Whole-kimchi fasting glucose', context: 'Short feeding studies have measured blood glucose responses to whole kimchi.',
    id: 'fasting-dose', reference: 3, title: 'Whole fermented kimchi', kind: 'Food', target: 'PM unresolved', url: null,
    status: '4/8 provisional · Fasting glucose', contribution: 'After seven days, fasting glucose fell by 3.3 mg/dL more in the higher-intake group. The mechanism behind the difference remains unresolved.'},
] as const;

const detail = {
  'immune-mixed': <p>The admitted practice concerns the mixed diet and its exploratory markers. See the <a href={mixedPm + '#pm7-sop-fermented-food-1'}>canonical SOP</a> and <a href={mixedPm + '#sec-brs3-fm3-pm7-pm7-sop-fermented-food-1-assessment-v1'}>pinned SEC assessment</a>. <a href="/explore/food-wheel/two-ring/?view=constituent">Explore constituent dietary patterns</a>.</p>,
  'whole-ecology': <>
    <dl>
      <dt>Intervention</dt>
      <dd>180 g/day fresh or fermented kimchi for eight weeks; 24 Korean women with obesity, randomised parallel arms.</dd>
      <dt>Intervention type</dt>
      <dd>Food preparation comparison</dd>
      <dt>Biological Relationship</dt>
      <dd>
        <p><strong>Mechanism of Action</strong> Unresolved. Maturation changes the food matrix, organisms and metabolites together.</p>
        <p><strong>Measured Effect</strong> Faecal taxonomic profiles and correlations with blood gene-expression and clinical measures differed. The accessible primary abstract does not report usable between-arm effect sizes or intervals.</p>
        <p><strong>PM Relevance</strong> The direct stool profile is relevant to ecological response. Engraftment, niche competition and host benefit remain unmeasured.</p>
      </dd>
      <dt>Evidence source</dt>
      <dd><a href="#food-source-2">[2]</a></dd>
      <dt>Limitations</dt>
      <dd>
        <ul>
          <li>Bias and Precision: verify allocation, masking, attrition, resolved between-arm taxon estimates and correction for multiple taxa. Dose cross-checked from the review, with the primary full methods and supplement still needed for a formal score.</li>
          <li>No independent repeat of this exact exposure and endpoint confirmed. Other powders or formulations are complementary evidence.</li>
        </ul>
      </dd>
      <dt>Intervention admitted</dt>
      <dd>Unset — experimental candidate; no admission</dd>
    </dl>

  </>,
  'fasting-dose': <>
    <dl>
      <dt>Intervention</dt>
      <dd>Randomised controlled feeding comparison in 100 healthy young adults, 50 per group. 210 versus 15 g/day for seven days with common menus.</dd>
      <dt>Intervention type</dt>
      <dd>Dietary protocol</dd>
      <dt>Biological Relationship</dt>
      <dd>
        <p><strong>Mechanism of Action</strong> Unresolved. The study did not isolate fermentation, insulin-sensitive disposal or hepatic glucose production.</p>
        <p><strong>Measured Effect</strong> Fasting glucose change: −5.3 ± 6.2 vs −2.0 ± 4.7 mg/dL (mean ± SD), between-group p = 0.003. Both groups ate kimchi.</p>
        <p><strong>PM Relevance</strong> Fasting glycaemia is a BRS6 outcome. PM3 is context only; clamp or tracer glucose disposal was not measured.</p>
      </dd>
      <dt>Evidence source</dt>
      <dd><a href="#food-source-3">[3]</a></dd>
      <dt>Limitations</dt>
      <dd>
        <ul>
          <li>Single short trial in healthy young adults; no no-kimchi arm or verified durable dose response.</li>
          <li>The fasting endpoint is distinct from glycaemic variability, glucose appearance and insulin-sensitive disposal.</li>
          <li>Trials using fresh versus fermented products and different populations do not replicate this exact dose comparison.</li>
        </ul>
      </dd>
      <dt>Intervention admitted</dt>
      <dd>Unset — experimental candidate; no admission</dd>
    </dl>
    <details><summary>Explore the scoring · Provisional 4/8</summary><p>D2 for fasting glucose only; B1 for randomisation, common menus and objective assays with an obvious serving-size contrast; P1 for usable group dispersion and a between-group result with limited duration and population; R0 for one exact protocol. Raw/adjusted 4/8, no ceiling applied. No external specialist review. No score for disposal.</p></details>
  </>,
};

// Owner-review propositions for the food-page pilot. Candidate status is local to this presentation.
const kimchiEvidence: FoodEvidenceRow[] = sections.map(row => ({
  ...row,
  url: row.url ?? undefined,
  detail: detail[row.id],
}));

export default kimchiEvidence;
