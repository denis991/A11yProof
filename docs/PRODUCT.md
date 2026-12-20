# Product brief

## Summary

A11yProof is an automated web accessibility auditing toolkit that combines browser-based checks with clear, reproducible findings for developers.

## Problem

Accessibility issues are often discovered late, reported without enough context, or missed by static checks that cannot observe rendered browser behavior and interaction states.

## Intended users

- Frontend engineers
- Design systems teams
- QA and accessibility specialists

## MVP scope

The first usable release should deliver the following coherent workflow:

- Run browser audits against a supplied URL or local test target
- Collect automated accessibility rule violations
- Attach selector, page URL, impact, and remediation guidance to each finding
- Export JSON and human-readable reports
- Support repeatable checks in CI

## Explicit non-goals

- A claim of complete WCAG conformance from automation alone
- A substitute for assistive-technology and manual testing
- A hosted website monitoring service
- An opaque single-number accessibility score

## Product principles

1. **Useful before impressive:** prioritize a complete, reliable workflow over a large feature list.
2. **Evidence-backed output:** show what was inspected and why a finding was produced.
3. **Safe defaults:** avoid destructive actions, unnecessary data collection, and surprising network behavior.
4. **Clear limitations:** distinguish verified results, heuristics, and items requiring human review.
5. **Reproducible behavior:** make the same inputs produce comparable outputs where practical.

## MVP acceptance criteria

- A new contributor can install and run the project using documented commands.
- The core workflow is demonstrated by at least one realistic example.
- Inputs are validated and errors are actionable.
- Output formats and compatibility limitations are documented.
- Automated checks cover new core behavior and critical edge cases.
- README claims match functionality that exists in the default branch.

## Release boundary

The MVP is not complete merely because the CLI or interface starts. It must complete the primary user workflow, report failures clearly, and include reproducible validation.

## Open decisions

- Confirm the first supported runtime and minimum version.
- Select libraries only after comparing maintenance, license, security, and capability.
- Define the first supported input/output contract.
- Establish compatibility guarantees before publishing a stable release.
