import test from "node:test";
import assert from "node:assert/strict";
import { validateTarget } from "../src/target.mjs";
import { toMarkdownReport } from "../src/report.mjs";
import { analyzeSnapshot } from "../src/analyze.mjs";

test("accepts explicit HTTP(S) URLs and rejects unsafe URL forms", () => {
  assert.equal(validateTarget("https://example.test/path#section"), "https://example.test/path");
  assert.throws(() => validateTarget("file:///etc/passwd"), /HTTP and HTTPS/);
  assert.throws(() => validateTarget("https://user:pass@example.test"), /credentials/);
});

test("renders a readable report and safe zero-finding summary", () => {
  const report = analyzeSnapshot({
    url: "https://example.test", titlePresent: true, languagePresent: true, mainLandmarkCount: 1,
    viewport: "", images: [], buttons: [], links: [], controls: [], headings: [], duplicateIds: []
  });
  assert.equal(report.summary.total, 0);
  assert.match(toMarkdownReport(report), /Manual review and assistive-technology testing/);
});
