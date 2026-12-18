# Build scalability and data ownership

## Measured failure

The local minified build exhausted 6 GiB and 8 GiB with a Terser worker. The worker-path failures showed JSON string serialization. In-process Terser still exhausted 8 GiB. Deduplicating two datasets reduced the size of the data module but a full in-process build still exhausted the heap after 465 seconds. The failure occurred during the client build. Server compilation and static generation were still pending in those runs.

The complete prebuild for the corrected Batch C source took 11.23 seconds, with a reported maximum RSS of 270 MB. It validated 67 PMs and 188 immutable SEC snapshots and reproduced 995 approved ranked connections. Generation time is a separate cost from the client minifier's peak allocation.

A targeted Terser test compiled the generated data and verified an exact JSON round trip.

| Measurement | Bounded source strings | Deduplicated data | Difference |
| --- | ---: | ---: | ---: |
| Generated JavaScript before minification | 47.61 MB | 26.82 MB | −20.80 MB |
| Minified JavaScript | 44.06 MB | 24.91 MB | −19.15 MB |
| Terser elapsed time | 5.06 s | 2.79 s | −2.28 s |
| Peak process RSS for the test | 1.68 GB | 1.17 GB | −0.52 GB |

## Data ownership and duplication

Sizes below are decimal MB and describe the same locally generated inputs. Full-build attribution requires measurement of individual asset phases. Byte overlap alone cannot establish the triggering allocation.

| Area | Measured duplication | Canonical owner and resolution |
| --- | --- | --- |
| Food tags and cards | 1,339 tagged entries for 176 documents. Serialized entries total 12.41 MB, versus 1.33 MB for distinct tagged documents. The global ontology repeats 1.13 MB of identical food front matter. | Canonical food front matter. Production data now has a candidate representation that stores each distinct tag document once and resolves ordered tag indexes to those documents. |
| Substance tags and cards | 910 entries for 147 tagged documents. Entries total 1.93 MB versus 0.28 MB of distinct documents. The ontology repeats about 0.12 MB of identical substance front matter. | Canonical substance pages and substance registry. The same tag index deduplication applies. Verified ranking data remains governed separately. |
| BRS and PMs | The ontology carries 3.16 MB from 130 BRS and PM documents. The live global input mapping adds 18.13 MB, while the seven validated prebuild scope modules already total 20.57 MB compact. The re-use experiment checked relationships, sources, substances, pools, coverage, gaps and rendered review projections for all seven scopes and the aggregate view. | Canonical PM records, composition and ontology, projected by the existing scope generator. The local production candidate omits the duplicate live mapping and reuses the validated artifacts. Development keeps the live projection. |
| Recipes | 298 tagged entries for 24 tagged documents, 2.10 MB repeated versus 0.14 MB unique. The ontology repeats about 0.10 MB of identical recipe front matter. Recipe composition resolution currently uses the category index and links to canonical food records. | Canonical ingredients, recipe front matter and existing calculation functions. Tag deduplication applies. Recipe calculations, preparation qualifications and routing stay as before in the heap candidate. |
| Food and recipe evidence components | The current food and recipe presentation components import the whole 20.57 MB mapping-scope set. An equivalent projection indexed by food yields 6.11 MB across 132 foods before further deduplication. | Existing admitted food–PM selector. Keep scientific sources in scope artifacts and generate only the food-specific view needed by the page. A scope-specific PM import and page-specific food modules remain follow-on implementation work. |
| Navigation and search | Generated route, registry and route-chunk files are about 0.24, 0.30 and 0.11 MB respectively. The 567 per-document metadata files carry 4.49 MB of compact front matter. Search output is downstream of static pages. Failed attempts had not reached static generation. | Docusaurus routes and source documents. Retain the route and metadata contracts. The per-document metadata is an appropriate index for future scoped loading. |
| Explorer outputs | PM Explorer and Food Intelligence repeat 8.73 MB of identical compact relationships, observations, PMs and systems. File formatting increases the duplicate payload. The Food Intelligence payload shrinks from 12.14 MB to 0.094 MB in the local reference-based candidate, with identical reconstructed viewer data and all 995 ranked rows. | PM Explorer projection. Food Intelligence stores its own metadata and resolves the matching PM Explorer snapshot. The adapter checks snapshot identity and the rank-equivalence gate uses the same adapter. This is a static output improvement independent of the client minifier. |
| Ranked data and other build artifacts | The ranked snapshot is 4.48 MB compact and is referenced by PM disclosure code. Food Wheel has its own diagram-ready data. The local candidate isolates global data, the ranked snapshot and mapped scopes into individual minifier assets. | Existing ranked publication guard, governed source records and viewer projections. The asset split changes module packaging. It preserves the ranking payload and scientific scope. Cross-client/server byte overlap is pending a successful full build. |

## Invalidation and verification

- The scientific stage owns evidence, admissions, composition, ontology, ranking eligibility and verified scope joins. Its dependency fingerprint includes canonical input data, relevant generation logic, schema/cache version and runtime serialization version. A cached join must match its dependency key and artifact checksum. Scientific and publication validators still run on the current checkout.
- The presentation stage owns scoped food, recipe and pattern projections, serving calculations and editorial selection metadata. It depends on validated scientific content and preparation, serving, significance and projection rules. It must preserve the evidence relationship identifiers and support limits. A presentation change cannot change the approved scientific artifact.
- The website stage owns rendered routes, search, SEO metadata, prose, components and images. Consume scientific and presentation artifacts without re-running identical joins in site plugins. A production release requires a clean reproducible minified build that verifies the canonical checks, generated data, links and public routes.
- Whole-file-ranked source hashes remain provenance diagnostics. Changing prose can legitimately refresh those diagnostics even when the semantic approval snapshot and scientific scope artifact are unchanged. Cache validity must not weaken SEC, dietary-input or ranked publication rules.
- The opt-in scientific join cache has passed tests for editorial reuse, composition invalidation, corrupted artifact recovery and exact matching of a live scope. The three-layer pipeline and end-to-end cold and warm site benchmarks remain incomplete. Keep the existing release path active while the cache and dependency coverage are verified.

## Release status

There has been no production retry. Batch C remains on its own draft PR, with Netlify previews suppressed during the focused independent source recheck.

## Production-equivalent result and residual duplication

The first complete minified production-equivalent build succeeded in 213.70 seconds, including the scientific prebuild, server and static output. Client compilation took 122 seconds, including 69 seconds at asset minification. Server compilation took 46.45 seconds. The compiler reported a peak RSS of 4,889 MiB. The enclosing timing command reported 5,436,620,800 bytes maximum RSS. The full data module shrank to 11.19 MB minified, versus 44.06 MB in the first targeted test. The next local candidate restores the prior 6 GiB production heap and isolates additional repeated modules.

Scanning the emitted JavaScript found 51.73 MB of byte-identical copies among modules of at least 30 KB. The largest repeated payloads were the SEC registry at 1.23 MB per copy, the food strategy roll-up at 0.45 MB, and the public QC module at 0.20 MB. Their highest identical repetition counts were 21, 30 and 30 respectively. The candidate now allocates one shared asset per module rather than emitting these records inside numerous PM and food chunks. This preserves existing import and evidence access while reducing the number of copies Terser processes and Netlify publishes.

Thirty query-controlled or legacy guidance anchor warnings were reported during the successful build. Treat rendering behaviour and the static warnings separately. The Advanced tab target is conditional and should be tested in the hydrated page.

## Incremental prebuild experiment

All four runs used the same opt-in cache implementation and reproduced 995 approved ranked relationships using the existing release checks. The edited introductions, serving and composition used controlled changes in an isolated worktree. None of the synthetic changes were published.

| Prebuild scenario | Join artifacts generated | Join artifact hits | Time | Max RSS |
| --- | ---: | ---: | ---: | ---: |
| Cold | 14 | 15 | 15.22 s | 418 MB |
| Editorial prose | 0 | 29 | 12.59 s | 414 MB |
| Serving presentation | 0 | 29 | 13.57 s | 401 MB |
| Composition | 14 | 15 | 19.08 s | 371 MB |

Each run still executes the scientific and ranking validators and refreshes the normal reports. The reuse experiment isolates scientific join invalidation. It does not show that the full site or every presentation calculation is independently invalidated across deployments. The cache and shared static explorer prototype remain separate from the production repair.

## Local release candidate at the original 6 GiB heap

The minified build at `0f82c33d4dbc3030f4f7cb366111123a0d4f9108` passed in 203.06 seconds. Client compilation took 107 seconds, including 54 seconds of minification. Server compilation took 49 seconds. The client peak was 4,855 MiB and the full process maximum RSS was 5.62 GB. Emitted JavaScript fell from 135.43 MB to 94.34 MB after sharing the SEC, intervention roll-up and public review modules.

The local sitemap contains the same 978 URLs and the distribution has the same 1,177 HTML routes as the preceding local build. Salmon's Advanced evidence target, Blueberries' summary, Beef Liver Pâté nutrition and the BRS1 PM3 food disclosures passed hydrated checks with their canonical URLs intact. The same 30 anchor warnings remain. The Netlify candidate uses minification and the same 6 GiB heap. No production deployment has been retried.

The remaining dependency work includes separating timestamp and whole-file provenance diagnostics from deterministic scientific artifact identity, producing a separately invalidated presentation artifact for serving and Health Benefits selections, and verifying exact clean versus reused builds. Until then, the prototype cache stays opt-in and release builds retain the established validation path.

## Production artifact contract for PR #279

| Layer | Canonical dependencies | Reuse and invalidation |
| --- | --- | --- |
| Scientific | Structured food composition, substance and PM records, scientific body anchors, ontology and admission registries, historical dietary-input baseline and identity reconciliations, ranking policy and approvals, generation code and runtime version | Reuses the verified food–input scope joins and ranked candidate selection when dependency and content hashes match. Checks current SEC, dietary-input and ranked publication rules on every prebuild. Whole-file provenance diagnostics are refreshed independently of the semantic ranking snapshot. |
| Presentation | Scientific composition and mappings used by a view, food serving and selection metadata, the canonical pattern registry, recipe ingredients and quantities, calculation logic and reference values | Reuses independent food-serving and recipe-nutrition artifacts. A food serving edit invalidates the food artifact. A recipe quantity edit invalidates the recipe artifact. Calculated expressions that cannot be read statically use the existing render-time projection. |
| Website | Validated generated inputs, Docusaurus and environment configuration, content, shared components, navigation, search and static assets | A matching output manifest reuses the full minified distribution after file-by-file checksum verification. A change to website inputs recompiles the website. |

The local Netlify plugin restores `.brain-build-cache` before the build and saves it after a successful build through the build-plugin cache API. Each layer checks its own keys and checksums after restoration. Missing files, invalid JSON and checksum mismatches fall back to regeneration. A clean checkout is sufficient to produce every artifact. Treat the cache as disposable. Debug or nonstandard website builds can bypass the full-site cache with `BRAIN_DISABLE_WEBSITE_CACHE=1`.

PR #279 includes the exact compiler changes from PR #278 so the incremental candidate can be tested at the verified 6 GiB heap before #278 is merged. PR #278 itself remains frozen. The incremental implementation adds no scientific admission or ranking changes.

**Current granularity.** PM and substance document bodies are fingerprinted conservatively to protect registered scientific anchors. Some prose-only edits in those documents can therefore invalidate scientific joins. Food-introduction prose is excluded. Production validators, small rollups and provenance exports still run on cache hits, and a website miss still builds the full site. The cache keeps the latest artifact per scope, so alternating branches can trigger safe regeneration. The same full-site page and client bundle inputs remain in use.
### Local production-equivalent benchmark

The 6 GiB Node heap and minification settings matched PR #278. RSS is the maximum reported by the host timing command, in decimal GB. Each run executed the scientific validation chain, including the 67-PM dietary-input check, 188 SEC snapshots and equivalence of 995 approved ranked relationships. The temporary source edits were restored and are absent from the PR.

| Case | Scientific calculations | Presentation regenerated | Website | Time | Max RSS |
| --- | --- | --- | --- | ---: | ---: |
| Clean cache | All | Food and recipe | Rebuilt | 215.62 s | 5.49 GB |
| Unchanged | Reused | Reused with full website | Restored | 12.89 s | 0.32 GB |
| Almonds introduction | Reused | Reused | Rebuilt | 213.59 s | 5.46 GB |
| Almonds serving 28 → 29 g | Reused | Food | Rebuilt | 211.66 s | 5.63 GB |
| Pâté calculation weight 300 → 301 g | Reused | Recipe (see below) | Rebuilt | 211.29 s | 5.48 GB |
| Cucumber energy 15 → 16 kcal per 100 g | All | Recipe | Rebuilt | 210.56 s | 5.50 GB |

The unchanged warm distribution matched the cold distribution by SHA-256 over every output path and file byte. The food and recipe presentation artifacts also matched byte for byte. The introduction retained both presentation checksums. The serving edit changed Almonds' calculated magnesium from 75.6 to 78.3 mg and retained the recipe artifact. The Pâté test changed calculated protein from 10.8695 to 10.9034 g per portion. That timed run also restored the food-serving artifact after the preceding 29 g synthetic scenario. A separate run against the original food-cache artifact confirmed that the recipe-only change reuses it exactly. The composition edit invalidated scientific selection and recipe calculations while leaving the approved rank selection and food-serving projection intact.

Comparison with the heap candidate retained the same 1,177 HTML routes, 978 sitemap URLs, ranked selections and holds. All seven scientific scope outputs matched except for the deliberately normalised source revision field. Hydrated samples checked Salmon's Advanced evidence target, the Blueberries summary, Beef Liver Pâté nutrition and the BRS1 PM3 food-source disclosure. Minification passed and the same 30 historical anchor warnings remain.

Targeted local tests covered invalidation by the two governance files and moved scientific body anchors, recovery from missing or damaged artifacts, ranked viewer equivalence and fail-closed production baseline checks. The optional SEC integration test still fails to import the existing pmStudyReferences module, and the optional recipe suite still has four failing assertions on both this PR and the unchanged #278 input. The production SEC and ranked publication gates pass.

The website cache occupied about 306 MiB locally. A miss still requires full webpack compilation, which dominates the edited build timings. Netlify cache reuse between two remote builds is outside this single-preview acceptance run.
