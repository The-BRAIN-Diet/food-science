## Nutrition display threshold and tabs

Vitamins and minerals providing at least 10% of the reference intake per 100 g appear in Nutritional Highlights. Lower contributions remain accessible in Advanced Nutrition. This is an editorial display threshold, not a judgement of biological significance.

Eligibility uses unrounded canonical values. The shared renderer registers lower-contribution rows in the Advanced Nutrition page tab, not an inline disclosure in Highlights. No-reference nutrients and bioactives retain their existing rules; core nutrients and food–substance membership are unchanged. Both views use the same composition record.

# Food Page Front Matter Shapes

Canonical YAML structure for BRAIN Diet food pages under the three-sources-of-truth model. See `system/food-page-model.md` for layer rules and `system/food-page-schema.md` for the A/B/C/D distinction (composition / ontology / evidence / presentation).

**Authoring contract (all future Foods):**

- `nutrition_per_100g` is the canonical quantitative composition source. Do not add a second nutrition dataset.
- Significant vitamin/mineral table rows are derived from that panel and the adult reference-intake rule (≥10% unrounded RI per 100 g → Key vitamins and minerals; other quantitative micros → Advanced Nutrition).
- **Do not tag nutrients in order for them to appear in the nutrition table.** Tags are not a whitelist.
- Tags remain useful for taxonomy, navigation, recipe↔food joins, and intentional Substance cards. An intentional Substance relationship is separate from composition: a nutrient may appear in the table without a card.
- `public_display` is the explicit presentation override when one is required.

---

## Animal food (e.g. salmon, eggs, yogurt)

```yaml
---
id: salmon
title: Salmon
sidebar_label: Salmon
description: Oily fish rich in EPA/DHA, protein, and B vitamins
tags:
  - Food
  - Salmon
  - Omega-3 Fatty Acids
  - EPA
  - DHA
  - Vitamin B12
  - Selenium
  - Astaxanthin
list_image: /img/icons/ingredients.svg
protein_profile_note: Complete essential amino acid profile.

nutrition_per_100g:
  kcal: 203.1
  protein_g: 20.3
  fat_g: 13.1
  sat_fat_g: 2.3
  carbs_g: 0
  iron_mg: 0.3
  zinc_mg: 0.3
  magnesium_mg: 25.4
  selenium_ug: 22.8
  calcium_mg: 9.4
  potassium_mg: 378.2
  vitamin_b12_ug: 5.7
  omega3_mg: 1444
  epa_mg: 318
  dha_mg: 585

nutrition_source:
  database: USDA FoodData Central
  food_name: Fish, salmon, Atlantic, farm raised, raw
  fdc_id: 2684441
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: 2026-03-13

# Optional: explicit key compounds for Script B enrichment (deterministic). If absent, Script B falls back to **bold** phrases in ## Overview.
overview_key_compounds:
  - EPA
  - DHA
  - Vitamin B12
  - Selenium
  - Astaxanthin

# Optional: only when overview mentions a compound not in the primary DB
nutrition_supplementary_sources:
  - key: astaxanthin_mg
    label: Astaxanthin
    value: 3.2
    unit: mg
    source_note: "Literature estimate for farmed Atlantic salmon; carotenoid content varies by feed and species (e.g. Turujman et al., 1997; USDA does not report astaxanthin)."
---
```

**Notes for animal foods**

- **tags**: Food, food name, and **intentional** Substance relationships (compounds that should receive a card / join, and that have supported canonical presence records; no public table row is required). Do **not** tag ordinary vitamins or minerals merely so they appear in the table — composition does that. Do **not** list all essential amino acids (no Tryptophan, Lysine, etc. unless mechanistically notable).
- **protein_profile_note**: Single string; e.g. `Complete essential amino acid profile.`
- **overview_key_compounds**: Optional list of compound names (e.g. EPA, DHA, Astaxanthin). Used by Script B as the deterministic enrichment trigger; if absent, Script B falls back to **bold** phrases in the Overview section.
- **nutrition_supplementary_sources**: Omit if not needed. Each entry needs `key`, `label`, `source_note`, plus either `value`+`unit` or qualitative `amount_display` / `status` (canonical: `Present — quantity not established`). Optional: `notes`. See `system/food-nutrition-schema.md`.
- **nutrition_functional_metrics**: Optional fourth sub-table (e.g. total polyphenols proxy). See `system/food-nutrition-schema.md`.

---

## Plant food (e.g. lentils, oats)

```yaml
---
id: lentils
title: Lentils
sidebar_label: Lentils
description: Legume rich in protein, fibre, folate, iron, and prebiotics
tags:
  - Food
  - Lentils
  - Vegan
  - Vegetarian
  - Iron
  - Magnesium
  - Zinc
  - Potassium
list_image: /img/icons/ingredients.svg
amino_acid_strengths: Lysine-rich relative to grains; good plant source of iron, zinc, and folate.
limiting_amino_acids: Lower in methionine and cysteine (DIAAS 65–70).
complementary_pairings: Rice, oats, barley, or other grains to complete essential amino acid profile.

nutrition_per_100g:
  kcal: 350.9
  protein_g: 23.6
  fat_g: 1.9
  carbs_g: 62.2
  iron_mg: 7.2
  zinc_mg: 3.9
  magnesium_mg: 106.7
  calcium_mg: 61.9
  potassium_mg: 948.9

nutrition_source:
  database: USDA FoodData Central
  food_name: Lentils, dry
  fdc_id: 2644283
  retrieval_method: API
  basis: per 100 g dry weight
  last_checked: 2026-03-13
---
```

**Notes for plant foods**

- **tags**: Food, food name, diet tags (Vegan/Vegetarian if applicable), and **intentional** Substance relationships. Do **not** tag nutrients merely so they appear in the table. Do **not** list every amino acid.
- **amino_acid_strengths**: Single string; e.g. lysine-rich, notable minerals.
- **limiting_amino_acids**: Single string; e.g. lower in methionine and cysteine.
- **complementary_pairings**: Single string; e.g. rice, oats, or other grains.
- **nutrition_supplementary_sources**: Same structure as animal when used.
- **substance_card_captions**: Optional food-specific qualifier on a rendered Substances card (e.g. parent aglycone vs glycoside). Do not put that wording on the generic Substance page.

---

## Specialist / formulated product (e.g. algal oil)

Standard animal and plant shapes above use a populated `nutrition_per_100g` panel. Variable or formulated specialist products with no legitimate USDA match use **authorised/specification-based composition** instead (`nutrition_authorised_specifications`). See `docs/foods/algal-oil.md`.

- Do **not** invent a USDA-shaped panel from canola or another substitute food.
- An empty `nutrition_per_100g: {}` may remain if a component currently reads that key. It is an **implementation compatibility field**, not the compositional source and not the canonical requirement.
- Every rendered Substance card must still resolve to a rendered row in the specification (or other valid representation) the page actually uses.

---

## Required vs optional

A food page must provide **at least one** valid compositional representation: populated `nutrition_per_100g` (standard database composition); `nutrition_authorised_specifications` (variable or formulated specialist products); or an explicitly supported qualitative `nutrition_supplementary_sources` block where defensible quantities are unavailable. A populated USDA-shaped `nutrition_per_100g` block is **not** universally required. The YAML `description` field is the Foods Index identity line; see **Food-index descriptions** in `system/food-page-model.md`.

| Field | Animal | Plant | Specialist |
|-------|--------|--------|------------|
| id, title, sidebar_label, description | Required | Required | Required |
| tags | Required (Food + name + table-driven substances) | Required | Required |
| list_image | Required | Required | Required |
| eaa_profile_applicable | Optional explicit adjudication; `true` only for a meaningful protein/EAA source in normal use | Same | Same |
| protein_profile_note | Optional but recommended | — | — |
| amino_acid_strengths | — | Optional but recommended | — |
| limiting_amino_acids | — | Optional but recommended | — |
| complementary_pairings | — | Optional but recommended | — |
| nutrition_per_100g | One of the valid representations when using a USDA/database panel. Empty `{}` is compatibility only, not the compositional source. | Same | Not required as a populated panel; empty `{}` may remain for component compatibility |
| nutrition_source | Required when using standard database composition | Required when using standard database composition | Required when a specialist source note is present (no FDC id) |
| overview_key_compounds | Optional (deterministic trigger for Script B; else bold phrases in Overview) | Optional | Optional |
| nutrition_supplementary_sources | Optional extension of a USDA panel; or one of the valid representations when only supported qualitative composition is available | Same | Optional |
| nutrition_authorised_specifications | Optional | Optional | One of the valid representations for variable/formulated products without a USDA match |
| substance_card_captions | Optional (food-specific card qualifier, e.g. parent aglycone vs glycoside) | Optional | Optional |

---

## Page body (shared)

After the closing `---` and any MDX import:

1. **Overview** – Short paragraph; key bioactives only. Do not repeat the protein profile here if the next subsection is **Essential Amino Acid Profile** (that subsection is the single place for it).
2. **Essential Amino Acid Profile** (when required) – See EAA Handling Specification in `system/food-page-model.md`.
3. `<NutritionTable details={frontMatter} />`
4. **Recipes** – `<FoodRecipes tag="…" />`
5. **Substances** – `<FoodSubstancesFromTable details={frontMatter} />`
6. Preparation Notes, Sourcing (if needed), Biological Target Matrix, References.

## Integrated food-page rollout

The optional `food_page_layout: integrated` field selects the approved presentation for migrated foods. Omission retains the current renderer. The field has no composition, ontology, eligibility or ranking semantics. For migrated pages, use the [integrated section order](food-page-schema.md#integrated-food-page-rollout).
