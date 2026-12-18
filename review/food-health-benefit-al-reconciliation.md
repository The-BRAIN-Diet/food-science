# A–L shared-checkout reconciliation

Compared the 92 integrated A–L food pages with the reviewed source baseline at `90d4dbd1`, the unchanged accepted-principal ledger, and the active governed input projections. Kept all 17 promotions from the accepted 10% audit.

## Reconciled findings

| Finding | Count | Resolution |
| --- | ---: | --- |
| Missing accepted principal rows | 5 | Restored the approved integrated presentations for Edamame, Egg Yolks, Eggs and Flax Seeds. |
| Disposition-reason differences caused by old presentation | 34 | Recovered the serving basis, reference framing and principal relationships from the approved pages. All 34 now agree with the existing ledger reasons. |
| Stale ledger IDs | 25 | Removed obsolete ledger pointers only: 18 composition-only phosphatidylcholine placeholders, two L-carnitine placeholders, three creatine placeholders and two glucose exposure pointers. |
| Missing dispositions | 45 | Recorded 36 existing phosphatidylcholine PM links, two existing carnitine PM links, three existing creatine PM links and four existing vitamin B3 form links. All retain non-principal editorial placement. |
| **Total** | **109** | **Zero findings remain in the scoped Health Benefits validator.** |

The 70 remaining after restoring the four pages are the 25 stale IDs and 45 missing dispositions. The two glucose links referred to a defined experimental stimulus that the canonical PM excludes from dietary food projection. Removing those ledger pointers leaves the experimental finding intact. Phosphatidylcholine, carnitine and B3 form relationships use the existing qualified projection and evidence scope. The creatine PM links are covered by existing provision summaries; this does not promote or approve any ranked source.

| Restored page | Accepted row |
| --- | --- |
| Edamame | Folate, BRS2–FM1–PM1 |
| Egg yolks | Choline, BRS1–FM2–PM6 |
| Eggs | Choline, BRS1–FM2–PM6, and selenium, BRS3–FM2–PM4 |
| Flax seeds | Magnesium, BRS1–FM1–PM3 |

Edamame keeps the reviewed 80 g frozen ingredient basis for its principal folate calculation and the separate prepared 78 g composition context. Restored citations use the same underlying sources. Eggs now displays the existing cooked amino-acid profile under Key Nutritional Highlights. No composition observations were changed.

## Scoped verification

- Health Benefits omission validator passed across all 92 A–L pages.
- Scoped canonical checks passed for all four restored pages.
- All existing principal and study rows retained, all five missing accepted rows restored, and the six-row maximum upheld.
- Dietary-input governance passed for 67 PMs. SEC governance passed for 188 snapshots against `origin/main`.
- Ranked semantic tests passed, 5 of 5. All 995 ranked connections remain in the byte-identical ranking artifact. All seven input mapping artifacts and the accepted-principal baseline also match their pre-change hashes. No hold or publication pin was edited.
- No push or full build.
