import {HubDisclosure, StudyAssessment, type IndividualStudyAssessment} from "./ScientificFinding";
import PmStudyCitation from "./PmStudyCitation";
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {findingAssociations} from '../lib/pmAssociationPilot.mjs';
import React from 'react';
import EvidenceConfidenceIndicator from './EvidenceConfidenceIndicator';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
export default function ScientificHypothesis({hypothesis, leverFor, sharedLever}: {hypothesis?:any; leverFor?:string; sharedLever?:boolean}) {
  const {frontMatter}=useDoc();
  const h = hypothesis ?? (frontMatter.scientific_hypotheses as any[] | undefined)?.find(row => row.id === leverFor);
  const brokenLinks = useBrokenLinks();
  if (!h || (leverFor && !h.presentation_input)) return null;
  const anchor = h.id.toLowerCase();
  const renderStudyCitation = (source: {label: string; url: string; citation_key?: string; study_id?: string}) =>
    <PmStudyCitation identifiers={[source.citation_key, source.study_id, source.url]} label={source.label} href={source.url} />;
  brokenLinks.collectAnchor(leverFor ? anchor + "-lever" : anchor);
  const exec2 = frontMatter.hypothesis_exec2 as {
    hypothesis_id: string;
    assessment: Assessment;
  } | undefined;
  const assessments = frontMatter.hypothesis_assessments as Record<string, Assessment> | undefined;
  const assessment = assessments?.[h.id] ?? (exec2?.hypothesis_id === h.id ? exec2.assessment : undefined);
  if (!leverFor && assessment) brokenLinks.collectAnchor(assessment.id);
 if (leverFor && sharedLever) return <li id={anchor + "-lever"} data-hypothesis-lever={leverFor}>{h.presentation_input.label}</li>;
 const atoms = h.presentation_input && <div className="brs-dietary-lever-detail-inner">
    <p><span className="brs-dietary-lever-detail-k">Input</span> = {h.presentation_input.label}</p>
    <p><span className="brs-dietary-lever-detail-k">Input type</span> = {h.presentation_input.type}</p>
    <p><span className="brs-dietary-lever-detail-k">Biological role</span> = {h.proposition}</p>
    <p className="brs-dietary-lever-detail-evidence"><span className="brs-dietary-lever-detail-k">Evidence source</span> = <span className="brs-dietary-lever-detail-references">{leverFor ? <><a href={`#${anchor}`}>Scientific Hypothesis in Section 4</a>{assessment && <> · <a href={`#${assessment.id}`} onClick={() => {
      const target = document.getElementById(anchor);
      if (target instanceof HTMLDetailsElement) target.open = true;
    }}>Hypothesis SEC assessment</a></>}</> : h.evidence_sources.map((source:any,i:number)=><React.Fragment key={source.study_id}>{i > 0 && "; "}{renderStudyCitation(source)}</React.Fragment>)}</span></p>
    <p className="brs-dietary-lever-detail-limit"><span className="brs-dietary-lever-detail-k">Limitation</span> = {h.presentation_limitation ?? h.limitations[0]}</p>
    <p><span className="brs-dietary-lever-detail-k">Dietary input</span> = {h.presentation_input.disposition}</p>
  </div>;
 if (leverFor) return <details id={anchor + "-lever"} className="scientific-hypothesis">
   <summary className="brs-fm-hub-summary"><span className="brs-fm-hub-chevron" aria-hidden="true" /><span>Hypothesis {h.id.split("-H")[1]} - {h.presentation_input.label} · {h.status}{h.presentation_input.reader_description && <span className="brs-dietary-lever-description scientific-hypothesis-lever-description">{h.presentation_input.reader_description}</span>}</span></summary>
   {atoms}
 </details>;
 const list=(items:any[]) => <ul>{items.map((x,i)=><li key={i}>{typeof x==='string'?x:JSON.stringify(x)}</li>)}</ul>;
 const roles=[['supporting','Supporting Findings'],['contradictory_or_null','Contradictory or null Findings'],['contextual','Contextual Findings']] as const;
 const evidence = <>
  <p className="brain-sf-field brain-sf-field--label"><strong>Evidence Considered:</strong></p>
  <ul className="brain-sf-evidence">
    {h.evidence_sources.map((source: Parameters<typeof renderStudyCitation>[0] & {
      study_id: string; role: string; proposition: string; limitations: string; assessment?: IndividualStudyAssessment;
    }) => (
      <li key={source.study_id}>
        <HubDisclosure className="brain-sf-isa-disclosure" label={
          <>
            <span className="brain-sf-evidence-label">{renderStudyCitation(source)} <span className="brain-sf-data-level">— {source.role.replaceAll("_", " ")}</span></span>
            <span className="brain-sf-evidence-finding"> — {source.proposition}</span>
          </>
        }>
          <StudyAssessment assessment={source.assessment ?? {
            study: "Study design details are not recorded in this appraisal.",
            population: "Population or experimental model is not recorded in this appraisal.",
            result: source.proposition,
            effect_magnitude: "A quantitative estimate is not recorded in this appraisal.",
            evidence_summary: `Evidence role: ${source.role.replaceAll("_", " ")}.`,
            limitations: source.limitations,
          }} />
        </HubDisclosure>
      </li>
    ))}
  </ul>
  {roles.map(([role,title])=><section key={role}><strong>{title}</strong>{h.finding_links[role].length?<ul>{h.finding_links[role].map((f:any)=><li key={f.pm_id+f.finding_id}><a href={f.href}>{f.pm_id} / {(f.pm_id===frontMatter.pm_id && findingAssociations(frontMatter,f.finding_id)?.label)||f.label||f.finding_id}</a> — {f.explanation}</li>)}</ul>:<p>None identified as directly testing this proposition.</p>}</section>)}
  <p>References to the same study or cohort are not independent evidence. Finding scores are not inherited.</p>
  <strong>Principal limitations</strong>{list(h.limitations)}<strong>Alternative or interacting explanations</strong>{list(h.alternative_explanations)}<strong>Evidence required</strong>{list(h.required_evidence)}
  <strong>Historical provenance</strong>{list(h.provenance)}{h.historical_relationship&&<><p><strong>Historical page reference:</strong> {h.historical_relationship.page_pm} → <a href={h.historical_relationship.href}>{h.historical_relationship.linked_pm}</a></p><p><strong>Original explanation:</strong> {h.historical_relationship.original_explanation}</p><p><strong>Prior review explanation:</strong> {h.historical_relationship.review_explanation}</p></>}<p><strong>Reviewed:</strong> {h.review_date}. <code>{h.id}</code></p>
 </>;
 return <details id={anchor} className="scientific-hypothesis" style={{border:'1px dashed #667085',borderRadius:6,padding:'0.6rem 0.8rem',margin:'0.75rem 0'}}>
  <summary className="brs-fm-hub-summary" style={{cursor:'pointer',fontWeight:600}}><span className="brs-fm-hub-chevron" aria-hidden="true" /><span>Hypothesis-{h.id.split('-H')[1]} — {h.title} <span className="hypothesis-status" style={{fontSize:'0.85em',border:'1px solid #667085',borderRadius:4,padding:'0.1em 0.4em',marginLeft:'0.5em'}}>{h.status}</span>{h.relationship_type && <span> · {h.relationship_type}</span>}{assessment && <span className="brain-sf-confidence-compact">{' · '}<EvidenceConfidenceIndicator score={assessment.adjusted} srPrefix="Synthesised Evidence Confidence" /></span>}</span></summary>
  {h.what_this_means && (
    <div className="brain-sf-interpretation">
      <p className="brain-sf-interpretation-label"><strong>What this means</strong></p>
      <p className="brain-sf-interpretation-body">{h.what_this_means}</p>
    </div>
  )}
  {assessment && (
    <p className="brain-sf-confidence-compact"><strong>Evidence confidence:</strong>{' '}<EvidenceConfidenceIndicator score={assessment.adjusted} srPrefix="Synthesised Evidence Confidence" /></p>
  )}
  <HubDisclosure label="Rationale">
    <p><strong>Scientific hypothesis.</strong> Scientific admission is required before any proposed mechanism relationship can be approved, including when a hypothesis is marked Supported.</p>
    {h.presentation_input && !h.presentation_input.lever_section ? atoms : <p><strong>Proposition:</strong> {h.proposition}</p>}<p><strong>Proposed direction:</strong> {h.proposed_direction}</p><p><strong>Rationale:</strong> {h.rationale}</p>
  </HubDisclosure>
  {assessment && <HypothesisAssessment assessment={assessment} />}
  <HubDisclosure label="Explore the Evidence">{evidence}</HubDisclosure>
 </details>;


}


type Assessment = {
  id: string;
  date: string;
  factors: Record<'D' | 'B' | 'P' | 'R', number>;
  raw: number;
  adjusted: number;
  disposition: string;
  directness: string;
  bias_protection: string;
  precision: string;
  replication: string;
  source?: {href: string; label: string};
};

export function HypothesisAssessment({assessment}: {assessment: Assessment}) {
  const {D, B, P, R} = assessment.factors;
  return <HubDisclosure id={assessment.id} className="hypothesis-sec-assessment" label="Explore the Scoring">
        <p><strong>D{D} / B{B} / P{P} / R{R}</strong> · {assessment.raw}/8 raw · {assessment.adjusted}/8 adjusted · {assessment.disposition}, {assessment.date}.</p>
        <ul>
          <li><strong>Directness</strong> · {assessment.directness}</li>
          <li><strong>Bias protection</strong> · {assessment.bias_protection}</li>
          <li><strong>Precision</strong> · {assessment.precision}</li>
          <li><strong>Replication</strong> · {assessment.replication}</li>
        </ul>
        {assessment.source && <p><PmStudyCitation identifiers={[assessment.source.href]} label={assessment.source.label} href={assessment.source.href} /></p>}
    </HubDisclosure>;
}
