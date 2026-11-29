import {
  buildPmReferenceRecords,
  pmReferenceAnchorId,
} from "../../scripts/lib/pm-reference-index.mjs";
import studyAliases from "../data/pmStudyCitationAliases.json";

const aliases: Record<string, string> = studyAliases;

export function pmStudyReferences(references?: string[]) {
  const records = buildPmReferenceRecords(references);
  return (identifiers: Array<string | undefined>, label?: string) => {
    for (const identifier of identifiers) {
      if (!identifier) continue;
      const value = identifier.trim();
      const identity = value.match(/BRAIN-Diet-References\/?#([^#]+)$/i)?.[1] || value;
      const key = aliases[identity.toLowerCase()]
        || aliases[`https://doi.org/${identity.toLowerCase()}`]
        || identity;
      const record = records.find(item => item.citationKey === key);
      if (record) return record;
    }
    if (!label) return undefined;
    const matches = records.filter(item => item.authorYear === label || item.label === label);
    return matches.length === 1 ? matches[0] : undefined;
  };
}

export function pmStudyReferenceHref(number: number, fromAudit = false) {
  return `${fromAudit ? "?review=0" : ""}#${pmReferenceAnchorId(number)}`;
}
