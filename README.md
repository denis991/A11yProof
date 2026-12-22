<div align="center">
  <img src="docs/images/a11yproof-mark.svg" width="96" height="96" alt="A11yProof mark">

  # A11yProof

  **Find accessibility issues where people experience them: in the browser.**

  Repeatable web accessibility audits with page context, evidence, and remediation guidance developers can use.

  [English](README.md) · Translations planned: Русский · Español · 한국어 · 日本語 · 中文

  [![Project brief](https://img.shields.io/badge/Explore-Product%20brief-58c99a?style=for-the-badge&labelColor=131619)](docs/PRODUCT.md)
  [![MIT License](https://img.shields.io/badge/License-MIT-4e49ff?style=for-the-badge&labelColor=131619)](LICENSE)
  ![Status](https://img.shields.io/badge/Stage-Design%20phase-687782?style=for-the-badge&labelColor=131619)

  ![Accessibility](https://img.shields.io/badge/Web-Accessibility-58c99a)
  ![Browser auditing](https://img.shields.io/badge/Browser-Auditing-58c99a)
  ![Actionable findings](https://img.shields.io/badge/Reports-Actionable%20findings-58c99a)
</div>

![A11yProof planned workflow](docs/images/a11yproof-workflow.svg)

<p align="center"><sub>Product workflow concept — not a screenshot of a running application.</sub></p>

## What you get

| Inspect | Understand | Improve |
| --- | --- | --- |
| Run selected checks against rendered pages and configured states. | See the rule, impact, selector, and evidence behind each finding. | Track fixes and repeat the audit as the interface changes. |

Accessibility findings are useful when they lead to a concrete next step. A11yProof is designed to connect an automated rule result to the page element and context a developer needs to investigate.

- **Browser-driven audits** inspect rendered pages, not only source markup.
- **Route and state coverage** lets teams define which pages and interaction states matter.
- **Consistent findings** include the rule, impact, selector, evidence, and remediation guidance.
- **Readable and JSON reports** support both developer review and automation.
- **CI thresholds** can make selected findings visible during delivery without hiding the underlying results.

## How an audit works

1. **Choose a target** such as a URL or a local test environment.
2. **Open the page** in a controlled browser session.
3. **Run selected rules** against the rendered document and configured states.
4. **Normalize findings** into a consistent report with evidence and context.
5. **Review and repeat** the audit after fixes or interface changes.

The first planned vertical slice uses Playwright to audit a page and produce a normalized finding report.

## Quick start

A11yProof is in the design phase. There is no browser runner, package manifest, or audit command in the repository yet.

To explore the project:

```bash
git clone https://github.com/denis991/A11yProof.git
cd A11yProof
```

| Command | What it does |
| --- | --- |
| `git clone` | Downloads the design documents and repository structure. |
| `cd A11yProof` | Opens the repository locally. |

The first executable release will document browser prerequisites, installation, target configuration, audit commands, and report formats after those details are implemented and tested.

## What automated checks can—and cannot—tell you

Automated tools detect only a subset of accessibility barriers. A passing report does not prove WCAG conformance and does not replace keyboard testing, assistive-technology testing, or expert review.

A11yProof will keep individual findings visible instead of reducing accessibility to an opaque score. Reports should show what was checked, what was found, and which questions still need human review.

## Develop

The architecture separates browser orchestration from the meaning and presentation of findings:

| Component | Responsibility |
| --- | --- |
| Browser runner | Launch controlled sessions and load explicitly supplied targets. |
| Route/state discovery | Collect configured routes and relevant interaction states. |
| Audit adapter | Run selected accessibility rules against rendered pages. |
| Finding model | Normalize rule, impact, selector, evidence, and remediation. |
| CI policy | Apply explicit severity thresholds without suppressing findings. |
| Reporters | Generate readable summaries and JSON output. |

Current repository layout:

```text
A11yProof/
├── README.md
├── LICENSE
├── docs/
│   ├── images/
│   │   ├── a11yproof-mark.svg
│   │   └── a11yproof-workflow.svg
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

Keep browser setup, auditing, finding normalization, and report generation independently testable. Add route discovery or CI policy only when the first audit workflow needs it.

## Project boundaries

A11yProof is an automated auditing aid, not a certification service. It will not claim complete WCAG conformance from automated checks alone or replace testing with people who use assistive technologies.

## Documentation

- [Product brief and MVP](docs/PRODUCT.md)
- [Project roadmap](docs/ROADMAP.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development guide](docs/DEVELOPMENT.md)
- [Documentation index](docs/README.md)

## Contributing

Useful contributions include reproducible test pages, examples of dynamic interaction states, and clear reports for accessibility rules. Include browser and page context, the exact state that was audited, and the validation you performed.

## License

A11yProof is released under the [MIT License](LICENSE).
