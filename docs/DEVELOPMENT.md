# Development guide

## Runtime and browser

A11yProof uses native Node.js ES modules and Node.js 22 or newer. The audit runner uses Playwright as an optional peer dependency. Install it in the consuming environment and install Chromium:

```bash
npm install --save-dev playwright
npx playwright install chromium
```

The pure rule engine and tests do not require a browser.

## Validate

```bash
npm test
npm run check
```

## Run one explicit target

```bash
node src/cli.mjs https://example.com --format json
node src/cli.mjs https://example.com --format md --out report.md --timeout 20000
```

The runner opens only the supplied URL; it does not crawl links or discover routes. Target URLs must be absolute HTTP(S) URLs without embedded credentials.

## Rule coverage

The first rule set checks document language/title, missing image alt attributes, accessible names for buttons and links, names for form controls, heading-level jumps, duplicate IDs, the main landmark, and viewport zoom restrictions.

The browser collector returns structural indicators and selectors rather than a dump of page text. Rule results are normalized and sorted for reproducibility.

## Test boundaries

Node's built-in test runner covers target validation, the pure analyzer, stable finding output, and Markdown reporting. The live Playwright navigation path requires the optional peer dependency and a locally installed browser; integration tests against external sites are intentionally not part of the default test suite.

## Accessibility claim boundary

Automated checks can detect only a subset of accessibility barriers. No report from this tool proves complete WCAG conformance or replaces keyboard, screen-reader, assistive-technology, and human review.
