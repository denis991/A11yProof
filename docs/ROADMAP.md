# Project roadmap — A11yProof

**Repository:** [denis991/A11yProof](https://github.com/denis991/A11yProof)  
**Current stage:** Documentation-first design. No browser runner or audit engine is committed.

## Product goal

Turn browser-observed accessibility issues into reproducible findings that developers can locate, understand, and fix.

## Roadmap

### P0 — Choose the browser and audit boundary

- Confirm Playwright as the browser automation layer for the first vertical slice.
- Select a maintained automated accessibility rules engine and record its license, version policy, and supported standards.
- Define target types (local test server first, explicitly configured external URLs later).
- Decide what page content may be stored in findings and what must be redacted.

**Exit criteria:** browser, audit engine, target scope, and data collection policy are explicit.

### P1 — Deliver the first browser audit

- Launch a controlled browser and audit a local fixture page.
- Capture rule identity, impact/severity, selector or target, URL, evidence, and remediation reference when available.
- Normalize third-party rule output into a stable project-owned finding model.
- Ensure browser processes close after success, timeout, or error.

**Exit criteria:** clean and known-violation fixtures produce validated JSON findings; tests cover browser cleanup and actionable failures.

### P1 — Support routes and interaction states

- Allow a project to configure routes and relevant UI states.
- Make authentication/setup hooks explicit rather than storing credentials in fixture files.
- Keep route discovery bounded and deterministic.
- Provide a reproducible way to open or reproduce a finding.

**Exit criteria:** a small multi-page fixture can be audited in a controlled route order with stable output.

### P1 — Reporting and CI policy

- Produce readable summaries and versioned JSON.
- Add explicit severity thresholds for CI without removing or hiding individual findings.
- Include test metadata and tool versions in each report.
- Make regressions diffable between runs.

**Exit criteria:** the same fixture yields stable findings; CI fails only according to a documented policy.

### P2 — Accessibility assurance workflow

- Add keyboard and manual-review checklists next to automated findings.
- Include coverage limitations close to any standards references.
- Test the tool's own UI and reports for accessibility if a UI is introduced.
- Add more browsers only when there is a reproducible requirement.

## Security and limitations

- Automated checks cover only a subset of accessibility barriers.
- A passing report is not proof of WCAG conformance.
- External URL auditing requires strict target, redirect, and network protections to avoid SSRF-like behavior.
- Do not store sensitive page text or screenshots by default.

## Non-goals

- No accessibility certification.
- No replacement for assistive-technology, keyboard, or expert review.
- No opaque single-number accessibility score.
- No hosted continuous-monitoring service in the first release.

## Next execution milestone

Build a Playwright-driven audit of a local fixture page and normalize its findings into a stable, evidence-rich report.
