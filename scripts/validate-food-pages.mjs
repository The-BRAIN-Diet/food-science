#!/usr/bin/env node
/**
 * Validates food pages against system/food-page-model.md (baseline)
 * and optionally system/food-page-schema.md (--canonical).
 */
import { runValidation, runCanonicalValidation, runCitationIntegrityValidation, FOODS_DIR_DEFAULT } from "./lib/food-page-validation.mjs"
import { runHealthBenefitSelectionValidation } from "./lib/food-benefit-selection.mjs"
import {
  printTruthLevelReport,
  runTruthLevelValidation,
  truthLevelHasFailures,
} from "./lib/food-truth-reconciliation.mjs"
import {
  printProvenanceReport,
  runProvenanceValidation,
} from "./lib/composition-provenance.mjs"

function parseArgs(argv) {
  const canonical = argv.includes("--canonical")
  const healthBenefits = argv.includes("--health-benefits")
  const foodsDirIdx = argv.indexOf("--foods-dir")
  const foodsDir =
    foodsDirIdx !== -1 && argv[foodsDirIdx + 1] ? argv[foodsDirIdx + 1] : FOODS_DIR_DEFAULT
  const slugIdx = argv.indexOf("--slug")
  const slug = slugIdx !== -1 && argv[slugIdx + 1] ? argv[slugIdx + 1] : null
  return { canonical, healthBenefits, foodsDir, slug }
}

function main() {
  const { canonical, healthBenefits, foodsDir, slug } = parseArgs(process.argv.slice(2))
  if (healthBenefits) {
    const failures = runHealthBenefitSelectionValidation(foodsDir, slug)
    for (const {slug: food, issues} of failures) {
      for (const issue of issues) console.error(`${food}: ${issue}`)
    }
    if (!failures.length) console.log("Health Benefits dispositions passed.")
    process.exitCode = failures.length ? 1 : 0
    return
  }
  const { missingEaa, inapplicableEaa, downstreamInTags } = runValidation(foodsDir)

  let exitCode = 0
  console.log("\n--- Food page validation (system/food-page-model.md) ---\n")

  if (missingEaa.length) {
    exitCode = 1
    console.log("FAIL: Missing required Essential Amino Acid Profile section:")
    missingEaa.forEach(({ slug: s, protein_g }) => console.log(`  - ${s}.md (protein_g: ${protein_g ?? "n/a"})`))
    console.log("")
  } else {
    console.log("OK: All verified protein-source pages have an EAA section.\n")
  }

  if (inapplicableEaa.length) {
    exitCode = 1
    console.log("FAIL: EAA section present where explicitly adjudicated not applicable:")
    inapplicableEaa.forEach(({ slug: s, protein_g }) => console.log(`  - ${s}.md (protein_g: ${protein_g ?? "n/a"})`))
    console.log("")
  } else {
    console.log("OK: No explicitly inapplicable page carries EAA filler.\n")
  }

  if (downstreamInTags.length) {
    exitCode = 1
    console.log("FAIL: Downstream metabolites must not be tagged as food substances:")
    downstreamInTags.forEach(({ slug: s, tags }) => console.log(`  - ${s}.md: ${tags.join(", ")}`))
    console.log("")
  } else {
    console.log("OK: No downstream metabolite tags found.\n")
  }

  if (canonical) {
    console.log("--- Canonical food page validation (system/food-page-schema.md) ---\n")
    const canonicalFailures = runCanonicalValidation(foodsDir, slug)
    if (canonicalFailures.length) {
      exitCode = 1
      console.log(`FAIL: ${canonicalFailures.length} page(s) not canonical${slug ? ` (${slug})` : ""}:`)
      for (const { slug: s, issues } of canonicalFailures) {
        console.log(`  ${s}.md:`)
        for (const issue of issues) {
          console.log(`    - ${issue}`)
        }
      }
      console.log("")
    } else {
      console.log(`OK: All checked pages match canonical structure${slug ? ` (${slug})` : ""}.\n`)
    }
  }

  if (canonical) {
    const selectionFailures = runHealthBenefitSelectionValidation(foodsDir, slug)
    for (const {slug: food, issues} of selectionFailures) {
      for (const issue of issues) console.error(`${food}: ${issue}`)
    }
    if (selectionFailures.length) exitCode = 1
  }

  const provenanceFailures = runProvenanceValidation(foodsDir, slug)
  printProvenanceReport(provenanceFailures)
  if (provenanceFailures.length) {
    exitCode = 1
  }

  const truthReport = runTruthLevelValidation(foodsDir, slug)
  printTruthLevelReport(truthReport)
  if (truthLevelHasFailures(truthReport)) {
    exitCode = 1
  }

  const citation = runCitationIntegrityValidation(foodsDir, slug)
  console.log("--- Food-page citation integrity (flags; does not rewrite) ---\n")
  if (citation.hard.length) {
    exitCode = 1
    console.log(`FAIL: ${citation.hard.length} page(s) still carry generator signatures:`)
    for (const { slug: s, issues } of citation.hard) {
      console.log(`  ${s}.md:`)
      for (const issue of issues) {
        console.log(`    - ${issue.id} (${issue.where}): ${issue.excerpt}`)
      }
    }
    console.log("")
  } else {
    console.log("OK: No Reports-on Highlights, abstract boilerplate, LaTeX debris, or split citations.\n")
  }
  if (citation.warnings.length) {
    console.log(`WARN: ${citation.warnings.length} page(s) need editorial relevance review:`)
    for (const { slug: s, issues } of citation.warnings.slice(0, 25)) {
      console.log(`  ${s}.md: ${issues.map((i) => i.id).join(", ")}`)
    }
    if (citation.warnings.length > 25) {
      console.log(`  … ${citation.warnings.length - 25} more`)
    }
    console.log("")
  }
  if (citation.identical.length) {
    console.log(`WARN: ${citation.identical.length} identical Highlights bullet(s) repeated across foods.`)
    for (const hit of citation.identical.slice(0, 10)) {
      console.log(`  ${hit.excerpt}`)
    }
    console.log("")
  }

  if (exitCode === 0) {
    console.log("Validation passed.\n")
  } else {
    console.log("Fix the issues above and re-run npm run nutrition:validate\n")
  }
  process.exit(exitCode)
}

main()
