import React from 'react';
import Link from '@docusaurus/Link';
import scopes from '../../data/inputMappingScopes.mjs';
import {foodDietaryRelationships} from '../../lib/foodDietaryProjection.mjs';
export default function FoodDietaryRelationships({foodId, asMatrix = false}:{foodId:string; asMatrix?:boolean}) {
  const rows=foodDietaryRelationships(scopes,foodId);
  if (!rows.length) return asMatrix ? <p>No admitted composition-linked dietary relationships are recorded for this food.</p> : null;
  if (asMatrix) return <section id="food-dietary-relationships" aria-label="BRS dietary relationship matrix">
    <p>These links trace food composition to existing PM admissions. Each PM defines the scope and evidence for the relationship.</p>
    <table>
      <thead><tr><th scope="col">BRS / PM</th><th scope="col">Dietary input</th><th scope="col">Classification</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}>
        <td><Link to={row.pm_page}>{row.pm}</Link></td>
        <td><Link to={row.substance_page}>{row.input}</Link></td>
        <td>{row.type ? `Type ${row.type}` : row.classification || 'See PM'}
          <details><summary>Food form &amp; relationship limits</summary>
            {row.limitation && <p>{row.limitation}</p>}
            {row.foods.map(food => <p key={food.id}>{food.material}; {food.preparation || 'form not known'}. {food.projection_kind === 'constituent-composition' ? 'Sum of nine constituent measurements, not a synthetic contains edge. ' : ''}{food.food_delivery_notes || food.limitations || ''}</p>)}
          </details>
        </td>
      </tr>)}</tbody>
    </table>
  </section>;
  return <details id="food-dietary-relationships"><summary>Food composition → admitted dietary relationships</summary>
    <p>These links join food composition to existing PM admissions. They do not establish that a portion reproduces an intervention, delivers an intact cofactor to tissue, or improves a clinical outcome. Derived supply retains its conversion and delivery limits.</p>
    <ul>{rows.map((r:any)=><li key={r.id}><Link to={r.substance_page}>{r.input}</Link> → <Link to={r.pm_page}>{r.pm}</Link> · {r.type?`Type ${r.type} / `:''}{r.classification||'classification not recorded'}<details><summary>Food form &amp; relationship limits</summary><p>{r.limitation}</p>{r.foods.map((f:any)=><p key={f.id}>{f.material}; {f.preparation||'form not known'}. {f.projection_kind==='constituent-composition'?'Sum of nine constituent measurements, not a synthetic contains edge. ':''}{f.food_delivery_notes||f.limitations||''}</p>)}</details></li>)}</ul>
  </details>;
}
