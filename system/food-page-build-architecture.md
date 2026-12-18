# Food page build architecture (current implementation)

Factual trace of how a food page is built from source to rendered output, using **docs/foods/beef.md** as the concrete example. No redesign—current system only.

---

## 1. Source content

### 1.1 Markdown body (handwritten or script-inserted)

- **Location:** Everything after the first `---` in `docs/foods/beef.md` until end of file.
- **Content:** Headings (`## Overview`, `### Essential Amino Acid Profile`, `## Recipes`, etc.), paragraphs, bullet lists, and JSX component invocations.
- **Scope:** In MDX, the doc’s front matter is exposed as `frontMatter` in the body; no separate “template” file wraps the body. The body is the single source for section order and prose.

**Beef.md body (conceptually):**

- `## Overview` + one paragraph → **handwritten** (or edited by a human).
- `### Essential Amino Acid Profile` + researched food-specific prose → **handwritten when applicable**. Earlier repair passes inserted template text; current repair no longer authors EAA prose because applicability and content require editorial verification.
- `<NutritionTable details={frontMatter} />` → **inserted by one-time script** `scripts/add-nutrition-table-block.js` (before the repair run, so beef already had it; repair does not add/remove this).
- `## Recipes` + `<FoodRecipes tag="Beef" />` → **handwritten** (heading + component usage).
- `## Substances` + `<FoodSubstancesFromTable details={frontMatter} />` → **handwritten** (heading); component choice was later switched from `FoodSubstances` to `FoodSubstancesFromTable` by **repair-food-pages.mjs** when the page had `nutrition_per_100g` populated.
- `## Food Context` + optional `### Sourcing`, `### Synergies`, `### Serving` + content → **handwritten** (structure from migration).
- `## Biological Target Matrix` + `<FoodMatrix tag="Beef" />` → **handwritten**.
- `## References` + bullet list → **handwritten**.

So: **body** = human-written sections + human-written component tags + script-inserted EAA block + one-time-inserted NutritionTable block; repair can replace `FoodSubstances` with `FoodSubstancesFromTable` in the body.

### 1.2 Front matter

- **Location:** Between the first `---` and second `---` in `docs/foods/beef.md`.
- **Source:** Mix of:
  - **Handwritten:** `id`, `title`, `sidebar_label`, `description` (Foods Index identity line; see Food-index descriptions in `system/food-page-model.md`), `tags`, `list_image`, and any human-only fields.
  - **Pipeline (Script C):** `nutrition_per_100g`, `nutrition_source`, `nutrition_supplementary_sources`, `nutrition_functional_metrics`, `protein_profile_note`, `amino_acid_strengths`, `limiting_amino_acids`, `complementary_pairings` are **written by** `scripts/update-food-page-frontmatter.mjs` from the payload JSON. Script C **only** merges these keys from payload into front matter; it does not touch the body.
- **Payload origin:** Payload JSON in `scripts/out/beef.json` is produced by:
  - **Script A** (`fetch-usda-nutrition.mjs`): when `USDA_API_KEY` is set, fetches USDA and writes/updates payload; when not set, builds payload from existing front matter. Script A does **not** write the .md file.
  - **Script B** (`enrich-nutrition-from-overview.mjs`): reads page + payload, can add `nutrition_supplementary_sources` entries; writes payload only, not the .md file.

So: **front matter** = human fields + nutrition-related fields that are **only** updated by Script C from the payload (which Script A and Script B build).

### 1.3 Shared templates, MDX components, rules

- **No single “food page template” file:** Section order and headings live in each .md file’s body. There is no layout that injects sections by name.
- **MDX components:** Provided globally by the theme so any .md can use them without a local import. Registration: `src/theme/MDXComponents/index.js` (spreads `@theme-original/MDXComponents` and adds `NutritionTable`, `FoodRecipes`, `FoodSubstancesFromTable`, `FoodMatrix`, etc.). So `<NutritionTable details={frontMatter} />` works because `NutritionTable` is in that map; `frontMatter` is the doc’s front matter exposed by the MDX/doc plugin.
- **Rules/specs:** Writing and structure rules are defined in:
  - `system/food-page-model.md`
  - `docs/foods/.cursor/rules/Foods-Pages.mdc`
  - (Reference) `system/food-nutrition-schema.md`

These influence **how** content is written or repaired; they do not generate the page HTML by themselves.

---

## 2. Section rendering (per visible section)

| Section | What creates it | Type |
|--------|------------------|------|
| **Overview** | Markdown body: `## Overview` + concise paragraphs. Rendered as MDX. Editorial responsibilities: `system/food-page-schema.md`. | Handwritten in the page. |
| **Key Nutritional Highlights** | Use the shared component when reviewing a page, or `## Key Nutritional Highlights` in legacy Markdown. Keep existing heading anchors. Omit when no distinctive content is available. See `system/food-page-schema.md`. | Handwritten in the page. |
| **Essential Amino Acid Profile** | Markdown body: `### Essential Amino Acid Profile` + researched food-specific prose, only when the food is a meaningful protein/EAA source in normal use. Per-100 g protein is a review trigger, not an automatic gate. | Handwritten after editorial verification; historical template text may remain pending review. |
| **Nutritional Table (per 100 g)** | Body contains `<NutritionTable details={frontMatter} />`. **Component:** `src/components/NutritionTable.tsx`. Reads `nutrition_per_100g`, `nutrition_source`, `nutrition_supplementary_sources`, optional `nutrition_functional_metrics`; splits the panel into **Core nutrients**, **Key vitamins and minerals** (composition + ≥15% adult RI; tags are not a whitelist), collapsed **Advanced Nutrition** (other quantitative micros; not a fourth `<h3>`), **Bioactive compounds** (publicly admitted individual fatty acids such as linoleic / ALA / EPA / DHA from `nutrition_per_100g` + supplementary rows, including qualitative `Present — quantity not established`), and optional **Functional metrics**; uses `src/data/nutritionTableMapping.ts` for keys and labels; renders provenance and supplementary source notes. If no nutrition data, returns `null`. | Rendered by component from front matter; block placement in body by one-time script (and/or handwritten). |
| **Recipes** | Body: `## Recipes` + `<FoodRecipes tag="Beef" />`. **Component:** `src/theme/FoodRecipes/index.tsx`. Uses plugin data `category-listing`; finds docs tagged with the given tag (e.g. "Beef"); renders list. | Handwritten heading + component; component renders from tag index. |
| **Substances** | Body: `## Substances` + `<FoodSubstancesFromTable details={frontMatter} />`. **Component:** `src/theme/FoodSubstancesFromTable/index.tsx`. Shows ontology cards only for compounds that already have a standard or extended table row; editorial tags without a row are omitted. Resolves labels via `nutritionTableMapping.ts` aliases. Cards are not BRS mappings. | Rendered by component from front matter (table-backed); heading + component usage in body handwritten (or repair swapped component name). |
| **Food Context** | Body: `## Food Context` + optional `### Sourcing`, `### Synergies`, `### Serving` + content. (Formerly "Preparation Notes"; moved to follow Overview.) | Handwritten in the page; structure applied by migration script. |
| **Biological Target Matrix** | Body: `## Biological Target Matrix` + `<FoodMatrix tag="Beef" />`. **Component:** `src/theme/FoodMatrix/index.tsx`. Uses tag to find food’s substance tags, then builds Food → Substances → Biological Targets → Therapeutic Areas table from plugin data. | Handwritten heading + component; component renders from tags and plugin data. |
| **References** | Body: `## References` + bullet list. Links point to `docs/papers/BRAIN-Diet-References#citationKey`. Entries must exist in `static/bibtex/BRAIN-diet.bib` and survive page deduplication (by DOI/URL) to appear; see Foods-Pages.mdc “References and connection to BibTeX”. | Handwritten in the page. |

So: **Overview, Key Nutritional Highlights (optional), Food Context, References** = handwritten. **EAA** = script-inserted (repair) or handwritten. **Nutrition table** = component from front matter. **Substances** = component from front matter (table-driven). **Recipes** and **Biological Target Matrix** = components from tag/doc index.

---

## 3. Pipeline influence (scripts that can modify a food page)

| Script | npm command | Modifies .md? | What it modifies |
|--------|--------------|---------------|------------------|
| **fetch-usda-nutrition.mjs** | `nutrition:fetch` | **No** | Writes/updates **payload JSON** in `scripts/out/<slug>.json` only. With API key: USDA fetch → payload. Without: payload from existing front matter. Does not touch `docs/foods/*.md`. |
| **enrich-nutrition-from-overview.mjs** | `nutrition:enrich` | **No** | Reads page + payload; may add `nutrition_supplementary_sources` to **payload**; writes payload only. Does not touch front matter or body. |
| **update-food-page-frontmatter.mjs** | `nutrition:apply` | **Yes** | **Front matter only.** Reads payload, merges `NUTRITION_KEYS` (nutrition_per_100g, nutrition_source, nutrition_supplementary_sources, nutrition_functional_metrics, protein_profile_note, amino_acid_strengths, limiting_amino_acids, complementary_pairings) into the page’s front matter; **preserves body and all other front matter**. Does not insert/remove sections or change tags by name. |
| **repair-food-pages.mjs** | `nutrition:repair` | **Yes** | **Body + front matter.** (1) **Tags:** Removes downstream-metabolite tags (e.g. SCFAs, Butyrate) from front matter. (2) **EAA:** Reports missing applicable sections but does not author generic template prose. (3) **Body:** Replaces `<FoodSubstances details={frontMatter} />` with `<FoodSubstancesFromTable details={frontMatter} />` when page has nutrition data. Does not run fetch/enrich/apply. |
| **validate-food-pages.mjs** | `nutrition:validate` | **No** | Read-only. Runs checks (EAA on verified protein-source pages, explicit `eaa_profile_applicable` adjudications, no downstream-metabolite tags, and food–substance truth-level reconciliation); exits 1 if failures. Does not change any file. |

**One-time / ad hoc:**

- **add-nutrition-table-block.js** – Not in npm pipeline. Was run once to insert `\n\n<NutritionTable details={frontMatter} />\n\n` before the second `## ` in every food page that didn’t already have it. Can be run again if new pages are added; it does not run as part of `nutrition:*`.

**Summary:**

- **Front matter (nutrition keys):** Set/updated only by **nutrition:apply** (Script C) from payload.
- **Payload:** Built by **nutrition:fetch** (Script A) and **nutrition:enrich** (Script B); scripts do not write .md.
- **Body (component swap):** Modified by **nutrition:repair**; EAA insertion is historical and is no longer automatic.
- **Tags:** Modified by **nutrition:repair** (removal of downstream metabolite tags only).
- **Section order:** Not defined by any script; order is whatever is in the .md body.

---

## 4. Rendering stack

- **Doc loading:** `@docusaurus/plugin-content-docs` loads `docs/**/*.md` (including `docs/foods/beef.md`). Each .md is compiled as **MDX**; front matter is parsed and exposed as `frontMatter` in the MDX scope.
- **Theme MDX components:** `src/theme/MDXComponents/index.js` exports the component map used for all MDX docs. Food-relevant entries include:
  - `NutritionTable` → `../../components/NutritionTable` (from `src/components/NutritionTable.tsx`)
  - `FoodSubstancesFromTable` → `../FoodSubstancesFromTable`
  - `FoodRecipes` → `../FoodRecipes`
  - `FoodMatrix` → `../FoodMatrix`
  - `FoodSubstances` → `../FoodSubstances`
  (and others). So `<NutritionTable details={frontMatter} />` in the body resolves to that component with the doc’s front matter.
- **Nutrition table:** `NutritionTable` uses `src/data/nutritionTableMapping.ts` (`NUTRIENT_ORDER`, `NUTRIENT_LABELS`) and optional `system/nutrient-reference-values.md`-aligned RDA values in code; renders a single `<section>` with heading “Nutritional Table (per 100 g)”, table, and provenance.
- **Substances list:** `FoodSubstancesFromTable` uses the same mapping to build the list from `details.nutrition_per_100g` (and supplementary), filters to value > 0, resolves labels to docs via `usePluginData("category-listing")`, renders either linked substance cards or plain labels.
- **Recipes / Matrix:** `FoodRecipes` and `FoodMatrix` use `usePluginData("category-listing")` (tag → docs map); they do not read nutrition_per_100g.
- **Layout:** Default Docusaurus doc layout wraps the MDX content; there is no custom “food” layout that injects sections. The only “wrapper” is the theme’s MDXComponents providing the components used in the body.

So: **one layout for all docs**; food pages are just MDX docs that use these components and a conventional section order in the body.

---

## 5. Rules / specs (exact files)

- **system/food-page-model.md** – Canonical **Three Sources of Truth** (Overview, Database nutrition table, Substances list); separate **Intrinsic / Mechanism / Strategy** content-boundary model; verified EAA applicability; missing-compound rule; directional reconciliation. Referenced by repair and validation logic.
- **docs/foods/.cursor/rules/Foods-Pages.mdc** – Cursor rule for `docs/foods/*.md`: tagging (Food + food name; only intrinsic compounds with table rows; no downstream metabolites), three page layers, verified EAA applicability, page structure (order, components), validation/repair commands. Defines section order and component usage.
- **system/food-nutrition-schema.md** – Nutrition field schema, **composition and provenance classes** (not the Three Sources of Truth), rendering groups, qualitative status, richest-panel USDA fetch.
- **scripts/lib/food-page-validation.mjs** – Implements validation rules (curated protein-source role plus explicit `eaa_profile_applicable` override; per-100 g protein is not sufficient by itself; no downstream metabolite tags); used by `validate-food-pages.mjs` and `repair-food-pages.mjs`.
- **scripts/lib/food-truth-reconciliation.mjs** – Build-time directional reconciliation: every Substances card must resolve to a supported table row; quantitative rows need value/unit/source; qualitative rows need status and food-specific source; Overview headlines without rows are flagged. Not every table row requires a card.
- **scripts/lib/usda-nutrient-extract.mjs** – Shared USDA mapping and richest-panel scoring so abbreviated Foundation/branded records cannot drop BRAIN-relevant nutrients.
- **scripts/repair-food-pages.mjs** – Reports missing applicable EAA sections without publishing filler, and applies mechanical tag/component repairs; no separate “section order” config—order comes from the body.

These files define **writing** and **structure** rules and **automatic repairs**; they do not render the page. Section order in practice is defined by the order of headings and components in the .md body and by the Foods-Pages.mdc “Page structure” list.

---

## 6. Food-page layouts

**Serving-based editorial verification.** Apply the canonical [serving-based editorial significance policy](food-page-schema.md#serving-based-editorial-significance) to the realistic preparation-matched portion used in guidance and Health Benefits. Verify that USDA and CoFID are identified as composition sources, EFSA AI and PRI are defined, and jurisdiction-specific safety advice is attributed. Verify the unrounded applicable EFSA comparison against the 10% principal and 5% Advanced thresholds, record borderline cases and exceptions, reconcile principal selections with their Health Benefits row and evidence anchor, and retain complete verified coverage in Advanced. Verify six initial biological rows, a correctly counted overflow control and access to linked evidence for every selected row. Check that direct contributions take precedence over overlapping pattern explanations, that patterns retain independent membership and that evidence quantities use the same verified serving. Review dietary-pattern and food-study rows through their own criteria.

**Integrated.** The `food_page_layout: integrated` flag opts a food into the shared hero, contribution matrix and nutrition disclosure. Follow the integrated reading order in the schema. Place `FoodBenefitSummarySlot` before Recipes where the summary is eligible and `BiologicalContributions` after `FoodNutrition`. Keep the existing components and source anchors. Use the shared `food-layout-context-panel` style for an existing Food Context section and keep the shared Recipes list open by default. The [food-page schema](food-page-schema.md#integrated-template-for-new-authoring-and-approved-migrations) controls the integrated section sequence and editorial responsibilities. Blueberries, Kimchi and Rice are the reference pages. The shared FoodAminoAcidProfile renders the explanation and existing composition data under Key Nutritional Highlights or, where the profile explains meaningful complementarity, Food Context → Synergies, retaining the profile and source-disclosure anchors. Legacy pages keep their existing heading and automatic page-end composition disclosure.

### Legacy section order

As implemented in the body of a standard food page (e.g. beef.md) and as specified in Foods-Pages.mdc and `system/food-page-model.md`:

1. **Overview** (`## Overview` + prose)
2. **Key Nutritional Highlights** (`## Key Nutritional Highlights` when present; optional residual section — `system/food-page-schema.md`)
3. **Food Context** (`## Food Context` + optional `### Sourcing`, `### Synergies`, `### Preparation`; framework/practical context)
4. **Essential Amino Acid Profile** (`### Essential Amino Acid Profile` + prose; only when verified as meaningful in normal dietary use; omitted otherwise)
5. **Nutrition (per 100 g)** (`<NutritionTable details={frontMatter} />`)
6. **Substances** (`## Substances` + `<FoodSubstancesFromTable details={frontMatter} />` or `<FoodSubstances ... />`)
7. **Recipes** (`## Recipes` + `<FoodRecipes tag="..." />`)
8. **Biological Target Matrix** (`## Biological Target Matrix` + `<FoodMatrix tag="..." />`)
9. **References** (`## References` + list)

This order is **not** generated by a single template; it is the order of headings and JSX in the markdown body. One-time migration script `scripts/migrate-food-context-order.mjs` was used to move Preparation Notes up (as Food Context) and swap Recipes/Substances so Substances appear before Recipes.

---

## 7. Beef audit (docs/foods/beef.md)

- **From markdown body (literal text/headings):**
  - `## Overview` and the one paragraph under it (creatine, CoQ10, heme iron, DIAAS, dopamine, etc.).
  - `### Essential Amino Acid Profile` and its prose. The current content must be editorially verified; repair no longer inserts or refreshes it automatically.
  - `## Substances`, `## Recipes`, `## Biological Target Matrix`, `## References` and all bullet text under Food Context and References.
  - The exact tags `<NutritionTable details={frontMatter} />`, `<FoodRecipes tag="Beef" />`, `<FoodSubstancesFromTable details={frontMatter} />`, `<FoodMatrix tag="Beef" />` (FoodSubstancesFromTable was set by repair because beef has nutrition_per_100g).

- **From USDA / front matter (data driving components):**
  - **Nutrition table:** Every row and value come from `nutrition_per_100g` and `nutrition_source` in front matter. Those front matter fields were last written by **Script C** from `scripts/out/beef.json`. The payload was produced by **Script A** (e.g. from USDA “beef” search; current beef.json may still reflect “Beef, cured, corned beef, canned” unless usda-map was used and fetch+apply re-run). So: table content = front matter = payload = Script A (USDA or existing FM) + Script B (optional supplementary) → Script C merge.
  - **Substances list:** Same source. `FoodSubstancesFromTable` reads `details.nutrition_per_100g` (and supplementary), shows only keys with value > 0, resolves labels to substance docs via category-listing. So the list is **table-driven** from front matter; no separate “substances” list in front matter.

- **Section outputs derived from table-driven logic:**
  - **Nutritional Table (per 100 g):** 100% from NutritionTable + front matter (`nutrition_per_100g`, `nutrition_source`, `nutrition_supplementary_sources`); labels/order from `nutritionTableMapping.ts`.
  - **Substances:** List of compounds and links derived from the same nutrition keys (filtered to value > 0) and resolved to substance pages; no hand-maintained list.

- **Why the beef page looks the way it does:**
  - **Overview / Preparation / References:** Written by hand; no script overwrites these.
  - **EAA:** Short generic animal blurb because repair inserted the **animal** template (beef ∈ ANIMAL_SLUGS); repair does not add notable amino acids for beef.
  - **Table:** Shows the values currently in front matter (e.g. B12 0 µg, EPA/DHA 0 if payload came from a product with those zeros); RDA % and provenance string are computed in NutritionTable from the same front matter + RDA constants.
  - **Substances:** Only nutrients with value > 0 are shown (e.g. no EPA/DHA/B12 when zero); links appear when the label matches a substance doc (e.g. “Folate” → Vitamin B9 page via “Folate” tag on that doc).
  - **Recipes:** “no recipes found” because no recipe doc is tagged “Beef” in the category-listing index.
  - **Biological Target Matrix:** Rendered by FoodMatrix from the food’s **tags** (e.g. Creatine, CoQ10, Iron, Zinc, …) and the tag→doc map; not from the nutrition table.

This is the definitive current page-build architecture for food pages as implemented in the codebase today.

### Shared food-page lead sections

Use `FoodPageLeadSections` for the highlights and guidance in both reviewed layouts. Author highlights before guidance. The renderer reverses them in DOM order for an explicitly reviewed `safety_priority: true`. Use `FoodKeyNutritionalHighlights` to render the heading, Lightbulb icon and compatibility anchor. Legacy Markdown headings keep their anchors and display the canonical label through the shared heading mapping.

## Batch source review and deployment acceptance

Apply this workflow from Batch C onwards and to any remaining Batch A/B corrections. Keep the draft PR open during source review.

| Stage | Required verification | Netlify build |
| --- | --- | --- |
| Implementation | Run scoped canonical validation and the applicable scientific governance checks locally. Push a focused source revision. Put `[skip netlify]` in the draft PR title before opening it or pushing review commits. | None |
| Independent source review | Give Mr Nosey the exact GitHub commit, affected files, checks and scientific boundaries. Review findings against that revision. | None |
| Corrections | Address findings locally, rerun affected checks and push the revised source while the skip marker is present. | None |
| Local visual verification | Inspect desktop and mobile layouts, navigation and evidence disclosures. Provide screenshots when visual feedback is needed. | None |
| Final acceptance | Consolidate and verify the source corrections. Remove the title marker and push the final candidate to trigger one full Deploy Preview. Supply the immutable Netlify URL, matching SHA and validation results for independent deployed review. | One candidate preview |
| Publication | Obtain owner approval before merging. Retain the full production build requirement. | Production build |

The moving PR preview URL may serve an earlier deploy while previews are suppressed. Cite the immutable deploy ID alongside the matching SHA. If a final preview fails, diagnose its actual failure separately and retry after a relevant corrective change. Preserve the scientific checks and record the resolution in the PR. [Netlify deploy controls](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#skip-a-deploy).
