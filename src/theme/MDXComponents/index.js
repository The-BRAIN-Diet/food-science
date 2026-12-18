import DietaryPathways from '@site/src/components/DietaryPathways';
import Stage2Review from '@site/src/components/Stage2Review';
import EvidenceGaps from '@site/src/components/EvidenceGaps';
import React from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import MDXComponents from '@theme-original/MDXComponents';
import Collapse from '../Collapse';
import TagList from '../TagList';
import SubstanceList from '../SubstanceList';
import FolderList from '../FolderList';
import BibTexReferences from '../BibTexReferences';
import DocTagDocListPage from '../DocTagDocListPage';
import FoodMatrix from '../FoodMatrix';
import SubstanceMatrix from '../SubstanceMatrix';
import RecipeMatrix from '../RecipeMatrix';
import RecipeFoods from '../RecipeFoods';
import RecipeNutrition from '../RecipeNutrition';
import RecipeCalculationDefault from '../RecipeCalculationDefault';
import FoodSubstances from '../FoodSubstances';
import FoodSubstancesFromTable from '../FoodSubstancesFromTable';
import TherapeuticAreaMatrix from '../TherapeuticAreaMatrix';
import TherapeuticAreaFoodSpreadsheet from '../TherapeuticAreaFoodSpreadsheet';
import SubstanceRecipes from '../SubstanceRecipes';
import SubstanceFoods from '../SubstanceFoods';
import DietaryOriginProjection from '../DietaryOriginProjection';
import FoodRecipes from '../FoodRecipes';
import FoodShoppingList from '../FoodShoppingList';
import NutritionTable from '../../components/NutritionTable';
import FoodEffectIcon from '../../components/FoodEffectIcon';
import FoodEffect from '../../components/FoodEffect';
import PhenomeBibLinks from '../../components/PhenomeBibLinks';
import PhenomeScoringKey from '../../components/PhenomeScoringKey';
import ScientificFinding from '../../components/ScientificFinding';
import ScientificHypothesis from '../../components/ScientificHypothesis';
import EvidenceConfidenceIndicator from '../../components/EvidenceConfidenceIndicator';
import EvidencePresentation from '../../components/EvidencePresentation';
import ContentTabSummary from '../../components/ContentTabSummary';
import PhenomeRegistry from '../PhenomeRegistry';
import PhenomeDetail from '../PhenomeRegistry/PhenomeDetail';
import TherapeuticAreaDetail from '../TherapeuticAreaDetail';
import FrameworkReviewRegister from '../../components/ReviewCorrections/PublicRegister';
import AdvancedNutrition, {TherapeuticAreaResearch} from '../../components/AdvancedNutrition';
import AccessibleMermaid from '../../components/AccessibleMermaid';
import Mermaid from '@theme/Mermaid';
import {IconPageScope, pageHeadingIcons, PlatformIcon} from '../../components/PlatformIcons';

function RegisteredAnchor({as: Element, id, ...props}) {
  useBrokenLinks().collectAnchor(id);
  return <Element id={id} {...props} />;
}

function EvidenceAuditLink({fragment, children}) {
  return <a href={`?review=1#${fragment}`}>{children}</a>;
}

function withSectionIcon(Heading) {
  return function SectionHeading({children, ...props}) {
    const scope = React.useContext(IconPageScope);
    const icon = scope && Object.hasOwn(pageHeadingIcons[scope], props.id)
      ? pageHeadingIcons[scope][props.id]
      : null;
    const isLegacyHighlight = (scope === 'food' || scope === 'legacy-food')
      && (props.id === 'other-nutritional-highlights' || props.id === 'nutritional-highlights');
    return <Heading {...props}>{icon && <PlatformIcon name={icon} />}{isLegacyHighlight ? 'Key Nutritional Highlights' : children}</Heading>;
  };
}

export default {
  RegisteredAnchor,
  EvidenceAuditLink,
  ...MDXComponents,
  h2: withSectionIcon(MDXComponents.h2),
  h3: withSectionIcon(MDXComponents.h3),
  Stage2Review,
  EvidenceGaps,
  Collapse,
  TagList,
  SubstanceList,
  FolderList,
  BibTexReferences,
  DocTagDocListPage,
  FoodMatrix,
  SubstanceMatrix,
  RecipeMatrix,
  RecipeFoods,
  RecipeNutrition,
  RecipeCalculationDefault,
  FoodSubstances,
  FoodSubstancesFromTable,
  NutritionTable,
  FoodEffectIcon,
  FoodEffect,
  TherapeuticAreaMatrix,
  TherapeuticAreaFoodSpreadsheet,
  SubstanceRecipes,
  SubstanceFoods,
  DietaryOriginProjection,
  DietaryPathways,
  FoodRecipes,
  FoodShoppingList,
  PhenomeBibLinks,
  PhenomeScoringKey,
  ScientificFinding,
  ScientificHypothesis,
  EvidenceConfidenceIndicator,
  EvidencePresentation,
  ContentTabSummary,
  PhenomeRegistry,
  PhenomeDetail,
  TherapeuticAreaDetail,
  FrameworkReviewRegister,
  AdvancedNutrition,
  TherapeuticAreaResearch,
  AccessibleMermaid,
  Mermaid,
};
