# Scientific Hypotheses — optional PM pilot extension

A Scientific Hypothesis is a testable biological proposition with a plausible rationale that has not met the threshold for an approved mechanism relationship. It is separate from Findings, dietary admissions, KCs, Phenome links and administrative issues. This category creates no new admission pathway. Proposition-specific SEC appraisals are recorded separately from the Hypothesis fields.

## Minimal record

Optional `scientific_hypotheses` array on the receiving PM:

- `id`: stable PM-local `PMn-Hn`, displayed as `Hypothesis-n` (for example `Hypothesis-1`); distinct from `PMn-Fn`.
- `title`, explicit `proposition`, `source_pm` / `target_pm` where applicable, explicit `proposed_direction`, `rationale`.
- `what_this_means` gives a short, plain-language explanation of the proposed relationship and the main uncertainty. Display it near the top of the Section 4 disclosure using the Scientific Finding “What this means” styling.
- `finding_links`: separate `supporting`, `contradictory_or_null`, `contextual` arrays. Each link has `pm_id`, `finding_id`, `href`, and an explanation of the precise evidential role. Empty arrays explicitly mean no such evidence identified, not evidence of absence.
- `evidence_sources`: study/cohort identity, label, URL, evidential role, proposition and limitations; a source need not have a new SF manufactured for it.
- `limitations` contains individually labelled strings where relevant. Use separate entries for evidence limitations and conditional optimisation research opportunities.
- Optional `presentation_input` stores the label, type and dietary disposition for the six-atom summary. For an eligible Hypothesis with contextual placement, `lever_section` identifies its authored lever category in Section 1 or 3. The six atoms appear in that lever and link to the canonical Hypothesis and assessment in Section 4. Apply the Stage 2B Key Constraint reconciliation rule to each distinct proposition. A shared input disclosure may link to a distinct regulatory Hypothesis with its own status and SEC. An approved reclassification replaces the established presentation for the same proposition. It has no admission or scoring effect.
- `alternative_explanations`, `required_evidence`.
- `status`: `Unestablished`, `Under Review`, `Supported`, or `Rejected`.
- `historical_relationship` when an earlier connection is being reclassified: original page/linked PM, section, href, original statement, prior review statement and disposition; retain historical reference direction separately from proposed biological direction.
- `provenance`, `review_date`.

No SEC/CC field or inherited Finding score. Multiple links to a shared study/cohort are not independent evidence. **Supported is a hypothesis status, not scientific admission:** the usual mechanism relationship approval must occur separately before promoting any relationship. Status changes alone never add graph, food, KC or Phenome edges.

## Presentation and numbering

Each Hypothesis renders as a dropdown in Section 4 below the detailed mechanism explanation and immediately before Scientific Findings. Show the BRS-coloured Scientific Finding chevron and keep source detail under Explore the evidence. Each record uses the full reader-facing label **Hypothesis-1**, **Hypothesis-2**, and so on, numbered within its PM; do not abbreviate these labels to SH1/SH2. Stable `PMn-Hn` record IDs and anchors remain unchanged. The existing Findings number, IDs, count, anchors and parent section numbering are unchanged. There is no §4.0 or renumbering migration. Hypotheses remain outside the mechanism narrative dropdown, alongside Findings.

`ScientificHypothesis` renders a compact native disclosure with an always-visible status, explicit direction and differentiated border. `renderScientificHypotheses` produces the marked body projection. Pages without records render no section and retain their existing presentation.

## Relationship ownership and safeguards

The target PM holds this pilot record; the source PM is referenced without adding a reciprocal approved edge. Historical hrefs recorded in hypotheses are excluded from approved cross-BRS extraction and automatic relationship population, including when status is Supported. Preservation of a historical link is not preservation of an approved causal status when the user has explicitly adjudicated it as unestablished.

The PM9 pilot uses contextual Finding links only: training/mitochondrial-marker evidence and glucose-appearance measurement evidence do not jointly prove mediation. No direct supporting or contradicting experiment has been assigned. The carbohydrate–whey source remains contextual. No new SF is created.

BRS6-FM4-PM8 holds Hypothesis-1 (`PM8-H1`, ellagitannin-derived urolithin A → adipose endocrine regulation; source BRS5-FM2-PM6) on the owner's explicit instruction of 12 November 2026. Unlike the PM9 record it assigns supporting Finding links (PM8-F22 rodent endocrine engagement; PM8-F23 for the human production association) and a contradictory/null link to the same PM8-F23 finding, because the supplementation fat-mass result is fenced inside that finding rather than held as its own Finding. BRS5-FM2-PM6 PM6-F1 remains context. It stays Unestablished and carries no score; the separately admitted urolithin A lever is recorded in `PM8-ADJ-UROA-1`, not in the hypothesis.

Validation checks record identity, statuses, source/target direction, referenced PMs/Findings, source roles, provenance, projection freshness, placement and category isolation. This is a pilot, not authorisation to migrate other PMs or search for further hypotheses; each additional PM record requires explicit owner instruction, as for PM8.

## Approved EXEC 2 presentation for BRS5–FM1–PM1

The canonical BRS5–FM1–PM1 / PM1-H1 disclosure sits in Section 4 before Scientific Findings with its sources, methodological limitations and SEC assessment. The existing Resistant starch input appears once under Key Constraints in the standard dietary-input renderer. Keep the existing ID, Unestablished status and Type B non-admission. Show the Scientific Finding evidence-confidence indicator on the collapsed Hypothesis title and in the expanded overview when a matching SEC assessment exists. Use its canonical dark scoring bar in both page themes. Place Explore the Scoring immediately after the collapsed Rationale disclosure. Use the Scientific Finding disclosure style for Rationale, Explore the Evidence and Explore the Scoring inside the Section 4 Hypothesis. Place the scientific admission note, proposition, proposed direction and rationale under Rationale. Start Explore the Evidence with Evidence Considered. Use the Scientific Finding individual-study dropdown and show Study, Population, Result, Effect / Magnitude, Evidence Summary, and Limitations. Keep the PM References citation in the study title and source provenance in the structured record. Place the SEC overview, factors, totals and rationale under Explore the Scoring when a matching assessment exists. The corrected rendering is pending owner visual review.
