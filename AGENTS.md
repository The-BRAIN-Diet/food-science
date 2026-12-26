# Project Structure

## Mandatory new-session orientation

Read the root [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md) at the beginning of every session and after each context compression. Follow its [Master Task Register](project-knowledge/MASTER-TASK-REGISTER.md) link and consult relevant outstanding tasks before proceeding. Also use the existing [orientation checklist](project-knowledge/START-HERE.md), [decisions](project-knowledge/DECISIONS.md), [handoffs](project-knowledge/handoffs/INDEX.md) and [system authority index](system/INDEX.md). Canonical scientific records and authoritative contracts take precedence over summaries and handoffs.

## Task continuity and handover

Persist new owner instructions in the Master Task Register before implementation. Update task status during implementation and at handover, with the current revision, evidence and remaining work. Preserve outstanding instructions until explicitly completed or withdrawn. Read [CURRENT-HANDOFF.md](CURRENT-HANDOFF.md) and verify the Git worktree and sources before resuming. Keep approved decisions, proposals and incomplete work distinct.

## Food evidence and editorial selection

- Preserve the complete verified food–PM inventory and provide shared food-specific Biology Explorer access whenever that inventory exists.
- Apply the existing food-page editorial gate, including the unrounded 10% adult EFSA threshold and the separate evidence route for inputs without a reference value. Show at most six principal rows, then qualifying spillover in Advanced. Group supporting PMs by substance.
- Link to the same counted Advanced matrix from Health Benefits and Explore the Evidence when overflow qualifies. Verify exact evidence destinations in both directions. Keep mechanism-only content out of Nutritional Composition and verify canonical Substance links and imagery.

## External email on the owner's behalf

- Show the owner the full draft before sending any external email on their behalf. Include the recipients, subject, complete message and any attachments. Wait for explicit approval of that draft before sending, even if the owner initially asked you to send the email. If the draft changes after approval, show the revised draft and obtain approval again.
- Include the full website address, https://thebraindiet.org, in BRAIN correspondence.

## Mandatory first step for PM reviews

Read [PM Review — Execution Priorities and Lessons Learned](system/pm-review-execution-priorities.md) before PM-specific review, including any Stage 2A or 2B execution. Apply the authoritative Stage 2A and Stage 2B contracts and their linked governance during execution and final validation.

## Agreed PM schema and template changes

- Follow the approved interface template. Before implementing a departure, show the author the current and proposed behaviour, identify the governing schema or instruction, and explain what readers would see differently. Discuss the template change and obtain explicit approval for that departure first. Approval for a data or feature change covers only the presentation changes explicitly agreed. Repairs that restore the agreed template can proceed under the existing instructions.
- When proposing or implementing a PM schema, template or shared presentation change, explicitly remind the user which authoritative instructions need to change with it.
- Once the change is agreed, update the applicable Stage 2A, Stage 2B, PM schema/template and shared presentation contract in the same work item. Preserve the scientific and historical boundaries of the approval.
- In the completion message, confirm the instruction updates or name any that remain unresolved. Do not leave an agreed schema change documented only in the chat.
- Keep the running localhost preview available during verification builds: build to a separate output directory, then update the preview only after the build passes. Do not regenerate the directory currently being served.

The `docs` directory is split into several key subsections:

## Tagging

- Don't _ever_ create lists of say foods, substances or targets. Instead, tag the group of them and add the tag to `tags.yml` and use the `<DocList />` react component. For example, for a list of vegan foods, do this:

```
<DocList tag="Vegan" filter="foods" />  // you can omit folder attribute if you want a list of everything tagged "Vegan".
```

- Each substance, food, target etc. should have its own tag. e.g Pork.md should be tagged with Pork.

## Front Matter

Each markdown file should have a list_image entry. Where this is a substance, use the inchi image from `/static/img/inchi`.

## Directory Structure

- `biological-targets`
- `foods`
- `interventions`
- `papers`
- `partners`
- `recipes`
- `substances`
  - `nutrients` (Essential + Classical)
    - `macronutrients` (amino acids, fatty acids, phospholipids)
    - `micronutrients` (vitamins, minerals)
  - `bioactive-compounds` (Non-Essential, Functional)
    - `polyphenols` (flavonoids, secoiridoids, phenolic acids, etc.)
    - `carotenoids`
    - `terpenes`
    - `lipid-based`
    - `alkaloids`
    - `choline-methylation`
  - `microbial-metabolites` (Postbiotic Layer)
    - `scfas`
    - `secondary-plant-conversions`
- `symptoms`
- `therapeutic-areas`
- `training`

**Note:** Do NOT create a `sidebars.ts` file. Docusaurus uses autogenerated sidebars based on the directory structure. The sidebar is automatically generated from the folder hierarchy in the `docs` directory.

**Note:** Use index.md over README.md.

Make sure to add content to the right area: for example, if you're writing about new a food for ADHD, don't add it as a section in the ADHD article. Instead, create a new document in the `foods` folder and tag it with substances it contains and then make sure that those substances are related to the biological targets of ADHD. i.e. Use the tags to create the structure, make sure each document only talks about one thing and that the document is in the right folder.

## Causality

- `Recipes` contain foods, and should be tagged with the food they contain. e.g. `Spaghetti Bolognese` could be tagged with `Parmesan Cheese`.
- `Foods` contain substances, and therefore should be tagged with substances. `Parmesan Cheese` should be tagged with `Calcium`.
- `Substances` can support `Biological Targets` and should be tagged with them. e.g. `Folate (B9)` supports `Methylation`.
- `Biological Targets` are disrupted in certain therapeutic areas. `Methylation` should therefore be tagged with `ADHD`.

## Referencing

Make sure all assertions are backed up by evidence from the paper.txt file in the root directory. Use references if the paper mentions them.

All the references in there are contained in the `static/bibtex/Brain-diet.bib` file. For example, to reference `agarwal_association_2023` from that file in a markdown document, you refer to it like this: `/docs/papers/BRAIN-Diet-References#agarwal_association_2023`. This page is a special react component that expands all references.

## Formatting

- Don't include less-than symbols, escape these to &lt; otherwise it breaks the docusaurus markdown parser.

## Mandatory author approval for presentation changes

Follow [system/presentation-change-control.md](system/presentation-change-control.md). Scientific data integration does not authorise public presentation. New substantive blocks require a proposal, representative rendered example, page-type/count scope, updated contract and explicit prior author approval. The presentation build gate is off by owner instruction on 12 November 2026: do not switch it back on, regenerate the baseline, or invent an approval. Both Dietary pathways technical panels are withdrawn across all page types; preserve their data without public projection. This rule supersedes earlier instructions permitting automatic pathway displays.


## Canonical science and generated views

Follow [canonical scientific projections](system/canonical-scientific-projections.md) for all future PM creation, revision, presentation generation and release. One current mission lives in PM frontmatter; projections derive it. Preserve historical assessments and canonical scientific decisions. Public explanatory prose may expand explanation but not conclusions. Run consistency tests and report conflicting source records before publication.

## Food editorial acceptance

Reuse the successful S–U prospective editorial acceptance method and its preserved V–Z execution for every food task, including targeted scientific recovery. Read both canonical food standards and consult the ten approved reference pages. Before drafting, assess the complete food, its preparation-matched composition and realistic serving, applicable adult EFSA comparisons, physiological relevance, practical complementarity, safety and all eight dietary patterns. Apply Fact → Why → Relevance across the page. Record per-food calculations, provenance, all eight pattern decisions and justified omissions. Record scientific, editorial and technical acceptance separately and verify desktop and mobile in the cumulative preview before owner review.

## Prospective biological contributions

Show prospective biological contributions as compact, thin white-bordered rows at the end of the shared substance-first Health Benefits matrix. Use the public label “Prospect”, link the substance to its canonical page and keep detailed studies, doses, limitations and Proposed PM connections there. Proposed remains the scientific governance status. Keep prospects out of verified relationships, wheel, mappings, rankings and established row counts.
