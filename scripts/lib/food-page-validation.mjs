import {validateAminoAcidProfile} from '../../src/lib/aggregateFoodComposition.mjs';
import {INTEGRATED_FOOD_OVERVIEW} from "./food-overview-section.mjs"
/**
 * Shared validation logic for food pages.
 * Baseline: system/food-page-model.md (EAA, tags).
 * Canonical: system/food-page-schema.md (dark-chocolate structure).
 */
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const patternAudit = JSON.parse(fs.readFileSync(new URL("../../review/food-pattern-completeness-dispositions.json", import.meta.url), "utf8"))
const blueprint = JSON.parse(fs.readFileSync(new URL("../../static/explore/food-wheel/two-ring/constituent-patterns.json", import.meta.url), "utf8"))
const patternIds = new Set(blueprint.map(({id}) => id))
const legacyLayouts = new Set(patternAudit.legacyLayouts)
const existingIntegratedReferences = new Set(patternAudit.preexistingIntegratedReferences)

const patternDispositions = new Set(["authored", "covered", "deferred", "no-distinct-basis"])

export function patternDispositionIssues(slug, content, dispositions = patternAudit.foods[slug]) {
  const issues = []
  const authored = [...content.matchAll(/(?:["']pattern["']|\bpattern)\s*:\s*["']([a-z0-9-]+)["']/g)]
    .map(match => match[1])
  if (!dispositions && !existingIntegratedReferences.has(slug)) {
    issues.push("Record a disposition for each of the eight canonical dietary patterns.")
  }
  if (new Set(authored).size !== authored.length) issues.push("A canonical dietary pattern is authored more than once.")
  for (const id of authored) {
    if (!patternIds.has(id)) issues.push("Unknown canonical dietary pattern: " + id)
  }
  if (!dispositions) return issues
  for (const id of Object.keys(dispositions)) {
    if (!patternIds.has(id)) issues.push("Unknown dietary pattern disposition: " + id)
  }
  for (const id of patternIds) {
    const {disposition, reason} = dispositions[id] ?? {}
    if (!patternDispositions.has(disposition) || typeof reason !== "string" || !reason.trim()) {
      issues.push("Missing or unresolved dietary pattern disposition: " + id)
    } else if ((disposition === "authored") !== authored.includes(id)) {
      issues.push("Dietary pattern differs from its reviewed disposition: " + id)
    }
  }
  return issues
}
import { isExplainedReferenceLine, loadBibIndex } from "./bib-citation-format.mjs"
import { scanFoodCitationIntegrity, collectIdenticalHighlightWarnings } from "./food-citation-integrity.mjs"

/** Screening threshold only; normal dietary protein role determines applicability. */
export const PROTEIN_THRESHOLD_G = 5
export const FOODS_DIR_DEFAULT = "docs/foods"
export const SKIP_SLUGS = new Set(["index", "shopping-list"])

export const PROTEIN_SOURCE_SLUGS = new Set([
  "anchovies", "beef", "chicken", "pork", "lamb", "turkey", "dark-meat-poultry",
  "eggs", "egg-yolks", "salmon", "tuna", "cod", "mackerel", "herring", "sardines",
  "shrimp", "crab", "scallops", "clams", "mussels", "oysters", "cockles",
  "salmon-roe", "trout-roe", "lumpfish-roe", "liver", "chicken-liver", "kidney", "heart",
  "milk", "cheddar-cheese", "parmesan-cheese", "greek-yogurt", "whey-protein",
  "oats", "barley", "quinoa", "amaranth", "buckwheat", "rice", "wheat", "spelt",
  "whole-grains", "wheat-germ", "sourdough-bread",
  "lentils", "chickpeas", "black-beans", "kidney-beans", "lupin-beans", "lupins",
  "mucuna-beans", "tofu", "tempeh", "edamame", "soy", "natto", "miso", "peas",
  "peanuts", "almonds", "cashews", "walnuts", "pistachios", "pumpkin-seeds",
  "chia-seeds", "flax-seeds", "sunflower-seeds", "sesame-seeds", "tahini",
  "chlorella", "spirulina", "nutritional-yeast",
])

/** Spices/herbs: USDA protein per 100 g is not meaningful for typical pinches. */
export const EAA_EXCLUDE_SLUGS = new Set([
  "saffron", "black-pepper", "cinnamon",
  "cacao-nibs-raw", "cacao-powder", "cocoa", "dark-chocolate",
])

export const DOWNSTREAM_METABOLITE_TAGS = new Set([
  "SCFAs", "Butyrate", "Propionate", "Acetate", "Short-chain fatty acids",
  "Short-Chain Fatty Acids (SCFAs)",
  "Nitric Oxide",
])

export const HIGHLIGHTS_HEADING_CANONICAL = "Key Nutritional Highlights"
export const HIGHLIGHTS_HEADING_SUPERSEDED = Object.freeze([
  "Other Nutritional Highlights",
  "Nutritional Highlights",
])

const HIGHLIGHTS_HEADING_RES = [
  /^##\s+Other Nutritional Highlights\s*$/m,
  /^##\s+Key Nutritional Highlights\s*$/m,
  /^<FoodKeyNutritionalHighlights\b/m,
  /^##\s+Nutritional Highlights\s*$/m,
]

const CANONICAL_SECTIONS = [
  { id: "overview", re: /^##\s+Overview\s*$/m },
  { id: "foodContext", re: /^##\s+Food Context\s*$/m },
  { id: "recipes", re: /^##\s+Recipes\s*$/m },
  { id: "substances", re: /^##\s+Substances\s*$/m },
  { id: "references", re: /^##\s+References\s*$/m },
]

function highlightsSectionIndex(content) {
  for (const re of HIGHLIGHTS_HEADING_RES) {
    const pos = sectionIndex(content, re)
    if (pos !== -1) return pos
  }
  return -1
}

const BIB_LINK_RE = /\/docs\/papers\/BRAIN-Diet-References#[a-z0-9_-]+/i

export function getFoodSlugs(foodsDir) {
  const abs = path.resolve(process.cwd(), foodsDir)
  if (!fs.existsSync(abs)) return []
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.basename(f, ".md"))
    .filter((slug) => !SKIP_SLUGS.has(slug))
    .filter((slug) => {
      const data = matter(fs.readFileSync(path.join(abs, slug + ".md"), "utf8")).data
      if (!data.retired_identity) return true
      const target = data.canonical_food_id
      if (data.draft !== true || typeof target !== "string" || !/^[a-z0-9-]+$/.test(target) || target === slug)
        throw new Error("Invalid retired food identity: " + slug)
      const destination = matter(fs.readFileSync(path.join(abs, target + ".md"), "utf8")).data
      if (destination.retired_identity || !(destination.aliases || []).includes(slug))
        throw new Error("Retired food lacks a surviving canonical alias: " + slug)
      return false // Redirect/alias records are not additional compositional food pages.
    })
    .sort()
}

export function requiresEaaSection(slug, nutrition, frontMatter = {}) {
  // Integrated pages show the profile only when the table has validated observations.
  if (frontMatter.food_page_layout === 'integrated' &&
      !(frontMatter.nutrition_amino_acid_profiles ?? []).some(profile => !validateAminoAcidProfile(profile).length)) return false
  if (frontMatter?.eaa_profile_applicable === true) return true
  if (frontMatter?.eaa_profile_applicable === false) return false
  if (EAA_EXCLUDE_SLUGS.has(slug)) return false
  return PROTEIN_SOURCE_SLUGS.has(slug)
}

export function hasEaaSection(content, layout) {
  if (!content || typeof content !== "string") return false
  if (layout === "integrated") {
    const context = extractSection(content, /^##[ \t]+Food Context[ \t]*$/m, [/^##[ \t]+/m])
    const synergies = context && extractSection(context, /^###[ \t]+Synergies[ \t]*$/m, [/^###[ \t]+/m])
    const highlights = extractSection(content, /^<FoodKeyNutritionalHighlights(?:\s[^>]*)?>$/m, [/^<\/FoodKeyNutritionalHighlights>/m])
    return Boolean((synergies && /^<FoodAminoAcidProfile\b/m.test(synergies)) ||
      (highlights && /^<FoodAminoAcidProfile\b/m.test(highlights)))
  }
  return /^###\s+Essential\s+Amino\s+Acid\s+Profile\s*$/m.test(content)
}

export function hasDownstreamMetaboliteTags(tags) {
  if (!Array.isArray(tags)) return []
  return tags.filter((t) => DOWNSTREAM_METABOLITE_TAGS.has(String(t).trim()))
}

function sectionIndex(content, re) {
  const m = content.match(re)
  return m ? m.index : -1
}

function extractSection(content, startRe, endRes) {
  const start = sectionIndex(content, startRe)
  if (start === -1) return null
  const slice = content.slice(start)
  const firstLineEnd = slice.indexOf("\n")
  const bodyStart = firstLineEnd === -1 ? slice.length : firstLineEnd + 1
  const rest = slice.slice(bodyStart)
  let end = slice.length
  for (const endRe of endRes) {
    const m = rest.match(endRe)
    if (m) {
      end = Math.min(end, bodyStart + m.index)
    }
  }
  return slice.slice(0, end)
}

function referencesMissingBibLinks(referencesSection) {
  if (!referencesSection) return ["References section missing"]
  const issues = []
  const lines = referencesSection
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => !/^##\s/.test(l))
    .filter((l) => !/^<span id="food-source-\d+"\s*\/>$/.test(l))

  if (lines.length === 0) {
    issues.push("References section has no entries")
    return issues
  }

  for (const line of lines) {
    if (line.startsWith("-")) {
      issues.push(`Reference uses bullet prefix (canonical: no bullets): ${line.slice(0, 60)}…`)
      continue
    }
    if (!BIB_LINK_RE.test(line)) {
      issues.push(`Reference without bibliography link: ${line.slice(0, 80)}…`)
      continue
    }
    if (!isExplainedReferenceLine(line)) {
      issues.push(`Reference not in explained canonical format: ${line.slice(0, 80)}…`)
    }
  }
  return issues
}

function hasNutritionLayer(fm) {
  const n = fm.nutrition_per_100g
  if (n && typeof n === "object" && Object.keys(n).length > 0) return true
  if (Array.isArray(fm.nutrition_supplementary_sources) && fm.nutrition_supplementary_sources.length) {
    return true
  }
  if (Array.isArray(fm.nutrition_functional_metrics) && fm.nutrition_functional_metrics.length) {
    return true
  }
  const spec = fm.nutrition_authorised_specifications
  if (spec && typeof spec === "object" && Array.isArray(spec.rows) && spec.rows.length) {
    return true
  }
  return false
}

/**
 * Canonical structure checks (dark-chocolate schema).
 * @returns {Array<{slug: string, issues: string[]}>}
 */
export function runCanonicalValidation(foodsDir = FOODS_DIR_DEFAULT, slugFilter = null, independentReviews) {
  const dirAbs = path.resolve(process.cwd(), foodsDir)
  const slugs = getFoodSlugs(foodsDir).filter((s) => !slugFilter || s === slugFilter)
  const failures = []

  const sectionLabels = {
    overview: "Overview",
    foodContext: "Food Context",
    recipes: "Recipes",
    substances: "Substances",
    references: "References",
  }

  for (const slug of slugs) {
    const filePath = path.join(dirAbs, `${slug}.md`)
    if (!fs.existsSync(filePath)) continue
    const raw = fs.readFileSync(filePath, "utf8")
    const { data: fm, content } = matter(raw)
    const issues = []
    if (fm.food_page_layout !== "integrated" &&
        (!legacyLayouts.has(slug) || patternAudit.foods[slug])) {
      issues.push("New or reviewed food pages must use the integrated food-page layout.")
    }
    if (fm.food_page_layout === "integrated") {
      const decisions = independentReviews?.[slug]?.patterns;
      const canonical = decisions && Object.fromEntries(Object.entries(decisions).map(([id, entry])=>[id,{
        disposition:{visible:"authored",covered:"covered",gap:"deferred",none:"no-distinct-basis"}[entry.disposition],
        reason:entry.reason,
      }]));
      issues.push(...patternDispositionIssues(slug, content, canonical));
    }
    if (/\bRelated mechanism records\b/i.test(content)) {
      issues.push("Explore the Evidence must use selected contributions and supporting studies, without a generic mechanism list.")
    }
    if (/\bpatternsBelowTable\b/.test(content) || Object.hasOwn(fm, "patternsBelowTable")) {
      issues.push("The shared renderer owns Dietary Pattern Contributions placement. Remove the obsolete patternsBelowTable option.")
    }
    if (/^#{2,6}\s+(?:Health Benefits|Dietary Pattern Contributions)\s*#*\s*$/im.test(content)) {
      issues.push("Use the shared renderer for Health Benefits and Dietary Pattern Contributions headings.")
    }

    const positions = {}
    for (const { id, re } of CANONICAL_SECTIONS) {
      positions[id] = sectionIndex(content, id === "overview" && fm.food_page_layout === "integrated" ? INTEGRATED_FOOD_OVERVIEW : re)
      const optionalIntegratedSection = fm.food_page_layout === "integrated" && (id === "foodContext" || id === "recipes")
      if (positions[id] === -1 && !optionalIntegratedSection) {
        issues.push(`Missing section: ## ${sectionLabels[id]}`)
      }
    }

    const highlightsPos = highlightsSectionIndex(content)
    const usesSharedOrder = /^<FoodPageLeadSections>/m.test(content)
    if (fm.safety_priority !== undefined && typeof fm.safety_priority !== "boolean") {
      issues.push("safety_priority must be a boolean")
    }
    if (fm.safety_priority === true && !usesSharedOrder) {
      issues.push("safety_priority requires <FoodPageLeadSections>")
    }
    if (fm.food_page_layout === "integrated") {
      const overviews = [...content.matchAll(/^<FoodOverview\b[^>]*>([\s\S]*?)^<\/FoodOverview>/gm)]
      if (overviews.length !== 1) issues.push("Use one shared FoodOverview")
      if (overviews.length === 1) {
        const prose = overviews[0][1]
          .replace(/\[\[(?:\d+)\]\]\([^)]*\)/g, "")
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .replace(/<[^>]+>/g, "")
        const words = prose.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0
        if (!words || words > 100) issues.push("FoodOverview must contain 1–100 words of introductory prose")
      }
      if (/^#{2,6}\s+Overview Continued\b/im.test(content)) {
        issues.push("Keep the full introduction in FoodOverview")
      }
      const leadSections = [...content.matchAll(/^<FoodPageLeadSections>([\s\S]*?)^<\/FoodPageLeadSections>/gm)]
      const leadBlocks = [...content.matchAll(/^<(?:FoodKeyNutritionalHighlights|NutritionalGuidanceAndSafety)\b/gm)]
      if (leadSections.length !== 1 || leadBlocks.some(block =>
        !leadSections.some(lead => block.index > lead.index && block.index < lead.index + lead[0].length))) {
        issues.push("Author integrated highlights and guidance in one shared FoodPageLeadSections")
      }
      if ([...content.matchAll(/^<FoodKeyNutritionalHighlights\b/gm)].length > 1) {
        issues.push("Use at most one Key Nutritional Highlights section")
      }
      const slots = [...content.matchAll(/^<FoodBenefitSummarySlot\s*\//gm)]
      const evidence = [...content.matchAll(/^<BiologicalContributions\b/gm)]
      const patternSummaries = [...content.matchAll(/^<FoodPatternSummary\b/gm)]
      const usesSummary = patternSummaries.length > 0 ||
        /\b(?:patternContributions|principalRelationshipIds|additionalRelationshipIds|studySummaries)=/.test(content)
      if (slots.length > 1 || (usesSummary && slots.length !== 1)) {
        issues.push("Provide one shared summary slot when authoring biological or pattern contributions")
      }
      if (evidence.length + patternSummaries.length > 1) {
        issues.push("Use only one shared biological or pattern summary producer")
      }
      if (/^#{2,6}\s+Verified biological relationships\b/im.test(content)) {
        issues.push("The exhaustive biological relationship matrix does not belong in Advanced Nutrition")
      }
      const guidance = [...content.matchAll(/^<NutritionalGuidanceAndSafety\b[^>]*>/gm)]
      if (guidance.length > 1) issues.push("Use one Nutritional Guidance & Safety section")
      if (guidance.length) {
        const pos = guidance[0].index
        const overviewEnd = content.search(/^<\/FoodOverview>/m)
        if (overviewEnd === -1 || pos <= overviewEnd ||
          (highlightsPos !== -1 && highlightsPos >= pos) ||
          [positions.foodContext, positions.recipes].some((next) => next !== -1 && pos >= next)) {
          issues.push("Author Key Nutritional Highlights before Nutritional Guidance & Safety and both before Food Context and Recipes")
        }
      }
    }

    const orderPairs = [
      ["overview", "foodContext"],
      ["foodContext", "recipes"],
      ["recipes", "substances"],
      ["substances", "references"],
    ]
    for (const [a, b] of orderPairs) {
      if (positions[a] !== -1 && positions[b] !== -1 && positions[a] >= positions[b]) {
        issues.push(`Section order: ## ${sectionLabels[a]} must appear before ## ${sectionLabels[b]}`)
      }
    }

    if (highlightsPos !== -1) {
      if (positions.overview !== -1 && positions.overview >= highlightsPos) {
        issues.push(`Section order: ## Overview must appear before ## ${HIGHLIGHTS_HEADING_CANONICAL}`)
      }
      if (positions.foodContext !== -1 && highlightsPos >= positions.foodContext) {
        issues.push(`Section order: ## ${HIGHLIGHTS_HEADING_CANONICAL} must appear before ## Food Context`)
      }
    }

    if ((fm.food_page_layout !== "integrated" || positions.recipes !== -1) && !/<FoodRecipes\s/.test(content)) {
      issues.push("Missing component: <FoodRecipes />")
    }

    if (hasNutritionLayer(fm)) {
      if (!/<NutritionTable\s/.test(content)) {
        issues.push("Missing component: <NutritionTable /> (page has nutrition front matter)")
      }
      if (!/<FoodSubstancesFromTable\s/.test(content)) {
        issues.push("Missing component: <FoodSubstancesFromTable /> (page has nutrition front matter)")
      }
    }

    const nutritionIdx = content.search(/<NutritionTable\s/)
    const recipesIdx = positions.recipes
    const substancesIdx = positions.substances
    if (recipesIdx !== -1 && nutritionIdx !== -1 && recipesIdx > nutritionIdx) {
      issues.push("Component order: <FoodRecipes /> block should appear before <NutritionTable />")
    }
    if (usesSharedOrder && nutritionIdx !== -1 && substancesIdx > nutritionIdx) {
      issues.push("Component order: ## Substances should appear before <NutritionTable /> on integrated food pages")
    }
    if (!usesSharedOrder && fm.food_page_layout !== "integrated" && nutritionIdx !== -1 && substancesIdx !== -1 && nutritionIdx > substancesIdx) {
      issues.push("Component order: <NutritionTable /> should appear before ## Substances")
    }

    if (usesSharedOrder) {
      const benefitsPos = content.search(/^<FoodBenefitSummarySlot\s*\//m)
      const evidencePos = content.search(/^<BiologicalContributions\b/m)
      // This source slot is a fallback. The renderer uses the target after a populated recipe list.
      if (benefitsPos !== -1 && ((positions.foodContext !== -1 && benefitsPos <= positions.foodContext) ||
          (substancesIdx !== -1 && benefitsPos >= substancesIdx))) {
        issues.push("Section order: the Health Benefits fallback belongs after Food Context and before Substances")
      }
      if (recipesIdx !== -1 && ((positions.foodContext !== -1 && recipesIdx <= positions.foodContext) ||
          (substancesIdx !== -1 && recipesIdx >= substancesIdx))) {
        issues.push("Section order: Recipes belongs after Food Context and before Substances")
      }
      if (evidencePos !== -1 && nutritionIdx !== -1 && evidencePos <= nutritionIdx) {
        issues.push("Section order: Explore the Evidence follows Nutritional Composition")
      }
    }

    const refsSection = extractSection(content, /^##\s+References\s*$/m, [])
    for (const refIssue of referencesMissingBibLinks(refsSection)) {
      issues.push(refIssue)
    }

    const eaaRequired = requiresEaaSection(slug, fm.nutrition_per_100g || {}, fm)
    if (eaaRequired && !hasEaaSection(content, fm.food_page_layout)) {
      issues.push(fm.food_page_layout === "integrated"
        ? "Missing FoodAminoAcidProfile under Food Context → Synergies (required for this food)"
        : "Missing ### Essential Amino Acid Profile (required for this food)")
    }
    if (fm.eaa_profile_applicable === false && hasEaaSection(content, fm.food_page_layout)) {
      issues.push("Essential Amino Acid Profile is present despite eaa_profile_applicable: false")
    }

    if (issues.length) {
      failures.push({ slug, issues })
    }
  }

  return failures
}

/**
 * Run baseline validation on all food pages.
 */
export function runValidation(foodsDir = FOODS_DIR_DEFAULT) {
  const dirAbs = path.resolve(process.cwd(), foodsDir)
  const slugs = getFoodSlugs(foodsDir)
  const missingEaa = []
  const inapplicableEaa = []
  const downstreamInTags = []

  for (const slug of slugs) {
    const filePath = path.join(dirAbs, `${slug}.md`)
    if (!fs.existsSync(filePath)) continue
    const raw = fs.readFileSync(filePath, "utf8")
    const { data: fm, content } = matter(raw)
    const nutrition = fm.nutrition_per_100g || {}
    const tags = fm.tags || []

    const eaaRequired = requiresEaaSection(slug, nutrition, fm)
    if (eaaRequired && !hasEaaSection(content, fm.food_page_layout)) {
      missingEaa.push({ slug, protein_g: nutrition.protein_g })
    }
    if (fm.eaa_profile_applicable === false && hasEaaSection(content, fm.food_page_layout)) {
      inapplicableEaa.push({ slug, protein_g: nutrition.protein_g })
    }
    const bad = hasDownstreamMetaboliteTags(tags)
    if (bad.length) downstreamInTags.push({ slug, tags: bad })
  }

  return { missingEaa, inapplicableEaa, downstreamInTags }
}

/**
 * Hard citation-integrity failures (generator signatures). Does not rewrite pages.
 * Semantic relevance of a correctly joined key is a warning, not a hard fail.
 */
export function runCitationIntegrityValidation(foodsDir = FOODS_DIR_DEFAULT, slugFilter = null) {
  const dirAbs = path.resolve(process.cwd(), foodsDir)
  const slugs = getFoodSlugs(foodsDir).filter((s) => !slugFilter || s === slugFilter)
  const bibIndex = loadBibIndex()
  const hard = []
  const warnings = []
  const pages = []

  for (const slug of slugs) {
    const filePath = path.join(dirAbs, `${slug}.md`)
    if (!fs.existsSync(filePath)) continue
    const raw = fs.readFileSync(filePath, "utf8")
    pages.push({ slug, markdown: raw })
    const scan = scanFoodCitationIntegrity(raw, { slug, bibIndex })
    if (scan.hard.length) hard.push({ slug, issues: scan.hard })
    if (scan.warnings.length) warnings.push({ slug, issues: scan.warnings })
  }

  const identical = collectIdenticalHighlightWarnings(pages)
  return { hard, warnings, identical }
}
