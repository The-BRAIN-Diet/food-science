# PM Emergency Repair EXEC

The [complete P01–P16 and recurring PM errors](pm-review-execution-priorities.md) govern PM review. This EXEC records the later database citation amendment under P15. See [Master Task Register](../project-knowledge/MASTER-TASK-REGISTER.md) for the original instruction and current status.

## Remove database records from academic reference lists

**Status.** Deployed and verified on 30 November 2026. [PR #259](https://github.com/The-BRAIN-Diet/food-science/pull/259) implemented the repair. [PR #260](https://github.com/The-BRAIN-Diet/food-science/pull/260) refreshed publication hashes after three link-only changes and unblocked the deploy.

Reserve numbered PM References and the master BRAIN Diet bibliography for academic publications. Record database accessions and reaction identifiers through the existing database verification and Evidence & Audit architecture. Keep direct links to the authoritative records where needed in the relevant Scientific Principle or verified mapping.

In BRS1–FM1–PM1, move the provenance for references [30]–[34] to that route and remove their numbered reference rows and database-only bibliography entries. Preserve the verified records for UniProtKB P00439, P07101, P17752 and P20711 and Rhea 20273, together with their available evidence annotations and version or retrieval information. Check all inbound links before removing the bibliography anchors. Keep academic reference numbering and both citation hops intact, and confirm that Evidence & Audit still resolves the database records.

Check other PMs and the master bibliography for the same error during this repair. Preserve SEC assessments and existing admissions.

The 37 removed records are preserved in the [database provenance archive](database-reference-provenance.bib), outside the public bibliography inputs. Affected PMs retain unnumbered direct database links and legacy anchors so existing provenance can still be reached.


## Outstanding PM repair work

PM-003 is deployed and verified. The remaining follow-ups are tracked in the [standing PM review instructions](pm-review-execution-priorities.md) and their implementation records.

- **Scientific Principle validator discrepancy.** Deferred by the owner until a genuine qualification requirement calls for resolution.
- **PM1 meal-protein distribution.** Deferred. See the [PM1 Stage 2B report](brs1-fm1-pm1-stage2b-report.md). The owner requested no additional research at this stage.
- **Monitor the next five PM reviews.** Record significant or recurring execution errors and propose the smallest preventive change, preferably through automated checks.


## Resolve Six Legacy PM Reference Test Failures

**Status.** Deployed and verified on 30 November 2026 after the owner approved the merge of [PR #261](https://github.com/The-BRAIN-Diet/food-science/pull/261). Both live PM9 reference lists are contiguous. All 122 numbered anchors and bibliography destinations resolve uniquely. Historical disclosures and the GABA PM9 database verification link remain available.

- Use Docusaurus heading-ID preprocessing before MDX compilation and resolve citation keys against both canonical public BibTeX inputs. Preserve heading IDs, bibliography keys, anchors and scientific content. Re-run all six affected subtests.
- Move BRS4–FM4–PM9 reference [14] into the contiguous numbered list. Move BRS1–FM4–PM9 references [26]–[32] and [34] into its contiguous numbered list and correct the placement of `PmCuratedReferences`. Preserve all citations, numbers, historical disclosures, anchors and legacy database verification links. Preserve assessments, admissions, hypotheses and SOPs.
- Run the relevant reference and bibliography suites. Verify all 122 previously checked numbered references with no lost or duplicated anchors, inspect both rendered PM9 pages, and compare to the production baseline.
- Commit on a dedicated branch and prepare a PR for review. Record all six failures and resolutions in this EXEC and the Master Task Register. Report test results, affected files and exceptions before merge or deployment. Scientific Principle validation and PM1 meal-protein distribution remain deferred.


### Six failure resolutions

| Subtest in `scripts/pm-reference-cleanup.test.mjs` | Resolution |
|---|---|
| BRS4–FM3–PM6 · Carnitine-mediated fat transport | Applied Docusaurus heading-ID escaping before MDX compilation. Preserved the existing heading ID. |
| BRS4–FM4–PM9 · Mitochondrial biogenesis | Read the companion bibliography through the shared index. Moved [14] to immediately follow [13], keeping both historical disclosures. |
| BRS2–FM1–PM3 · SAMe synthesis | Applied the same Docusaurus heading-ID escaping. Preserved the reaction heading ID. |
| BRS1–FM1–PM1 · Amino-acid availability and prioritisation | Resolved the companion bibliography key through the shared index. PM source unchanged. |
| BRS1–FM4–PM9 · GABA synthesis capacity | Resolved the companion bibliography key and placed the curated component after the contiguous academic list. Preserved [26]–[32], [34] and the separate legacy [33] database anchor. |
| BRS6–FM1–PM2 · Glycaemic variability regulation | Resolved the companion bibliography key through the shared index. PM source unchanged. |

**Validation.** The legacy suite passed 8/8, including all six repairs. The broader reference, citation and bibliography-named suites passed 30/49 against 24/49 on production baseline `fee935707`. The 19 remaining failures reproduce on the baseline. Bibliography validation resolved all 1,088 cited keys. The production-mode build passed. Comparing rendered PM and bibliography HTML against production verified all 122 numbered rows, both citation hops, the two contiguous lists, historical disclosures and legacy provenance anchors. Both edited PMs have byte-identical front matter and the same substantive source lines as baseline.
