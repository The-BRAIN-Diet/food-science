import {loadViewerData} from '../pm-explorer/load-data.mjs';

export function resolveFoodIntelligenceData(metadata, explorer) {
  if (Array.isArray(metadata.records)) return metadata; // Older published exports.
  if (metadata.schema_version !== 2 ||
      metadata.canonical_snapshot !== explorer.snapshot ||
      !Array.isArray(explorer.foods) || !Array.isArray(explorer.relationships) ||
      !Array.isArray(explorer.pms) || !Array.isArray(explorer.systems)) {
    throw new Error('Food Intelligence and PM Explorer data do not match.');
  }
  return {
    ...metadata,
    records: explorer.foods,
    relationships: explorer.relationships,
    pms: explorer.pms,
    systems: explorer.systems,
  };
}

export async function loadFoodIntelligenceData() {
  const metadata = await loadViewerData('data.json', 'records');
  if (Array.isArray(metadata.records)) return metadata;
  const explorer = await loadViewerData('../pm-explorer/pm-sources.json', 'foods');
  return resolveFoodIntelligenceData(metadata, explorer);
}
