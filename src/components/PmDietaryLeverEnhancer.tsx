import {pmDietaryInputAnchor} from "../utils/pmInputAnchor.mjs";
import interventionRollup from '../data/foodStrategyRollup.generated.json';
import {attachInterventionLinks} from '../lib/interventionFoodSubstanceDisplay.mjs';
import {renderDietaryConfidence} from "@site/src/lib/dietaryConfidence.mjs";
import React, { useEffect } from "react";
import { usePluginData } from "@docusaurus/useGlobalData";
import { attachInputFoodDisclosure, type MappingData } from "@site/src/lib/pmInputFoodDisclosure";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import {
  buildDietaryLeverDisclosureMap,
  dietaryLeverBulletKey,
  parseLeverBullet,
  pmReferenceHref,
  type DietaryLeverDisclosure,
  type EvidenceReference,
} from "@site/src/lib/dietaryLeverDisclosure";

type Props = {
  frontMatter: Record<string, unknown>;
};

function renderEvidenceLinks(refs: EvidenceReference[]): string {
  if (!refs.length) return "<span>No linked reference available.</span>";
  return `<span class="brs-dietary-lever-detail-references">${refs
    .map(
      ({ number, authorYear, href }) =>
        `${escapeHtml(authorYear)} <a href="${escapeHtml(href || pmReferenceHref(number))}">[${number}]</a>`,
    )
    .join("; ")}</span>`;
}

function buildDescriptionHtml(d: DietaryLeverDisclosure): string {
  const description = String(d.readerDescription || "").trim();
  if (!description || description === d.biologicalRole.trim()) return "";
  return `<div class="brs-dietary-lever-description"><p>${escapeHtml(description)}</p></div>`;
}

function buildResearchLinkHtml(d: DietaryLeverDisclosure): string {
  const finding = d.supportingFinding;
  return finding
    ? `<p class="brs-dietary-lever-finding">Supporting mechanism research: <a href="${escapeHtml(finding.href)}">${escapeHtml(finding.label)}</a></p>`
    : "";
}

function renderInputValue(d: DietaryLeverDisclosure): string {
  const label = escapeHtml(d.title);
  if (!d.inputHref) return label;
  return `<a class="brs-dietary-lever-input-link" href="${escapeHtml(d.inputHref)}">${label}</a>`;
}

type LinkedHypothesis = {
  input_atom_id: string;
  hypothesis_id: string;
  assessment: {id: string};
  upstream_sec_finding_id?: string;
};

type HypothesisLever = LinkedHypothesis & {status: string; disposition?: string};
type HypothesisPresentation = {
  id: string;
  status: string;
  proposition: string;
  limitations: string[];
  presentation_limitation?: string;
  presentation_input?: {label: string; type: string; reader_description?: string; disposition: string};
};

function buildSixAtomsHtml(d: DietaryLeverDisclosure, hypothesis?: HypothesisLever, upstreamAuditHref?: string): string {
  const hypothesisLinks = hypothesis
    ? ` · <a href="#${escapeHtml(hypothesis.hypothesis_id.toLowerCase())}">Hypothesis-${escapeHtml(hypothesis.hypothesis_id.split("-H")[1])} (${escapeHtml(hypothesis.status)})</a> · <a href="#${escapeHtml(hypothesis.assessment.id)}">Hypothesis SEC assessment</a>`
    : "";
  const upstreamLink = upstreamAuditHref
    ? ` · <a href="${escapeHtml(upstreamAuditHref)}">Resistant starch resource provision — scoped SEC</a>`
    : "";
  const limitation = d.evidenceLimitation
    ? `<p class="brs-dietary-lever-detail-limit"><span class="brs-dietary-lever-detail-k">Limitation</span> = ${escapeHtml(d.evidenceLimitation)}</p>`
    : "";

  return `
      <p><span class="brs-dietary-lever-detail-k">Input</span> = ${renderInputValue(d)}</p>
      <p><span class="brs-dietary-lever-detail-k">Input type</span> = ${escapeHtml(d.inputType)}</p>
      <p><span class="brs-dietary-lever-detail-k">Biological role</span> = ${renderInlineMarkdownLinks(d.biologicalRole)}</p>
      <p class="brs-dietary-lever-detail-evidence"><span class="brs-dietary-lever-detail-k">Evidence source</span> = ${hypothesis?.disposition ? hypothesisLinks.replace(/^ · /, "") : renderEvidenceLinks(d.evidenceReferences) + upstreamLink + hypothesisLinks}</p>
      ${limitation}
      ${hypothesis?.disposition ? `<p><span class="brs-dietary-lever-detail-k">Dietary input</span> = ${escapeHtml(hypothesis.disposition)}</p>` : d.dietaryInput !== undefined ? `<p><span class="brs-dietary-lever-detail-k">Dietary input</span> = ${d.dietaryInput === true ? "Yes" : d.dietaryInput === false ? "No" : "Unset — clarification required"}${d.dietaryInputNote ? `<br />${escapeHtml(d.dietaryInputNote)}` : ""}</p>` : ""}
  `.trim();
}

function buildDetailHtml(d: DietaryLeverDisclosure, hypothesis?: HypothesisLever, upstreamAuditHref?: string): string {
  return `<div class="brs-dietary-lever-detail-inner">
    ${buildDescriptionHtml(d)}
    ${renderDietaryConfidence(d.dietaryConfidence)}
    ${buildSixAtomsHtml(d, hypothesis, upstreamAuditHref)}
    ${buildResearchLinkHtml(d)}
  </div>`.trim();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderInlineMarkdownLinks(text: string): string {
  return escapeHtml(text).replace(
    /\[([^\]]+)\]\((\/docs\/[^)]+)\)/g,
    '<a href="$2">$1</a>',
  );
}

function presentationSectionForListItem(li: HTMLLIElement): string {
  const section = li.closest<HTMLElement>("[data-pm-lever-section]")?.getAttribute("data-pm-lever-section");
  if (section) return section;
  const group = li.closest<HTMLElement>("[data-pm-lever-group]")?.getAttribute("data-pm-lever-group");
  if (group) return group;
  let item = li.closest<HTMLElement>(".brs-fm-hub-item");
  while (item) {
    const emergingSupport = item.getAttribute("data-brs-emerging-support");
    if (emergingSupport) return `kc-emerging-support:${emergingSupport}`;
    const summary = item.querySelector<HTMLElement>(
      ":scope > .brs-fm-hub-shell > .brs-fm-hub-summary",
    );
    const text = String(summary?.textContent || "");
    const dietary = text.match(/\b(?:[34]\.1|1\.1)\.([123])\b/);
    if (dietary) return `3.1.${dietary[1]}`;
    const other = text.match(/\b[34]\.([23])\b/);
    if (other) return `3.${other[1]}`;
    item = item.parentElement?.closest<HTMLElement>(".brs-fm-hub-item") || null;
  }

  const details = li.closest<HTMLDetailsElement>("details");
  if (details) {
    let nearestHeadingSection = "";
    details.querySelectorAll<HTMLElement>("h3").forEach((heading) => {
      if (heading.compareDocumentPosition(li) & Node.DOCUMENT_POSITION_FOLLOWING) {
        const match = String(heading.textContent || "").match(/\b(?:[34]\.1|1\.1)\.([123])\b/);
        if (match) nearestHeadingSection = `3.1.${match[1]}`;
      }
    });
    if (nearestHeadingSection) return nearestHeadingSection;

    const summary = details.querySelector<HTMLElement>(":scope > summary");
    const match = String(summary?.textContent || "").match(/\b[34]\.([23])\b/);
    if (match) return `3.${match[1]}`;
  }
  return "";
}

function closeAllExcept(root: HTMLElement, keep: HTMLElement | null) {
  root.querySelectorAll<HTMLElement>(".brs-dietary-lever-detail:not([hidden])").forEach((panel) => {
    if (panel === keep) return;
    panel.hidden = true;
    const item = panel.closest<HTMLElement>(
      ".brs-dietary-lever-item, .brs-evidence-title-wrap",
    );
    if (item) item.dataset.brsDietaryLeverPinned = "false";
    const btn = item?.querySelector<HTMLButtonElement>(
      ".brs-dietary-lever-trigger, .brs-evidence-title-trigger",
    );
    if (btn?.classList.contains("brs-dietary-lever-trigger")) {
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

function setDisclosureOpen(
  item: HTMLElement,
  detail: HTMLElement,
  trigger: HTMLButtonElement,
  open: boolean,
  disclosureControl = true,
) {
  detail.hidden = !open;
  if (disclosureControl) {
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (!open) item.dataset.brsDietaryLeverPinned = "false";
}

function enhanceListItem(li: HTMLLIElement, disclosure: DietaryLeverDisclosure, root: HTMLElement, hypothesis?: HypothesisLever, upstreamAuditHref?: string) {
  if (li.dataset.brsDietaryLeverInit === "true") return;
  const parsed = parseLeverBullet(li.textContent || "");
  if (!parsed) return;

  li.dataset.brsDietaryLeverInit = "true";
  li.classList.add("brs-dietary-lever-item");

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "brs-dietary-lever-trigger";
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.title = "View input evidence";
  const label = hypothesis ? `Hypothesis ${hypothesis.hypothesis_id.split("-H")[1]} - ${parsed.label}` : parsed.label;
  trigger.textContent = label;

  const titleLink = disclosure.titleHref ? document.createElement("a") : null;
  if (titleLink) {
    titleLink.href = disclosure.titleHref!;
    titleLink.textContent = label;
    titleLink.className = "brs-kc-title-link";
    titleLink.addEventListener("click", (event) => event.stopPropagation());
    trigger.textContent = "▸";
    trigger.setAttribute("aria-label", `Expand ${label}`);
  }

  const originLink = disclosure.originTag ? document.createElement("a") : null;
  if (originLink) {
    originLink.href = disclosure.originTag!.href;
    originLink.textContent = disclosure.originTag!.text;
    originLink.className = "brs-dietary-lever-origin-link";
    originLink.addEventListener("click", (event) => event.stopPropagation());
  }

  const upstreamWrap = document.createElement("span");
  upstreamWrap.className = "brs-dietary-lever-upstream";
  const upstreamIndicators = disclosure.upstreamIndicators || [];
  upstreamIndicators.forEach((indicator, index) => {
    const prefix = index > 0 ? " · [" : " — [";
    upstreamWrap.append(document.createTextNode(prefix));
    const link = document.createElement("a");
    link.className = "brs-dietary-lever-upstream-link";
    link.href = indicator.href;
    link.textContent = indicator.text;
    link.addEventListener("click", (event) => event.stopPropagation());
    upstreamWrap.append(link);
    upstreamWrap.append(document.createTextNode("]"));
  });

  const foodsSpan = document.createElement("span");
  foodsSpan.className = "brs-dietary-lever-foods";
  foodsSpan.textContent = parsed.foods ? ` ← ${parsed.foods}` : "";

  const descriptor = String(disclosure.shortDescriptor || "").trim();
  const descriptorText = descriptor ? document.createTextNode(` — ${descriptor}`) : null;

  const detailId = `brs-dietary-lever-${Math.random().toString(36).slice(2, 9)}`;
  trigger.setAttribute("aria-controls", detailId);

  const detail = document.createElement("div");
  detail.id = detailId;
  detail.className = "brs-dietary-lever-detail";
  detail.hidden = true;
  detail.setAttribute("role", "dialog");
  detail.setAttribute("aria-modal", "false");
  detail.setAttribute("aria-label", `${disclosure.title} — input evidence`);
  detail.innerHTML = buildDetailHtml(disclosure, hypothesis, upstreamAuditHref);
  if (hypothesis) {
    detail.addEventListener("click", (event) => {
      const link = (event.target as HTMLElement).closest("a");
      if (link?.hash !== "#" + hypothesis.assessment.id && link?.hash !== "#" + hypothesis.hypothesis_id.toLowerCase()) return;
      const target = document.getElementById(hypothesis.hypothesis_id.toLowerCase());
      if (target instanceof HTMLDetailsElement) target.open = true;
    });
  }

  // A linked label becomes the enhanced row, so keep its fragment on the row.
  const labelAnchor = li.querySelector<HTMLElement>(":scope > span[id]:only-child");
  if (!li.id && labelAnchor && labelAnchor.textContent?.trim() === li.textContent?.trim()) {
    li.id = labelAnchor.id;
  }
  li.textContent = "";
  li.append(trigger);
  if (titleLink) li.append(document.createTextNode(" "), titleLink);
  if (descriptorText) li.append(descriptorText);
  if (originLink) li.append(document.createTextNode(" · ["), originLink, document.createTextNode("]"));
  if (upstreamIndicators.length) li.append(upstreamWrap);
  if (parsed.foods) li.append(foodsSpan);
  li.append(detail);

  // Dietary summaries must be readable without opening the evidence dialog.
  // Both placements consume the same reviewed presentation; do not duplicate it.
  if (li.dataset.hypothesisLever || /^3\.1\.[123]$/.test(disclosure.presentationSection || "")) {
    const description = detail.querySelector<HTMLElement>(
      ".brs-dietary-lever-description",
    );
    if (description) li.insertBefore(description, parsed.foods ? foodsSpan : detail);
  }

  const openTransiently = () => {
    closeAllExcept(root, detail);
    setDisclosureOpen(li, detail, trigger, true);
  };

  trigger.addEventListener("pointerenter", (e) => {
    if ((e as PointerEvent).pointerType === "touch") return;
    openTransiently();
  });

  li.addEventListener("pointerleave", (e) => {
    if ((e as PointerEvent).pointerType === "touch") return;
    if (li.dataset.brsDietaryLeverPinned === "true" || li.contains(document.activeElement)) return;
    setDisclosureOpen(li, detail, trigger, false);
  });

  let suppressFocusPreview = false;
  const dismissOriginPreview = () => {
    if (li.dataset.brsDietaryLeverPinned !== "true") setDisclosureOpen(li, detail, trigger, false);
  };
  originLink?.addEventListener("pointerenter", dismissOriginPreview);
  originLink?.addEventListener("focus", dismissOriginPreview);
  li.addEventListener("focusin", (e) => {
    if (!suppressFocusPreview && (e.target === trigger || detail.contains(e.target as Node))) openTransiently();
  });

  li.addEventListener("focusout", (e) => {
    if (li.dataset.brsDietaryLeverPinned === "true") return;
    const next = e.relatedTarget as Node | null;
    if (!next || !li.contains(next)) setDisclosureOpen(li, detail, trigger, false);
  });

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const wasPinned = li.dataset.brsDietaryLeverPinned === "true";
    if (wasPinned) {
      setDisclosureOpen(li, detail, trigger, false);
      return;
    }
    closeAllExcept(root, detail);
    li.dataset.brsDietaryLeverPinned = "true";
    setDisclosureOpen(li, detail, trigger, true);
    detail.tabIndex = -1;
    detail.focus();
  });

  li.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      setDisclosureOpen(li, detail, trigger, false);
      suppressFocusPreview = true;
      trigger.focus();
      suppressFocusPreview = false;
    }
  });
}

function enhanceEvidenceTitle(
  wrapper: HTMLElement,
  disclosure: DietaryLeverDisclosure,
  root: HTMLElement,
) {
  const host = wrapper.querySelector<HTMLElement>(
    ":scope > .brs-fm-hub-shell > .brs-fm-hub-summary-row > .brs-evidence-title-wrap",
  );
  const trigger = host?.querySelector<HTMLButtonElement>(
    ":scope > .brs-evidence-title-trigger",
  );
  if (!host || !trigger || host.dataset.brsDietaryLeverInit === "true") return;

  host.dataset.brsDietaryLeverInit = "true";
  const detailId = `brs-emerging-support-${Math.random().toString(36).slice(2, 9)}`;
  trigger.title = "View input evidence; activate to expand research details";

  const detail = document.createElement("div");
  detail.id = detailId;
  detail.className = "brs-dietary-lever-detail brs-evidence-title-detail";
  detail.hidden = true;
  detail.setAttribute("role", "dialog");
  detail.setAttribute("aria-modal", "false");
  detail.setAttribute("aria-label", `${disclosure.title} — input evidence`);
  detail.innerHTML = buildDetailHtml(disclosure);
  host.append(detail);

  const openTransiently = () => {
    closeAllExcept(root, detail);
    setDisclosureOpen(host, detail, trigger, true, false);
  };

  host.addEventListener("pointerenter", (event) => {
    if ((event as PointerEvent).pointerType === "touch") return;
    openTransiently();
  });
  host.addEventListener("pointerleave", (event) => {
    if ((event as PointerEvent).pointerType === "touch") return;
    if (host.dataset.brsDietaryLeverPinned === "true" || host.contains(document.activeElement)) return;
    setDisclosureOpen(host, detail, trigger, false, false);
  });
  host.addEventListener("focusin", openTransiently);
  host.addEventListener("focusout", (event) => {
    if (host.dataset.brsDietaryLeverPinned === "true") return;
    const next = event.relatedTarget as Node | null;
    if (!next || !host.contains(next)) setDisclosureOpen(host, detail, trigger, false, false);
  });

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    setDisclosureOpen(host, detail, trigger, false, false);
    wrapper.querySelector<HTMLButtonElement>(".brs-fm-hub-toggle")?.click();
  });
  host.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    setDisclosureOpen(host, detail, trigger, false, false);
    trigger.focus();
  });
}

export default function PmDietaryLeverEnhancer({ frontMatter }: Props): React.ReactNode {
  const inputFoodData = usePluginData("input-substance-food") as MappingData;
  const { metadata } = useDoc();
  const { siteConfig } = useDocusaurusContext();
  const canonicalPmUrl = new URL(metadata.permalink, siteConfig.url).href;
  useEffect(() => {
    const map = buildDietaryLeverDisclosureMap(frontMatter);
    const hypothesisRef = frontMatter.hypothesis_exec2 as LinkedHypothesis | undefined;
    const hypotheses = frontMatter.scientific_hypotheses as HypothesisPresentation[] | undefined;
    const status = hypotheses?.find((row) => row.id === hypothesisRef?.hypothesis_id)?.status;
    const findings = frontMatter.scientific_findings as {id: string; sec_assessment_ref?: {id: string; version: number}}[] | undefined;
    const upstreamAssessment = findings?.find((row) => row.id === hypothesisRef?.upstream_sec_finding_id)?.sec_assessment_ref;
    const upstreamAuditHref = upstreamAssessment ? `?review=1#sec-${upstreamAssessment.id}-v${upstreamAssessment.version}` : undefined;
    const hypothesis = hypothesisRef && status ? {...hypothesisRef, status} : undefined;
    for (const disclosure of map.values()) {
      if (disclosure.titleHref) {
        disclosure.titleHref = new URL(disclosure.titleHref, canonicalPmUrl).href;
      }
      if (disclosure.inputHref) {
        disclosure.inputHref = new URL(disclosure.inputHref, canonicalPmUrl).href;
      }
      if (disclosure.originTag) {
        disclosure.originTag.href = new URL(disclosure.originTag.href, canonicalPmUrl).href;
      }
      if (disclosure.supportingFinding) {
        // Same-page Finding anchors must remain local on review and canonical pages.
        if (!disclosure.supportingFinding.href.startsWith("#") && !disclosure.supportingFinding.href.startsWith("?")) {
          disclosure.supportingFinding.href = new URL(disclosure.supportingFinding.href, canonicalPmUrl).href;
        }
      }
      for (const indicator of disclosure.upstreamIndicators || []) {
        indicator.href = new URL(indicator.href, canonicalPmUrl).href;
      }
    }
    const root = document.querySelector<HTMLElement>(".theme-doc-markdown, .markdown");
    if (!root) return;

    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        root.contains(t) &&
        (t as HTMLElement).closest?.(
          ".brs-dietary-lever-item, .brs-evidence-title-wrap",
        )
      ) {
        return;
      }
      closeAllExcept(root, null);
    };

    document.addEventListener("click", onDocClick);

    root.querySelectorAll<HTMLElement>("[data-brs-emerging-support]").forEach((wrapper) => {
      const slug = String(wrapper.getAttribute("data-brs-emerging-support") || "").trim();
      const trigger = wrapper.querySelector<HTMLButtonElement>(
        ".brs-emerging-support-title-trigger",
      );
      const label = String(trigger?.textContent || "").trim();
      if (!slug || !label) return;
      const disclosure = map.get(
        dietaryLeverBulletKey(label, "", `kc-emerging-support:${slug}`),
      );
      if (disclosure) enhanceEvidenceTitle(wrapper, disclosure, root);
    });

    root.querySelectorAll<HTMLElement>("[data-brs-kc-evidence-resource]").forEach((wrapper) => {
      const trigger = wrapper.querySelector<HTMLButtonElement>(
        ".brs-evidence-title-trigger",
      );
      const label = String(trigger?.textContent || "").trim();
      if (!label) return;
      const disclosure = map.get(dietaryLeverBulletKey(label, ""));
      if (disclosure) enhanceEvidenceTitle(wrapper, disclosure, root);
    });

    root.querySelectorAll("li").forEach((li) => {
      if (!(li instanceof HTMLLIElement)) return;
      if (li.dataset.hypothesisLever) {
        const row = hypotheses?.find((entry) => entry.id === li.dataset.hypothesisLever);
        const input = row?.presentation_input;
        if (input && row && hypothesis?.hypothesis_id === row.id) {
          enhanceListItem(li, {
            title: input.label,
            inputType: input.type,
            readerDescription: input.reader_description,
            biologicalRole: row.proposition,
            evidenceLimitation: row.presentation_limitation ?? row.limitations[0],
            evidenceReferences: [],
          }, root, {...hypothesis, disposition: input.disposition});
        }
        return;
      }
      const parsed = li.dataset.pmInputLabel
        ? { label: li.dataset.pmInputLabel, foods: li.dataset.pmInputFoods || "" }
        : parseLeverBullet(li.textContent || "");
      if (!parsed) return;
      const section = li.dataset.pmInputSection || presentationSectionForListItem(li);
      const disclosure =
        map.get(dietaryLeverBulletKey(parsed.label, parsed.foods, section)) ||
        map.get(dietaryLeverBulletKey(parsed.label, parsed.foods));
      if (disclosure) {
        li.dataset.pmInputLabel = parsed.label;
        li.dataset.pmInputFoods = parsed.foods || "";
        li.dataset.pmInputSection = section;
        enhanceListItem(li, disclosure, root, undefined,
          hypothesisRef?.input_atom_id === disclosure.atomId ? upstreamAuditHref : undefined);
        attachInputFoodDisclosure(li, inputFoodData, String(frontMatter.pm_id || ""), parsed.label, section);
        if (disclosure.atomId) li.dataset.pmInputDestination = disclosure.atomId;
      }
    });

    function openLinkedInput() {
      const hash = window.location.hash.slice(1);
      const li = [...root.querySelectorAll<HTMLElement>("[data-pm-input-destination]")].find(element =>
        pmDietaryInputAnchor(element.dataset.pmInputDestination!) === hash);
      const trigger = li?.querySelector<HTMLButtonElement>(".brs-dietary-lever-trigger");
      if (!li || !trigger) return;
      const panels: HTMLElement[] = [];
      for (let parent = li.parentElement; parent && parent !== root; parent = parent.parentElement) {
        if (parent.matches(".brs-fm-hub-panel")) panels.push(parent);
        if (parent instanceof HTMLDetailsElement) parent.open = true;
      }
      panels.reverse().forEach(panel => {
        if (panel.hidden) (panel.previousElementSibling as HTMLElement | null)?.click();
      });
      if (trigger.getAttribute("aria-expanded") !== "true") trigger.click();
      li.scrollIntoView({block: "center"});
    }
    const initialInput = requestAnimationFrame(openLinkedInput);
    window.addEventListener("hashchange", openLinkedInput);
    const removeInterventionLinks = attachInterventionLinks(root, interventionRollup.intervention_mapping.records.filter(record => record.pm === frontMatter.pm_id));
    return () => {
      cancelAnimationFrame(initialInput);
      window.removeEventListener("hashchange", openLinkedInput);
      removeInterventionLinks();
      document.removeEventListener("click", onDocClick);
    };
  }, [frontMatter, canonicalPmUrl, inputFoodData]);

  if (!frontMatter.pm_id) return null;
  const atoms = new Map<string, string>();
  for (const disclosure of buildDietaryLeverDisclosureMap(frontMatter).values()) {
    if (!disclosure.atomId || disclosure.dietaryInput !== true || atoms.has(disclosure.atomId)) continue;
    const inputHref = disclosure.inputHref ? new URL(disclosure.inputHref, canonicalPmUrl).href : undefined;
    atoms.set(disclosure.atomId, buildSixAtomsHtml({...disclosure, inputHref}));
  }
  if (!atoms.size) return null;
  // Escape every opening bracket so serialized text cannot end the inert script element.
  const source = JSON.stringify(Object.fromEntries(atoms)).replace(/</g, "\\u003c");
  return <script type="application/json" data-pm-six-atoms dangerouslySetInnerHTML={{__html: source}} />;
}
