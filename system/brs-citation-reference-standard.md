# BRS Citation & Reference Standard

Authoritative citation rules for **all BRS pages** (BRS hubs, FM, PM, SM, KC) and BRS templates. Food pages follow `system/food-page-schema.md`.

---

## Purpose

BRS pages are scientific framework pages that explain biological systems, functional mechanisms, and their supporting evidence.

The citation system should allow readers to:

- Identify supporting evidence while reading.
- Understand the relevance of cited studies.
- Access complete citation details through the Master BRAIN Diet Bibliography.
- Maintain a professional scientific style without disrupting readability.

**References stay with the page they support.** In Biological Relevance and in every other section, do not cite a study because another PM uses it. A reference may appear on this page only when it supports a claim about this page’s own mechanism. A sentence that only sets a boundary with a neighbouring PM names that PM, for example “see PM2”, and carries no citation.

---

## Inline Citations (Body Text)

Use **author–year** citations within square brackets on BRS hubs, SM, KC and
legacy PM pages. FM and canonical PM pages use the linked author–year + numbered format
defined below.

**Format:**

```text
[Author et al., Year]
```

**Examples:**

```text
Omega-3 fatty acids influence membrane composition and neuronal signalling [Bazinet & Layé, 2014].

Circadian regulation is closely linked to NAD⁺ metabolism through NAMPT-mediated pathways [Ramsey et al., 2009].

Sleep disruption may influence metabolic and neuroendocrine regulation [Nakahata et al., 2009].
```

### Multiple Citations

When multiple studies support the same statement:

```text
[Ramsey et al., 2009; Nakahata et al., 2009]
```

or

```text
[Bazinet & Layé, 2014; Gómez-Pinilla, 2008; Calder, 2020]
```

List studies in the order most relevant to the claim.

### Citation Rules

**Use citations when:**

- Making factual biological claims.
- Referring to mechanistic evidence.
- Describing intervention effects.
- Discussing physiological relationships.
- Referring to research findings.

**Do not use citations:**

- For definitions that are already established within the framework.
- For section headings.
- Excessively within bullet lists where evidence is already captured elsewhere.

**Do not use in body text:**

- Numeric-only refs (`[1]`, `[2]`) without author text on first mention.
- Markdown bibliography links in running prose — the References section carries the link.

### FM and canonical PM pages

Reserve numbered PM References and the master bibliography for academic publications. Cite database accessions, reaction records and food composition records through direct authoritative links in database verification or Evidence & Audit. Academic papers describing a database remain eligible for the bibliography.

On first mention of a study within an FM or PM section, render `Author et al. (year) [n]`;
name both authors as `Author and Author (year) [n]`. The square-bracket number
links to that study's anchored entry in the target page’s §8 (`fm-ref-n` for FM; `pm-ref-n` for PM). Later mentions in the same section
may use the linked `[n]` alone.

Author text, year, number and link must be generated from the same canonical target-page
reference record. Do not hand-author author–year text beside an independently
generated number.

---

## References Section

Every BRS page should include a dedicated **References** section at the bottom of the page.

**Format:**

```text
Author et al. (Year) — Short Descriptive Study Topic
```

The reference label should explain **why the study is relevant** to the page. Readers should understand the role of the study without opening the paper.

### Reference Examples

Good examples:

```text
Ramsey et al. (2009) — Circadian Control of NAD⁺ Biosynthesis

Nakahata et al. (2009) — CLOCK–SIRT1 Regulation of NAD⁺ Metabolism

Bazinet & Layé (2014) — Omega-3 Fatty Acids and Brain Function

Calder (2020) — Omega-3 Effects on Inflammation and Immune Function

Zelicha et al. (2022) — Green Mediterranean Diet and Visceral Fat Reduction
```

### Description Rules

Descriptions should:

- Explain the biological relevance of the study.
- Summarise the mechanism, intervention, or key finding.
- Help readers understand why the study is cited.
- Be concise and readable.
- Typically contain **3–12 words**.

### Do Not Use

Avoid:

```text
Ramsey et al. (2009)
```

No relevance is provided.

Avoid:

```text
Nature (2009)
```

Journal names are not informative.

Avoid:

```text
Supporting Study
```

Generic placeholders do not explain why the study is cited.

Avoid:

```text
PMID: 19299583
```

Identifiers belong in the bibliography.

Avoid:

```text
NAD+, Metabolism and Circadian Rhythms Through NAMPT Signalling and SIRT1 Regulation in Mammalian Systems
```

Full paper titles reduce readability.

Avoid:

```text
Review Paper
Human Study
Animal Study
```

These labels provide little practical value.

---

## Bibliography Linking

Every reference in the References section must link to the corresponding entry in the **Master BRAIN Diet Bibliography**.

**Markdown pattern:**

```markdown
- [Author et al. (Year) — Short Descriptive Study Topic](/docs/papers/BRAIN-Diet-References#citation_key)
```

The Master BRAIN Diet Bibliography is the authoritative source for:

- Full bibliographic citation
- DOI or permanent identifier
- Publication details
- External paper or source link
- Additional metadata

The BRS page displays only the concise descriptive reference label; the bibliography holds complete metadata.

**Citation keys** must exist in `static/bibtex/BRAIN-diet.bib`. Verify entries survive deduplication on the global references page (unique DOI/URL).

---

## Authoring Rule

When creating a reference label, ask:

> Why is this paper relevant to this page?

The answer becomes the descriptive study topic (the text after `—`).

Readers should scan the References section and immediately understand each study's purpose without opening the paper, while retaining full access through the Master BRAIN Diet Bibliography.

---

## Spreadsheet / Front Matter

`key_studies` and `references` fields should use:

```text
Author et al. (Year) — Short Descriptive Study Topic | citation_key
```

One per line or semicolon-separated. The descriptive topic is required for ingestion into page References sections.

---

## Related Files

| File | Role |
|------|------|
| `system/brs-page-schema.md` | BRS hub pages |
| `system/functional-mechanism-schema.md` | FM pages |
| `system/primary-mechanism-schema.md` | PM pages |
| `system/specific-mechanism-schema.md` | SM pages |
| `system/key-constraint-schema.md` | KC pages |
| `system/mechanism-page-section-prose.md` | Section prose + citation placement |
| `system/templates/*.mdx` | Authoring shells |

## Withdrawal of PM-local source audit annexes — owner instruction, 4 November 2026

Do not render “PM-local source records”, “Additional PM-local source records”, historical reference narratives or source-retrieval/appraisal logs after References on any PM. These annexes are withdrawn, not relocated to another public tab. Preserve scientific citations and immutable SEC records. References remain numbered, concise Author (Year) — descriptive topic links to the master bibliography; DOI-only labels and local audit-record destinations are not substitutes. Stable historical citation anchors may remain as invisible aliases beside the corresponding numbered reference. Missing metadata must be verified, not invented. Reference regeneration must reject a reintroduced audit annex.
