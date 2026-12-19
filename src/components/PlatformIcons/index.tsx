import React, {createContext} from 'react';
import {
  ArrowLeft, BookOpen, CalendarDays, ChartNoAxesColumn, ChevronDown, Combine,
  CookingPot, FlaskConical, HeartPulse, Info, Layers, Lightbulb, ListChecks, Microscope,
  Search, ShieldCheck, ShoppingBasket, Sprout, Utensils, X,
} from 'lucide-react';
import './styles.css';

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
  return <Icon className={inline ? 'platform-icon platform-icon--inline' : 'platform-icon'}
    strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}
