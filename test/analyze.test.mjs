import test from "node:test";
import assert from "node:assert/strict";
import { analyzeSnapshot } from "../src/analyze.mjs";

const base = {
  url: "https://example.test/",
  titlePresent: true,
  languagePresent: true,
  mainLandmarkCount: 1,
  viewport: "width=device-width, initial-scale=1",
  images: [], buttons: [], links: [], controls: [], headings: [], duplicateIds: []
};

test("reports missing document language and title", () => {
  const report = analyzeSnapshot({ ...base, titlePresent: false, languagePresent: false });
  assert.ok(report.findings.some(item => item.ruleId === "document-language-missing"));
  assert.ok(report.findings.some(item => item.ruleId === "document-title-missing"));
});

test("distinguishes missing image alt from explicitly decorative images", () => {
  const report = analyzeSnapshot({ ...base, images: [
    { selector: "img.hero", hasAltAttribute: false },
    { selector: "img.icon", hasAltAttribute: true, decorative: true }
  ] });
  assert.equal(report.findings.filter(item => item.ruleId === "image-alt-missing").length, 1);
});

test("reports unnamed controls, empty links, skipped headings and duplicate ids", () => {
  const report = analyzeSnapshot({
    ...base,
    buttons: [{ selector: "button.save", hasName: false }],
    links: [{ selector: "a.more", hasName: false }],
    controls: [{ selector: "input.email", hasName: false }],
    headings: [{ level: 1, selector: "h1" }, { level: 3, selector: "h3" }],
    duplicateIds: ["panel"]
  });
  const rules = report.findings.map(item => item.ruleId);
  for (const rule of ["button-name-missing", "link-name-missing", "form-control-name-missing", "heading-level-skipped", "duplicate-id"]) {
    assert.ok(rules.includes(rule), rule);
  }
});

test("flags viewport zoom restrictions and missing main landmark", () => {
  const report = analyzeSnapshot({ ...base, viewport: "width=device-width,user-scalable=no", mainLandmarkCount: 0 });
  assert.ok(report.findings.some(item => item.ruleId === "zoom-restricted"));
  assert.ok(report.findings.some(item => item.ruleId === "main-landmark-missing"));
});

test("states that automated checks do not prove WCAG conformance", () => {
  const report = analyzeSnapshot(base);
  assert.match(report.coverage, /does not establish complete WCAG conformance/);
});
