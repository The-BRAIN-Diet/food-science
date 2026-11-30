import React from "react";
import {useDoc} from "@docusaurus/plugin-content-docs/client";
import {pmStudyReferences, pmStudyReferenceHref} from "../lib/pmStudyReferences";

export default function PmStudyCitation({identifiers, label, href, fromAudit = false}: {
  identifiers: Array<string | undefined>;
  label: string;
  href?: string;
  fromAudit?: boolean;
}) {
  const {frontMatter} = useDoc();
  const isPm = Boolean(frontMatter.pm_id);
  const reference = isPm
    ? pmStudyReferences(frontMatter.references as string[] | undefined)(identifiers, label)
    : undefined;
  if (reference) {
    return <>{reference.authorYear} <a href={pmStudyReferenceHref(reference.number, fromAudit)} data-pm-study-key={reference.citationKey}>[{reference.number}]</a></>;
  }
  return !isPm && href ? <a href={href}>{label}</a> : <span data-pm-study-key={isPm ? identifiers.find(Boolean) : undefined}>{label}</span>;
}
