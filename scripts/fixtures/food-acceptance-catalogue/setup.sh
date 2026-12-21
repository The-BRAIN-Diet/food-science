#!/usr/bin/env bash
set -euo pipefail

root=$(git rev-parse --show-toplevel)
fixture="$root/scripts/fixtures/food-acceptance-catalogue"
workspace=${1:?Use a new empty directory for the catalogue fixture}
mkdir -p "$workspace"
workspace=$(cd "$workspace" && pwd)
site="$workspace/site"
mkdir "$site"
cp -R "$fixture/." "$site/"
catalogue=9c122d87ec9579089dcb4462840720d792306a29
git -C "$root" archive "$catalogue" src/components src/data src/utils src/lib \
  src/theme/FoodSubstancesFromTable src/theme/TagList src/theme/InChIImage registry \
  static/explore/food-wheel/two-ring/constituent-patterns.json | tar -xf - -C "$site"
# Keep the fixture's imported study outside the pinned catalogue archive.
mv "$site/imported-study.tsx" "$site/src/data/foodPresentation/gate-mussel.tsx"
# Clone the existing verified target under a fixture-only food ID, preserving its material and source.
node --input-type=module - "$site/src/data/brs3InputMapping.generated.json" <<'JS'
import fs from 'node:fs';
const path=process.argv[2];
const data=JSON.parse(fs.readFileSync(path));
const relationship=data.relationships.find(row=>row.id==='BRS3-FM3-PM8::PM8-DIT-1');
const target=relationship.food_targets.find(row=>row.food_id==='mussels' && row.mapping_status==='verified');
relationship.food_targets.push({...target,food_id:'gate-mussel',food_title:'Mussel Gate Fixture',food_page:'/docs/foods/gate-mussel'});
fs.writeFileSync(path,JSON.stringify(data)+'\n');
JS
ln -s "$root/node_modules" "$site/node_modules"
printf 'node_modules\n.docusaurus\n' > "$site/.gitignore"
printf '# No hosting overrides in the isolated catalogue fixture.\n' > "$site/netlify.toml"
mkdir -p "$site/system" "$site/review"
cp "$root/system/food-page-acceptance.json" "$site/system/"
printf '{"foods":{"gate-algal":{},"gate-mussel":{"study-detail":["study:gate-mussel-evidence"],"selected-nutrient":["BRS3-FM3-PM8::PM8-DIT-1"]}}}\n' > "$site/review/food-health-benefit-dispositions.json"
printf '{"foods":{}}\n' > "$site/review/food-health-benefit-accepted-principals.json"
git -C "$site" init -q
git -C "$site" add .
git -C "$site" -c user.name='Acceptance Test' -c user.email='fixture@example.invalid' \
  -c core.hooksPath=/dev/null commit -qm 'Pin exact catalogue modules and fixture evidence inputs'
node "$root/node_modules/@docusaurus/core/bin/docusaurus.mjs" build "$site" --out-dir "$workspace/build"
