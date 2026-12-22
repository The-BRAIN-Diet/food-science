import React from 'react';
import Link from '@docusaurus/Link';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
export default function FoodDietaryRelationships({foodId, title}: {foodId: string; title: string}) {
  const rows=foodDietaryRelationships(scopes,foodId);
  if(!rows.length)return null;
  return <details id="food-dietary-relationships"><summary>Explore the Evidence</summary>
    <p><Link to={`/explore/pm-explorer/?verifiedFood=${encodeURIComponent(foodId)}`}>
      Explore verified relationships for {title} in Biology Explorer
    </Link></p>
  </details>;
}
