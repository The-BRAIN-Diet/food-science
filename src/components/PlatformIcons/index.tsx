import React, {createContext} from 'react';
import {
  ArrowLeft, BatteryCharging, Blocks, BookOpen, CalendarDays, ChartNoAxesColumn, ChevronDown, Combine,
  CookingPot, createLucideIcon, Fish, FlaskConical, Grape, HeartPulse, Info, Layers, Lightbulb, ListChecks, Microscope, Network,
  Search, ShieldCheck, ShoppingBasket, Sprout, Utensils, X,
  type LucideIcon,
} from 'lucide-react';
import './styles.css';

const FermentationJar = createLucideIcon('FermentationJar', [
  ['rect', {x: 7, y: 3, width: 10, height: 3, rx: 1, key: 'lid'}],
  ['path', {d: 'M8 6v2l-2 2v9a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-9l-2-2V6', key: 'jar'}],
  ['path', {d: 'M6 13h12m-9 4h.01m3 2h.01m3-4h.01', key: 'brine'}],
]);

export const dietaryPatternIcons: Readonly<Partial<Record<string, LucideIcon>>> = {
  'protein-diversity': Blocks,
  'marine-foods': Fish,
  'plant-diversity': Sprout,
  'one-carbon-and-phospholipid-support': Network,
  'antioxidant-network-support': ShieldCheck,
  'fermented-foods--provisional': FermentationJar,
  'mitochondrial-nutrient-complementarity': BatteryCharging,
  'polyphenol-rich-foods': Grape,
};

const icons = {
  healthBenefits: HeartPulse,
  dietaryPatterns: Layers,
  recipes: Utensils,
  nutrition: ChartNoAxesColumn,
  science: Microscope,
  guidance: ShieldCheck,
  preparation: CookingPot,
  synergies: Combine,
  sourcing: Sprout,
  highlights: Lightbulb,
  substances: FlaskConical,
  references: BookOpen,
  ingredients: ShoppingBasket,
  method: ListChecks,
  serving: Utensils,
  programme: CalendarDays,
  expand: ChevronDown,
  search: Search,
  information: Info,
  back: ArrowLeft,
  close: X,
} as const;

export type PlatformIconName = keyof typeof icons;

export const IconPageScope = createContext<'food' | 'legacy-food' | 'recipe' | null>(null);

export const pageHeadingIcons: Record<'food' | 'legacy-food' | 'recipe', Readonly<Record<string, PlatformIconName>>> = {
  food: {
    recipes: 'recipes',
    preparation: 'preparation',
    synergies: 'synergies',
    sourcing: 'sourcing',
    'key-nutritional-highlights': 'highlights',
    'other-nutritional-highlights': 'highlights',
    'nutritional-highlights': 'highlights',
    substances: 'substances',
    references: 'references',
  },
  'legacy-food': {
    'key-nutritional-highlights': 'highlights',
    'other-nutritional-highlights': 'highlights',
    'nutritional-highlights': 'highlights',
  },
  recipe: {
    ingredients: 'ingredients',
    method: 'method',
    'serving-suggestions--portions': 'serving',
    nutrition: 'nutrition',
    'nutritional-guidance--safety': 'guidance',
    'explore-the-foods-and-substances': 'substances',
    references: 'references',
  },
};

// Icons accompany visible text. Icon-only controls must name the parent control.
export function PlatformIcon({name, inline = false}: {name: PlatformIconName; inline?: boolean}) {
  const Icon = icons[name];
  return <OutlineIcon icon={Icon} inline={inline} />;
}

export function DietaryPatternIcon({patternId}: {patternId: string}) {
  const Icon = dietaryPatternIcons[patternId];
  return Icon ? <OutlineIcon icon={Icon} /> : null;
}

function OutlineIcon({icon: Icon, inline = false}: {icon: LucideIcon; inline?: boolean}) {
  return <Icon className={inline ? 'platform-icon platform-icon--inline' : 'platform-icon'}
    strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}
