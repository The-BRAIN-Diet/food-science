# Food-page gate activation review

## Exact local source candidate

- Published base commit: `9c122d87ec9579089dcb4462840720d792306a29`.
- Gate-only candidate commit: `c2cd1ba10afa2fc441da304ee52540cb1fe356ac`.
- Candidate tree: `938794f5b3df38f7420150863435076b2af88143`.
- Local retention ref: `refs/brain/candidates/food-page-gate-c2cd1ba10afa2fc441da304ee52540cb1fe356ac`.
- The candidate was assembled over the verified base using an independent index and an allowlist. Its 39 changed files cover the gate, tests, fixtures and review materials. The shared checkout and real index were left intact. No food, scientific, ranked, build-configuration or rendered-source changes were imported.
- Scoped tests on the candidate's gate source and published inputs passed 37/37, including the authentic historical export. Eight shell cases checked the final merge-draft guards. There is no full candidate website artifact, signed release approval, GitHub check run or production digest yet.

## Required merge check

The [inactive workflow](food-page-required-merge-check.yml) covers pull requests to main and merge-group events. The exact event SHA must match the protected approval pointer. The existing verifier then checks the signed candidate and build. A single terminal check, **Food gate / exact merge candidate**, fails if resolution or verification fails, is skipped or is cancelled, or omits its digest. It has read-only GitHub permissions and no Netlify credential.

Before activation, enforce the workflow from a protected source using an organisation ruleset, if available for the organisation. Confirm that a candidate cannot alter the required workflow or replace its status, that the relative reusable verifier resolves from the protected workflow source, and that direct pushes and bypass actors are restricted. If protected workflow enforcement is unavailable, the alternative is a required check restricted to a dedicated trusted GitHub App that reports against the exact merge SHA. An identically named check from mutable candidate code fails the trust requirement.

Provision the trusted verifier and reviewer pins, signed approval artifacts and the signed prior Netlify baseline. The `5563d3e2` reference commit is available locally but was not found in the fetched remote tracking refs. Make that already-approved object available to the verifier through a protected reference and check all eight pins from a clean Actions checkout. Preserve the existing reference revisions.

The source pin above identifies the intended change. A GitHub-generated merge commit may have a different commit ID. Verify its tree against the source pin, use the actual merge candidate SHA in protected configuration, and require a fresh approval if a queue refresh changes the candidate. Keep one candidate in flight while the approval pointer is shared.

## Netlify cutover plan

Read-only preflight confirmed that GitHub main is unprotected and has zero active branch rules. Netlify production `food-science` remains linked to main with builds enabled and published deploy `6b28146f9b053982f9882539`. The unlinked test project has no published deploy.

1. With separate owner authorisation, lock the currently published deploy to pause auto-publishing and stop Git-triggered production builds. Inspect outstanding build queues and the repository integration. Confirm the lock remains effective and that production still serves the same deploy.
2. Inventory build hooks, API tokens, manual deploy and restore access, and any automation that can upload or publish without the required check. Disable obsolete hooks and remove routine production deploy access outside the approved release path. Keep emergency restore access with named operators and audit each use. Stopping builds and locking auto-publishing do not by themselves restrict manual deploy access.
3. Approve an exact-deploy promotion procedure with protected credentials and an owner approval environment. Verify that Netlify supports promotion of the exact approved deploy in the required production context. If a separate production upload is necessary, reverify the final file tree and routing bundle and send those same bytes. Keep production locked until a verified path is demonstrated. The isolated draft workflow has no production promotion step.
4. Record the resulting GitHub ruleset, workflow identity, deploy trigger restrictions, access review and production deploy ID. Verify the effect of controls without attempting an unapproved production deployment.

## Single candidate verification sequence

| Stage | Acceptance evidence |
| --- | --- |
| Source | Reconcile the actual merge tree to the gate-only pin. Confirm all trusted reference objects resolve and the actual candidate has the required check. |
| Build | Build the exact candidate once through existing scientific validation and minification. Package the reviewed 44-rule routing bundle before hashing. Write the candidate tree marker and generate the verified artifact inventory. Reuse the same bytes through subsequent stages. |
| Review and required check | Independently sign the exact candidate and artifact digest. Replay desktop and mobile contracts and require the protected check on the event SHA. Demonstrate rejection of stale approval, missing marker, changed artifact and a skipped verifier without production credentials. |
| Hosted draft | Run the exact-file handoff on the isolated site. Match hosted files and routes with the signed candidate, verify all 88 routing comparisons and six real recipe chains, and confirm the test and live published deploy IDs remain unchanged. The existing 23-file fixture validates the transport. |
| Owner decision | Present the exact candidate SHA/tree, artifact and routing digests, check-run ID, isolated deploy ID, governance results and cutover status. Keep activation and publishing held until owner approval. |

[GitHub merge-queue checks](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) · [Netlify build controls](https://docs.netlify.com/build/configure-builds/stop-or-activate-builds/) · [Netlify deploy controls](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/).

## Required check follow-up for unchanged food outputs

This section supersedes the single-candidate SHA approval pointer described above. The inactive caller takes the event commit from GitHub, checks out that exact commit, and resolves a protected artifact run by Git tree. The check still reports on the event SHA. A refreshed SHA with an identical tree can use the same protected run. A changed tree has no approval by default.

The protected run catalog uses `FOOD_ACCEPTANCE_BUILD_RUNS`, keyed by 40-character tree ID with entries such as `{"runId":"12345","mode":"fresh"}` or `{"runId":"12346","mode":"reuse"}`. Fresh mode preserves the revision 6 checks. Reuse mode needs an independently signed production food approval and its exact artifact from `FOOD_ACCEPTANCE_REVIEW_BASELINE_RUN_ID`. A separate protected builder key signs `build.json` in the candidate run under purpose `food-review-reuse-build` with the exact tree, exact build digest, baseline revision and digest, and a passing governance result. The builder is responsible for emitting that result only after the existing release governance checks. Both gate commands recheck the full artifact and keep the existing production roster, source checks and browser replay.

The first reuse scope is deliberately conservative. Recipe or therapeutic-area Markdown and the root README can qualify. Food inputs, scientific sources, shared code, food routes, effective redirects, food HTML, site JavaScript, styles and other assets must be unchanged. Only recipe or therapeutic-area HTML and the mandatory tree marker may differ between the artifacts. A mixed recipe and food change, a PM or substance change, a routing or shared asset change, or an unmodelled dependency falls back to fresh food approval. In particular, a recipe edit that changes Docusaurus shared bundles can require fresh review even when the visible food prose appears the same. This initial comparison provides whole-bundle reuse or existing fresh verification. It does not introduce per-food partial approvals or claim a reusable baseline before the first full approval exists.

The first hosted run still needs the required workflow configured from protected code, a protected issuer for the build receipt, access to the signed prior and independently reviewed baseline artifacts and unchanged source pins, and proof that the actual signed candidate passes on GitHub. Netlify cutover stays on hold.

### Link integrity on the reuse path

When recipe or therapeutic-area HTML changes, the verifier inspects links in the unchanged food HTML against the two verified file trees. A direct changed destination must resolve to the same static page in both artifacts. A fragment must identify one anchor in each version. Deleted pages, missing or ambiguous anchors, moved destinations, overlapping hosting redirects and linked HTML aliases that prevent direct verification force the existing fresh-review path. The check reads HTML from the digest-bound artifacts and does not change approvals or routes.

The signed-receipt regression re-signs each changed test artifact before invoking reuse. Deleted recipe HTML, a removed anchor and a meta-refresh replacement still fail, while revised recipe text with the original anchor passes. Both production-mode commands continue to verify and replay the candidate artifact.
