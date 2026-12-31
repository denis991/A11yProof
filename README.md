<div align="center">
  <img src="docs/images/a11yproof-mark.svg" width="96" height="96" alt="A11yProof mark">

  # A11yProof

  **Turn browser-observed accessibility issues into actionable findings.**

  A focused Playwright-driven page audit with normalized JSON and Markdown reports.

  [Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)
</div>

## Implemented in the first MVP

- Explicit single-page HTTP(S) target input; no site crawler or route discovery.
- Playwright browser navigation through an optional peer dependency.
- Browser-side DOM snapshot collection without exporting page text content.
- Checks for document language/title, image alt attributes, button/link names, form-control names, heading-level jumps, duplicate IDs, main landmarks, and viewport zoom restrictions.
- Stable finding IDs and normalized impact labels.
- JSON and Markdown reports with rule descriptions and remediation hints.
- CLI timeout bounds and exit status 2 when critical findings are present.
- Unit tests for the rule engine, target parsing, and report boundaries.

## Quick start

Requirements: Node.js 22 or newer and Playwright installed in the consuming project.

```bash
git clone https://github.com/denis991/A11yProof.git
cd A11yProof
npm install --save-dev playwright
npx playwright install chromium
npm test
npm run check
```

Audit one explicitly supplied page:

```bash
node src/cli.mjs https://example.com --format md --out audit.md
node src/cli.mjs https://example.com --format json --out audit.json --timeout 20000
```

## Interpreting results

Each finding contains a stable ID, rule ID, impact, target selector, explanation, and remediation. A report with zero findings means only that the selected automated checks did not detect their target conditions on that page.

## Important limitations

- Automated DOM checks cover only a subset of accessibility barriers.
- A11yProof does not prove complete WCAG conformance and does not replace manual review or assistive-technology testing.
- The initial rule set does not fully evaluate color contrast, keyboard interaction flows, screen-reader announcements, dynamic states, or application-specific semantics.
- The CLI audits one supplied URL and does not crawl linked pages.
- A finding target is a selector hint, not a guarantee that the same element remains present after the page changes.

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for rule coverage, Playwright setup, and test boundaries.

## License

MIT. See [LICENSE](LICENSE).
