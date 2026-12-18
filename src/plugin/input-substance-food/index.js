/** Same generator powers review exports and live PM disclosures. */
module.exports = function (context) {
  // Production prebuild publishes verified scope artifacts. Both consumers
  // already use them when no live mapping is present. Avoid generating and
  // serializing a second copy into the site-wide global data module.
  if (process.env.NODE_ENV === 'production') {
    return {
      name: 'input-substance-food',
      contentLoaded({actions}) {
        actions.setGlobalData({});
      },
    };
  }
 return { name: 'input-substance-food', getPathsToWatch() { return ['docs/biological-targets/brs{1,2,3,4,5,6}/**/*.{md,mdx}', 'docs/foods/**/*.{md,mdx}', 'docs/substances/**/*.{md,mdx}', 'registry/substances.json', 'src/data/nutritionTableMapping.ts', 'scripts/lib/input-substance-food.mjs'].map(p => context.siteDir + '/' + p); }, async loadContent() { const { buildInputSubstanceFood } = await import('../../../scripts/lib/input-substance-food.mjs'); const d = buildInputSubstanceFood(context.siteDir); const scopes = Object.fromEntries([2,3,4,5,6].map(n => {const b = buildInputSubstanceFood(context.siteDir,{brs:`BRS${n}`});return [`BRS${n}`,{...b,views:undefined,rows:undefined,substances:b.substances.map(({food_sources,selection,...s})=>s)}];})); return { schema_version: d.schema_version, source_revision: d.source_revision, scope: d.scope, scopes, pilot_pms: d.pilot_pms, relationships: d.relationships, pattern_candidates:d.pattern_candidates, food_sources: d.food_sources, substances: d.substances.map(({ food_sources, selection, ...s }) => s), pools: d.pools, summary: d.summary, gaps: d.gaps, conflicts: d.conflicts, coverage: d.coverage }; }, async contentLoaded({ content, actions }) { actions.setGlobalData(content); } }; };
