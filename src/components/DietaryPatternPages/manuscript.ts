// Adapted from the owner's manuscript, §6.2. The canonical pattern registry
// owns identifiers, system relevance and membership criteria.
export const manuscript = {
  'mitochondrial-nutrient-complementarity': {
    summary: 'Cells draw on different nutrients to make, buffer and protect their energy supply.',
    body: [
      'Riboflavin and iron support distinct steps in energy metabolism. Creatine buffers short-term energy demand, carnitine helps move fatty acids into mitochondria, and coenzyme Q10 participates in electron transport. Foods differ in which of these resources they provide. Tissue availability also depends on synthesis, transport and local reserves.',
      'A cross-sectional study found comparable creatine concentrations in one brain region in healthy vegetarians and omnivores despite different dietary intakes. A separate high-dose creatine trial during acute sleep deprivation found partial improvements in selected outcomes. That stressed, supplementary exposure does not establish a routine requirement or a general benefit. The manuscript also asks whether consistency of provision over time matters for cognitive stability. This remains a question for longitudinal research.',
    ],
    references: [
      ['Solis et al. (2014) · Brain creatine in vegetarians and omnivores', 'https://doi.org/10.1017/S0007114513003802'],
      ['Gordji-Nejad et al. (2024) · Creatine during sleep deprivation', '/docs/papers/BRAIN-Diet-References#gordji-nejad_creatine_sleep_2024'],
    ],
  },
  'protein-diversity': {
    summary: 'Protein foods differ in the amino acids, minerals and other nutrients they bring to a meal.',
    body: [
      'Beans, grains, nuts, seeds and animal-derived foods can make different contributions to the amino acid supply. Their added value also depends on the rest of the food: pulses bring fibre, for example, while some fish bring long-chain omega-3 fats. The useful comparison is between portions and preparations across the diet.',
      'Vogliano and colleagues profiled 443 foods and matched environmental data for 388. The differences within and between groups support a more discriminating choice of protein sources. The manuscript also identifies edible co-products such as offal as a possible way to make better use of animal foods. Nutrient density, safety and environmental impact depend on the food and its production.',
    ],
    references: [
      ['Vogliano et al. (2026) · Protein quality and environmental sustainability across foods', 'https://doi.org/10.1038/s41538-026-01161-3'],
    ],
  },
  'plant-diversity': {
    summary: 'A mix of plant foods supplies different fibres, micronutrients and bioactive compounds.',
    body: [
      'Pulses, grains, vegetables, fruits, nuts and seeds contribute different food matrices. Some fibres reach the large intestine, where microbes can ferment them. The type of fibre and the resident microbes influence which metabolites are produced. One human study comparing resistant starches and inulin found different short-chain fatty acid responses across fibres and individuals.',
      'The framework combined standard composition databases with primary research and specialist resources such as Phenol-Explorer. When a plant compound lacks a measured value for the relevant food or preparation, its documented presence cannot stand in for a serving amount. This prevents better-studied foods from automatically being treated as better choices.',
    ],
    references: [
      ['Baxter et al. (2019) · Human responses to three fermentable fibres', '/docs/papers/BRAIN-Diet-References#baxter_fermentable_fibers_2019'],
      ['Neveu et al. (2010) · Phenol-Explorer', '/docs/papers/BRAIN-Diet-References#neveu_phenol-explorer_2010'],
    ],
  },
  'marine-foods': {
    summary: 'Marine foods supply different amounts and forms of long-chain omega-3 fats and complementary nutrients.',
    body: [
      'Fish, roe and bivalves differ in EPA, DHA, protein, vitamin B12, minerals and the forms in which their fats are carried. The manuscript connects phospholipid metabolism and one-carbon pathways with the mechanisms that deliver DHA to the brain. Mechanisms of delivery do not establish that one food raises brain DHA more than another.',
      'Bivalves and roe can broaden marine nutrient provision. Using edible processing co-products may improve utilisation, and the environmental effects of aquaculture depend on the species and production system. Algal oils can supply preformed DHA, and some formulations also supply EPA. One study found similar DHA bioavailability from the tested algal capsules and cooked salmon; other nutrients, products and lipid forms require separate comparison.',
    ],
    references: [
      ['Nguyen et al. (2014) · Transport of DHA in a specific molecular form', '/docs/papers/BRAIN-Diet-References#nguyen_mfsd2a_transporter_dha_2014'],
      ['Arterburn et al. (2008) · Algal capsules and salmon', '/docs/papers/BRAIN-Diet-References#arterburn_algal_2008'],
    ],
  },
  'one-carbon-and-phospholipid-support': {
    summary: 'Folate, vitamin B12, choline and related nutrients serve complementary roles in one-carbon metabolism and membrane synthesis.',
    body: [
      'Folate and vitamin B12 participate in recycling homocysteine to methionine. Betaine can provide a separate route in certain tissues. Methionine helps supply methyl groups, while choline can contribute to phosphatidylcholine, a major membrane lipid. Foods can supply these resources in different combinations.',
      'This links the manuscript’s one-carbon complementarity pattern with marine foods and neuronal membrane biology. An individual food may provide a nutrient without demonstrating a change in methylation or phospholipid synthesis. The relevance labels describe the pattern’s documented connections across the framework.',
    ],
    references: [
      ['Folate and B12-dependent remethylation', '/docs/biological-targets/brs2/fm1/brs2-fm1-pm1-folate-b12-dependent-homocysteine-remethylation'],
      ['Phosphatidylcholine formation', '/docs/biological-targets/brs2/fm3/brs2-fm3-pm7-phosphatidylcholine-formation'],
    ],
  },
  'antioxidant-network-support': {
    summary: 'Different foods contribute to antioxidant enzymes, membrane protection and the recycling of antioxidants.',
    body: [
      'Vitamin E helps protect membrane lipids, and vitamin C can take part in antioxidant recycling. Minerals and amino acids can supply other parts of the network, including enzyme cofactors and precursors used to make glutathione.',
      'A stable-isotope study found that vitamin C supplementation slowed the accelerated disappearance of alpha- and gamma-tocopherol in smokers. The result illustrates complementarity under the conditions studied. It does not show that an individual food pairing produces the same effect or that more antioxidant intake is always better.',
    ],
    references: [
      ['Bruno et al. (2006) · Vitamin C and tocopherol retention in smokers', '/docs/papers/BRAIN-Diet-References#bruno_retention_2006'],
    ],
  },
  'fermented-foods--provisional': {
    summary: 'Fermentation changes a food before it is eaten, creating a dietary exposure distinct from fermentable fibre.',
    body: [
      'Fermented vegetables, cultured dairy and fermented soy are different foods. Starting ingredients, microbes, processing and storage influence what is consumed, including whether live cultures are present and how much salt the portion supplies.',
      'A human diet intervention found changes in microbiome diversity and selected inflammatory markers in the group assigned to eat more fermented foods. That result supports further investigation of the pattern. It does not establish that every fermented food, preparation or dose produces a similar response. The framework retains its provisional status.',
    ],
    references: [
      ['Wastyk et al. (2021) · Fermented-food and high-fibre dietary interventions', '/docs/papers/BRAIN-Diet-References#wastyk_gut-microbiota-targeted_2021'],
    ],
  },
  'polyphenol-rich-foods': {
    summary: 'Different foods supply different families of polyphenols, which are handled differently by the body and gut microbes.',
    body: [
      'Berries can contribute anthocyanins, while other foods supply flavonols, chlorogenic acids or ellagitannins. The manuscript connects these profiles with research on vascular function, inflammatory regulation and microbial metabolism. A result for one compound or a concentrated preparation cannot be transferred to all polyphenol-rich foods.',
      'Some polyphenols are transformed by gut microbes, and individuals may produce different metabolites from the same food. Composition coverage often varies by compound, cultivar and preparation. The pattern therefore considers complementary sources and keeps gaps in analytical coverage visible rather than treating available rankings as a complete picture.',
    ],
    references: [
      ['Neveu et al. (2010) · Phenol-Explorer composition database', '/docs/papers/BRAIN-Diet-References#neveu_phenol-explorer_2010'],
      ['Polyphenol biotransformation and microbial metabolites', '/docs/biological-targets/brs5/fm2/brs5-fm2-pm6-polyphenol-biotransformation-and-mitochondrial-relevant-metabolite-generation'],
    ],
  },
};

export const manuscriptOrder = Object.keys(manuscript);
