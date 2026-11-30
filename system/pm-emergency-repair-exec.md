# PM Emergency Repair EXEC

The [complete P01–P16 and recurring PM errors](pm-review-execution-priorities.md) govern PM review. This EXEC records the later database citation amendment under P15. See [Master Task Register](../project-knowledge/MASTER-TASK-REGISTER.md) for the original instruction and current status.

## Remove database records from academic reference lists

**Status.** Deployed and verified on 30 November 2026. [PR #259](https://github.com/The-BRAIN-Diet/food-science/pull/259) implemented the repair. [PR #260](https://github.com/The-BRAIN-Diet/food-science/pull/260) refreshed publication hashes after three link-only changes and unblocked the deploy.

Reserve numbered PM References and the master BRAIN Diet bibliography for academic publications. Record database accessions and reaction identifiers through the existing database verification and Evidence & Audit architecture. Keep direct links to the authoritative records where needed in the relevant Scientific Principle or verified mapping.

In BRS1–FM1–PM1, move the provenance for references [30]–[34] to that route and remove their numbered reference rows and database-only bibliography entries. Preserve the verified records for UniProtKB P00439, P07101, P17752 and P20711 and Rhea 20273, together with their available evidence annotations and version or retrieval information. Check all inbound links before removing the bibliography anchors. Keep academic reference numbering and both citation hops intact, and confirm that Evidence & Audit still resolves the database records.

Check other PMs and the master bibliography for the same error during this repair. Preserve SEC assessments and existing admissions.

The 37 removed records are preserved in the [database provenance archive](database-reference-provenance.bib), outside the public bibliography inputs. Affected PMs retain unnumbered direct database links and legacy anchors so existing provenance can still be reached.


## Outstanding PM repair work

No other emergency repair is open in this EXEC. The following items are tracked separately in the [standing PM review instructions](pm-review-execution-priorities.md) and their implementation records.

- **Legacy PM reference test failures.** Six failures were reproduced on the baseline and after the bibliography cleanup. Keep them visible separately from the deployed PM-002 repair.
- **Scientific Principle validator discrepancy.** Deferred by the owner until a genuine qualification requirement calls for resolution.
- **PM1 meal-protein distribution.** Deferred. See the [PM1 Stage 2B report](brs1-fm1-pm1-stage2b-report.md). The owner requested no additional research at this stage.
- **Monitor the next five PM reviews.** Record significant or recurring execution errors and propose the smallest preventive change, preferably through automated checks.
