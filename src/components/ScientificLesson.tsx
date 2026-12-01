import {useId, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type LessonLink = {label: string; href: string};
export type LessonIllustration = {
  label: string;
  src?: string;
  renderArtwork?: (label: string) => ReactNode;
  overlays?: {text: string; x: number; y: number; tone: 'molecule' | 'boundary' | 'blood' | 'brain' | 'extracellular' | 'neuron' | 'astrocyte' | 'synapse' | 'release'; arrows?: {direction: 'south' | 'west' | 'east'; length: number; offsetX?: number}[]; compact?: boolean; pointers?: {from: [number, number]; to: [number, number]}[]}[];
};

export type LessonTrainingPreview = {
  headline: string;
  photo: LessonIllustration;
  plateLabels: readonly [string, string];
  chart: LessonIllustration;
  chartLegend?: readonly string[];
  citation: LessonLink;
  question: string;
  invitation: string;
};

type LessonStage = {
  id: string;
  title: string;
  explanation: ReactNode;
  question: string;
  answer: ReactNode;
  illustration: LessonIllustration;
  deeperReading?: LessonLink;
  trainingPreview?: LessonTrainingPreview;
};

type Props = {
  id: string;
  lessonId: string;
  pmId: string;
  findingId: string;
  title: string;
  subtitle?: string;
  introduction: ReactNode;
  takeaway?: ReactNode;
  trainingCopy?: ReactNode;
  stages: LessonStage[];
  references: LessonLink[];
};

function IllustrationArtwork({illustration}: {illustration: LessonIllustration}) {
  const arrowheadId = useId();
  const pointers = illustration.overlays?.flatMap(label => label.pointers ?? []) ?? [];
  return (
    <>
      {illustration.renderArtwork?.(illustration.label) ?? <img src={illustration.src} alt={illustration.label} loading="lazy" />}
      {illustration.overlays?.flatMap(label => label.arrows?.map(arrow => (
        <span
          key={`${label.text}-${arrow.direction}`}
          className="scientific-lesson-arrow"
          data-direction={arrow.direction}
          data-tone={label.tone}
          aria-hidden="true"
          style={{
            left: `${label.x + (arrow.offsetX ?? 0)}%`,
            top: `${label.y}%`,
            ...(arrow.direction === 'south' ? {height: `${arrow.length}%`} : {width: `${arrow.length}%`}),
          }}
        />
      )) || [])}
      {pointers.length > 0 && (
        <svg className="scientific-lesson-pointers" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id={arrowheadId} viewBox="0 0 7 7" markerUnits="userSpaceOnUse" markerWidth="1.5" markerHeight="1.5" refX="6" refY="3.5" orient="auto">
              <path d="M0 0 L7 3.5 L0 7 Z" fill="currentColor" />
            </marker>
          </defs>
          {pointers.map(({from, to}) => (
            <line key={to.join(',')} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}
              stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" markerEnd={`url(#${arrowheadId})`} />
          ))}
        </svg>
      )}
      {illustration.overlays?.map(label => (
        <span
          key={label.text}
          className="scientific-lesson-overlay"
          data-tone={label.tone}
          data-compact={label.compact || undefined}
          style={{left: `${label.x}%`, top: `${label.y}%`}}
        >
          {label.text}
        </span>
      ))}
    </>
  );
}

function LessonFigure({id, illustration}: {id: string; illustration: LessonIllustration}) {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  if (!illustration.src && !illustration.renderArtwork) {
    return <figure className="scientific-lesson-figure">
      <div className="scientific-lesson-placeholder">
        <span>Illustration placeholder</span>
        <strong>{illustration.label}</strong>
      </div>
    </figure>;
  }
  return (
    <div
      className="scientific-lesson-image-control"
      data-dismissed={dismissed || undefined}
      onPointerLeave={() => setDismissed(false)}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setExpanded(false);
          setDismissed(true);
        }
      }}
    >
      <button
        type="button"
        className="scientific-lesson-image-trigger"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          setDismissed(expanded);
          setExpanded(!expanded);
        }}
      >
        <span className="scientific-lesson-thumbnail">
          {illustration.renderArtwork?.(illustration.label) ?? <img src={illustration.src} alt={illustration.label} loading="lazy" />}
        </span>
        <span className="scientific-lesson-image-instruction">
          {expanded ? <Translate id="lesson.image.close">Close illustration</Translate> : <Translate id="lesson.image.enlarge">Enlarge illustration</Translate>}
        </span>
      </button>
      <figure id={id} className="scientific-lesson-figure scientific-lesson-enlarged" aria-hidden={!expanded}>
        <IllustrationArtwork illustration={illustration} />
      </figure>
    </div>
  );
}

function TrainingPreviewArtwork({illustration, interestUrl}: {illustration: LessonIllustration; interestUrl: string}) {
  return (
    <Link className="scientific-lesson-preview-artwork-link" to={interestUrl}>
      <span className="scientific-lesson-preview-link-label">
        <Translate id="lesson.training.artworkLink">Explore BRAIN training and certification.</Translate>
      </span>
      <IllustrationArtwork illustration={illustration} />
    </Link>
  );
}

function TrainingPreview({id, preview, interestUrl}: {id: string; preview: LessonTrainingPreview; interestUrl: string}) {
  return (
    <aside className="scientific-lesson-training-preview" aria-labelledby={`${id}-title`}>
      <p className="scientific-lesson-preview-eyebrow"><Translate id="lesson.training.caseStudy">BRAIN Training · Scientific Case Study</Translate></p>
      <h5 id={`${id}-title`}>{preview.headline}</h5>
      <div className="scientific-lesson-preview-grid">
        <div className="scientific-lesson-preview-media scientific-lesson-preview-photo">
          <TrainingPreviewArtwork illustration={preview.photo} interestUrl={interestUrl} />
          <div className="scientific-lesson-preview-plates">
            <span>{preview.plateLabels[0]}</span>
            <span>{preview.plateLabels[1]}</span>
          </div>
          <p className="scientific-lesson-preview-caption"><Translate id="lesson.training.illustrativePhoto">Illustrative breakfast image</Translate></p>
        </div>
        <div className="scientific-lesson-preview-media">
          <TrainingPreviewArtwork illustration={preview.chart} interestUrl={interestUrl} />
          {preview.chartLegend && (
            <ul className="scientific-lesson-chart-legend">
              {preview.chartLegend.map((label, index) => <li key={label} data-series={index % 2}>{label}</li>)}
            </ul>
          )}
          <p className="scientific-lesson-preview-caption"><Link to={preview.citation.href}>{preview.citation.label}</Link></p>
        </div>
        <div className="scientific-lesson-preview-invitation">
          <p><strong>{preview.question}</strong></p>
          <p>{preview.invitation}</p>
          <Link className="button button--primary scientific-lesson-preview-cta" to={interestUrl}>
            <Translate id="lesson.training.exploreCertification">Explore BRAIN training &amp; certification →</Translate>
          </Link>
        </div>
      </div>
    </aside>
  );
}

export default function ScientificLesson({
  id, lessonId, pmId, findingId, title, subtitle, introduction, takeaway, trainingCopy, stages, references,
}: Props) {
  const {siteConfig} = useDocusaurusContext();
  const collectingInterest = Boolean(siteConfig.customFields?.trainingInterestEnabled);
  const interestUrl = `/training-interest/?pm=${encodeURIComponent(pmId)}&lesson=${encodeURIComponent(lessonId)}`;
  const panelId = `${id}-panel`;
  return (
    <div id={id} className="scientific-lesson brs-fm-hub-item" data-brs-fm-hub data-pm-id={pmId} data-finding-id={findingId}>
      <div className="brs-fm-hub-shell">
        <button type="button" className="brs-fm-hub-summary" aria-expanded="false" aria-controls={panelId}>
          <span className="brs-fm-hub-chevron" aria-hidden="true" />
          <span className="scientific-lesson-heading">
            <span className="scientific-lesson-kicker">
              <svg className="scientific-lesson-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="currentColor" d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v16.2A2.8 2.8 0 0 0 17.2 21H7.5A2.5 2.5 0 0 1 5 18.5v-14Zm2.5-.5a.5.5 0 0 0-.5.5v14c0 .3.1.6.3.8.2.2.5.2.7.2H18V4H7.5ZM8 7h8v1.5H8V7Zm0 3.5h8V12H8v-1.5Z" />
              </svg>
              SCIENTIFIC LESSON · {lessonId}
            </span>
            <strong>{title}</strong>
            {subtitle && <em>{subtitle}</em>}
          </span>
        </button>
        <div id={panelId} className="brs-fm-hub-panel scientific-lesson-panel" hidden>
          <div className="scientific-lesson-intro">{typeof introduction === 'string' ? <p>{introduction}</p> : introduction}</div>
          <ol className="scientific-lesson-stages">
            {stages.map((stage, index) => (
              <li className="scientific-lesson-stage" key={stage.id}>
                <LessonFigure id={`${id}-${stage.id}-illustration`} illustration={stage.illustration} />
                <div className="scientific-lesson-copy">
                  <h4><span className="scientific-lesson-step" aria-hidden="true">{index + 1}</span>{stage.title}</h4>
                  {typeof stage.explanation === 'string' ? <p>{stage.explanation}</p> : stage.explanation}
                  <details className="scientific-lesson-question">
                    <summary>{stage.question}</summary>
                    {typeof stage.answer === 'string' ? <p>{stage.answer}</p> : stage.answer}
                  </details>
                  {stage.deeperReading && <Link to={stage.deeperReading.href}>{stage.deeperReading.label}</Link>}
                </div>
                {stage.trainingPreview && <TrainingPreview id={`${id}-${stage.id}-training`} preview={stage.trainingPreview} interestUrl={interestUrl} />}
              </li>
            ))}
          </ol>
          {takeaway && <div>{takeaway}</div>}
          <div className="scientific-lesson-next">
            {trainingCopy ?? <>
              <h4>Interested in BRAIN training?</h4>
              <p>Get updates about the BRAIN training programme and how to take part.</p>
            </>}
            <Link className="button button--primary" to={interestUrl}>
              {collectingInterest ? "Register your interest in BRAIN training" : "Preview training sign-up"}
            </Link>
          </div>
          <h4 id={`${id}-references-title`}>Related scientific Findings</h4>
          <ul className="scientific-lesson-references" aria-labelledby={`${id}-references-title`}>
            {references.map(link => <li key={link.href}><Link to={link.href}>{link.label}</Link></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
