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
- [~] Select each declared Python matrix version and install both local packages
  before running their existing tests.
- [~] Repair the reproduced synthetic Git identity, skill-output and adapter-path
  fixtures without changing application behaviour, coverage or typing gates.
- [ ] Qualify the exact head through the repository's existing native checks,
  local pre-commit hooks and independent source review.
- [ ] Receive only after the applicable contribution and native gates pass.
- [ ] Observe a successful first hosted run and appropriate dependency extraction.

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

## Native package and matrix setup repair

The next candidate `d9408a8bcc61383222c2d5487ae0bdbab98c3fd4` passes environment
construction but fails all four jobs in
[run 49945441849](https://github.com/edithatogo/conductor-next/actions/runs/49945441849).
The 3.9 and 3.12 job logs both report Python 3.15 and 17 collection errors for the
missing `conductor_core` module. The workflow declares its four Python versions
but never passes them to setup-miniconda, and never installs either local package
before invoking pytest from the src-layout projects.

Pass the existing matrix value through setup-miniconda's documented
`python-version` input and install the existing core and adapter packages with
the activated environment's `python -m pip`. The package metadata, dependency
ranges, source, tests, coverage thresholds, strict typing, artifact checks and
matrix members remain unchanged. Fresh native execution must demonstrate each
selected interpreter and qualify every existing gate; this setup repair does
not assert application acceptance or satisfaction of the contribution agreement.

The provider task above now follows issue #2's actual admission requirement:
a successful first run and appropriate extraction. A merged replacement update
is not a universal prerequisite for ordinary configuration admission. Any future
dependency update still needs its own repository-specific qualification.

The local Python 3.12.16 editable-package installation succeeds and resolves the
missing-module collection failure. The unchanged core command then reports 87
passes, one existing Antigravity fixture failure and 80.09% coverage, below its
100% gate. The adapter command reports 18 passes, one existing relative-path
fixture failure and 100% coverage. These failed application results are retained;
this increment does not modify those tests, source or thresholds. The local hooks
pass for the workflow and maintenance record, while application and contribution
acceptance remain open.

## Bounded native fixture repair

The exact published PR candidate `eec7fdd826ab05e5b121e61e7b4b0db4480f86a7`
still fails its native jobs. Python 3.10 through 3.12 report 86 passes, two test
failures and 79.94% core coverage. The Git-note fixture does not configure an
identity in its temporary repository. The Antigravity fixture intercepts text
writes while the current synchronizer writes skill bytes, so it fails before
checking the promised output. The adapter's local test run has a separate
working-directory-relative path to its script.

Configure only the synthetic repository's identity, verify the resulting note,
and route the skill fixture's paths into its temporary directory. Verify actual
local and global artifact bytes instead of matching a particular write method.
Resolve the adapter script from the test file so the documented package-directory
command can execute it. No production source, dependencies, workflow, coverage
exclusion, threshold, typing rule or assertion outcome is relaxed.

The Git identity and adapter path failures were reproduced locally before edits;
the original skill failure is preserved in the exact native log. The new fixture
checks now pass with host Git identity disabled for the synthetic test process.
The unchanged full core command reports 88 passing tests but exits 1 for 80.09%
coverage (127 uncovered statements), below its required 100%. The full adapter
command reports 19 passing tests and 100% coverage, meeting its 99% threshold.
The first hook pass identified two existing adapter-test lint defects: move the
import outside the exception assertion and exercise the help entry point from
the synthetic repository directory. Preserve every expected result.
Python 3.9's separate Pydantic evaluation of `str | None` still fails collection.
The broader coverage gap includes untested configuration and telemetry code,
alongside other core branches; a fixture repair cannot declare those behaviours
qualified. Full coverage, strict typing, later native stages and the existing
contribution requirement remain open. No phase or onboarding completion is claimed.
