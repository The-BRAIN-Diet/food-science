import React from "react"
import {canonicalContainsRelationships, pendingFoodRelationship} from "@site/src/data/foodSubstanceRelationships.mjs"
import {relatedSubstancesForFood, relatedViaLabel} from "@site/src/data/relatedSubstanceRelationships.mjs"
import {usePluginData} from "@docusaurus/useGlobalData"
import Link from "@docusaurus/Link"
import styles from "../TagList/styles.module.css"
import InChIImage from "../InChIImage"
import {
  NUTRIENT_ORDER,
  NUTRIENT_LABELS,
  authorisedSpecificationSupportLabels,
  isPublicSupplementaryRow,
  isPublicTableKey,
  isTraceContribution,
  substanceLabelsOverlap,
} from "@site/src/data/nutritionTableMapping"

/**
 * Tag structure from Docusaurus
 */
interface Tag {
  label: string
  permalink?: string
}

/**
 * Document structure from category-listing plugin
 */
interface Document {
  title: string
  permalink: string
  description?: string
  order: number
  tags: Tag[]
  frontMatter: Record<string, unknown>
}

type TagToDocMap = Record<string, Document[]>

interface SupplementarySource {
  key: string
  label: string
  value?: number
  unit?: string
  range?: [number, number]
  amount_display?: string
  status?: string
  source_note: string
  /** Proximate and class rows can stay in the nutrition table without a substance card. */
  omit_substance_card?: boolean
}

interface FoodSubstancesFromTableProps {
  initiallyOpen?: boolean
  details: Record<string, unknown>
}

function DocItemImage({doc, caption, sourceUrl}: {doc: Document; caption?: string; sourceUrl?: string}) {
  const isSubstance = doc.permalink.includes("/substances/")
  const inchikey = doc.frontMatter.inchikey as string | undefined
  const inchiImage = doc.frontMatter.inchi_image as string | undefined
  const listImage = doc.frontMatter.list_image as string | undefined
  const ionNotation = doc.frontMatter.ion_notation as string | undefined
  const ionMatch = ionNotation?.match(/^([A-Za-z]+)(\d*[+-])$/)
  const ionBase = ionMatch?.[1] ?? ionNotation
  const ionCharge = ionMatch?.[2] ?? null
  const body = caption || (typeof doc.description === "string" ? doc.description : undefined)

  return (
    <article key={doc.title} className="margin-vert--lg">
      <div className={styles.columns}>
        <div className={styles.left}>
          {isSubstance && ionNotation ? (
            <span className="ion-notation-badge">
              {ionBase}
              {ionCharge ? <sup>{ionCharge}</sup> : null}
            </span>
          ) : isSubstance && inchiImage ? (
            <img src={inchiImage} alt="Chemical structure" className={styles.articleImage} />
          ) : isSubstance && inchikey ? (
            <InChIImage inchikey={inchikey} fallback={listImage} className={styles.articleImage} />
          ) : (
            <img src={listImage || "/img/icons/ingredients.svg"} className={styles.articleImage} />
          )}
        </div>
        <div className={styles.right}>
          <Link to={doc.permalink}>
            <h3>{doc.title}</h3>
          </Link>
          {body && <p>{body}</p>}
          {sourceUrl && <p><a href={sourceUrl}>Source</a></p>}
        </div>
      </div>
    </article>
  )
}

const CATEGORY_TAGS = new Set([
  "Substance",
  "Nutrient",
  "Bioactive",
  "Metabolite",
  "Vitamin",
  "Mineral",
  "Fatty Acid",
  "Amino Acid",
  "Polyphenol",
  "Carotenoid",
  "Flavonoid",
  "Terpene",
  "Omega-3 Fatty Acids",
  "Omega-6 Fatty Acids",
  "SCFAs",
  "Antioxidant",
  "Lipid",
  "Food",
  "Vegan",
  "Vegetarian",
  "Recipe",
  "Area",
  "Pufa",
  "Protein",
  "Fibre",
  "Condiments",
  "Dairy",
  "Yogurt",
  "Mushrooms",
  "Cacao",
  "Cocoa",
  "Fermented Vegetables",
  "Duckweed",
  "Lupins",
  "White Button Mushroom",
])

// Conceptual "category" substance docs that should not appear as
// individual entries on food pages (we only want concrete molecules
// like DHA, EPA, etc., not the umbrella category).
const EXCLUDED_SUBSTANCE_TITLES = new Set([
  "Omega-3 Fatty Acids",
  "Omega-3 Fatty Acids (EPA, DHA)",
  "Omega-6 Fatty Acids",
])

// Keys that should NOT appear as individual substances in the list
// (energy and macronutrient rows that are structural rather than
// distinct micronutrients or bioactives).
const EXCLUDED_SUBSTANCE_KEYS = new Set([
  "kcal",
  "protein_g",
  "fat_g",
  "sat_fat_g",
  "carbs_g",
  "sugar_g",
  "fibre_g",
  "omega3_mg", // aggregate; only show component rows (EPA, DHA, etc.) as substances
])

function substanceCardCaption(
  details: Record<string, unknown>,
  label: string,
  doc: Document | null,
): string | undefined {
  const map = details.substance_card_captions
  if (!map || typeof map !== "object" || Array.isArray(map)) return undefined
  const captions = map as Record<string, unknown>
  const candidates = [label, doc?.title, doc ? String(doc.title).split("(")[0].trim() : ""]
  for (const [key, value] of Object.entries(captions)) {
    if (typeof value !== "string" || !value.trim()) continue
    if (candidates.some((candidate) => candidate && substanceLabelsOverlap(candidate, key))) {
      return value.trim()
    }
  }
  return undefined
}

/**
 * FoodSubstancesFromTable
 *
 * Substances list for the canonical Three Sources of Truth: cards that already
 * have a supported nutrition-table row or an explicit occurrence record.
 * Not every table row becomes a card. Cards are not BRS mappings.
 */
export default function FoodSubstancesFromTable({
  details,
  initiallyOpen = true,
}: FoodSubstancesFromTableProps): React.ReactElement {
  const allTags = usePluginData("category-listing") as TagToDocMap

  if (!details) {
    return <div>Error: Food details (frontMatter) is required</div>
  }

  const nutrition = (details.nutrition_per_100g || {}) as Record<string, number | null | undefined>
  const rawSupplementary = (details.nutrition_supplementary_sources ||
    []) as SupplementarySource[]
  const supplementary = Array.isArray(rawSupplementary)
    ? rawSupplementary.filter((s) => {
        if (
          !s ||
          typeof s.key !== "string" ||
          typeof s.label !== "string" ||
          typeof s.source_note !== "string"
        ) {
          return false
        }
        const hasNumeric =
          typeof s.value === "number" && typeof s.unit === "string" && !Number.isNaN(s.value)
        const hasRange =
          Array.isArray(s.range) && s.range.length === 2 && s.range.every((n) => typeof n === "number" && Number.isFinite(n))
        const hasDisplay =
          typeof s.amount_display === "string" && s.amount_display.trim().length > 0
        const hasStatus = typeof s.status === "string" && s.status.trim().length > 0
        return hasNumeric || hasRange || hasDisplay || hasStatus
      })
    : []

  // Build substance name → document map (shared by editorial and analytical)
  const allDocs = Object.values(allTags).flat()
  const allSubstances = allDocs.filter((doc: Document) =>
    doc.permalink.includes("/substances/")
  )
  const uniqueSubstances = Array.from(
    new Map(allSubstances.map((doc: Document) => [doc.permalink, doc])).values()
  )

  const getSubstanceName = (title: string) => title.split("(")[0].trim()
  const substanceNameMap = new Map<string, Document>()

  uniqueSubstances.forEach((substance: Document) => {
    const substanceName = getSubstanceName(substance.title)
    if (EXCLUDED_SUBSTANCE_TITLES.has(substanceName)) {
      return
    }
    substanceNameMap.set(substanceName, substance)
    const sidebarLabel = substance.frontMatter.sidebar_label as string | undefined
    if (sidebarLabel) {
      const sidebarName = getSubstanceName(sidebarLabel)
      if (sidebarName !== substanceName) substanceNameMap.set(sidebarName, substance)
      substanceNameMap.set(sidebarLabel, substance)
    }
    substance.tags.forEach((tag: Tag) => {
      if (!CATEGORY_TAGS.has(tag.label)) {
        substanceNameMap.set(tag.label, substance)
      }
    })
  })

  // 1) Editorial: substances from frontMatter tags (Overview / literature)
  const foodTags = details.tags
  const foodTitle = String(details.title ?? "").trim()
  const foodId = String(details.id ?? "").trim()
  const foodSidebar = String(details.sidebar_label ?? foodTitle).trim()
  const isFoodIdentityTag = (tag: string): boolean => {
    const normalized = tag.trim()
    return (
      normalized === foodTitle ||
      normalized === foodSidebar ||
      normalized.toLowerCase().replace(/\s+/g, "-") === foodId.toLowerCase()
    )
  }
  const foodTagLabels = Array.isArray(foodTags)
    ? (foodTags as unknown[]).map((tag: unknown) => {
        if (typeof tag === "string") return tag
        if (typeof tag === "object" && tag !== null && "label" in tag) {
          return (tag as {label: string}).label
        }
        return String(tag)
      })
    : []
  const editorialTagLabels = foodTagLabels.filter(
    (tag: string) => !CATEGORY_TAGS.has(tag) && !isFoodIdentityTag(tag)
  )
  const editorialDocs = Array.from(
    new Map(
      editorialTagLabels
        .map((tag: string) => substanceNameMap.get(tag))
        .filter((doc: Document | undefined): doc is Document => doc !== undefined)
        .map((doc: Document) => [doc.permalink, doc] as [string, Document])
    ).values()
  ).filter((doc: Document) => {
    const substanceName = getSubstanceName(doc.title)
    return !isTraceContribution(details, substanceName) && !isTraceContribution(details, doc.title)
  })
  editorialDocs.sort((a: Document, b: Document) => {
    const orderCompare = (a.order ?? 0) - (b.order ?? 0)
    if (orderCompare !== 0) return orderCompare
    return a.title.localeCompare(b.title)
  })

  // 2) Analytical: compounds from nutrition table (USDA / compositional data)
  const tableLabels: string[] = []
  for (const key of NUTRIENT_ORDER) {
    if (EXCLUDED_SUBSTANCE_KEYS.has(key)) continue
    if (!isPublicTableKey(details, key)) continue
    const value = nutrition[key]
    if (value != null && typeof value === "number" && value > 0) {
      tableLabels.push(NUTRIENT_LABELS[key]?.label ?? key)
    }
  }
  for (const sup of supplementary) {
    if (sup.omit_substance_card) continue
    if (!isPublicSupplementaryRow(details, sup)) continue
    tableLabels.push(sup.label)
  }
  for (const label of authorisedSpecificationSupportLabels(details)) {
    tableLabels.push(label)
  }
  const labelsInOrder = supplementary
    .filter((sup) => !sup.omit_substance_card && isPublicSupplementaryRow(details, sup))
    .map((sup) => sup.label)
  const resolveSubstanceDoc = (label: string): Document | undefined => {
    const exact = substanceNameMap.get(label)
    if (exact) return exact
    for (const [key, doc] of substanceNameMap) {
      if (substanceLabelsOverlap(label, key)) return doc
    }
    return undefined
  }

  const analyticalResolved = labelsInOrder.map((label) => ({
    label,
    doc:
      label.trim().toLowerCase() === "lutein + zeaxanthin"
        ? null
        : (resolveSubstanceDoc(label) ?? null),
  }))

  // Explicit canonical occurrence records carry independent qualitative evidence.
  // Their display does not depend on a quantity or a nutrition-table admission.
  const directEdges = canonicalContainsRelationships(details)
  const explicitPresence = (label: string): boolean =>
    directEdges.some((edge) => substanceLabelsOverlap(edge.substance, label))

  const rowBacked = (label: string): boolean =>
    tableLabels.some((tableLabel) => substanceLabelsOverlap(label, tableLabel))

  // The composition panel stores one combined analyte. It must not be presented
  // as lutein alone or as zeaxanthin alone.
  const combinedXanthophyllOnly = (label: string): boolean => {
    const base = getSubstanceName(label)
    if (base !== "Lutein" && base !== "Zeaxanthin") return false
    const ownRow = tableLabels.some((tableLabel) => getSubstanceName(tableLabel) === base)
    const combined = tableLabels.some(
      (tableLabel) => tableLabel.trim().toLowerCase() === "lutein + zeaxanthin",
    )
    return combined && !ownRow
  }

  // Union: editorial tags that already have a table row, then public supplementary
  // analytes not already listed. Not every table row becomes a card.
  const seenPermalinks = new Set<string>()
  const seenLabels = new Set<string>()
  type Entry = { label: string; doc: Document | null }
  const merged: Entry[] = []
  for (const doc of editorialDocs) {
    const baseTitle = getSubstanceName(doc.title)
    if (EXCLUDED_SUBSTANCE_TITLES.has(baseTitle)) continue
    if (pendingFoodRelationship(details, baseTitle, substanceLabelsOverlap)) continue
    if (!explicitPresence(baseTitle) && (combinedXanthophyllOnly(baseTitle) || combinedXanthophyllOnly(doc.title))) continue
    if (!explicitPresence(baseTitle) && !rowBacked(baseTitle) && !rowBacked(doc.title)) continue
    seenPermalinks.add(doc.permalink)
    seenLabels.add(baseTitle)
    merged.push({ label: baseTitle || doc.title, doc })
  }
  for (const { label, doc } of analyticalResolved) {
    if (pendingFoodRelationship(details, label, substanceLabelsOverlap)) continue
    if (doc) {
      const baseTitle = getSubstanceName(doc.title)
      if (EXCLUDED_SUBSTANCE_TITLES.has(baseTitle)) continue
      if (seenPermalinks.has(doc.permalink)) continue
      seenPermalinks.add(doc.permalink)
    } else {
      if (seenLabels.has(label)) continue
      seenLabels.add(label)
    }
    merged.push({ label, doc })
  }

  for (const edge of directEdges) {
    // Explicit class records remain traceable even when inferred class cards are excluded.
    const doc = resolveSubstanceDoc(edge.substance) || uniqueSubstances.find(candidate => substanceLabelsOverlap(candidate.title, edge.substance))
    if (!doc || seenPermalinks.has(doc.permalink)) continue
    seenPermalinks.add(doc.permalink)
    merged.push({label: edge.substance, doc})
  }

  const related = relatedSubstancesForFood(details)
  const relatedSection = related.length ? (
    <section className="related-substances" aria-label="Related substances">
      <h3>Related Substances</h3>
      <ul>
        {related.map((item) => (
          <li
            key={`${item.related_id}:${item.intermediate_id}:${item.preparation || ""}`}
            title={[item.preparation, item.limitation, ...(item.evidence?.citation_keys || [])]
              .filter(Boolean)
              .join(" ")}
          >
            <Link to={item.related_href}>{item.related_label}</Link>
            {" — via "}
            {relatedViaLabel(item.intermediate_label)}
            {" · "}
            {item.relationship_label}
            {item.contained_amount?.display
              ? `. ${item.intermediate_label} ${item.contained_amount.display}.`
              : "."}
          </li>
        ))}
      </ul>
    </section>
  ) : null

  if (merged.length === 0) {
    return (
      <div className="bok-tag-list">
        <p style={{fontStyle: "italic"}}>
          No evidenced substance relationships are currently available.
        </p>
        {relatedSection}
      </div>
    )
  }

  return (
    <div className="bok-tag-list">
      <details open={initiallyOpen}>
        <summary
          style={{
            cursor: "pointer",
            fontWeight: "normal",
            padding: "0.5rem 0",
            userSelect: "none",
            listStyle: "none",
            color: "var(--ifm-color-primary)",
          }}
        >
          {merged.length} substance{merged.length !== 1 ? "s" : ""} in this food
        </summary>
        <div style={{marginTop: "1rem"}}>
          {merged.map(({label, doc}) => {
            const edge = directEdges.find((edge) => substanceLabelsOverlap(edge.substance, label))
            const caption = edge?.recovery_origin ? edge.description : (substanceCardCaption(details, label, doc) || edge?.description)
            return doc ? (
              <DocItemImage key={doc.permalink} doc={doc} caption={caption} sourceUrl={edge?.source_reference} />
            ) : (
              <div key={label} style={{marginBottom: "0.75rem"}}>
                <strong>{label}</strong>
                {caption && <p style={{marginTop: "0.25rem"}}>{caption}</p>}
              </div>
            )
          })}
        </div>
      </details>
      {relatedSection}
    </div>
  )
}
