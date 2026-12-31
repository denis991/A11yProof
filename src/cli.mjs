#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { auditUrl } from "./playwright-runner.mjs";
import { toMarkdownReport } from "./report.mjs";

function usage() {
  console.log(`A11yProof — browser-observed accessibility checks

Usage:
  a11yproof <explicit-url> [--format json|md] [--out report] [--timeout 15000]
  npm install --save-dev playwright
  npx playwright install chromium

Automated findings cover only a subset of accessibility barriers and do not
prove complete WCAG conformance. One explicitly supplied page is audited;
the tool does not crawl a site.
`);
}

async function main(args) {
  if (!args.length || args.includes("--help") || args.includes("-h")) return usage();
  const target = args[0];
  const formatIndex = args.indexOf("--format");
  const format = formatIndex >= 0 ? args[formatIndex + 1] : "json";
  if (!["json", "md"].includes(format)) throw new Error("--format must be json or md");
  const timeoutIndex = args.indexOf("--timeout");
  const timeout = timeoutIndex >= 0 ? Number(args[timeoutIndex + 1]) : 15000;
  if (!Number.isInteger(timeout) || timeout < 1000 || timeout > 120000) throw new Error("--timeout must be between 1000 and 120000 ms");
  const report = await auditUrl(target, { timeout });
  const output = format === "md" ? toMarkdownReport(report) : JSON.stringify(report, null, 2) + "\n";
  const outIndex = args.indexOf("--out");
  if (outIndex >= 0) {
    if (!args[outIndex + 1]) throw new Error("--out needs a file path");
    await writeFile(args[outIndex + 1], output, { encoding: "utf8", mode: 0o600 });
  } else process.stdout.write(output);
  if (report.summary.critical > 0) process.exitCode = 2;
}

main(process.argv.slice(2)).catch(error => {
  console.error(`A11yProof: ${error.message}`);
  process.exitCode = 1;
});
