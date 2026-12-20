<div align="center">

# A11yProof

**Turn accessibility findings into work developers can act on.**

A browser-based accessibility auditing toolkit that connects automated checks with page context, evidence, and practical remediation guidance.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Project status](https://img.shields.io/badge/status-documentation--first-lightgrey)

English · Russian (planned) · Spanish (planned) · Korean (planned) · Japanese (planned) · Chinese (planned)

</div>

---

## Why A11yProof?

An accessibility report is only useful when a developer can understand where a problem occurs, why it matters, and how to investigate it. Static checks alone cannot observe every rendered state or interaction. Browser checks add important context, but they still cover only part of the accessibility picture.

A11yProof is designed to run repeatable audits against web pages and turn the results into findings that fit a development and quality-assurance workflow.

## What it is designed to do

| Capability | What it is for |
|---|---|
| Browser-driven audits | Inspect rendered pages rather than source markup alone |
| Route and state discovery | Run checks against configured pages and relevant interaction states |
| Normalized findings | Include rule, impact, selector, evidence, and remediation guidance |
| Reports | Export structured JSON and readable summaries |
| CI policy | Apply explicit severity thresholds while retaining the underlying findings |

The first usable release should complete one clear workflow: load a supplied page, run selected automated checks, and produce a report that a developer can investigate.

## How an audit should work

1. **Choose a target** such as a supplied URL or a local test environment.
2. **Launch a controlled browser session** and load the configured page.
3. **Run selected accessibility rules** against the rendered document.
4. **Normalize findings** so each result carries consistent context and evidence.
5. **Review or export** the report for development and CI workflows.

## Architecture boundaries

| Component | Responsibility |
|---|---|
| Browser runner | Launch controlled sessions and load target pages |
| Route/state discovery | Collect configured routes and relevant interaction states |
| Audit adapter | Run selected rules against rendered pages |
| Finding model | Normalize impact, rule, selector, evidence, and remediation |
| CI policy | Apply explicit thresholds without hiding findings |
| Reporters | Generate readable and JSON reports |

Browser orchestration should remain separate from the finding model. This makes it possible to change browser setup or reporting without changing the meaning of an accessibility result.

## Important limits

Automated tools detect only a subset of accessibility barriers. A passing report does not prove WCAG conformance and does not replace keyboard testing, assistive-technology testing, or expert review.

A11yProof will not reduce accessibility to an opaque single-number score. Reports should preserve individual findings and explain the evidence behind them.

## Project status

<badge color="warning">Documentation-first</badge>

The repository currently contains product and architecture documentation, but no browser runner, package manifest, executable command, or automated test suite.

The first implementation milestone is a Playwright-driven page audit with a normalized finding report. Installation and usage commands will be added after the executable baseline is committed and verified.

## Repository layout

```text
A11yProof/
├── README.md
├── LICENSE
├── docs/
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

The planned component responsibilities are described in [the architecture proposal](docs/ARCHITECTURE.md). Source directories will follow the actual implementation rather than being created as empty scaffolding.

## Documentation

- [Documentation index](docs/README.md)
- [Product brief and MVP](docs/PRODUCT.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development workflow](docs/DEVELOPMENT.md)

## Contributing

Useful contributions include reproducible test pages, clear finding examples, and improvements to rule context or remediation guidance. Please describe the browser, page state, and validation performed when reporting a problem.

## License

A11yProof is released under the [MIT License](LICENSE).
