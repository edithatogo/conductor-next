# Renovate onboarding — 17 December 2026

## Scope

Continue existing onboarding PR #27 for repository-standards issue #2.
The proposed `local>` preset is valid on GitHub. Use the explicit `github>`
spelling while preserving the canonical preset's behaviour. Refresh onto
current main without rewriting published history or changing dependencies.

## Tasks

- [~] Refresh the existing onboarding branch and validate its configuration.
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
