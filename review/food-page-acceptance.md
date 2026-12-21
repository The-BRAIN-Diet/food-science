# Food-page acceptance gate — independent review candidate

Publication and further migrations are suspended. The current production revision is `9c122d87`. This candidate changes validation tooling only. The existing scoped validations and governance remain in place.

## Reproduce

Run `node --test scripts/food-page-acceptance.test.mjs` and `node scripts/accept-food-pages.mjs` from the repository root. The latter emits one JSON report and exits nonzero on any failed page. Use a candidate reconciled with production. The shared development checkout is behind that revision and contains unrelated work.

The structural reference suite records eight approved revision and blob pairs. `cfda9a28` supplies the frozen A–L cases and `5563d3e2` supplies the later reviewed editorial references. The pre-M–O production parent separately supplies the historical composition, mapped input, pattern and evidence inventory. The current authoring ledger alone cannot make a missing baseline relationship or pattern disappear.

Run `node scripts/probe-food-page-acceptance.mjs BASE_URL SLUGS_JSON OUTPUT_DIR` with Playwright available. Each input record contains a slug and independently expected landmark IDs in `requiredAnchors`. A bare slug is an observation only. The probe visits both widths, clicks hero destinations, opens the evidence control, checks local and PM destinations and captures the resulting page. An independent reviewer must also inspect the visual result and evaluate scientific content. A screenshot or passing source check alone is insufficient.

## Gate review

| Gate | Candidate enforcement and open work |
| --- | --- |
| FP-01 | Uses shared canonical validation, pinned reference components and historical integrated-page inventory. Confirm reference-specific section order in the functional suite. |
| FP-02 | Preserves known preparation-specific baseline values and requires independently reviewed source reconciliation. It cannot infer an unrecorded nutrient or measure the authority of a source. |
| FP-03 | Requires eight separate evidence-backed decisions, checks existing displayed patterns and rejects a repeated stock justification. Independent source-first screening and overlap review are required. |
| FP-04 | Diffs the verified admitted relationship set against the independent historical set. |
| FP-05 | Requires individual current relationship dispositions. Scoped studies and composition candidates also use the existing selection validator. |
| FP-06 | Applies the existing serving-based gate and checks accepted principal rows against the pinned baseline. |
| FP-07 | Flags missing evidence components against the inventory. The browser check tests the actual evidence landmark and disclosures. |
| FP-08 | Uses existing serving and provenance checks, compares source identity and flags missing serving evidence. |
| FP-09 | Uses existing citation validation with local anchor checking. The browser probe checks observed evidence destinations. |
| FP-10 | Flags removed or changed historical supplementary observations and substance records. Independent comparison is still required for prose and reference meaning. |
| FP-11 | Flags ambiguous duplicate raw/cooked keys in the existing oyster example. Independently validate the repaired panels and the general cross-preparation identity rule. |
| FP-12 | Requires independent desktop and mobile acceptance bound to the reviewed candidate fingerprint. The probe delivers functional observations and captures. |

The independent review pointer is deliberately empty at this stage. Source decisions and rendered acceptance must refer to the exact candidate and remain independently reviewed. A narrow exception needs the exact diagnostic, basis, reason and approval reference. The candidate CI job is local, with no change to remote required checks or deployment. Publication remains suspended while the gate is being reviewed.

## Initial release diagnostics

The retirement-aware scope includes all integrated foods, the historically integrated inventory and the missed legacy mushroom. The first run evaluated 117 pages. This was a tool validation run, not retrospective acceptance of A–L.

- White/Button Mushroom is still legacy. Milk and Oysters have verified input relationships but no evidence component.
- Oysters list raw Eastern panel values and separate cooked Pacific values under the same EPA and DHA nutrient keys without independent panel metadata. No value was moved between preparations.
- Oyster Mushroom has no Explore the Evidence control. The current verified PM mapping alone does not settle whether a scoped study or existing scientific record warrants one.
- Olive Oil uses USDA FDC 2055340 labelled general olive oil. Extra Virgin Olive Oil and Early Harvest Olive Oil use USDA FDC 171413 labelled olive oil for salad or cooking. Their grade-specific phenolic claims need separate analytical provenance. Generic oil composition cannot establish grade-specific phenolic provision. The claim-level, eight-pattern and PM reconciliation follow independent gate review.

**Independent gate verdict: FAIL for mandatory enforcement.** Mr Nosey identified the incomplete route roster and unchecked reference pins, self-attestable review and render records, insufficient cross-preparation identity checks, presence-only browser assertions, and missing protected merge/publication enforcement. Add end-to-end negative tests and passing cases for scoped omissions, corrected evidence, equivalent units and approved retirements before resubmitting. The Blueberries diagnostic control passed both viewports after the probe was corrected to open visible nested disclosures. Keep M–O repair, the retrospective A–L audit, migrations and publication on hold.

## Revision 2 — for independent sign-off

The release entry point now validates the eight reference revision/blob pairs directly from Git. It inventories all current and historical canonical route filenames, including legacy sources, and requires a separately approved disposition for each. Active roster, source decisions and browser contracts must agree exactly. Diagnostic mode is always non-passing. Selection decisions are checked against actual selected rows and the existing candidate scanner, with verified relationship content and scoped study identities checked against the independent inventory.

Release mode requires a clean committed tree and a detached Ed25519 signature from a key configured outside the candidate. The reviewer signs the exact Git tree, roster, scientific dispositions, exact-file hashes, browser contracts and SHA-256 manifest for the probe report and captures. The policy is part of the tree. Diagnostic runs do not accept local author assertions as independent approval. Exceptions name the food, exact finding, reason and source in the signed record. Review artifacts and the signing key stay outside the source tree.

The browser command requires a nonempty external contract and a candidate build marker served by the origin. At both widths it compares the expected section order and visible hero links, exercises disclosure controls, resolves exact local and PM destinations in the browser, and can assert required visible labels and values. The release checker requires contract-aligned results for both widths and checks report and PNG digests. The build marker is an identity check, and the protected reviewer must obtain the origin and artifacts from a trusted exact-candidate build. A marker on its own does not authenticate a build.

Separate source-qualified panel identities now include material, preparation, edible basis, record, units and quantitative observations. The primary panel and supplementary values are checked against source fields. A serving references the same panel and material identity. A valid panel may have no defensible serving or Health Benefits row. Review must still resolve equivalence across source vocabularies and confirm the exact preparation and units are represented in browser contracts.

The reusable CI workflow tests the actual release CLI and browser CLI, then consumes a signed independent approval artifact. It is local and inactive. A trusted release caller must make this check required for merge and for Netlify publication, configure the reviewer public key independently, and make the locally reviewed reference Git objects available to CI. No real approval key or production approval bundle has been configured. No claim is made that remote branch or Netlify protections are active. The correct result before those dependencies are in place is a closed release gate.

End-to-end fixtures use a disposable Git clone with the released baseline and a disposable approval key. Chromium runs against a local test server with responsive and deliberately broken navigation. No production build or food-page rewrite was used.

## Revision 3 — independent re-review

| Revision 2 finding | Revision 3 change |
| --- | --- |
| Candidate-controlled scope and pins | Verifier reads its protected policy, requires all eight reference pins, resolves objects from its own Git repository and requires the candidate policy to match. Signed active, excluded, retired and redirect dispositions are checked against the HTML artifact route inventory. Current claim blocks, reference records, studies and patterns are matched against signed source inventories. Removed historical prose/reference blocks require exact signed dispositions. |
| Evidence and serving decisions can disappear | Historical evidence has a specific content identity. Removal requires the matching digest and a reviewed basis. Unselected threshold, amino-acid and serving-gap candidates need explicit reasons tied to their scanner result. |
| Preparation identity could drift | Primary and supplementary observation checks include source identity, material, preparation, edible basis and units. The signed serving is compared against the actual parsed calculation inputs and the specific portion record. The reviewed browser contract requires scoped quantitative checks. |
| Browser could overlook omissions | The verifier derives required landmarks and navigation from the signed source decisions. The Chromium probe checks the complete visible evidence link set, final routes and anchors, section order, and scoped row content at both widths. Artifact mode serves the inspected build directory and requires its digest to match before Chromium starts. |
| Candidate-owned verifier and unchecked publication payload | The reusable CI workflow checks out the separately configured protected verifier, installs dependencies there with scripts disabled, treats the candidate checkout as input, and checks the signed build digest against the exact artifact directory. It emits the verified digest for a protected caller to require before transferring that exact artifact. |

The full signed fixture passed the real release command on an isolated checkout of the released source baseline. It used the real Algal Oil source and eight protected reference objects, an independently signed fixture roster and review package, and actual desktop and mobile Chromium results against a small static HTML artifact. The fixture artifact is purpose-built for release-path testing. It is not a Docusaurus site build, a scientific acceptance of the catalogue, or a deploy.

The test suite also rejected a retired declaration for a served route, empty signed claim and reference sets, post-approval artifact mutation, a missing mobile control, a visible unlisted evidence link, a link redirected to another PM, wrong preparation and absent measurement provenance. Passing controls cover equivalent units, separately identified preparations without an invented serving, retirement without replacement and optional Health Benefits legitimately absent.

Activation remains pending independent review. The workflow still needs a protected caller, authoritative reference Git objects available in its checkout, a production reviewer key and signed approval, and a deployment handoff that verifies the emitted digest against the exact files uploaded to Netlify. No activation, retrospective audit, food edits, migration or publication has been performed.

## Revision 4 — independent re-review

| Revision 3 finding | Revision 4 response |
| --- | --- |
| Partial builds and candidate pattern IDs | Production mode requires a protected digest and revision of the last published artifact, a matching signed prior route roster, and scoped decisions for removed routes. Effective inventory incorporates checked food redirects from Netlify configuration and artifact rules, and fails closed on food-affecting wildcard or unsupported rewrite rules. The eight allowed Blueprint IDs are fixed in the protected verifier. Fixture approval is a separate scope. |
| Empty evidence and disappearing candidates | The verifier distinguishes authored study/selection content from component presence, checks changed historical evidence against a specific decision, and reconciles unselected candidates with dispositions anchored in the protected historical register. Historical inventory mismatches cannot use the generic FP-10 waiver. |
| Preparation and serving identity | Quantitative calculations identify the source record, material, basis and panel, with primary mass-unit equivalence and exact supplementary preparation matching. A non-primary lookup that could resolve more than one source row fails. The Docusaurus fixture renders the two distinct oyster preparations and computes EPA for an explicitly cooked 85 g portion. |
| Empty reviewed sections and ineffective links | The browser probe checks visible row-specific content, requires substantive visible bodies in designated sections, clicks numbered citations outside the evidence panel and verifies the hash after hero and citation clicks. The artifact server handles both flat HTML and directory index output. |
| Evidence disconnected from the release payload | URL-mode reports are diagnostic. The protected workflow downloads the exact candidate and published baseline artifacts and calls the trusted replay entry point against the candidate artifact bytes. The replay verifies the signed digest before opening the browser and rechecks it afterwards. The source verifier then emits the verified build digest for the inactive deployment caller. |

The dedicated fixture builds two food routes and a mechanism route with the installed Docusaurus production build command. It runs the exact protected replay entry point locally with a fixture-only signer and real desktop/mobile Chromium. Source validation retains its separate signed CLI test. The catalogue and live hosting configuration were not exercised. Hosted GitHub Actions was not run and no deployment path was activated. Production activation still needs the protected caller, actual previous artifact and trust configuration, mandatory merge and deployment checks, and comparison of the emitted digest to the final upload bytes. Hosted rules outside the reviewed Netlify configuration and artifact must be covered by that handoff.

## Revision 5 — catalogue integration and independent re-review

| Revision 4 finding | Revision 5 response |
| --- | --- |
| Utilities and effective redirects | A protected, retained utility can survive the prior-route comparison without a retirement. Food-affecting conditional rules fail closed, and a non-forced redirect colliding with an existing build file is rejected. Exact unconditional forced redirects retain the existing target checks. |
| Evidence inventories and decisions | Reviewed studies must name their actual rendered row and the numbered or PM destinations extracted from authored rows. Selected relationships require individually bound evidence checks. Removed or reclassified historical scanner records still need exact decisions. The generic FP-06 waiver is removed. |
| Preparation and portion identity | The trusted MDX parser accepts static equality conjunctions for supplementary material records. The same resolver feeds selection and the release inventory, rejects remaining ambiguity and verifies the precise USDA portion record. The test source contains the same protein key under raw and cooked records. Unit normalization remains available for source comparisons. |
| Browser contract completeness | The source gate reconciles authored numbered citation occurrences, explicit claim/pattern/study/reference bindings and scoped row destinations with the browser contract. Reused rendered slots are rejected. The browser checks the expected row and actual visible links and accepts meaningful text regardless of paragraph/list/table markup. |
| Same artifact through production-mode commands | The integration builds two fixture docs with pinned catalogue components, uses a complete signed approval in production mode, and invokes both protected commands without the fixture flag. Both must return the same artifact digest and the source command must pass both routes. The separate built-pattern-removal test remains. |

The catalogue fixture imports the real FoodOverview, FoodKeyNutritionalHighlights, NutritionalGuidanceAndSafety, FoodNutrition, NutritionTable, FoodSubstancesFromTable and BiologicalContributions components from the released revision. It uses the actual serving parser and projection. The mussel fixture binds the cooked FDC 174217 three-ounce portion (85 g, household record 93960) rather than the raw FDC 174216 record. The browser checks 20.2 g protein per cooked serving and verifies the exact disclosure and numbered source links. These are isolated fixture documents, not modifications to canonical foods or scientific decisions.

Reproduce with `bash scripts/fixtures/food-acceptance-catalogue/setup.sh /path/to/empty/workspace`, and set `FOOD_ACCEPTANCE_CATALOGUE_ROOT` to its `site` and `FOOD_ACCEPTANCE_CATALOGUE_BUILD` to its `build` before running `node --test scripts/food-page-release-v5.test.mjs` with the Playwright module configured. Test signing uses a disposable key and the prior-published fixture baseline simulates the protected inputs. The actual hosted verifier caller, operational reviewer key, published-baseline artifact, and Netlify upload enforcement remain inactive and require separate authorisation.

## Revision 5 — paired production-mode verification

| Revision 4 finding | Revision 5 response |
| --- | --- |
| Retained utilities and redirect precedence | A retained approved utility no longer requires retirement. The food redirect interpreter checks force and rejects conditional, unsupported and ambiguous file-precedence cases. The final hosting configuration remains an activation input. |
| Evidence and candidate coverage | Every reviewed study identifies its actual row and authored numbered or PM destinations. Every selected relationship needs its own row or a specifically reasoned signed non-display decision. Protected historical candidate IDs still reconcile one by one. The general missing-disposition waiver for FP-06 is removed. |
| Record-specific catalogue calculation | The shared MDX serving parser now recognises static exact-equality conjunctions in the supplementary lookup. The catalogue calculation and the release validator share the resolver, match the full authored record selector and reject remaining ambiguity. The fixture uses USDA FDC 174217 household record 93960, the separate raw 174216 record, and the real catalogue projection. An authored 85 g cooked portion derives 20.2 g protein. |
| Functional record coverage | Signed published claim bindings, pattern, study, reference and numbered in-page citation associations are reconciled individually. Distinct records cannot reuse the same browser target. Browser checks use scoped rendered content and scoped visible links without requiring one particular HTML element type. |
| Positive production-mode test | One isolated build imports the actual pinned catalogue page, evidence, nutrition and substance components. Both workflow commands run without a fixture flag on the same signed candidate and must return the same artifact digest. The protected previous artifact and review key are temporary test inputs. The earlier real built-pattern-removal regression remains. |

Reproduce the catalogue site with `bash scripts/fixtures/food-acceptance-catalogue/setup.sh /path/to/empty/workspace`. Use the resulting `site` and `build` as `FOOD_ACCEPTANCE_CATALOGUE_ROOT` and `FOOD_ACCEPTANCE_CATALOGUE_BUILD` and run `node --test scripts/food-page-release-v5.test.mjs` with the Chromium runtime configured. The test logs both gate verdicts and the shared tree and artifact identifiers. It also checks both preparation swaps and a missing signed citation binding.

The signed proof exercises production code paths locally with the actual catalogue renderer and an isolated two-route baseline. It does not configure the hosted caller, real reviewer trust, or Netlify publication. All operational activation and food work remain held.

## Revision 6 — quantity, rendered identity and imported study coverage

- Quantity bindings name the intended panel or serving record, unit, decimal precision and displayed suffix. The source verifier checks the unrounded calculation against that record. Chromium compares the formatted amount and unit in the intended cell. The changed artifact test replaces 20.2 g with 120.2 g.
- Chromium resolves selectors to distinct rendered records. Numbered citations are inventoried as authored links with block and occurrence identity, then checked as distinct clickable anchors. Reused row selectors, a moved citation and an omitted signed citation are rejection cases.
- Statically declared imported study rows carry the same destination checks as inline studies. The signed two-food fixture selects a verified EPA relationship seeded from the existing BRS3 mapping for the isolated fixture food. It also renders an imported study row with a numbered citation and a linked reference. Artifact regressions remove or redirect each row or its destination independently. The 85 g cooked protein calculation uses the real catalogue serving projection.

Run the fixture setup from the previous section with a fresh workspace. Set `FOOD_ACCEPTANCE_CATALOGUE_V6_ROOT` to its `site`, `FOOD_ACCEPTANCE_CATALOGUE_V6_BUILD` to its `build`, and `FOOD_ACCEPTANCE_PLAYWRIGHT` to the Playwright module. Run `node --test scripts/food-page-release-v6.test.mjs`. Both protected commands use production mode on the signed local fixture. No catalogue records are modified by the fixture. Hosted activation, food work and publication are held.

## Revision 6 independent source sign-off

Mr Nosey returned **PASS, review closed** for the three agreed criteria. The local positive run verified tree `0508ddf2d2282da4fb2b0a329c18eaa1c0f3c162` and artifact digest `abdc04bf1a85c422aea99bc3721b435a91a43f62765073910b4a868e5032cb92` in both protected commands. The reviewer accepted the exact-quantity, distinct-target and citation, and selected-relationship and imported-study rejections, plus the 41/41 regression run. Review covered source and supplied logs. [Independent verdict](https://chatgpt.com/dots/efd0bc75aad84197628f58dcf3fefd577bc0f714730a6ccb54c7d23e44cbdf28~6b1d3e018d0c8197b2b5f5df53d2c999).

## Hosted activation checklist

Activation requires separate owner authorisation. This check made no workflow, settings, food or publication changes.

| Check | Evidence now | Required before activation |
| --- | --- | --- |
| Protected workflow | The local callable verifies the pinned verifier SHA, replays the downloaded candidate and emits its digest. GitHub lists no workflows for the repository and main has no workflow files. The public branch rules endpoint returns an empty list. Classic protection is unverified because its endpoint requires authentication. | Confirm the protected caller, immutable verifier and workflow references, reviewer public key, and availability of all reference Git objects. Confirm the check is mandatory for merge and publication and that production inputs can only be updated by authorised operators. |
| Prior production artifact | Netlify marks deploy `6b28146f9b053982f9882539` as published from `9c122d87ec9579089dcb4462840720d792306a29`. | Obtain the exact publish inputs with provenance from that deploy. Compute the verifier digest and route roster, reconcile the signed prior roster, and bind the approved artifact run, revision and digest in protected configuration. Treat a Netlify export as evidence of deployed files and reconcile any stripped, processed or generated files to the original upload. |
| Effective Netlify rules | The revision contains 44 TOML redirects and Netlify reports 44 processed without error. Both Lupin Beans URL variants returned 301 to Lupins, with destination 200 on the custom domain and immutable deploy URL. Auto publishing from main is on. | Compare the effective ordered rules, artifact-level rules, host and context conditions, edge handlers and any platform overrides. At activation, require every production path to depend on the verified handoff, including Git-triggered publishing, hooks and manual deploy or rollback permissions. |
| Final upload digest | Recomputed the fixture digest from the saved directory and matched the two command results. The hosted candidate and its final upload payload do not yet exist. | Recompute the verifier's file-tree digest from the final extracted publish directory immediately before passing those exact bytes to Netlify. Match it to the protected workflow output, pin deploy configuration separately, and record the commit, tree, digest, artifact/run ID and resulting deploy ID. Fail closed on any mismatch or missing input. |

[Published deploy](https://app.netlify.com/projects/food-science/deploys/6b28146f9b053982f9882539) · [Netlify rule order](https://docs.netlify.com/manage/routing/redirects/overview/) · [Netlify artifact export](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).

Netlify was still preparing the existing deploy export at the close of this check. The prior artifact digest and complete route roster remain unverified.

## Signed historical production provenance

The detached provenance record identifies the untouched Netlify export of deploy `6b28146f9b053982f9882539` at revision `9c122d87ec9579089dcb4462840720d792306a29`. The one-time local Ed25519 signing key was generated in memory. The verifier pins its public key. This is a local attestation of the observed export, whose hosted trust still requires independent review and separate activation approval.

The record binds the archive checksum, extracted file-tree digest, 3,049 files, exact Git tree, committed Netlify configuration digest, 187 food route identities and ten redirect destinations. The 187 include 176 sitemap paths and the food index. The checked-in forced Lupin Beans redirects agree with the archived destination. A Netlify export represents the deployed files. Equivalence with the original upload was not established.

Only the previous-production check for the exact full historical revision can use this record. It verifies the signature, Git tree, committed Netlify rules, exported bytes and effective route roster. Both gate commands still require the protected previous digest and the independent review's matching prior roster. Every candidate and every other prior revision still goes through the build marker check. No file was added to the archive.

Reproduce with `FOOD_HISTORICAL_NETLIFY_ZIP=/path/to/original.zip node --test scripts/food-prior-production-provenance.test.mjs`. Activation, food repairs, auditing, migrations and publishing remain on hold.

### Foods Index retained utility

The route checker reuses the food validator's utility exclusions for the Foods Index and Shopping List. The actual signed Netlify export and a disposable marked candidate with the same 187 food routes passed the production roster check. The roster has 175 active food routes, ten redirects, two retained utilities and zero retirements. The 176 sitemap paths include the Shopping List. The gate rejects classifying the Index as an active food, losing its built route, or substituting a redirect for it. Candidate marker requirements and the signed prior artifact are unchanged.

## Inactive hosted caller and exact-file handoff

The [caller draft](food-page-acceptance-hosted-caller.yml) lives outside GitHub's workflows directory. It requires a protected main ref, validates the candidate and approval run identifiers, and calls the reviewed verifier before the optional draft job. The upload defaults off. The draft job requires a separately configured GitHub environment and uses a draft-only Netlify API request. It checks out the trusted caller revision for its executable code, re-downloads the approved artifact, and runs no candidate source or build command.

The handoff checks the verifier's output against the downloaded tree and against the extracted ZIP contents. It pins the packaged _redirects file separately using an environment-protected digest. The same ZIP bytes go to the upload function, with a receipt recording the verified file-tree SHA-256, ZIP SHA-256 and returned draft deploy ID. Local tests use an in-memory upload substitute. They verify zero calls on a file-tree or routing digest mismatch and verify the submitted archive on the passing path.

The [routing observations](food-page-acceptance-hosted-routing.json) cover each of the 44 checked-in rules on the canonical and immutable deploy hosts. All expected HTTP statuses matched. Seventy-six of 88 responses matched status and expected destination exactly. The six legacy recipe wildcard rules for slash-ending paths each produced a double trailing slash on both hosts. This is recorded as observed behaviour. Wildcard probes use representative paths, and overlapping rules can produce the same response. The archived export has no _redirects or _headers file. An independently reviewed routing bundle must be packaged before candidate verification and the resulting draft must be checked for route parity. This review changed no published rules.

Hosted activation remains blocked on protecting the caller and verifier, configuring the reviewer and baseline inputs, attaching an enforceable required check to the PR or merge commit, and reviewing the deployment environment and all production publish permissions. A manually dispatched caller is not an enforced merge check. A draft parity test and separately authorised promotion of the exact verified deploy are also pending. Git-triggered automatic publishing is still on. No production publish step is provided by this draft.

### Documented draft API and real-path baseline

The inactive uploader now sends Netlify's documented file digest JSON with `draft: true` in the request body and sends the requested verified bytes with the upload endpoint. It requires a named isolated project, checks its metadata before writing, and checks that the ready draft is unpublished and the published deploy ID is unchanged. The production digest and routing digest checks happen before the upload callback. The scoped local suite passed 16/16 with a mocked API, including rejection of a project mismatch and a changed published deploy ID.

One real recipe was tested for each of the six legacy wildcard categories on both baseline hosts. All 12 checks observed a first-hop 301 with a double slash and reached the corresponding canonical recipe with 200 after two hops.

The connected Netlify team showed only the production project and the execution environment had no Netlify API credential. No hosted draft was submitted. Hosted artifact equality, draft routing parity and published deploy ID invariance remain pending an isolated project and a securely supplied credential scoped to that project.
