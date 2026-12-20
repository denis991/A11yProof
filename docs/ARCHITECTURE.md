# Architecture proposal

## Status

This is an initial architecture proposal, not a description of implemented modules. The design may change after a small technical spike, provided the product boundaries and safety requirements remain intact.

## Proposed baseline

- Language: TypeScript.
- Runtime: Node.js for the initial developer-tool implementation.
- Interfaces: begin with a focused CLI or library API; add a web interface only if it materially improves the core workflow.
- Validation: type checking, focused unit tests for new pure logic, and integration tests for external boundaries.
- Distribution: choose package and release conventions after the first working vertical slice.

## Component boundaries

- Runner: launches controlled browser sessions and navigates target pages
- Discovery: collects configured routes and relevant interaction states
- Audit adapter: runs selected accessibility rules against rendered pages
- Finding model: normalizes impact, rule, selector, evidence, and remediation
- Reporters: generate JSON and readable summaries
- CI policy: applies explicit severity thresholds without hiding findings

## Dependency direction

Keep domain logic independent of command-line parsing, filesystem access, network clients, and presentation. Adapters should translate external formats into explicit internal models. Report generation should consume normalized results rather than re-running probes or parsing inputs.

## Cross-cutting requirements

- Validate all untrusted input at system boundaries.
- Use bounded timeouts and resource limits for external or untrusted data.
- Avoid logging secrets, credentials, or unnecessary personal data.
- Make errors typed or otherwise machine-distinguishable.
- Keep output deterministic where possible and include timestamps/context where results are time-dependent.
- Document unsupported cases instead of silently guessing.

## Known technical risks

- Automated tools detect only a subset of accessibility barriers; reports must state coverage limitations.
- Dynamic applications require deterministic route and state setup.
- Selectors and DOM snippets can contain sensitive page data; output collection must be configurable.

## Architecture decision process

Record significant decisions in this directory as short Architecture Decision Records (ADRs) when a decision affects public interfaces, supported formats, security boundaries, or compatibility. Each ADR should include context, decision, alternatives, and consequences.
