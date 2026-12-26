## Nutrition display threshold and tabs

Vitamins and minerals providing at least 10% of the reference intake per 100 g appear under **Key vitamins and minerals** in Nutritional Composition. Other measured micronutrients remain accessible in Advanced Nutrition. This composition split is separate from the per-serving EFSA rules for Health Benefits and qualifying overflow.

Eligibility uses unrounded canonical values. The shared renderer registers lower-contribution rows in the Advanced Nutrition page tab, separate from the editorial Highlights. No-reference nutrients and bioactives retain their existing rules; core nutrients and food–substance membership are unchanged. Both views use the same composition record.

## Source-note numbering and reference routing

Render Sources and limitations as bullets labelled with the relevant nutrient or compound names. Reserve square-bracket numbers for citations to the page’s References; do not introduce a second numbered note system. Any bracket marker beside a table amount must match the References number, not the bullet position. Notes contain only concise reader-relevant material, preparation or interpretation context. Remove audit comparisons, migration decisions and checking history from ordinary source notes.

Public food-page source links must point to that page’s References entry via `source_reference: '#food-source-N'`. Each References entry links to the canonical BRAIN-Diet-References record; that record provides the external paper or database URL. Never link directly out from nutrition notes, or composition-source footers. Retain `source_url` internally for provenance, not as the public href. Supplementary source groups organise shared evidence internally; they do not create separate public citation numbers. Label citation links with the References number in square brackets, such as `[4]`, rather than generic “Source” or “Reference”. Place composition amounts, form qualifications and citations in the composition tables or their supporting notes. Food-page Substance cards show the linked canonical substance name and its summary description. Format all References entries consistently as `[N] Author (year). [Title](canonical bibliography anchor). Short source-supported description.`; use a corporate author for databases and do not invent missing metadata. Preserve analytical distinctions in structured metadata and technical evidence rather than repetitive public audit wording.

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

# Food Page Schema (Canonical)

Consolidated schema for BRAIN Diet food pages. **Worked example:** `docs/foods/dark-chocolate.md`.  
**Front matter shapes:** `system/food-page-frontmatter-shapes.md`. **Nutrition fields:** `system/food-nutrition-schema.md`.  
**Three Sources of Truth (page layers) and EAA / content-boundary rules:** `system/food-page-model.md`. **Composition and provenance classes, nutrient identity, omega-3 rules and exact-food source matching:** `system/food-nutrition-schema.md`. **Source search and fallback source classes:** `system/nutrition-workflow.md`.

Validation: `npm run nutrition:validate` (baseline) · `npm run nutrition:validate -- --canonical` (canonical structure gate for migration batches).

Letter-audit **editorial** records (role, evidence type, depth): `system/food-page-letter-audit-schema.md`. That schema does not change reference rendering and does not start a letter batch.

---

## Food-page purpose

A food page explains what is **distinctive** about that food without repeating generic nutrient biology.

A food may be included because it is:

- nutritionally or chemically distinctive;
- representative of a food group or dietary pattern;
- interesting through its matrix, formulation, or preparation;
- useful in BRAIN Diet recipes.

**Recipe usefulness is sufficient.** Do not manufacture biological importance. It is acceptable to describe a food neutrally as a meal base, binder, or culinary-support ingredient with limited distinctive nutritional identity.

---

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

## Body section order

### Integrated template for new authoring and approved migrations

The integrated food-page layout is selected by `food_page_layout: integrated`. Use **Blueberries** as the primary integrated reference. **Kimchi** governs the fermented-food example and **Rice** demonstrates nutritional trade-offs, preparation and amino-acid complementarity. Apply the specialist composition and evidence requirements for each food type, including formulation-specific authorised specifications for algal oils. Use this reading order: Overview / Hero; Key Nutritional Highlights; Nutritional Guidance & Safety; Food Context; Recipes; Health Benefits; Dietary Pattern Contributions; Substances and Related Substances; Nutritional Composition; Biological Exploration (shown as Explore the Evidence). Keep References at the end and omit optional sections without qualified content. Open Recipes by default. Use `FoodBenefitSummarySlot` as a post-context fallback when there are no recipes and `BiologicalContributions` for the detailed matrix. Preserve existing source anchors and keep food-specific evidence disclosures with the science they support.

- **Nutritional Guidance & Safety** covers portion, frequency, nutritional adequacy, balance, trade-offs and relevant precautions. Use **Portions & frequency** as the first bullet when a realistic portion or relevant frequency adds value. Use nutritional pairings here when they inform a dietary choice. Keep culinary selection, ordinary preparation and serving ideas in Food Context. Keep essential preparation precautions visible in Nutritional Guidance & Safety.
- **Key Nutritional Highlights** uses the shared Lightbulb icon and appears expanded. Explain what makes the food nutritionally distinctive. Preserve useful educational findings that lack a better home and avoid repeating the hero, practical guidance or contribution matrix. Omit the section when there is no meaningful content.
- **Safety-priority override.** Author Key Nutritional Highlights and Nutritional Guidance & Safety in default order within `FoodPageLeadSections`, using `FoodKeyNutritionalHighlights` for the highlights. The shared renderer places guidance first only when the food record expressly sets the boolean `safety_priority: true`. Record an editorial reason grounded in realistic toxicity, significant contraindications or essential preparation safety. Routine advice does not activate the override. Beef Liver is the first reference, based on high preformed vitamin A at realistic intakes and pregnancy guidance. Other sections retain their order. Recipe safety can reuse the canonical food record later; recipe layout and inheritance are outside this rule.
- **Food Context** uses a single panel with the hero’s background, spacing and rounded corners. Wrap the existing `## Food Context` heading and its subsections in `<section className="food-layout-context-panel" aria-labelledby="food-context">` and close the wrapper before the next top-level section. Keep the existing headings, links and disclosures. The panel may contain any combination of Preparation, Synergies, Sourcing and Serving suggestions. Use **Serving suggestions** for how to serve the food or incorporate it into meals, linking existing recipes where appropriate. Use Synergies for meaningful complementary combinations or practices whose explanation belongs in Food Context. Keep nutritional pairing that informs a dietary decision in Guidance and avoid repeating the same explanation. A food’s amino-acid profile on its own belongs in Key Nutritional Highlights. Use the shared `FoodAminoAcidProfile` for the disclosure. The existing `#essential-amino-acid-profile` and applicable `#amino-acid-composition` anchors travel with the content. Omit an empty section. Give each point one home, including across the hero and Health Benefits. A brief hero synthesis may introduce evidence whose details appear in their owning disclosure.

Use verified serving calculations internally and present only useful values. Retain preparation and population qualifications and distinguish intake references from upper or safe intake levels. Keep sources traceable through the existing numbered references and disclosures. The canonical composition table remains the source for composition values.

The integrated food template displays hero photos in a centred square frame by default. Check that the crop keeps the food recognisable. When a square crop would obscure important details, use `squarePhoto={false}` on `FoodOverview`. Uncropped landscape photos use the stacked layout at all widths and are centred at up to 560 px.

**Food introduction editorial principle.** Write food-page copy in UK English. Scientific rigour grounds the content. Every food introduction communicates the insights gained through scientific investigation. Explain why the food is interesting, how it contributes to biological regulation and where it belongs within a balanced dietary pattern. Limit the hero introduction above the navigation links to 100 words. The canonical validator checks this limit, the single shared hero and lead-section placement. Keep the complete overview in the hero. Use the existing food-page sections for any further detail. Place technical explanations of composition records in Nutritional Composition.

**Canonical substance-first presentation.** Beef is the approved reference for the integrated Health Benefits matrix and biological wheel. Use the same three columns and typography on pages adopting this presentation. Show one row per eligible substance, group supporting PM inputs under their biological system, and link each numbered reference to its precise canonical input. Six initially visible rows is an editorial guideline for this presentation. Keep more visible when editorially justified. When expansion improves readability, reveal additional eligible rows in the same Health Benefits matrix with a counted “Show N more nutritional contributions” button and a “Show fewer contributions” collapse action. Advanced Nutrition remains available for composition. Preserve the unrounded 10% threshold for quantified contributions and the existing evidence-qualified routes for qualitative and formulation-dependent contributions. Keep study material and source qualifications accessible. Use the integrated matrix and verified wheel in place of a separate, duplicative Explore the Evidence matrix. Pages still using the separate evidence renderer retain their existing selection, overflow and navigation rules pending migration.

Show prospective biological contributions as compact, thin white-bordered rows at the end of the shared substance-first Health Benefits matrix. Use the public label “Prospect”, link the substance to its canonical page and keep detailed studies, doses, limitations and Proposed PM connections there. Proposed remains the scientific governance status. Keep prospects out of verified relationships, wheel, mappings, rankings and established row counts.

**Health Benefits and evidence editorial rule.** Show up to six selected biological contributions in Health Benefits. Place explicitly selected additional nutritional contributions in Advanced using the same matrix. Apply the same nutritional significance and evidence criteria as for a principal contribution. The six-row maximum applies to the combined principal nutrient and study selections. Select from verified relationships and scoped study rows. For composition-linked rows, use the optional `publicContributions` prop keyed by a selected canonical relationship ID. For authored evidence rows, use their existing `contribution` field. Explain what the substance does and why it matters in plain language. Use the shared evidence renderer for the headings and system groupings it supports. Keep scientific propositions, evidence status, PM links and technical detail in their existing records and disclosures. A capacity row describes what the body uses a nutrient for. A principal study row explains the biological contribution in plain language and states any boundary essential to interpreting the claim. Place study design, comparator, measured results and detailed qualifications in the expandable evidence. Food composition alone does not demonstrate dietary modulation or clinical benefit. Historical therapeutic-area associations are outside this matrix.

**BRS relationship disclosures.** Use the PM’s six atoms in shared Principal and Advanced food dropdowns: Input, Input type, Biological role, Evidence source, Limitation, and Dietary input. Project the governing PM record and link its specific Scientific Findings and citations where recorded. Where a food page needs a study summary, place a collapsed Study details disclosure styled as a plain inline link beside that study’s citation within Evidence source. Reveal the text inline using the shared `FoodStudyDetails` component. Use Biological role for the biological explanation. Link to the canonical PM appraisal for detailed methods, results and SEC already recorded there. Refer readers to the linked research for studied foods, supplement forms and protocols. Keep quantitative composition and raw or cooked observations in the designated nutritional composition disclosures. Reserve the Biological contribution field for a supported biological explanation. A grouped row without a shared explanation leaves that cell empty and presents each role in its own six-atom detail. Place disclosure instructions outside the matrix fields.

**Editorial selection and complete coverage.** Show at most six principal biological contributions in Health Benefits. Link to the qualifying nutrition matrix in Advanced with **Explore N additional nutritional contributions**. Omit the link and matrix when no overflow qualifies. Count distinct scientific contributions after consolidation by substance. Pattern explanations do not count towards six. Keep accepted selections and recover candidates held back solely by the former cap. The evidence disclosure supports the selected biological contributions under the two-way rule in Authoring Health Benefits. Links to other verified mechanisms belong within the disclosure for the contribution they support. Advanced Nutrition retains detailed composition and preparation independently of qualifying overflow. The verified scientific inventory includes every verified food–PM relationship regardless of editorial selection or rank. For quantitative nutrients apply the unrounded 10% EFSA adult AI or PRI eligibility threshold. Keep the existing evidence-qualified route for bioactives, amino-acid classes and other inputs without an applicable reference value. Group supporting PM findings under one selected row per substance or coherent substance class. Both Health Benefits and Explore the Evidence link to the same qualifying Advanced matrix with its actual distinct row count. The shared renderer supplies a food-specific Biology Explorer link whenever a verified inventory exists, including pages without a public evidence matrix. A candidate row continues to show an uppercase, unlinked **PROPOSED** label before the PM link. Preserve **PROVISIONAL** qualifications where relevant.

**Salmon pilot.** Prioritise up to six initial contributions for nutritional significance, comparative ranking and biological relevance. Consolidate routine indispensable amino-acid provision into one contribution and highlight individual amino acids only where they offer distinct insight.

Group additional contributions by canonical BRS and PM, with each substance and its evidence in the same mechanism row. Expand principal rows to show their scientific detail. Keep routine amino-acid mechanisms in a separate disclosure and preserve access to all qualified PM and substance records. Apply this presentation to Salmon pending pilot review.

### Legacy template for pages outside the approved migration

The legacy Markdown layout can adopt the revised sequence through the same shared lead sections, as demonstrated on Lemon. Keep the existing section components and anchors. Pages awaiting the placement update retain the historical Markdown sequence below:

| # | Section | Heading / component | Required |
|---|---------|---------------------|----------|
| 1 | Overview | `## Overview` | Yes |
| 2 | Key Nutritional Highlights | Shared highlights component or existing Markdown heading | No — omit when nothing additional |
| 3 | Food Context | `## Food Context` | Yes (canonical) |
| 4 | Recipes | `## Recipes` + `<FoodRecipes />` | Yes (canonical) |
| 5 | Nutrition | `<NutritionTable details={frontMatter} />` | When nutrition layer present |
| 6 | Substances | `## Substances` + `<FoodSubstancesFromTable />` | When nutrition layer present |

**Contained Substances** are canonical `contains` records: the food contains the substance, with quantity, basis, preparation and source when measured.

**Related Substances** are generated beneath that list. A verified contained substance must match one registered relationship in `src/data/relatedSubstanceRelationships.mjs`. The food does not then contain the related substance. Show the related name, the intermediate, the relationship type, and the intermediate amount when a verified composition record has one. Do not put the related substance in the nutrient table, do not copy the relationship onto each food page, and do not infer it from prose, tags, or a shared study.
| 7 | References | `## References` | Yes (canonical) |

The canonical section name is **Key Nutritional Highlights** in both layouts. The shared heading renderer displays that name for older Markdown headings and retains their authored IDs. On reviewed pages, use the shared highlights component and preserve the former anchor.

In the legacy layout, Key Nutritional Highlights follows Overview and precedes Food Context, with guidance first where the approved override applies. Prefer three or four concise educational bullets where the food warrants them. Select from four criteria across both layouts:

- **Nutritional identity.** Explain what makes the food distinctive.
- **Composition.** Describe characteristic nutrients, bioactives or nutritional properties.
- **Variation.** Show where cultivar, food form or processing materially changes provision.
- **Biological significance.** Explain meaningful biological properties that the public contribution matrix cannot adequately convey.

Use only the criteria that add value. The Overview introduces the food. Highlights explain its nutritional identity. Nutritional Guidance & Safety covers how much and how often to consume it. Food Context covers how to select, prepare and combine it. Health Benefits shows biological contributions and provision with their qualifications. Explore the Evidence explains mechanisms, study findings and evidential limits.

**Food Context** uses only subsections with meaningful, food-specific content. Standard subsections (include only when relevant): `### Sourcing`, `### Synergies`, `### Preparation`. Additional food-specific subsections are allowed (e.g. `### Ripeness`) when evidence-backed. Research a plausible subsection before omitting it, but do not publish generic handling advice, obvious pairings, empty headings, “not applicable” prose, or other template filler. A page may have `## Food Context` with only one strong subsection.

**Essential Amino Acid Profile** — include only after verifying that the food is a meaningful protein/EAA source in normal dietary use. Per-100 g protein is a research trigger, not sufficient evidence by itself; typical serving size, dietary role, protein quality and amount consumed determine applicability. Use `eaa_profile_applicable: true` for an explicit positive adjudication and `false` where a high per-100 g value is misleading (for example concentrated cocoa, dried herbs or spices). If not applicable, omit the subsection entirely—do not publish an explanation of why it is absent. In integrated pages, place an applicable standalone profile under Key Nutritional Highlights. Use Food Context → Synergies when the profile explains meaningful complementarity. Legacy pages retain their existing Food Context profile heading before Recipes. See EAA rules in `food-page-model.md`.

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
- Inline numeric citations `[1]`, `[2]` when claims need evidence. Synthesise studies; do not narrate them one by one.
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

Preserve useful educational content from existing highlights during the placement update. Keep historic heading anchors when converting a page to the shared component.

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

Include this subsection only when the food has been verified as a meaningful protein/EAA source in normal dietary use. A per-100 g protein value alone does not establish applicability when customary portions are small or the food's dietary role is not protein provision. If the subsection is not applicable, omit it rather than publishing “not a protein source” filler.

When applicable, this is the sole detailed home for:

- complete or incomplete protein;
- limiting amino acids;
- digestibility and protein quality;
- complementary protein pairing.

Do not repeat these points in Other Nutritional Highlights.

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

Required for all food pages: `id`, `title`, `sidebar_label`, `description`, `tags` (includes `Food` + food name), `list_image`. The `description` field is the Foods Index identity line; see **Food-index descriptions** in `system/food-page-model.md`.

Nutrition layer (when present): at least one valid compositional representation — populated `nutrition_per_100g` + `nutrition_source`; **or** `nutrition_authorised_specifications`; **or** supported qualitative `nutrition_supplementary_sources`. Optional: `nutrition_functional_metrics`, `substance_card_captions`, `protein_profile_note`, `amino_acid_strengths`, `limiting_amino_acids`, `complementary_pairings`. An empty `nutrition_per_100g: {}` may exist for component compatibility; it is not the compositional source. `nutrition_per_100g` is the canonical quantitative composition source. Significant vitamin/mineral table rows are derived from that panel; do not tag nutrients in order for them to appear. `public_display` is the explicit presentation override. Internal keys may still be stored without public display (bioactives not yet admitted; unresolved fatty-acid keys).

See `system/food-page-frontmatter-shapes.md` for full YAML examples.

---

## Validation modes

| Command | Checks |
|---------|--------|
| `npm run nutrition:validate` | EAA when required; no downstream-metabolite tags; directional layer reconciliation (Substances cards missing supported canonical relationships; unsupported quantitative values; qualitative rows lacking source; Overview identity headlines flagged for verification) |
| `npm run nutrition:validate -- --canonical` | Baseline + canonical section order, optional Other Nutritional Highlights, components, bibliography-linked references |
| `npm run nutrition:validate -- --canonical --slug almonds` | Canonical checks for one page only |
| `npm run nutrition:reconcile-layers` | Post-apply **report only**: unsupported canonical cards, Overview compounds requiring presence or quantity evidence, verified table compounds that may need cards, synonym/canonical-ID notes, **proposed** missing substance pages, unpromoted trace rows. Does not create Substance pages. |
| `node scripts/audit-food-page-layers.mjs --letters A` | Letter-scope audit. A supported qualitative row is **not** an Overview → table gap; remaining work uses precise research-queue states. |
| `node scripts/food-page-letter-audit.mjs --schema` | Print editorial record schema (role, evidence type, depth). Does not rewrite pages or start a letter batch. |
| `npm run test:food-truth-levels` | USDA extract ranking + almonds table-backed substance fixtures + three-model documentation tests + A-food calibration fixtures + BibTeX key-join regression |

Canonical mode is intended for **migration batches** (e.g. letter A). Full corpus canonical compliance is incremental; baseline mode stays green for unrelated edits.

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


## Nutritional guidance and safety

Food safety flags help readers choose how to prepare and use a food. Retain culinary options supported by authoritative guidance. Distinguish general precautions from restrictions for specific groups, and give safer preparation alternatives at the point of choice. Use concise, non-repetitive wording and align linked food and recipe guidance. Preserve the scientific qualifications specific to each preparation. The [broccoli soup garnish](/docs/recipes/dinner/broccoli-potato-onion-soup/#method) is the reference: mustard powder is the default, with sprouts as a qualified alternative.

In the integrated layout, author **Nutritional Guidance & Safety** after the hero when food-specific advice earns a place. Use a short list and keep preparation, consumption frequency and population-specific warnings visible.

Use the shared portion calculations internally. Include an illustrative quantity only when a realistic serving and preparation-matched measurements add practical context. Distinguish recommended or adequate intakes, upper intake levels and safe levels. When comparing with an upper level, identify its scope and account for the fact that foods and supplements can contribute to habitual intake. Use the measured chemical form and the applicable authority and population. Do not infer contaminant exposure from occurrence averages, package type or missing data.

Keep sources and qualifications in a separate collapsed disclosure. Maintain the canonical per-100 g table as the single composition table. Food pages, pilot examples, substance links and recipe projections do not offer interactive portion calculators or repeat the canonical table.

Owner EXEC — Simplify Nutritional Guidance & Safety, 15 December 2026. This supersedes the earlier requirement for a standard interactive portion calculator.

## Serving-based Health Benefits summary

On integrated pages with a reviewed principal selection, the optional summary follows populated Recipes and shows up to six initial verified contributions and discloses qualified overflow. Keep the linked technical evidence and Advanced composition details. Link each public benefit to its matching disclosure. Keep candidates in their qualified evidence sections. Use the same food portion in guidance and the summary, match the composition preparation, distinguish EFSA PRI and AI, and leave missing quantities blank.

When a realistic portion adds value, author **Portions & frequency** as the first item in Nutritional Guidance & Safety, using the same styling as the other bullets. State the portion, its nutritional relevance and frequency where warranted. Reuse the structured serving for the Health Benefits summary and quantitative safety comparisons. Specify whether the weight is before or after cooking and use a matching composition record. Retain relevant precautions. Name the responsible authority and its jurisdiction when presenting food-safety advice, and attribute different UK, EU and US advice separately. Keep practical preparation guidance in Food Context and put meaningful research limits beside their evidence. Omit preparation text that only states a study is missing. An illustrative portion is a practical example and does not establish a prescribed intake.

Place culinary uses and recipe links under **Serving suggestions** within Food Context when they add value. Explain preparation, flavour, texture and serving there. Use Guidance for nutritional pairings that inform adequacy, diversity, meal balance or trade-offs. Reuse a verified amount across sections only when it serves a distinct purpose. Follow the [editorial standard and reference examples](food-page-editorial-standard.md#nutritional-guidance--safety).

### Integrated hero navigation and icons

Use the shared hero navigation in this order: **Health Benefits** (heart-pulse), **Recipes** (utensils), **Nutritional Values** (chart-no-axes-column) and **Explore the Evidence** (microscope). Link to the public Health Benefits summary, populated Recipes, Nutritional Composition and detailed Explore the Evidence respectively. Omit links when their targets have no corresponding content. Open destination disclosures as needed, preserving existing section IDs and Advanced deep links.

Use the shared Lucide React registry and [platform iconography conventions](presentation-change-control.md#canonical-platform-iconography). Reuse the same icons in corresponding headings. The shared heading mapping also uses shield-check for Nutritional Guidance & Safety, cooking-pot for Preparation, combine for Synergies, sprout for Sourcing, lightbulb for Other Nutritional Highlights, flask-conical for Substances and Related Substances, and book-open for References. Use neutral outline icons at 18–20 px in the hero navigation and 22–24 px beside headings. Let hero navigation wrap on narrow screens and reserve BRS colours for system identification. This presentation rule applies to the integrated architecture.

Group the Health Benefits heading, serving basis and EFSA reference note in the shared hero-style card. Join the contribution table directly to the card with a darker neutral divider.

Use the canonical readable BRS colour for the system name beneath each substance in the public Health Benefits table.

Link both the substance name and the benefit text in the public table to the matching evidence disclosure in Explore the Evidence.

Link each BRS name in the Health Benefits table to its corresponding BRS hub.

Keep public Health Benefits rows from the same BRS together in BRS order, retaining the selected order within each system and all existing evidence links.

Leave a visible gap below the indispensable amino-acid composition disclosure on integrated food pages.

The shared Health Benefits grid can combine qualified study rows and verified nutrient provision. Use Per serving for applicable preparation-matched nutrient amounts and label EFSA AI or PRI comparisons. For study rows, retain a direct link to the detailed disclosure and leave Per serving blank. Keep the evidence status and citations beside the finding by default. Apples and Blueberries use the approved concise display: the summary explains why the biology matters and links directly to the assessed study, where citations, status and results remain visible. Show PROPOSED wherever required by the candidate presentation rule. Keep existing editorial exclusions and scientific admission decisions.

## Serving-based editorial significance

Classify nutritional provision from a realistic serving using preparation-matched composition and the applicable EFSA adult reference. Calculate before rounding. Where applicable adult references differ, show the range. For a general adult principal selection use the lower percentage, and record any population-specific exception with its justification.

| Unrounded share of the applicable EFSA reference | Editorial placement |
| --- | --- |
| At least 10% | Principal eligible, subject to scientific traceability and editorial relevance |
| At least 5% and below 10% | Retain in composition or consider for editorial review. This band alone does not qualify for the Advanced biological contributions matrix. |
| Below 5% | Ordinarily composition only |

These thresholds govern editorial prominence. Scientific admission, SEC, RSP, ranking and nutritional adequacy retain their existing rules. Explore the Evidence preserves access to every verified relationship, including through its canonical PM links. Keep the existing separate RSP and evidence-based route for substances without an established reference. An unknown amount for a substance with an EFSA reference is a composition gap and cannot substantiate the threshold. Document borderline cases and justified exceptions in the review record. Pattern membership and qualified whole-food evidence retain their own criteria. Select an eligible direct nutrient contribution on its own merits even when a pattern entry mentions the same nutrient.

### Integrated reading order and editorial check

Use Overview → Key Nutritional Highlights → Nutritional Guidance & Safety → Food Context → Recipes → Health Benefits and the separate Dietary Pattern Contributions card → Substances → Nutrition → Explore the Evidence → References. The explicit safety-priority override changes the order of the two lead sections. When a populated recipe list exists, the shared renderer mounts the benefit and pattern cards after it. Otherwise it uses the standard post-context slot. Preserve the existing heading IDs and conditional hero links.

Read the page once as a reader, then check every statement against its source. Give each section a distinct job. Use concrete complementary foods in pattern explanations and place specific food interactions in Synergies. Identify constituents, preparation and credible amounts where useful. Keep analytical identity, methods and study limits in evidence or composition details. Number prose citations and link technical-provenance calls to the exact source note. Check all eight patterns, treat experimental claims as such, and test the section order and deep links at desktop and mobile widths.

### Mandatory Overview standard

**Identify, Quantify, Explain, Contextualise.** Apply the [hero overview editorial standard](food-page-editorial-standard.md#hero-overview) and use Amaranth as the canonical editorial example. The opening should tell an informed reader what makes this food nutritionally or biologically interesting, why it is worth considering, and how it differs from comparable foods when the evidence supports a comparison. Explain the relevance of the distinctive constituents in everyday language. Distinguish what the food contains from effects demonstrated by actually eating it. Use a preparation- and quantity-matched comparison where quantities matter. Keep flavour, texture, preparation and serving ideas in Food Context. Avoid repetitive branding, generic health claims and stock openings. Write naturally in UK English and keep the Overview within 100 words.

### Mandatory section responsibilities

**Every section must earn its place.** Include a section when it adds information to a reader’s decision or understanding. Repeat a statement only when its later appearance adds meaningful detail.

| Section | Editorial purpose |
| --- | --- |
| Overview | Nutritional identity and distinctiveness |
| Key Nutritional Highlights | Additional nutritional insights |
| Nutritional Guidance & Safety | Practical portions, choices and precautions |
| Food Context → Synergies | Specific complementary food interactions |
| Food Context → Preparation | Culinary guidance |
| Food Context → Food Preservation | Storage, preservation and reducing waste |
| Dietary Pattern Contributions | Food-specific nutritional complementarity |
| Health Benefits | Qualified, scientifically traceable biological contributions |
| Explore the Evidence | Study findings, methods, sources and limitations |

### Authoring Health Benefits

Place `FoodBenefitSummarySlot` after Food Context and configure it through `BiologicalContributions`. Show up to six meaningful contributions initially across nutrient and study rows. Use additionalRelationshipIds for independently justified overflow after the reviewed initial set. Combine duplicate substance rows in the public summary while retaining their PM links. Apply the serving-based editorial gate before selecting nutrient rows, and reconcile each principal nutrient row with its corresponding public benefit and evidence anchor. For nutrient rows, select existing canonical PM-input relationships with `principalRelationshipIds` and write the reader-facing biological explanation in `summaryBenefits` or `publicContributions`. Link each summary to its evidence disclosure.

**Required two-way correspondence.** Every biological contribution in Health Benefits must link to the exact supporting disclosure in Explore the Evidence. Every row or standalone disclosure in Explore the Evidence must support an identifiable, reader-facing biological contribution in Health Benefits, either in the principal matrix or in the qualifying Advanced matrix linked from it. One contribution may have several supporting studies or verified PM findings. Group that evidence under the contribution it supports. Use the same canonical relationship ID or authored study ID to reconcile the public row and its evidence. For an authored study shown as a biological contribution, supply a matching `studySummaries` entry and link to that study’s disclosure. Free text and evidence-only configuration do not satisfy this requirement.

Apply the existing eligibility and evidence rules before selecting the contribution. If the evidence cannot support a scoped biological explanation for this food or tested preparation, keep it in its appropriate source record. Composition and production evidence belong with Nutritional Composition or the relevant food or pattern explanation. Unselected mechanisms remain accessible through their canonical PM records and Biology Explorer. A pattern card may cite its own basis but does not supply the Health Benefits counterpart.

Use the same realistic portion and preparation as **Portions & frequency**. Pass the serving weight and verified preparation-matched per-100 g observations through `serving`. The shared renderer scales the observations and displays the percentage of the applicable EFSA adult AI or PRI in **Per serving**. Use the measured amount when an applicable reference is unavailable. Define **AI** as adequate intake and **PRI** as population reference intake. Health Benefits and Explore the Evidence use the shared EFSA adult reference profile. USDA FoodData Central and CoFID supply measured food composition and preparation records. The separately labelled US comparison in Nutritional Composition uses US Dietary Reference Intakes. Leave study rows blank in this column. For a verified PM1 indispensable amino-acid relationship, one protein provision row may show the matched amount of total protein as grams of protein. Preserve the distinction between the protein amount and the mass of indispensable amino acids. Explain dietary provision without claiming increased neurotransmitter synthesis, attention or mood effects.

For migrations after the frozen A–L baseline, declare `benefitServing.portionSource` for quantified Health Benefits selections. Use `{kind: 'illustrative'}` for an explicitly authored dietary example with a preparation-matched observation. Use `{kind: 'source-derived', record: 'usda-fdc:<id>', portionId: '<id>'}` when the external source supplies the weight. Use the USDA `food_portion.csv` row ID as `portionId`. Record the source measure under `portions` within the matching `nutrition_source` or supplementary composition record, with its `id`, `measure`, `grams`, `preparation`, `basis: edible portion` and the canonical FDC nutrient page as `source_reference`. Review the original release and use `node scripts/usda-portion-lookup.mjs --json <fdc_id>` to extract rows for the shared verified extract at `scripts/data/usda-household-measures.json`. Keep that extract independent of food-page authoring. The validator checks the exact source row, FDC record, material, measure, grams, citation and edible preparation. Sources without a verified row require source review before a source-derived weight can be used. A cooked portion cannot scale a raw observation. Existing frozen A–L serving declarations can retain their historical form.

Use this same serving observation in **Explore the Evidence**. The food evidence grid displays **Per serving** in place of SEC / Status, with the amount and applicable AI or PRI comparison where supported. Preserve SEC, admission, citations, measured outcomes and limitations inside the evidence disclosures. Keep **PROPOSED** or **PROVISIONAL** visible for applicable rows. Use separate lay descriptions in Health Benefits and the technical proposition or its evidence detail in Explore the Evidence.

For study rows, use `studyTopics` for the plain-language topic and `studySummaries` to explain why the biology matters to the reader. Keep visible Proposed and Provisional qualifications on applicable contextual study rows and put technical status and citations in the linked evidence disclosure. Contextual study presentation does not admit a proposed food–PM relationship. Do not select unadmitted food–PM relationships into the verified nutrient matrix. Place the supporting study details at the linked evidence disclosure. Put measured outcomes, study design, dose and detailed limitations under **Explore the Evidence**, using the existing citation and Study details controls. Frame biological roles as biological context and keep food-specific claims within their assessed scope.


### Advanced Nutrition

Use Advanced Nutrition for detailed composition, bioactive compounds, preparation-specific comparisons and scientific qualifications. Keep the principal scientific disclosures under Explore the Evidence. Advanced Nutrition omits the exhaustive biological relationship matrix and the Food Wheel link. Apply the required two-way correspondence to principal and qualifying Advanced contributions, with exact PM findings and citations. The separate Biology Explorer provides specialist coverage of all verified canonical food targets independently of ranks and editorial selections. Keep mechanism-only material out of Nutritional Composition. Follow exact findings for non-selected relationships through the complete verified inventory. Substance cards for defined substrate classes use the shared nutrient fallback and remain linked to the canonical hierarchy. Place authored studies and protocol links supporting a selected contribution in its Explore the Evidence disclosure. Publication holds, scientific traceability and the omission gate apply independently of what the shared template displays.

### Health Benefits completeness

Screen each verified food–PM relationship and assessed food-level finding before selecting the main rows. Compare preparation-matched nutrient amounts with the established adult references using the existing 10% and 5% guidance. For bioactives without a reference value, use existing RSP or comparative provision evidence where available, alongside food-specific scientific significance. Missing quantities may leave contextual evidence or qualitative provision readable, with the serving cell blank. They cannot establish quantitative EFSA eligibility. Use the separate criteria for assessed food studies and qualifying no-reference relationships. Manually verify the food form, quantity and portion provenance for every quantified no-reference contribution because the reference-based validator does not cover all such contributions.

Record initial Health Benefits, additional qualifying contributions in Advanced, Advanced or composition only in the [disposition record](../review/food-health-benefit-dispositions.json), with a reason for each relationship and study. Record missing composition, unsupported transfer from a tested formulation, unresolved admission and consolidation under a principal substance separately. Keep every verified technical relationship accessible. Count at most six initially visible distinct scientific rows and prioritise meaningful explanations. Dietary Pattern Contributions render in their own card outside the Health Benefits grid. Use Blueprint principal relevance to suppress a pattern explanation only where all its principal BRSs are covered by eligible direct contributions and it adds no distinct food-specific complementarity. Record an explicit complementaryWhenCovered flag when the explanation warrants retention. Treat wider relevance as context and preserve canonical pattern membership even when a row is hidden. Flag threshold-eligible or strongly distinctive Advanced candidates for independent prioritisation review. The disposition validator checks the source of selected nutrient serving observations and uses the same deterministic EFSA calculation as the renderer. Eligibility uses the lowest applicable unrounded adult percentage. Rounding is for display. Preparation-matched supplementary observations can support a selected row without entering a ranked pool.

Retain the independently reviewed principal selections in the [accepted baseline](../review/food-health-benefit-accepted-principals.json). Regenerating dispositions does not amend that baseline. For a demotion, preserve the original baseline entry and record the reason and explicit owner approval reference in `approvedDemotions` for the food and relationship. Add later batches to the baseline when independently accepted.

Run `node scripts/validate-food-pages.mjs --health-benefits` for the scoped source check, or add `--slug FOOD` for one page. Canonical validation also checks the dispositions. When evaluating a completed draft batch, run the validator on that exact source and its matching scientific snapshot.

### Food-page build checklist

Apply the mandatory [Food-page editorial standard](food-page-editorial-standard.md) to all new or revised food-page prose. Future migration instructions must cite both canonical standards, and the review record must include their exact revisions.

| Check | What to verify |
| --- | --- |
| Identity and front matter | Confirm canonical ID, route, tags, description, image and applicable food-type schema. Check for aliases before migrating. |
| Overview | Use a food-specific, accessible introduction in UK English, within 100 words. Identify the distinctive property, quantify it with a matched comparison where supported, explain the specific constituent’s significance, and contextualise it in the wider diet. Check that the remaining sections develop this story with correctly scoped preparation, mechanism and complementarity. Use the BRAIN name only when it identifies a relevant framework, pattern or method. Check the square hero crop and applicable links. |
| Key Nutritional Highlights | Explain nutritional identity, meaningful provision or variability. Place detailed composition and study results in their supporting disclosures. |
| Nutritional Guidance & Safety | Check that the food-specific evidence informs a practical decision and reflects the contribution’s relative significance in the wider diet. Use Portions & frequency when supported. Match quantities to the serving and preparation. Apply the [dietary-reference contextualisation rule](food-page-editorial-standard.md#nutritional-guidance--safety): check the calculation, authority, reference type and population, distinguish adequacy from safety levels, and justify omissions. Scope nutritional pairings to the evidence. Keep essential precautions prominent and attributed. For red or processed meat, confirm the applicable IARC classification against the exact food and preparation, explain habitual colorectal cancer risk and attribute the WCRF recommendation on total cooked red meat and processed meat intake. Check offal separately. Reuse facts only for a distinct purpose. |
| Food Context | Put sourcing, ordinary preparation and culinary pairing and serving suggestions here. Give each explanation one home across Food Context and Guidance. Verify populated Recipes precede Health Benefits and the separate pattern card. |
| Health Benefits | Verify prospective rows use the Prospect label, link to the canonical Substance page and are absent from verified counts, wheel and rankings. Account for every verified relationship and assessed food finding in the disposition record. Check the nutrient, bioactive and food-study routes separately. Verify one row per substance. On the integrated presentation, check the six-row initial guideline, exact PM input links and counted expand/collapse control at both widths. Verify expanded rows use the same matrix and eligibility rules, and omit the control when all contributions are already visible. For legacy layouts verify qualifying overflow in Advanced. Apply the six-row maximum on pages using the separate evidence renderer. Verify qualified dietary patterns render in a separate card. Verify unrounded per-serving placement, preparation match, documented exceptions, explicit illustrative or verified source-derived portion provenance for new migrations, and principal-to-summary alignment. Use the same portion for qualified EFSA AI or PRI comparisons. Keep study serving cells blank. Verify visible Proposed and Provisional qualifiers and status and citations at the linked evidence destination. Omit the public grid if no row merits it. |
| Recipes and Substances | Check the canonical links, expanded recipe list and food-card labels. Show hero links only for populated destinations. |
| Nutritional Composition | Check the record's food identity, preparation, units, source and serving basis. Keep missing values unknown. |
| Explore the Evidence | Verify existing food–substance–PM links, limits and citations. Check the Per serving column, evidence disclosures and canonical PM links for additional verified mechanisms. Check both directions in rendered desktop and mobile views. Follow each Health Benefits or linked Advanced row to its exact disclosure, then account for every evidence row or standalone disclosure against an eligible public contribution. Orphan evidence and broken counterpart links fail acceptance. Check pattern sources in the separate pattern card. Verify the shared food-specific Biology Explorer link wherever a verified inventory exists. Check its complete inventory and exact finding anchors independently of dietary-reference eligibility. For the separate evidence renderer, verify the count and destination of both Advanced entrances and omit both when there is no qualifying overflow. For the integrated presentation, verify the wheel and exact PM inputs alongside the in-matrix expansion. |
| Rendering and governance | Check desktop and mobile, anchors, disclosures and tabs. Preserve scientific records and ranked publication guards. Keep Proposed relationships outside verified grids, rankings and roll-ups until the PM review. |


### Dietary Pattern Contributions

The renderer discovers hero links from the sections it actually renders. An Explore the Evidence hero link requires a disclosure supporting at least one selected biological contribution. Omit the panel and its hero link when no such disclosure qualifies. Generic lists of related PMs are excluded. Explicit supporting mechanisms belong to the selected contribution’s evidence. The shared food renderer displays Health Benefits and Dietary Pattern Contributions as separate cards in the same slot. Use the Brussels Sprouts cards as the styling reference. Health Benefits appears only when there are selected biological contributions or assessed study rows. Its hero link is present only when the section exists. Dietary Pattern Contributions appears only when at least one pattern explanation survives the overlap rules, even on a page with no Health Benefits rows. The renderer owns the introductory wording and placement for both cards.

Use a canonical pattern identifier and explain the food's composition, matrix or preparation, how it complements other foods, and its qualified nutritional relevance. Include the canonical pattern link and derive clickable BRS indicators from the existing central mapping. Introduce the indicators with the canonical pattern name followed by “supports:”. Pattern membership does not establish a food–PM admission, a ranked relationship or a measured individual food benefit.

Record a disposition for each of the eight Blueprint patterns on every newly integrated food page, distinguishing authored contributions, coverage by existing content, deferral with a specific evidence requirement, and food forms with no distinct basis. Validate the recorded decisions against the authored pattern IDs. New foods must use the integrated layout. The legacy layout exception applies only to unmigrated pages on the recorded release baseline. Verify food-form qualifications, conditional sections and links, and pattern and evidence links at desktop and mobile widths. Brussels Sprouts shows both separate cards. Algal Oil shows the pattern card on its own.

Use the pattern names and BRS relationships from the canonical Blueprint projection. Its eight patterns include Polyphenol-rich foods. Intact food matrices is a food-form consideration from the earlier owner review and is not one of the canonical eight. Flag any discrepancy with a review proposal and follow the system record.

The Blueberries reference links its selected food and substance entries from Health Benefits to Explore the Evidence. Its qualifying pattern contributions appear in the separate card. Keep study methods and detailed results in Explore the Evidence. State the exact scope of an admitted food protocol and retain the separate SEC qualification.

Use the public Dietary Pattern Blueprint route and its canonical pattern anchors for named pattern links. Derive pattern relevance from the same existing Blueprint projection. Omit a pattern entry when the record supports a food practice or constituent observation but does not support a contribution to one of the eight patterns.
