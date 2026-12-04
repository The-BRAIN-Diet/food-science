# Food Page Schema (Canonical)

## Level 3 — Food-page template and implementation

Read and apply the [project mission](INDEX.md#level-1--mission-and-objectives) and [research and editorial methodology](INDEX.md#level-2--research-and-editorial-methodology) before undertaking food-page work. Follow the five sections below for routine authoring. Consult technical safeguards as applicable.

### 1. Purpose and audience

Explain what is nutritionally distinctive about the food, its relevance to biological regulation and its place within a BRAIN-aligned dietary pattern.

Food pages are public-facing by default, with pathways to [advanced nutritional understanding and scientific examination](INDEX.md#audience-and-progressive-scientific-disclosure).

Recipe usefulness is sufficient on its own to justify a food’s inclusion. Do not manufacture biological importance.

<a id="food-page-research-methodology"></a>

### 2. Research methodology

**Framework-led research.** Start with canonical composition, verified relationships, Dietary Requirements, Findings, SOPs and existing scientific assessments. Prioritise strong evidence and meaningful, distinct contributions.

**Wider food-specific research.** Conduct focused discovery on distinctive characteristics the framework does not adequately explain, such as chemical forms, food matrices, bioavailability, complementarity, preparation or relevant human studies.

Use **80:20 as an editorial guideline**, with 20% an indicative upper allocation for wider insights. The indicative balance applies to the selection of distinct scientific insights and does not require numerical measurement or enforcement. Include wider insights where they materially improve nutritional understanding. Stop when sufficient understanding has been established or material uncertainty is clear. Route potential new canonical scientific relationships separately through existing governance.

**Scientific coverage and ontology completeness.** Where framework-led research returns limited biological coverage or fails to explain a food's distinctive nutritional characteristics, broaden the food-specific research beyond the indicative 80:20 allocation.

Check the food's defining nutritional constituents against the existing substance ontology, including relevant substance families, precursors and transformation products. Identify material gaps in representation or biological relationships without undertaking exhaustive constituent research.

Distinguish missing ontology coverage from insufficient scientific evidence. Route identified gaps through existing scientific governance without delaying proportionate food-level editorial research.

Limited coverage, including contributions confined to a single BRS, should trigger consideration of wider research rather than automatically imply a scientific deficiency.

### 3. Editorial synthesis

Lead with the strongest distinctive and scientifically supported brain-relevant nutritional insights. For nutrient-rich foods, explain complementary biological contributions. Explain unfamiliar terms in context and avoid generic claims, nutrient inventories and unnecessary repetition.

Distinguish dietary provision, biological function, demonstrated food-level effects and dietary-pattern evidence. Use the Overview to synthesise defining characteristics, with each substantive detail having one primary home elsewhere on the page.

<a id="body-section-order-canonical"></a>
<a id="integrated-food-page-rollout"></a>

### 4. Canonical template

Use the existing integrated food-page template, shared components and CSS.

| Section | Editorial responsibility |
|---|---|
| Overview | Distinctive nutritional identity and biological relevance. |
| Serving Suggestion | Optional practical portion and serving guidance. |
| Other Nutritional Highlights | Additional meaningful insights that have no better home. |
| Food Context | Evidence-supported sourcing, synergies, preparation and an applicable essential amino-acid profile. |
| Recipes | Existing generated recipe associations. |
| Substances | Intentional, evidence-supported substance cards. |
| Biological contributions | One-line summaries of selected principal Pattern, Food and Substance relationships and clearly labelled BRS context. |
| Nutritional composition | Canonical composition and Advanced Nutrition. |
| Research Spotlights & Evidence Checks | Optional expandable detail for meaningful food-led evidence with no owning PM. |
| References | Numbered, source-supported references linked to the canonical bibliography. |

Omit optional sections without meaningful content. Use [Kimchi](../docs/foods/kimchi.md), [Eggs](../docs/foods/eggs.md) and [Blueberries](../docs/foods/blueberries.md) as worked examples of different nutritional profiles, subject to rendered owner acceptance.

Select principal biological contributions by evidence strength, nutritional significance and distinct educational value. Use existing ranked food-source qualification to guide selection, not as a substitute for scientific judgement. Preserve the underlying relationships at their canonical locations. Composition joins carry no food intervention score.

Use one concise row per contribution in the existing five-column matrix. Link the canonical PM for an established relationship. Where the evidence warrants BRS-level context, use the BRS identifier alone and label the row as food-level evidence. Keep Findings, detailed evidence and assessments in the owning PM. Keep the Overview and Highlights focused on the biological takeaway. For substantive food-led evidence with no owning PM, use the optional **Research Spotlights & Evidence Checks** section before References, following the [Astaxanthin substance template](../docs/substances/bioactive-compounds/carotenoids/astaxanthin.md#research-spotlights--evidence-checks). Reuse `EvidencePresentation` for concise summaries and expandable study detail. State the tested exposure and limitations, link through numbered page references to the bibliography, and retain open mechanism questions for governed review.

### 5. Implementation contracts

Use the existing [frontmatter](food-page-frontmatter-shapes.md), [composition and provenance](food-nutrition-schema.md), [food model](food-page-model.md), [ontology](brain-diet-ontology-rules.md) and [citation](#references) contracts. Reuse shared components and canonical records. Keep technical provenance and administrative information in their designated locations.

Complete [Level 4 post-implementation acceptance](#level-4--post-implementation-acceptance) before requesting owner approval.

## Implementation and technical reference

The reference below preserves the existing implementation contracts and scientific safeguards.

| Area | Existing implementation |
|---|---|
| Integrated layout | Set `food_page_layout: integrated`. [FoodOverview and layout CSS](../src/components/FoodPagePresentation/) render the hero, responsive photo placement and navigation. Use `hasScience` when Biological contributions is present. `ServingSuggestion` renders the optional callout. |
| Recipes and Substances | Reuse [FoodRecipes](../src/theme/FoodRecipes/index.tsx) and [FoodSubstancesFromTable](../src/theme/FoodSubstancesFromTable/index.tsx). Pass `initiallyOpen={false}` for the integrated substance disclosure. |
| Biological contributions | Use the shared five-column renderer and canonical PM projection. |
| Nutrition | `FoodNutrition` wraps [NutritionTable](../src/components/NutritionTable.tsx). Use [AdvancedNutrition](../src/components/AdvancedNutrition/index.tsx) with `tabOnly` for curated technical prose. |
| References and validation | Use the [canonical validator](../scripts/lib/food-page-validation.mjs), [citation lint](../scripts/lib/food-citation-integrity.mjs) and Level 4 rendered checks. Authoring still supplies supported evidence, component props and source anchors. |

### Legacy migration reference

Preserve existing layout on pages outside the integrated rollout. The legacy example below is a compatibility reference.

Order matches `dark-chocolate.md` — context before data, recipes before the nutrition block:

| # | Section | Heading / component | Required |
|---|---------|---------------------|----------|
| 1 | Overview | `## Overview` | Yes |
| 2 | Other Nutritional Highlights | `## Other Nutritional Highlights` | No — omit when nothing additional |
| 3 | Food Context | `## Food Context` | Yes (canonical) |
| 4 | Recipes | `## Recipes` + `<FoodRecipes />` | Yes (canonical) |
| 5 | Nutrition | `<NutritionTable details={frontMatter} />` | When nutrition layer present |
| 6 | Substances | `## Substances` + `<FoodSubstancesFromTable />` | When nutrition layer present |
| 7 | References | `## References` | Yes (canonical) |

## Canonical data and scientific contracts

Use the [food model](food-page-model.md) for identity and editorial boundaries, [frontmatter shapes](food-page-frontmatter-shapes.md) and [nutrition schema](food-nutrition-schema.md) for structured data, and [nutrition workflow](nutrition-workflow.md) for source discovery. The [letter-audit schema](food-page-letter-audit-schema.md) governs audit records.

## Nutrition display threshold and tabs

Vitamins and minerals providing at least 10% of the reference intake per 100 g appear in Nutritional Highlights. Lower contributions remain accessible in Advanced Nutrition. This is an editorial display threshold, not a judgement of biological significance.

Eligibility uses unrounded canonical values. The shared renderer registers lower-contribution rows in the Advanced Nutrition page tab, not an inline disclosure in Highlights. No-reference nutrients and bioactives retain their existing rules; core nutrients and food–substance membership are unchanged. Both views use the same composition record.

## Source-note numbering and reference routing

Render Sources and limitations as bullets labelled with the relevant nutrient or compound names. Reserve square-bracket numbers for citations to the page’s References; do not introduce a second numbered note system. Any bracket marker beside a table amount must match the References number, not the bullet position. Notes contain only concise reader-relevant material, preparation or interpretation context. Remove audit comparisons, migration decisions and checking history from ordinary source notes.

Public food-page source links must point to that page’s References entry via `source_reference: '#food-source-N'`. Each References entry links to the canonical BRAIN-Diet-References record; that record provides the external paper or database URL. Never link directly out from nutrition notes, composition-source footers or substance cards. Retain `source_url` internally for provenance, not as the public href. Supplementary source groups organise shared evidence internally; they do not create separate public citation numbers. Label citation links with the References number in square brackets, such as `[4]`, rather than generic “Source” or “Reference”. Include these page-local citation links in technical provenance as well as concise public notes. Format all References entries consistently as `[N] Author (year). [Title](canonical bibliography anchor). Short source-supported description.`; use a corporate author for databases and do not invent missing metadata. Preserve analytical distinctions in structured metadata and technical evidence rather than repetitive public audit wording.

<!-- User-approved estimate retention rule: 2026-10-10 -->
## Retain researched estimates while attaching citations

A missing quantitative citation alone is a documentation gap, not a reason to delete an existing researched bioactive estimate or replace it with zero. Preserve its original numeric value, unit, preparation basis and explanatory note; label the amount as an estimate. Set `quantity_citation_pending: true` and add a pending entry to `nutrition_value_reviews`, which appears in the food page’s Review & Corrections panel (`?review=1`). Record the original research note, amount, source-attachment task and any denominator/preparation checks there. Presence citations must not be represented as verification of the estimated amount. Do not expose extraction logs in ordinary source notes.

This retention rule does not override demonstrated wrong-food substitutions, wrong chemical identities, combined-analyte splits, unsuitable per-protein denominators or withdrawn preparation-specific composition. Record those substantive problems separately. Missing amounts remain missing, not analytical zeros. Algorithmic consumers must distinguish estimates from source-verified quantities.

## Scientific and presentation decisions — authoritative clarification (10 October 2026)

This section supersedes any older requirement that a relationship or card must have a public nutrition-table row.

- `substance_relationships` is the canonical reciprocal relationship record. Explicit evidence-supported `contains` / `direct-food-occurrence` links may appear in both directions without quantified content or a nutrition-table row. Evidence, quantified content and approval as a leading/top-10 source are three separate decisions. Do not infer ranking from occurrence, and do not rewrite PM/BRS mappings.
- Tags are candidates for review, not proof. Preserve unsupported candidates in the internal review queue. Missing quantities do not justify suppressing supported occurrence. Preserve valid explicit decisions, including precursor/formation edges.
- Combined analytes are distinct identities. A sum never supplies either constituent’s amount or independently establishes either constituent’s presence. Seek food-specific individual evidence; do not split a sum. Apply to every combined analyte, not just carotenoids.
- Decide nutrition-panel eligibility before wording. A coherent panel requires matching species, edible material, preparation and denominator. Do not combine unrelated review ranges. Supplementary core/mineral rows require `nutrition_panel_eligible: true` after evidence review; an explicit display override does not bypass eligibility.
- Undefined carbohydrate is withheld pending clarification; an unspecified method alone does not establish what it includes or excludes. Crude fibre is not dietary fibre. Ash and technical proximate measures belong in technical evidence, not nutritional highlights. Do not infer nitrogen factors or extraction methods without verification in the individual source.
- Withhold unresolved minerals, protein-basis amino acids and unsuitable measurements from public panels and reference-intake calculations. Preserve original units, conversions, methods actually documented, source passages and uncertainty internally. Never guess a corrected value.
- When coherent preparation-specific data are unavailable, set `nutrition_unavailable: true` and display: “Reliable composition data for this preparation are not yet available.” Retain independently supported relationships.
- Supplementary notes use distinct numbered references. Use `source_group` only for a genuinely shared source and limitation; use `public_note` for concise interpretation, `source_reference` for the page-local References link and `source_url` for internal traceability. Keep preparation, dry-weight basis, combined identity and qualitative content beside the data. Full `source_note` belongs in expandable technical provenance. Do not repeat values/conversions below a table or expose review status, admission rules or repair history.
- Use familiar equivalent names, including linoleic acid; retain systematic synonyms in technical metadata. A review’s list of chemicals is not a list of nutritional highlights.
- Mucuna seed L-DOPA is pharmacologically active exposure, not an ordinary dietary recommendation. Raw seed, cooked food, extract and supplement measurements are not interchangeable. Generic processing descriptions do not establish safe residuals.

## Design principle

Food pages use the canonical **Three Sources of Truth** from `system/food-page-model.md`. These are the **rendered** layers:

1. **Overview** — editorial identity narrative (intrinsic identity constituents only). **Other Nutritional Highlights** is an optional residual section, not a fourth Source of Truth and not a second Overview. Headline identity compounds must have supported canonical presence or enter an explicit research-queue state. Numerical statements in Overview or Other Nutritional Highlights must match rendered-table rounding.
2. **Database nutrition table** — the **rendered** composition table from at least one valid representation: populated `nutrition_per_100g` (standard database composition); `nutrition_authorised_specifications` (variable or formulated specialist products); and/or supported qualitative `nutrition_supplementary_sources`. An empty `nutrition_per_100g: {}` is implementation compatibility only and is not the compositional source. Hidden/internal records do not count as table admission. Rendered headings: **Core nutrients**, **Key vitamins and minerals**, **Bioactive compounds**, plus specialist specification tables when used. Significant vitamin/mineral rows are derived from `nutrition_per_100g` and the adult reference-intake rule; remaining quantitative micros sit in the **Advanced Nutrition** page tab. Tags do not whitelist the vitamin/mineral table.
3. **Substances list** — ontology cards via `<FoodSubstancesFromTable />` that mirror the validated, meaningful union. Every rendered Substances card must resolve to an evidence-supported canonical relationship; a public nutrition-table row is optional. Not every table row requires a card. Do not add a Substance relationship merely to make a nutrient appear in the table.

Composition/provenance classes, Intrinsic / Mechanism / Strategy, and the A/B/C/D distinction below remain separate models and must not be called the Three Sources of Truth.

### A/B/C/D — composition, ontology, evidence, presentation

No one field may silently substitute for another. Future BRS ↔ mechanism ↔ Substance ↔ Food/Recipe relationships will be explicit typed links; this pass only stops tags from deciding quantitative nutrition presentation.

| Layer | Question | Authoritative home |
|-------|----------|--------------------|
| **A Composition** | What is quantitatively present? | `nutrition_per_100g` (plus supplementary / authorised specification rows). The only quantitative nutrition dataset. |
| **B Ontology** | Which scientific relationships are intentional? | Editorial Substance relationships (today: selected `tags` for cards / joins). Separate from composition. A nutrient may appear in the table without a Substance card. |
| **C Evidence** | What is discussed and supported? | Overview, Highlights, Food Context, References. |
| **D Presentation** | What does the user see? | Derived from A using the established significance / reference-intake rules, plus rare `public_display` overrides. **Tags must not determine D for vitamins and minerals.** |

`tags` may still support lightweight taxonomy, navigation, recipe↔food joins, existing Substance-card behaviour, filtering, and SEO. They are not authoritative quantitative nutrition data.

`public_display` remains the explicit exception mechanism where a valid presentation override is required. Do not introduce `nutrition_public_keys` as a second whitelist.

Mechanism outcomes (e.g. SCFAs from fibre fermentation) belong in prose as outcomes, never as food substances or tags. Pairing compounds, microbial outcomes, and downstream metabolites must not be represented as intrinsic food content. That placement rule is the separate **Intrinsic / Mechanism / Strategy** content-boundary model; it does not replace the Three Sources of Truth and does not by itself admit an entity to the Substances list.

Do not yet formalise a Food BRS Matrix. Mechanistic content must not be deleted before that destination is defined.

---

**Contained Substances** are canonical `contains` records: the food contains the substance, with quantity, basis, preparation and source when measured.

**Related Substances** are generated beneath that list. A verified contained substance must match one registered relationship in `src/data/relatedSubstanceRelationships.mjs`. The food does not then contain the related substance. Show the related name, the intermediate, the relationship type, and the intermediate amount when a verified composition record has one. Do not put the related substance in the nutrient table, do not copy the relationship onto each food page, and do not infer it from prose, tags, or a shared study.

The canonical Highlights heading is **Other Nutritional Highlights**. The superseded headings `Key Nutritional Highlights` and `Nutritional Highlights` must not be used as the canonical heading. Existing food pages may still carry a superseded heading until that letter is rewritten; that is a migration state, not a second section.

Place Other Nutritional Highlights before Food Context, following the Overview or optional Serving Suggestion. There is no minimum bullet count.

**Food Context** uses only subsections with meaningful, food-specific content. Standard subsections (include only when relevant): `### Sourcing`, `### Synergies`, `### Preparation`. Additional food-specific subsections are allowed (e.g. `### Ripeness`) when evidence-backed. Research a plausible subsection before omitting it, but do not publish generic handling advice, obvious pairings, empty headings, “not applicable” prose, or other template filler. A page may have `## Food Context` with only one strong subsection.

See the [Essential Amino Acid Profile rule](#essential-amino-acid-profile) for applicability, placement and content.

---

## Section editorial responsibilities

This is the canonical home for food-page editorial structure: what each section is for, and how duplication is prevented. `system/food-page-model.md` keeps the Three Sources of Truth, the Overview editorial standard (Almonds calibration), EAA logic, and directional reconciliation. Cursor rules, the letter-audit schema, workflow notes, and build architecture **link here** rather than restating these responsibilities.

### Core non-duplication rule

Every substantive detail must have **one primary home** on the page.

The only permitted overlap is the Overview: because it must function as an overview, it may briefly name or synthesise the food’s defining characteristics even when their detailed treatment appears later.

This must be summary-to-detail progression:

- the Overview may name the defining point;
- one later section may explain it;
- other sections must not repeat it again.

Do not repeat the same claim, qualification, comparison, recommendation or reference annotation across multiple detailed sections.

Overview-level synthesis is not considered improper duplication, but detailed repetition is.

### Public editorial prose versus composition administration

This is the canonical home for the public/internal split. Cursor rules, the letter-audit schema, the page model, and workflow notes **link here**; they must not restate the phrase list or the disposition table.

USDA FoodData Central, SR Legacy, and other composition databases establish or support composition **internally**. Their omissions are not food characteristics. They must not be presented as Nutritional Highlights, Overview content, Food Context, or preparation advice.

Public food prose describes the food. It does not explain the limitations of a composition database, a reconciliation pass, or a registry.

**Public page** (Overview, Other Nutritional Highlights, Food Context including Sourcing, Synergies and Preparation, Essential Amino Acid Profile, and other reader-facing explanatory prose):

- what characterises the food;
- supported nutritional identity;
- meaningful variation;
- practical food selection;
- preparation;
- meal use;
- appropriately qualified evidence.

**Internal data and audit layers** (structured `nutrition_source` fields, table `source_note`s that document a displayed value, bibliography titles, specialist queues, editorial records, FCIR, and other audit files):

- which database was searched;
- absent fields;
- unresolved quantities;
- candidate records;
- rejected records;
- source mismatch;
- reconciliation state;
- ontology status;
- decisions requiring later research.

A missing database quantity is handled internally. It is not turned into a public bullet.

Do not write any of the following into public editorial prose (this list is illustrative, not a permission to hide the same idea in other words):

- USDA, FoodData Central, FDC, SR Legacy;
- database, database record, source record, panel, as commentary on coverage;
- USDA does not quantify / not quantified by USDA;
- quantity is not established / comparable quantity is not established / not reported;
- unavailable in the record / absent from the database / composition database does not capture;
- retained qualitatively / public row / internal-only / supplementary row;
- research queue / ontology admission / reconciliation / provenance limitation.

**Disposition of each database-limitation sentence** — choose one; do not leave the sentence in public prose:

1. **Supported food fact** — rewrite as a clear food fact without discussing the database.
2. **Useful but unresolved claim** — record it once in the appropriate internal research queue, with the exact missing evidence and next action. Remove it from public prose until it can be communicated usefully.
3. **Already represented elsewhere** — delete the duplicate.
4. **Not important to readers** — delete it. Do not create a registry item merely because a database lacks a value.

Do not expand the FCIR or another registry for routine missing nutrient quantities. FCIR is for genuine identity or interpretation problems, not every absent database field.

**Quantitative gaps:** do not automatically write “quantity not established” on the public page. Find an appropriate food-specific source where the quantity materially matters; retain a supported qualitative identity only when that identity itself is useful to readers; otherwise omit the public claim; keep the unresolved quantitative task internally. Do not invent a value, borrow from a related food, or imply absence from a missing field.

This rule does **not** remove legitimate source attribution from underlying data, front matter, source notes, bibliography titles, or internal audit files. Do not alter a correct numerical value merely because its source is USDA.

---

## Overview

For integrated pages, lead with the food’s strongest supported brain relevance and broaden to distinct contributions where the food’s nutritional complexity warrants it. When no brain effect is established, describe supported provision. Explain unfamiliar terms in context at first mention. Reserve formal BRS identifiers for Biological contributions and place citations, numerical study details and secondary benefits in their applicable sections.

The Overview should give the reader a concise picture of:

- what the food is;
- what genuinely distinguishes it, if anything;
- why it is included in a BRAIN-aligned dietary pattern;
- the most important practical interpretation.

It may briefly name a small number of defining nutrients, substances, food-matrix properties or processing distinctions.

It must not become:

- a nutrient-table transcription;
- a list of all benefits;
- a trial summary;
- a preparation checklist;
- a sourcing guide;
- an amino-acid analysis;
- a generic biological-mechanism narrative.

Plain-language register, length and the Almonds calibration remain in the **Overview editorial standard** in `system/food-page-model.md`. Length follows recommended page depth (`short` / `standard` / `extended` in `system/food-page-letter-audit-schema.md`); depth does not authorise dumping tables or trial reports into Overview.

- Headline identity compounds still follow Overview → rendered table → editorial Substance admission. Not every chemical noun is an identity constituent.
- Do not manufacture biological importance. Culinary-support foods may be described as a meal base, binder, or culinary-support ingredient.
- General substance biology belongs on Substance pages and, where relevant, the future Food BRS Matrix.
- In legacy Overviews that retain inline citations, use numbered references when claims need evidence. For integrated Overviews, place citations in the supporting section. Synthesise studies; do not narrate them one by one.
- **Must not:** invented quantities; values copied from a substitute food; downstream metabolites as if present in the food; presenting supplement, substance-class, or neighbouring-food evidence as direct evidence for the food; composition-administration language (see **Public editorial prose versus composition administration**).

---

## Nutrition tables

The canonical home for:

- quantitative composition;
- units and per-100 g values;
- macronutrients;
- vitamins and minerals;
- publicly admitted bioactive compounds;
- composition provenance and source notes.

Do not restate ordinary table rows in Other Nutritional Highlights.

---

## Other Nutritional Highlights

**Other** means nutritional information that:

1. is useful to understanding the food;
2. is not already adequately communicated by the nutrition tables;
3. does not belong in Sourcing, Synergies, Preparation, the Essential Amino Acid Profile, Substance cards or References.

It is an **optional residual section** — not a second Overview, a prose version of the nutrition table, a nutrition-table caption, or a dumping ground for material removed elsewhere. It is not a fourth Source of Truth.

Omit the section when it has nothing additional to contribute. Do not require a minimum number of bullets. Do not invent bullets to fill a template.

Use only for additional nutritional interpretation that has no better home elsewhere, for example:

- a meaningful bioavailability distinction not evident from the table;
- a nutritionally important limitation or absence that characterises the food (not a missing database field);
- concise interpretation needed to prevent a table value being misunderstood.

Do not include:

- ordinary nutrient quantities, or a second list of the food’s defining nutrients;
- typical portion, serving weight, or 100 g table-interpretation notes (“table basis”, “typical portions are one medium fruit”, “not 100 g”);
- composition-administration language; see **Public editorial prose versus composition administration** above;
- sourcing or product-selection advice;
- food pairings;
- cooking instructions;
- protein completeness or limiting amino acids;
- generic biological mechanisms;
- trial protocols or numerical outcomes;
- material already explained in another detailed section.

When a bullet cites a quantity, it **must** match the rendered table and its displayed rounding. Those figures still belong in the table; do not add a bullet whose only job is to interpret the table.

Existing pages that still use `## Key Nutritional Highlights` are a migration state. Do not treat that heading as canonical, and do not bulk-rewrite those pages from this schema update.

---

## Food Context

Practical framework. Quality over completeness — research plausible food-specific content, then omit any subsection that has no interesting, scientifically supported reader value. Never fill a standard heading merely because it appears in the canonical example.

### Sourcing

The sole detailed home for:

- product and ingredient selection;
- minimally processed versus processed forms;
- cultivar, species, cut, edible part or formulation;
- production-system distinctions;
- purchasing considerations.

### Synergies

The sole detailed home for:

- meal pairings;
- complementary foods;
- effects of one meal component on another;
- food combinations affecting absorption, stability or dietary balance.

### Preparation

The sole detailed home for:

- cooking and handling;
- temperature and processing effects;
- soaking, fermenting, cooling, crushing or blending;
- reduction or formation of preparation-related compounds.

Dietary-pattern or frequency advice is not Preparation.

---

## Essential Amino Acid Profile

Include a dedicated `### Essential Amino Acid Profile` subsection under Food Context for every verified meaningful protein and essential amino-acid source in normal dietary use, including routinely eaten high-protein foods such as eggs. A per-100 g protein value alone does not establish applicability when customary portions are small or the food's dietary role is not protein provision. Use `eaa_profile_applicable: true` or `false` for explicit adjudication. Put the subsection under Food Context before Recipes. Omit it when inapplicable.

When applicable, this is the sole detailed home for:

- complete or incomplete protein;
- limiting amino acids;
- digestibility and protein quality;
- complementary protein pairing.

Keep the protein-profile assessment in that subsection. Omit standalone **Protein profile** lines in the Overview and avoid repeating the assessment in Other Nutritional Highlights.

---

## Substance cards

The canonical navigational representation of editorially admitted food substances. Their presence does not require the Overview or Other Nutritional Highlights to enumerate every card.

A Significant composition row without an intentional Substance relationship is a table row only. Significant composition plus an intentional relationship is a table row and a card. Do not add tags merely to populate the vitamin/mineral table.

---

## Page depth

Use **short** / **standard** / **extended** as an editorial recommendation, not a canonical validation gate:

- **Short:** culinary-support or compositionally ordinary food (e.g. white pasta, white rice, refined bread, recipe starches; cucumber and lettuce need no invented neurological narrative).
- **Standard:** meaningful food-group, substance, or preparation story.
- **Extended:** several distinctive, well-supported properties (e.g. potatoes, onions, garlic, tomatoes, herbs, cocoa, tea, coffee, fermented foods — only where food-specific evidence supports it).

These examples guide research. They do not pre-authorise claims or Substance cards. Keep simple foods simple.

---

## References

**Bibliographic core (project-wide):** `[n] Author(s) (Year). [{Paper title}](/docs/papers/BRAIN-Diet-References#citationKey)`

**Food-page extension:** References retain the project-wide Author (Year) and linked-title core. Each food-page References entry must append one concise, source-supported description of its food-specific finding, scope or relevance.

Format: `[n] Author(s) (Year). [{Paper title}](/docs/papers/BRAIN-Diet-References#citationKey). Food-relevant finding or trial highlight.`

The short description is required. It may state a direct food finding, trial dose/design and principal result, analytical finding, preparation finding, or a necessary scope limitation. Do not lead with dietary advice. State what the source found; practical guidance belongs in Overview, Food Context, or Other Nutritional Highlights when that is the residual home. Study design, dose, duration, comparators, numerical outcomes and evidential limitations belong here, not in Overview or Other Nutritional Highlights.

Do not: use abstracts from neighbouring BibTeX entries; describe a generic mechanism as direct food evidence; infer a food quantity from total fibre or another parent measure; make the annotation broader than the paper; retain a reference merely because it was previously present.

**References do not generate claims.** Bibliography titles and abstract openings are not editorial summaries. Do not write Highlights, Overview sentences, or reference annotations from a title, first abstract sentence, or keyword match. Automated matching may identify candidates for review; it must not publish or attach them.

An inline citation may remain adjacent to a food claim only when it supports that claim through one of these routes, and the prose must stay at that level:

1. **Direct food evidence** for that food.
2. **Constituent-level evidence** at a relevant biological and quantitative level, explicitly framed as constituent evidence rather than direct food evidence.
3. **Food-group or dietary-pattern evidence**, explicitly labelled at that level.
4. **Mechanistic context**, explicitly described as mechanism rather than proof of a food-level health effect.

Keyword overlap, a shared nutrient, or a broadly related biological topic is not sufficient. A citation that supports only part of a sentence must not be used to imply support for the whole compound claim — split or narrow the sentence.

Join only by the exact citation key. Numbering, anchors and bibliography links stay on that key.

Unmigrated later-letter pages may still use the previous explanation-first order until that letter is rewritten. That is a migration state, not a second reference system.

**Editorial quality (rules, not presentation):**

- Do not pad references or Highlights to a quota. Empty or shorter evidence sections are preferable to false precision. Two relevant references is an editorial aspiration, not a generator or validation requirement.
- Prefer, in order: (1) direct food/formulation analysis; (2) direct human evidence involving the food; (3) evidence about a characteristic substance or matrix confirmed in that food; (4) food-specific preparation evidence; (5) a high-quality food-specific review.
- Composition databases establish ordinary nutrient content. Fibre, protein, fat, carbohydrate, vitamin, and mineral quantities shown in the table do not require separate papers.
- Generic mechanism papers cannot stand in for food evidence unless they are explicitly labelled as mechanistic context and genuinely needed. Never present supplement, substance-class, or neighbouring-food evidence as direct evidence for the food.
- Flag weak evidence rather than padding references. Leave a claim uncited rather than attaching a keyword-matched paper.

**Join rule:** Every food-page annotation is joined to BibTeX **only by the exact citation key** in `/docs/papers/BRAIN-Diet-References#key`. Resolution must not use array position, neighbouring entries, or fallback order. If that key has no reviewed food-relevant finding, use a verified description of the source’s scope or an accurate same-page citation sentence **without changing the bibliographic core**. It must **never** borrow another entry’s abstract, copy the paper title as “Reports on …”, or use the opening abstract sentence as a summary. Missing abstracts produce no invented summary.

**Citation correctness and citation relevance are separate checks.** A correctly joined key can still be scientifically irrelevant (`system/food-page-letter-audit-schema.md`).

**Worked example (Almonds calibration):**

```markdown
[1] Jung et al. (2018). [The effect of almonds on vitamin E status and cardiovascular risk factors in Korean adults: a randomized clinical trial](/docs/papers/BRAIN-Diet-References#jung_almonds_vitamin_e_2018). Randomized trial in overweight/obese Korean adults: 56 g almonds/day increased plasma α-tocopherol and lowered total, LDL and non-HDL cholesterol versus an isocaloric cookie.
```

Invalid forms: bullet prefixes (`- [1] …`), author/year inside the link only, duplicated beef-style text, stub links without a paper title, or leading dietary advice in the annotation.

---

## Front matter (summary)

Required for all food pages: `id`, `title`, `sidebar_label`, `description`, `tags` (include `Food` and the page title; reserve Biological Target tags for their applicable domain), `list_image`. The `description` field is the Foods Index identity line; see **Food-index descriptions** in `system/food-page-model.md`.

Nutrition layer (when present): at least one valid compositional representation — populated `nutrition_per_100g` + `nutrition_source`; **or** `nutrition_authorised_specifications`; **or** supported qualitative `nutrition_supplementary_sources`. Optional: `nutrition_functional_metrics`, `substance_card_captions`, `protein_profile_note`, `amino_acid_strengths`, `limiting_amino_acids`, `complementary_pairings`. An empty `nutrition_per_100g: {}` may exist for component compatibility; it is not the compositional source. `nutrition_per_100g` is the canonical quantitative composition source. Significant vitamin/mineral table rows are derived from that panel; do not tag nutrients in order for them to appear. `public_display` is the explicit presentation override. Internal keys may still be stored without public display (bioactives not yet admitted; unresolved fatty-acid keys).

See `system/food-page-frontmatter-shapes.md` for full YAML examples.

---

## Related files

| File | Role |
|------|------|
| `docs/foods/.cursor/rules/Foods-Pages.mdc` | Authoring rules for agents |
| `system/food-page-letter-audit-schema.md` | Letter-audit editorial records (role, evidence type, depth). Does not change reference rendering. |
| `scripts/lib/food-page-validation.mjs` | EAA and downstream-metabolite validation |
| `scripts/lib/food-truth-reconciliation.mjs` | Directional page-layer reconciliation (cards → supported canonical relationships; quantitative rows → suitable composition evidence) |
| `scripts/lib/usda-nutrient-extract.mjs` | USDA extract + richest-panel ranking |
| `scripts/repair-food-pages.mjs` | Reports EAA editorial gaps; performs tag cleanup and substances-component repair without authoring filler |
| `cue/brain/` | Mechanism schemas only (no food CUE yet) |

Future: optional `cue/brain/food.cue` for front-matter typing; body structure remains JS-validated.

## Input to Substance to Food — food-side maintenance

The named **Input to Substance to Food** table is generated from canonical food IDs, `substance_relationships`, `nutrition_per_100g` plus `nutrition_source`, and source-specific `nutrition_supplementary_sources`. Positive supported qualitative occurrence remains eligible without amounts. Canonical composition rows can support occurrence even without headline display/card admission. Tags, rendered prose, the 10% headline threshold and BRS associations do not establish quantities or PM admission.

When adding a food or observation, retain the exact food material/species/product/edible part and preparation when known, the actual measured analyte or chemical form, amount/range, unit, denominator/basis, source and limitations. Use existing composition records; do not copy their values into a new editable mapping registry. Preserve separate source-specific observations. Do not borrow from another food, split combined analytes, invent midpoints or promote estimates to verified rankings. Authorised minimum specifications remain specifications, not measured product values; the pilot flags unsupported quantitative adapters while retaining presence.

Run `npm run mappings:brs1` and `npm run test:input-substance-food` after food/relationship changes. PM, food and future substance consumers must use the same generated joins. Recipe calculation will count each canonical substance once from ingredient quantities, retaining all biological connections; this pilot does not calculate servings or requirement coverage.


## Sixth atomic field — Dietary input (Stage 2A / Stage 2B)

The PM dietary-context contract is **Input | Input type | Biological role | Evidence source | Limitation | Dietary input**. Store the sixth field on the authoritative `dietary_input_traceability` atom as `dietary_input: true`, `false`, or `null`; render these as **Yes**, **No**, or **Unset — clarification required**. Never copy the decision into a separately editable food registry or lever overlay. `dietary_input_note` and `dietary_input_flags` are review metadata, not additional atomic fields. Missing legacy values remain unset until reviewed.

Stage 2A makes the existing accepted supply decision explicit; Stage 2B projects that same atom without reassessing evidence. Preserve findings, citations, limitations, biological role, relationship classification, ownership and upstream/KC applicability.

- §1.1.1 / §3.1.1 Direct/Derived Dietary Requirements normally receive Yes because section admission establishes dietary applicability. Explicit contradictions must be flagged (`section-supply-contradiction`), leaving the value unset pending resolution rather than silently overriding either record.
- §1.1.2 / §3.1.2 Cofactors and Substrates require individual review of the accepted biological role, supply route and limitation. Intracellular participation alone establishes neither Yes nor No.
- §1.1.3 / §3.1.3 Key Constraints/upstream resource inputs distinguish dietary constituents from the pool or constraint itself. A constituent may receive Yes; a pool reference receives No when no dietary supply relationship is admitted for the pool itself. Constituent decisions remain on their PM atoms, never inherited from KC applicability.
- Ambiguous cases receive `dietary_input: null`, a specific `dietary_input_note` and a clarification flag. Do not default to No.

No means **no dietary supply relationship is admitted for this entry in this PM**. It does not mean the substance is absent from food or biologically unnecessary. Lack of demonstrated benefit from extra intake, dose responsiveness or a universal requirement is not alone a reason to assign No. Dietary input and PM ownership/upstream/accounting designation are independent fields.

```yaml
- atom_id: PM-example-DIT-1
  input: Vitamin B6
  input_type: cofactor precursor
  biological_role: Accepted precursor provision for intracellular PLP
  evidence_source: # retain accepted finding and citation references
    finding_ids: [PM-example-F1]
    citation_keys: [accepted_reference_key]
  evidence_limitation: Retain the accepted limitation verbatim
  dietary_input: true
  dietary_input_note: Accepted dietary precursor route; no conversion yield inferred
```

Generate PM-input substance–food lists only for `dietary_input === true`. Keep No and unset entries visible as biological context; suppress their admitted food lists without removing canonical food composition records. A hypothesis candidate in section 3.1.1 may show the canonical food ontology under that entry as composition context. That display is not a Dietary Requirement or a ranked source. The same substance may have Yes and No entries in different PMs. Generated tables expose the sixth field and source note; retain unresolved rows and gaps. Missing optional food quantities do not suppress an admitted qualitative food relationship. SOPs/lifestyle are outside this PM dietary-input migration.


For an explicitly accepted temporary composition hold, preserve the source-specific observation in `nutrition_value_reviews[].original_observation`. Set its canonical `substance_id`, `nutrient_key`, pending correction status and `exclude_from_food_lists: true`. Mapping consumers must suppress that food–substance connection while retaining the review and other food inputs. Withhold dependent totals from active fields; do not turn held or unresolved amounts into zero. This requires an explicit review decision, not merely a missing citation.


## Level 4 — Post-implementation acceptance

Review the rendered page against the [project mission and methodology](INDEX.md#project-instruction-hierarchy), the Level 3 food-page contract and the specific task’s scope. Record the baseline, scoped checks, material exceptions and owner decisions in the existing task or review record.

| Check | Acceptance |
|---|---|
| Structural and schema | Validate scoped frontmatter, section order, recipes, tabs and disclosures using the existing food validators and suites. Inspect desktop and mobile, including independent disclosures, deep links and both citation hops. |
| Scientific integrity and canonical relationships | Check source, indication of food form, quantity and provenance. Distinguish composition, mechanisms, experimental outcomes and canonical admission. Verify exact relationships and downstream outputs when affected. Run applicable composition, bibliography, SEC and ranking guards through the existing processes. Publication pins require separate authorisation. |
| Editorial quality and mission | Read the finished page independently of the schema check. Confirm the default view is public-facing, technically accurate and educationally useful. Verify it explains the most relevant distinct contributions, applies the food research allocation proportionately and gives readers access to deeper evidence and limitations. |

The mechanism CUE contracts under `cue/brain/` cover biological mechanism records. Food acceptance uses the existing JavaScript food validators, reconciliation and tests below. Apply CUE-related checks through the existing mechanism workflow where a separately authorised change affects that domain. Fix material failures, rerun affected checks and record baseline failures separately. Independent editorial review and owner acceptance remain separate from automated success.

### Existing validation commands

| Command | Checks |
|---------|--------|
| `npm run nutrition:validate` | EAA when required; no downstream-metabolite tags; directional layer reconciliation (Substances cards missing supported canonical relationships; unsupported quantitative values; qualitative rows lacking source; Overview identity headlines flagged for verification) |
| `npm run nutrition:validate -- --canonical` | Baseline + canonical section order, optional Other Nutritional Highlights, components, bibliography-linked references |
| `npm run nutrition:validate -- --canonical --slug almonds` | Canonical checks for one page only |
| `npm run nutrition:reconcile-layers` | Post-apply **report only**: unsupported canonical cards, Overview compounds requiring presence or quantity evidence, verified table compounds that may need cards, synonym/canonical-ID notes, **proposed** missing substance pages, unpromoted trace rows. Does not create Substance pages. |
| `node scripts/audit-food-page-layers.mjs --letters A` | Letter-scope audit. A supported qualitative row is **not** an Overview → table gap; remaining work uses precise research-queue states. |
| `node scripts/food-page-letter-audit.mjs --schema` | Print editorial record schema (role, evidence type, depth). Does not rewrite pages or start a letter batch. |
| `npm run test:food-truth-levels` | USDA extract ranking + almonds table-backed substance fixtures + three-model documentation tests + A-food calibration fixtures + BibTeX key-join regression |

Canonical mode is intended for **migration batches** (e.g. letter A). Full corpus canonical compliance is incremental. Identify existing failures against the baseline and verify the scoped changes introduce no regression.

---
