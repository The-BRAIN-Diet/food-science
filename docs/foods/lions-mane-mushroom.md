---
id: lions-mane-mushroom
title: Lion's Mane Mushroom
sidebar_label: Lion's Mane Mushroom
description: "Edible mushroom containing fungal polysaccharides."
tags:
  - Food
  - Lion's Mane Mushroom
  - Vegan
  - Vegetarian
  - Vitamin B3
  - Polysaccharides
list_image: /img/foods/lions-mane-mushroom/lions-mane-mushroom_thumb.webp
nutrition_per_100g:
  kcal: 35.107387
  protein_g: 2.5
  fat_g: 0.2563
  carbs_g: 7.5897
  fibre_g: 4.376
  calcium_mg: 0
  iron_mg: 0.6883
  magnesium_mg: 11.72
  potassium_mg: 443.3
  zinc_mg: 0.7448
  selenium_ug: 1.773
  vitamin_b6_mg: 0.0655
  folate_ug: 29.58
nutrition_source:
  database: USDA FoodData Central
  food_name: Mushroom, lion's mane
  fdc_id: 1999626
  retrieval_method: API
  basis: per 100 g edible portion
  last_checked: '2026-03-14'
main_image: /img/foods/lions-mane-mushroom/lions-mane-mushroom_medium.webp
legacy_list_image: /img/foods/lions-mane-mushroom/lions-mane-mushroom_thumb.webp
legacy_main_image: /img/foods/lions-mane-mushroom/lions-mane-mushroom_medium.webp
nutrition_supplementary_sources:
  - key: polysaccharides_qual
    label: Polysaccharides
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Unveiling the Chemical Composition and Biofunctionality of Hericium spp.
      Fungi (2024). Review identifies polysaccharides isolated from H. erinaceus
      fruiting bodies, independently of mycelium-only compounds.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC11172836/
    source_group: hericium-polys
    public_note: Reported in Hericium erinaceus fruiting bodies.
    notes: Hericium erinaceus fruiting bodies
    source_reference: '#food-source-3'
  - key: vitamin_b3_qual
    label: Vitamin B3
    status: Present — quantity not established
    amount_display: Present
    source_note: >-
      Edible mushrooms for improved human health, food security and
      environmental sustainability: A critical review (2025). Composition table
      explicitly identifies niacin (B3) in Hericium erinaceus; no total
      B-vitamins inference or per-protein value used.
    public_display: table
    omit_substance_card: false
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    source_url: https://www.sciencedirect.com/science/article/abs/pii/S0048969725017334
    source_group: lions-niacin
    public_note: Reported in Hericium erinaceus fruiting body.
    notes: Hericium erinaceus fruiting body
    source_reference: '#food-source-4'
substance_relationships:
  - substance: Polysaccharides
    relationship: contains
    description: Reported in Hericium erinaceus fruiting bodies.
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    recovery_audit: lions-mane-mushroom|Polysaccharides
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Unveiling the Chemical Composition and Biofunctionality of Hericium spp.
      Fungi (2024)
    evidence_material: Hericium erinaceus fruiting bodies
    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC11172836/
    source_reference: '#food-source-3'
  - substance: Vitamin B3
    relationship: contains
    recovery_origin: legacy-tag-migration
    evidence_status: supported
    presence_status: presence_supported_amount_unavailable
    evidence_source: >-
      Edible mushrooms for improved human health, food security and
      environmental sustainability: A critical review (2025)
    evidence_material: Hericium erinaceus fruiting body
    source_url: https://www.sciencedirect.com/science/article/abs/pii/S0048969725017334
    description: Reported in Hericium erinaceus fruiting body.
    source_reference: '#food-source-4'
substance_review_candidates: []
food_page_layout: integrated
---

import {FoodOverview, FoodKeyNutritionalHighlights, FoodPageLeadSections, FoodNutrition, NutritionalGuidanceAndSafety, BiologicalContributions, FoodBenefitSummarySlot} from '@site/src/components/FoodPagePresentation';


<FoodOverview hasScience>

Lion’s mane is an edible mushroom with a shaggy fruiting body. It contributes fungal polysaccharides and has a different composition from concentrated or mycelial preparations.

</FoodOverview>

<FoodPageLeadSections>

<FoodKeyNutritionalHighlights>

- **Food form matters.** Experimental extracts, fruiting bodies and mycelium are distinct materials. The food panel does not establish a serving amount for particular extract constituents.

</FoodKeyNutritionalHighlights>

<NutritionalGuidanceAndSafety>

- **Portions & frequency.** A 75 g raw-weight portion is a practical example for a cooked side. Use the food panel for the mushroom itself.

</NutritionalGuidanceAndSafety>

</FoodPageLeadSections>

<section className="food-layout-context-panel" aria-labelledby="food-context">

## Food Context

### Preparation

Slice and sauté as an ingredient in vegetable dishes.

</section>

<FoodBenefitSummarySlot />

<FoodRecipes tag="Lion's Mane Mushroom" withHeading />

## Substances

<FoodSubstancesFromTable details={frontMatter} initiallyOpen={false} />

<FoodNutrition>

<NutritionTable details={frontMatter} />

</FoodNutrition>

<BiologicalContributions
  foodId={frontMatter.id}
/>

## References


<span id="food-source-1" />

[1] Mushrooms including lion's mane supply beta-glucans and fungal polysaccharides studied for immune and gut effects. Starck et al. 2024. [Mushrooms: a food-based solution to vitamin D deficiency to include in dietary guidelines](/docs/papers/BRAIN-Diet-References#starck_mushrooms_2024)

<span id="food-source-2" />

[2] Dietary bioactives from fungi may interact with gut microbiota composition. Yeo et al. 2023. [Influence of food-derived bioactives on gut microbiota compositions and their metabolites by focusing on neurotransmitters](/docs/papers/BRAIN-Diet-References#yeo_influence_2023)

<span id="food-source-3" />

[3] Review (2024). [Unveiling the Chemical Composition and Biofunctionality of Hericium spp. Fungi (2024)](/docs/papers/BRAIN-Diet-References#food_composition_0c4492e0f64c). Context for the tested Hericium materials and constituents.

<span id="food-source-4" />

[4] Review (2025). [Edible mushrooms for improved human health, food security and environmental sustainability: A critical review (2025)](/docs/papers/BRAIN-Diet-References#food_composition_6e9fdf0e9d35). Broad mushroom composition and food-context evidence.
