import { createHash } from "node:crypto";

function selectorKey(selector) {
  return String(selector || "document").slice(0, 500);
}

function finding(ruleId, impact, title, description, selector, remediation) {
  const target = selectorKey(selector);
  const id = createHash("sha256").update(`${ruleId}\n${target}`).digest("hex").slice(0, 16);
  return { id, ruleId, impact, title, description, target, remediation };
}

export function analyzeSnapshot(snapshot) {
  if (!snapshot || typeof snapshot !== "object") throw new TypeError("Page snapshot is required.");
  const findings = [];
  if (!snapshot.languagePresent) findings.push(finding(
    "document-language-missing", "serious", "Document language is missing",
    "The root HTML element does not declare a language. Assistive technologies may use the wrong pronunciation rules.",
    "html", "Add an accurate lang attribute to the root html element."
  ));
  if (!snapshot.titlePresent) findings.push(finding(
    "document-title-missing", "moderate", "Document title is missing",
    "The document has no non-empty title to identify the page in browser tabs and assistive technology.",
    "head > title", "Provide a concise, page-specific document title."
  ));
  for (const image of snapshot.images ?? []) {
    if (!image.hasAltAttribute) findings.push(finding(
      "image-alt-missing", "serious", "Image has no alt attribute",
      "The image does not declare alternative text. Decorative images should use alt=\"\" explicitly.",
      image.selector, "Add meaningful alt text, or an empty alt attribute when the image is decorative."
    ));
  }
  for (const button of snapshot.buttons ?? []) {
    if (!button.hasName) findings.push(finding(
      "button-name-missing", "critical", "Button has no accessible name",
      "The button has no detected text, aria-label, aria-labelledby, or title name.",
      button.selector, "Give the button a concise visible label or a programmatic accessible name."
    ));
  }
  for (const link of snapshot.links ?? []) {
    if (!link.hasName) findings.push(finding(
      "link-name-missing", "serious", "Link has no accessible name",
      "The link has no detected text or programmatic name.",
      link.selector, "Provide descriptive link text or an accessible name."
    ));
  }
  for (const control of snapshot.controls ?? []) {
    if (!control.hasName) findings.push(finding(
      "form-control-name-missing", "critical", "Form control has no accessible name",
      "The form control has no detected label, aria-label, aria-labelledby, or title.",
      control.selector, "Associate a visible label with the control or provide a programmatic name."
    ));
  }
  let previousLevel = 0;
  for (const heading of snapshot.headings ?? []) {
    if (previousLevel && heading.level > previousLevel + 1) findings.push(finding(
      "heading-level-skipped", "moderate", "Heading level is skipped",
      `Heading level jumps from h${previousLevel} to h${heading.level}; review the document outline.`,
      heading.selector, "Use heading levels in a logical hierarchy without skipping levels."
    ));
    previousLevel = heading.level;
  }
  for (const id of snapshot.duplicateIds ?? []) findings.push(finding(
    "duplicate-id", "serious", "Duplicate id attribute",
    `The id value "${String(id).slice(0, 100)}" is used by more than one element.`,
    `#${String(id).slice(0, 100)}`, "Ensure every id value is unique within the document."
  ));
  if (!(snapshot.mainLandmarkCount > 0)) findings.push(finding(
    "main-landmark-missing", "moderate", "Main landmark is missing",
    "No main element or role=main landmark was detected.",
    "body", "Identify the primary content with one main element or role=main landmark."
  ));
  const viewport = String(snapshot.viewport ?? "").toLowerCase();
  if (/user-scalable\s*=\s*no/.test(viewport) || /maximum-scale\s*=\s*[1-4](?:\D|$)/.test(viewport)) {
    findings.push(finding(
      "zoom-restricted", "moderate", "Page viewport restricts zoom",
      "The viewport configuration appears to prevent users from zooming the page.",
      'meta[name="viewport"]', "Remove user-scalable=no and avoid low maximum-scale values."
    ));
  }
  const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  findings.sort((a, b) => order[a.impact] - order[b.impact] || a.ruleId.localeCompare(b.ruleId) || a.target.localeCompare(b.target));
  return {
    format: "a11yproof-report",
    version: 1,
    target: String(snapshot.url ?? ""),
    coverage: "Automated DOM checks only; this report does not establish complete WCAG conformance.",
    summary: {
      total: findings.length,
      critical: findings.filter(item => item.impact === "critical").length,
      serious: findings.filter(item => item.impact === "serious").length,
      moderate: findings.filter(item => item.impact === "moderate").length,
      minor: findings.filter(item => item.impact === "minor").length
    },
    findings
  };
}
