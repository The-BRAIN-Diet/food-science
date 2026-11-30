/**
 * Canonical Scientific Finding model — constants, validation, reuse indexing
 * and section rendering.
 *
 * Durable source of truth: `scientific_findings` in PM front matter.
 * Phenome relationships reference Findings by id via `scientific_findings`.
 * A Finding is authored ONCE and may inform 0..n phenome relationships; it is
 * never copied per relationship.
 *
 * Assessment process: define proposition → assess relevant evidence → adjudicate
 * → stop; if adjudication materially challenges PM scope, flag Mission/Overview/
 * Mechanistic Basis consistency; if it establishes dietary-relevant requirements,
 * preserve input + type + role + evidence source for traceability (reappearance ≠
 * duplication). See `system/scientific-finding-schema.md` § Bounded assessment,
 * `system/dietary-input-traceability-contract.md`, and `system/primary-mechanism-schema.md`
 * § PM scope consistency.
 */

import path from "node:path";
import {activeFindingNumber} from "../../src/lib/scientificFindingPresentation.mjs";
import { fileURLToPath } from "node:url";
import { REFERENCE_DATA_LEVELS } from "./reference-data-levels.mjs";
import { loadPhenomeRegistry, phenomeDetailUrlForName } from "./phenome-registry.mjs";
import { buildPmReferenceRecordIndex } from "./pm-reference-index.mjs";
import {loadSecRegistry, validateSecRegistry, resolveSecAssessment} from "./sec-assessments.mjs";

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

export const SCIENTIFIC_FINDINGS_SECTION_TITLE = "Scientific Findings";

/** Only this stored value is authorised. Display labels are not written back onto findings. */
export const SEC_NOT_YET_SCORED = "not-yet-scored";
export const SEC_VALUES = new Set([SEC_NOT_YET_SCORED]);

export const EVIDENCE_SOURCES = new Set(["repository-inherited", "bounded-external-search"]);

/** Headline PM Finding ids: PM9-F1, PM12-F3, … */
export const FINDING_HEADLINE_ID_PATTERN = /^PM\d+-F\d+$/;
/** Interpretive constraints (no F sequence): PM9-IC1, … */
export const FINDING_INTERPRETIVE_ID_PATTERN = /^PM\d+-IC\d+$/;

export const FINDING_ID_PATTERN = /^(PM\d+-F\d+|PM\d+-IC\d+)$/;

/** Default presentation: headline mechanistic Findings render under §4.1. */
export const FINDING_PRESENTATION_MECHANISTIC = "mechanistic-basis";
/** Relationship Findings render in full under their primary Phenome Connection. */
export const FINDING_PRESENTATION_PHENOME = "phenome-relationship";
/** Evidence-interpretation constraints — not headline PM Findings; no F number. */
export const FINDING_PRESENTATION_INTERPRETIVE = "interpretive-constraint";

const ISA_FIELDS = [
  "study",
  "population",
  "result",
  "effect_magnitude",
  "evidence_summary",
  "limitations",
];

/** @type {ReturnType<typeof loadPhenomeRegistry> | null} */
let registryCache = null;

function registry() {
  if (!registryCache) registryCache = loadPhenomeRegistry(PROJECT_ROOT);
  return registryCache;
}

export function hasScientificFindings(data) {
  return Array.isArray(data?.scientific_findings) && data.scientific_findings.length > 0;
}

export function findingsById(data) {
  const map = new Map();
  for (const finding of data?.scientific_findings || []) {
    if (finding?.id) map.set(String(finding.id), finding);
  }
  return map;
}

export function findingPresentation(finding) {
  return String(finding?.presentation || FINDING_PRESENTATION_MECHANISTIC);
}

export function isMechanisticFinding(finding) {
  return findingPresentation(finding) === FINDING_PRESENTATION_MECHANISTIC;
}

export function isInterpretiveConstraintFinding(finding) {
  return findingPresentation(finding) === FINDING_PRESENTATION_INTERPRETIVE;
}

export function isPrimaryPhenomeFinding(finding, targetPhenome) {
  return (
    findingPresentation(finding) === FINDING_PRESENTATION_PHENOME &&
    String(finding?.primary_phenome || "").trim() === String(targetPhenome || "").trim()
  );
}

/** Findings whose primary presentation is §4.1 Mechanistic Basis. */
export function mechanisticFindings(data) {
  return (data?.scientific_findings || []).filter(isMechanisticFinding);
}

/** Headline mechanistic Findings eligible for reader-facing §4.1 rendering. */
export function headlineMechanisticFindings(data) {
  return mechanisticFindings(data).filter((finding) =>
    FINDING_HEADLINE_ID_PATTERN.test(String(finding?.id || "")),
  );
}

/** Interpretive constraints render only at the inference they constrain. */
export function interpretiveConstraintFindings(data) {
  return (data?.scientific_findings || []).filter(isInterpretiveConstraintFinding);
}

/**
 * Which phenome relationships each Finding informs. Derived from relationship
 * references so reuse is visible without duplicating the Finding.
 */
export function findingInformsIndex(data) {
  const index = new Map();
  for (const rel of data?.phenome_relationships || []) {
    for (const id of rel?.scientific_findings || []) {
      const key = String(id);
      if (!index.has(key)) index.set(key, []);
      const href = phenomeDetailUrlForName(rel.target_phenome, registry());
      index.get(key).push({ phenome: rel.target_phenome, ...(href ? { href } : {}) });
    }
  }
  return index;
}

function push(issues, code, message) {
  issues.push({ code, message });
}

/**
 * Validates the Finding model and its relationship references.
 *
 * Enforces the non-duplication rule in both directions: a Finding id may be
 * declared only once, and the same study may not be primary Evidence Considered
 * in more than one Finding (which would double-count one dataset).
 */
export function validateScientificFindings(data, issues = [], { entityLabel = "page", secRegistry } = {}) {
  const findings = data?.scientific_findings;
  if (findings === undefined) return issues;
  if (!Array.isArray(findings)) {
    push(issues, "findings_not_array", `${entityLabel}: scientific_findings must be a list`);
    return issues;
  }

  const seenIds = new Set();
  // A study may be primary Evidence Considered in more than one Finding: one
  // dataset can legitimately inform several distinct propositions. Where it
  // does, every Finding involved must declare the reuse under Evidence
  // Dependency so it cannot be read as independent replication.
  const primaryStudyOwners = new Map();
  const therapeuticAreaIds = new Set(
    (registry().therapeuticAreas || []).map((entry) => String(entry.id || "").trim()),
  );

  for (const finding of findings) {
    const id = String(finding?.id || "").trim();
    if (!id) {
      push(issues, "finding_missing_id", `${entityLabel}: every Scientific Finding requires an id`);
      continue;
    }
    if (!FINDING_ID_PATTERN.test(id)) {
      push(
        issues,
        "finding_id_format",
        `${entityLabel}: Finding id "${id}" must look like PM<n>-F<n> or PM<n>-IC<n>`,
      );
    }
    if (seenIds.has(id)) {
      push(issues, "finding_duplicate_id", `${entityLabel}: Finding ${id} is declared more than once`);
      continue;
    }
    seenIds.add(id);

    if (finding?.fm_rollup !== undefined && typeof finding.fm_rollup !== "boolean") {
      push(
        issues,
        "finding_fm_rollup_value",
        `${entityLabel}: ${id} fm_rollup must be boolean when present`,
      );
    }

    if (finding?.therapeutic_area_ids !== undefined) {
      if (!Array.isArray(finding.therapeutic_area_ids)) {
        push(
          issues,
          "finding_therapeutic_area_ids_not_array",
          `${entityLabel}: ${id} therapeutic_area_ids must be a list when present`,
        );
      } else {
        for (const taId of finding.therapeutic_area_ids) {
          if (!therapeuticAreaIds.has(String(taId))) {
            push(
              issues,
              "finding_unknown_therapeutic_area",
              `${entityLabel}: ${id} references unknown Therapeutic Area ${taId}`,
            );
          }
        }
      }
    }

    for (const field of ["finding_statement", "synthesis", "synthesis_limitations"]) {
      if (!String(finding?.[field] || "").trim()) {
        push(issues, "finding_missing_field", `${entityLabel}: ${id} is missing ${field}`);
      }
    }

    const sec = String(finding?.synthesised_evidence_confidence || "").trim();
    if (!SEC_VALUES.has(sec)) {
      push(
        issues,
        "finding_sec_value",
        `${entityLabel}: ${id} synthesised_evidence_confidence must be "${SEC_NOT_YET_SCORED}" (found "${sec}")`,
      );
    }
    if (Object.hasOwn(finding, "sec_assessment_ref")) {
      const registry = secRegistry ?? loadSecRegistry();
      for (const issue of [...validateSecRegistry(registry), ...resolveSecAssessment(registry, {pmId:data.pm_id, finding}).errors]) {
        push(issues, issue.code, `${entityLabel}: ${id} ${issue.message}`);
      }
    }

    const evidence = finding?.evidence_considered;
    if (!Array.isArray(evidence) || evidence.length === 0) {
      push(issues, "finding_missing_evidence", `${entityLabel}: ${id} has no Evidence Considered`);
    } else {
      for (const item of evidence) {
        const label = String(item?.label || "").trim();
        if (!label) {
          push(issues, "evidence_missing_label", `${entityLabel}: ${id} has evidence without a label`);
          continue;
        }
        if (!String(item?.directional_finding || "").trim()) {
          push(
            issues,
            "evidence_missing_direction",
            `${entityLabel}: ${id} → ${label} needs a directional_finding (direction must be preserved)`,
          );
        }
        if (!EVIDENCE_SOURCES.has(String(item?.evidence_source || ""))) {
          push(
            issues,
            "evidence_source_value",
            `${entityLabel}: ${id} → ${label} evidence_source must be one of ${[...EVIDENCE_SOURCES].join(", ")}`,
          );
        }
        if (item?.data_level && !REFERENCE_DATA_LEVELS.has(item.data_level)) {
          push(
            issues,
            "evidence_data_level",
            `${entityLabel}: ${id} → ${label} data_level "${item.data_level}" is not an allowed value`,
          );
        }
        if (
          Object.prototype.hasOwnProperty.call(item || {}, "exposure_context") &&
          !String(item?.exposure_context || "").trim()
        ) {
          push(
            issues,
            "evidence_exposure_context",
            `${entityLabel}: ${id} → ${label} exposure_context must be non-empty when present`,
          );
        }
        if (item?.assessment) {
          for (const field of ISA_FIELDS) {
            if (!String(item.assessment?.[field] || "").trim()) {
              push(
                issues,
                "isa_missing_field",
                `${entityLabel}: ${id} → ${label} Individual Study Assessment is missing ${field}`,
              );
            }
          }
        }
        const key = String(item?.citation_key || label);
        if (!primaryStudyOwners.has(key)) primaryStudyOwners.set(key, []);
        primaryStudyOwners.get(key).push({ id, label });
      }
    }

    for (const item of finding?.connected_supportive_evidence || []) {
      for (const field of ["why_relevant", "why_excluded"]) {
        if (!String(item?.[field] || "").trim()) {
          push(
            issues,
            "cse_missing_field",
            `${entityLabel}: ${id} → ${item?.label || "connected evidence"} is missing ${field}`,
          );
        }
      }
    }

    const presentation = findingPresentation(finding);
    if (
      presentation !== FINDING_PRESENTATION_MECHANISTIC &&
      presentation !== FINDING_PRESENTATION_PHENOME &&
      presentation !== FINDING_PRESENTATION_INTERPRETIVE &&
      presentation !== "retired"
    ) {
      push(
        issues,
        "finding_presentation_value",
        `${entityLabel}: ${id} presentation must be "${FINDING_PRESENTATION_MECHANISTIC}", "${FINDING_PRESENTATION_PHENOME}", "${FINDING_PRESENTATION_INTERPRETIVE}" or "retired"`,
      );
    }
    if (presentation === FINDING_PRESENTATION_PHENOME && !String(finding?.primary_phenome || "").trim()) {
      push(
        issues,
        "finding_missing_primary_phenome",
        `${entityLabel}: ${id} is a phenome-relationship Finding and requires primary_phenome`,
      );
    }
  }

  // A study may be primary Evidence Considered in several Findings, because one
  // study can bear on more than one proposition. The constraint is that the reuse
  // stays visible: at least one of the sharing Findings must name it under Evidence
  // Dependency, so shared evidence is never read as independent replication.
  const byId = new Map(findings.filter((f) => f?.id).map((f) => [String(f.id), f]));
  for (const [, owners] of primaryStudyOwners) {
    if (owners.length < 2) continue;
    const ids = owners.map((o) => o.id);
    const declared = owners.some(({ id, label }) => {
      const notes = (byId.get(id)?.evidence_dependency || []).join(" ");
      return notes.includes(label) || ids.some((other) => other !== id && notes.includes(other));
    });
    if (!declared) {
      push(
        issues,
        "shared_evidence_undeclared",
        `${entityLabel}: ${owners[0].label} is primary Evidence Considered in ${ids.join(" and ")}; one of them must declare that reuse under Evidence Dependency`,
      );
    }
  }

  for (const rel of data?.phenome_relationships || []) {
    const refs = rel?.scientific_findings;
    if (refs === undefined) continue;
    if (!Array.isArray(refs)) {
      push(
        issues,
        "relationship_findings_not_array",
        `${entityLabel}: ${rel.target_phenome} scientific_findings must be a list of Finding ids`,
      );
      continue;
    }
    for (const id of refs) {
      if (!seenIds.has(String(id))) {
        push(
          issues,
          "relationship_finding_unresolved",
          `${entityLabel}: ${rel.target_phenome} references unknown Finding ${id}`,
        );
      }
    }
  }

  return issues;
}

/**
 * Split relationship Finding ids into primary (full render here) and cross-reference
 * (compact link to the canonical record elsewhere on the page).
 */
export function splitRelationshipFindings(rel, byId) {
  const primary = [];
  const crossRef = [];
  for (const id of rel?.scientific_findings || []) {
    const key = String(id);
    const finding = byId.get(key);
    if (!finding) continue;
    if (isPrimaryPhenomeFinding(finding, rel.target_phenome)) {
      primary.push(finding);
    } else {
      crossRef.push(key);
    }
  }
  return { primary, crossRef };
}

function readerFindingTitle(finding) {
  return String(finding?.finding_label || "").trim() || String(finding?.id || "").trim();
}

/**
 * Compact Finding references for cross-linked mechanistic or secondary phenome
 * Findings (legacy / optional). Scientific Findings PMs do not render these in §5
 * by default — mechanistic context lives in §4.1; interpretive constraints are
 * reflected in Rationale with numbered citations.
 */
export function renderRelationshipFindingsLine(rel, byId, { ids = null } = {}) {
  const refIds = ids ?? rel?.scientific_findings ?? [];
  if (!refIds.length) return null;
  const items = refIds
    .map((id) => {
      const key = String(id);
      const finding = byId.get(key);
      if (!finding) return null;
      const anchor = key.toLowerCase();
      return `  - [${readerFindingTitle(finding)}](#${anchor})`;
    })
    .filter(Boolean);
  if (!items.length) return null;
  return ["- **Related Scientific Findings:**", ...items].join("\n");
}

/**
 * Findings selected for the FM §4.4 roll-up.
 *
 * Selection is explicit via `fm_rollup: true`, not declaration order, so a
 * governing interpretive constraint cannot be dropped by where it happens to
 * sit in the list. No declaration-order fallback is permitted: an empty
 * selection is safer than silently treating the first authored Findings as
 * FM-level evidence.
 */
export function rollUpFindings(findings = []) {
  const eligible = (findings || []).filter((finding) => !isInterpretiveConstraintFinding(finding));
  return eligible.filter((finding) => finding?.fm_rollup === true);
}

/** Serialise a Finding as a JSX expression payload (escape `<` for MDX). */
function jsonProp(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function citationKeyForEvidenceItem(item) {
  if (item?.citation_key) return String(item.citation_key);
  const href = String(item?.href || "");
  return href.includes("#") ? href.split("#").at(-1) : "";
}

function withCanonicalFindingReferences(finding, referenceIndex) {
  const enrich = (item) => {
    const reference = referenceIndex.get(citationKeyForEvidenceItem(item));
    if (!reference) return item;
    return {
      ...item,
      canonical_reference: {
        author_year: reference.authorYear,
        number: reference.number,
        anchor: `#pm-ref-${reference.number}`,
      },
    };
  };
  return {
    ...finding,
    evidence_considered: (finding.evidence_considered || []).map(enrich),
    connected_supportive_evidence: (finding.connected_supportive_evidence || []).map(enrich),
  };
}

function renderFindingBlocks(findings, informs, referenceIndex = new Map(), pmId, authoredLessons = new Map()) {
  return findings.flatMap((finding) => {
    const payload = withCanonicalFindingReferences(finding, referenceIndex);
    const informedBy = informs.get(String(finding.id));
    if (informedBy?.length) payload.informs = informedBy;
    return [`<ScientificFinding finding={${jsonProp(payload)}}${Object.hasOwn(finding,"sec_assessment_ref") ? ' pmId={'+jsonProp(pmId || '')+'}' : ''} />`, "", ...(authoredLessons.has(finding.id) ? [authoredLessons.get(finding.id), ""] : [])];
  });
}

/**
 * Full Finding blocks for a phenome relationship's primary proposition evidence.
 */
export function renderRelationshipPrimaryFindings(rel, data, { informs = null } = {}) {
  const byId = findingsById(data);
  const { primary } = splitRelationshipFindings(rel, byId);
  if (!primary.length) return "";
  if (data.evidence_tabs_version === 1) {
    return primary.map(finding => `[${finding.id} — ${finding.finding_label}](?review=1#${finding.id.toLowerCase()})`).join("\n\n");
  }
  const index = informs ?? findingInformsIndex(data);
  return renderFindingBlocks(
    primary,
    index,
    buildPmReferenceRecordIndex(data.references || []),
    data.pm_id,
  )
    .join("\n")
    .trimEnd();
}

/**
 * Renders the PM §4.1 Scientific Findings subsection for headline mechanistic
 * Findings only. Relationship Findings render in full under their primary
 * Phenome Connection; interpretive constraints render at the inference they
 * constrain.
 */
export function renderScientificFindingsSection(data, { sectionNum = 4, subNum = 1, intro, authoredLessons = new Map() } = {}) {
  const findings = headlineMechanisticFindings(data);
  if (!findings.length) return "";
  const informs = findingInformsIndex(data);

  return [
    `### ${sectionNum}.${subNum} ${SCIENTIFIC_FINDINGS_SECTION_TITLE}`,
    "",
    "#### Summary",
    "",
    intro,
    "",
    ...(data.section4_assessment_groups === true ? [
      `<div id="${data.pm_id.toLowerCase()}-finding-assessments" className="brs-fm-hub-item brain-sf-disclosure" data-brs-fm-hub>`,
      `<div className="brs-fm-hub-shell">`,
      `<button type="button" className="brs-fm-hub-summary" aria-expanded="false" aria-controls="${data.pm_id.toLowerCase()}-finding-assessments-panel"><span className="brs-fm-hub-chevron" aria-hidden="true" /><strong>Scientific Findings (${findings.filter(f => activeFindingNumber(data, f.id) !== null).length})</strong></button>`,
      `<div id="${data.pm_id.toLowerCase()}-finding-assessments-panel" className="brs-fm-hub-panel" hidden>`, "",
    ] : []),
    ...renderFindingBlocks(
      findings,
      informs,
      buildPmReferenceRecordIndex(data.references || []),
      data.pm_id,
      authoredLessons,
    ),
    ...(data.section4_assessment_groups === true ? ["", "</div>", "</div>", "</div>", "{/* section4-findings:end */}"] : []),
  ]
    .join("\n")
    .trimEnd();
}
