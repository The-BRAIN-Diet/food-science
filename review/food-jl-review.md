# Batch J–L and Advanced Nutrition source review

Scope is 16 active foods by displayed title. The lupin alias is excluded. Fourteen pages were migrated and the specialist Kimchi and Beef Liver implementations were checked in place. The source candidate is based on the local G–I closeout at `73a1fc92`. G–I stays local.

Start 2026-12-18T18:01:22Z. Measured through the final responsive checks and review preparation at 2026-12-18T18:10:21Z, or 8m 59s. No deployment wait.

## Shared food template

The exhaustive matrix was removed from Advanced Nutrition. Existing composition, bioactive and preparation content remains available. Advanced links to the canonical Nutrition and Explore the Evidence disclosures. The Food Wheel link has been removed from Advanced pending the rest of the EXEC. Explore the Evidence retains the principal scientific rows and a compact list of other verified PM records. The legacy food evidence disclosure and recipe renderer remain in place.

## Page review

| Food preview | Dispositions | Principal rows | Evidence or preparation note |
| --- | ---: | ---: | --- |
| [Jerusalem Artichokes](http://127.0.0.1:4201/docs/foods/jerusalem-artichokes/) | 3 | 0 | Fructan observation and preparation boundary. Total fructans are distinct from defined FOS/GOS exposures. |
| [Kale](http://127.0.0.1:4201/docs/foods/kale/) | 21 | 3 | Vitamin C, vitamin A and manganese use the raw 50 g panel. |
| [Kefir](http://127.0.0.1:4201/docs/foods/kefir/) | 0 | 0 | Fermented Foods remains provisional. Composition applies to the named plain kefir. |
| [Kidney Beans](http://127.0.0.1:4201/docs/foods/kidney-beans/) | 15 | 3 | Promotes folate, iron and magnesium on the dry-ingredient basis. EFSA cooking precaution remains visible. |
| [Kidney](http://127.0.0.1:4201/docs/foods/kidney/) | 6 | 1 | Promotes iron at 75 g raw weight. High B12, selenium and riboflavin are composition guidance. |
| [Kimchi](http://127.0.0.1:4201/docs/foods/kimchi/) | 11 | 3 | Preserves the specialist implementation and its three qualified study rows. |
| [Kombucha](http://127.0.0.1:4201/docs/foods/kombucha/) | 0 | 0 | Provision varies by product. The provisional fermentation contribution does not imply probiotic efficacy. |
| [Lamb](http://127.0.0.1:4201/docs/foods/lamb/) | 16 | 2 | Zinc uses the conservative EFSA reference. Creatine is qualitative without a serving amount. |
| [Leeks](http://127.0.0.1:4201/docs/foods/leeks/) | 1 | 0 | Plant Diversity, with raw bulb and lower-leaf composition kept distinct from cooked provision. |
| [Lemon Balm Tea](http://127.0.0.1:4201/docs/foods/lemon-balm-tea/) | 0 | 0 | Brewed cup remains composition-unquantified. Extract findings stay outside brewed-tea claims. |
| [Lemon](http://127.0.0.1:4201/docs/foods/lemon/) | 6 | 0 | Existing flavanone highlights retained. Juice, raw fruit and recovered peel pectin are separate forms. |
| [Lentils](http://127.0.0.1:4201/docs/foods/lentils/) | 15 | 2 | Promotes folate and iron on the dry-ingredient basis. Cooked cystine and protein evidence retained in Advanced. |
| [Lion's Mane Mushroom](http://127.0.0.1:4201/docs/foods/lions-mane-mushroom/) | 1 | 0 | Whole mushroom composition stays separate from extracts and mycelium. |
| [Liver (beef)](http://127.0.0.1:4201/docs/foods/liver/) | 25 | 6 | Preserves the six reviewed rows and 30 g raw serving. Retains the previously approved iron placement. |
| [Lumpfish Roe](http://127.0.0.1:4201/docs/foods/lumpfish-roe/) | 7 | 0 | Marine Foods as a small garnish. Product and salt variability preserved. No generic EPA/DHA serving estimate. |
| [Lupins](http://127.0.0.1:4201/docs/foods/lupins/) | 18 | 0 | Raw-seed panel does not quantify the drained ready-to-eat serving. BfR alkaloid guidance remains visible. |

## Verification and release limits

- All 16 passed scoped canonical and citation validation, MDX compilation and the omission gate against the shared verified mapping artifact. The new ledger has 145 J–L dispositions and 20 principal rows. Kimchi’s static study IDs are verified from its existing canonical module. The validated upper limit remains six.
- All 16 rendered at 1,280 and 390 pixels with the guidance and evidence sections and no page-level horizontal overflow. Lentils retained the cooked-cystine evidence in Advanced, with the old matrix absent.
- The 995-connection release artifact, scientific records, rankings and evidence pins were not changed. Earlier A–I decisions are preserved. Six existing A–C composition records have additional dispositions because the matcher now detects them. The current uncommitted mapping artifact has 70 earlier disposition mismatches across 24 A–I foods. Running the previous and current validators against that same artifact returned identical mismatches for the earlier foods. Full catalogue validation requires reconciliation to a common approved mapping artifact before publication.
- Nine focused relationship and Wheel template tests passed. Four original Wheel navigation tests fail against existing ranking-count expectations or a missing historical fixture. This change touches neither the original Wheel navigation implementation nor its datasets.
- No push, full build or production deployment. The consolidated package is held locally until the rest of the EXEC arrives.

## Targeted source-review corrections

[Independent review](https://chatgpt.com/c/6b112aa3-a6b8-83ed-ba8a-4c5156619335) of `317bea9e` reconciled 140 dispositions and 20 principal rows and identified the following corrections. This candidate keeps the same principal rows and now has 145 J–L dispositions.

- Removed the Food Wheel link from Explore the Evidence and reverted the Wheel preselection code to the local G–I baseline. Advanced Nutrition retains composition content without the exhaustive matrix. Additional verified PM links remain under Explore the Evidence.
- Added dispositions for kaempferol in Kale and Leeks, eriocitrin and hesperidin in Lemon and fruiting-body polysaccharides in Lion’s Mane. Six earlier recognised composition records received additive dispositions. No earlier decision changed.
- Restored the distinction between combined and separate kale pigments. Narrowed inherited references to the actual preparations and endpoints studied. Clarified pulse complementarity, distinguished lupin allergy from peanut cross-reactivity and removed headings that had no validated amino-acid profile.
- Targeted canonical, citation, MDX and omission checks passed. The published ranking snapshot and all existing admission and evidence records were preserved. No push or full build.
