# Renovate onboarding — 17 December 2026

## Scope

Continue existing onboarding PR #27 for repository-standards issue #2.
The proposed `local>` preset is valid on GitHub. Use the explicit `github>`
spelling while preserving the canonical preset's behaviour. Refresh onto
current main without rewriting published history. Remove the unused environment
installer prerequisite described below; preserve the packaged runtime dependencies.

## Tasks

- [~] Refresh the existing onboarding branch and validate its configuration.
- [~] Remove the unavailable, unused SDK environment entry and correct its
  technology-stack description; retain the full native validation requirements.
- [ ] Qualify the exact head through the repository's existing native checks,
  local pre-commit hooks and independent source review.
- [ ] Receive only after the applicable contribution and native gates pass.
- [ ] Observe hosted extraction and an actual qualified dependency update.

## Boundaries

This configuration change does not qualify package upgrades, account settings,
provider entitlement or the complete estate migration. The historical failed
checks are not a passing baseline. Preserve the core 100% and adapter 99%
coverage requirements, strict typing, linting, packaging and artifact checks.
No Dependabot file is present in the inspected current main; no removal is
part of this onboarding change.

## Preparation evidence

The pinned local Renovate 44.166.0 validator passes in strict mode, with its
existing optional RE2 fallback warning. This is configuration validation, not
proof of a hosted run or the current hosted executable version.

The repository's pre-commit hooks are installed and all applicable checks pass
for the configuration and this plan under Python 3.12.16 and pre-commit 4.7.0.
The initial Python 3.15 hook-environment installation was killed before checks
completed; the compatible Python 3.12 retry passed without changing hook pins
or skipping checks. Application tests and native gates still require fresh
qualification on the published candidate. Existing contribution requirements,
including the inherited CLA language, are not changed or asserted satisfied
by this record.

## Native prerequisite repair

The exact candidate `a239bc821d3be97d5ab7bbbf32e993777e29cd14` fails
[native job 153925077927](https://github.com/edithatogo/conductor-next/actions/runs/49939948682/job/153925077927)
while constructing the environment: pip reports no matching distribution for
`gemini-cli-extension-api`. The repository contains that name only in
`environment.yml` and `conductor/tech-stack.md`. The adapter's actual package
declares `click` and `conductor-core`, and its CLI imports those modules directly.

Remove the unused installation entry and describe the existing adapter accurately.
The environment retains every other dependency; package metadata, runtime source,
tests, hook pins, CI workflows and coverage thresholds are unchanged. This repair
does not claim Gemini service integration or a passing application test suite.
All applicable local hooks pass on the revised configuration, environment,
technology-stack document and plan under Python 3.12.16 / pre-commit 4.7.0.
The first pass applied existing Markdown formatting and identified two long
lines; after wrapping those lines, the unchanged hook configuration passed.
Fresh exact-head native CI and the contribution requirements remain open.
