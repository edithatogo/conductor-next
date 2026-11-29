# Consolidation and GUI/CLI plan

- [x] Inspect default heads, AGENTS, current Conductor records and open PR ownership.
- [x] Restore the declared npm launcher using the existing CLI and test failures/arguments.
- [~] Reconcile advertised VS Code commands and chat/palette arguments with the CLI.
- [x] Run focused tests and record the exact local result and limitations below.
- [ ] Regenerate and verify tracked VS Code output with the repository compiler.
- [ ] Obtain independent exact-head review and passing required hosted checks.
- [ ] Qualify packaged CLI and actual VS Code interactions on supported operating systems.
- [ ] Reconcile package/licence/publisher identities and all 23 divergent fork paths.
- [ ] Inventory consumer pins and prove a reversible migration before reducing duplicate ownership.

The repository stays in active qualification; none of these tasks authorises a
release, merge, consumer repin, fork detachment, archival or visibility change.

## Local validation, 2026-11-29

- Regression-first checks: the launcher test failed because the declared file
  did not exist; four compiled VS Code contract tests failed on command/argument
  behaviour before the implementation changed.
- `cd conductor-vscode && npm test`: TypeScript compilation and six Node tests
  passed. The extension host and child process boundary are simulated; this is
  not a native VS Code interaction test.
- `PYTHONPATH=conductor-core/src:conductor-gemini/src python -m pytest conductor-gemini/tests -q`:
  19 passed on Linux/Python 3.12.
- Editable local `conductor-core` and `conductor-gemini` install, then the Node
  launcher in a temporary Git repository: help/setup/new-track/status/selected
  implement returned 0; invalid revert returned 1. No project under review was
  modified by this smoke test.
- An initial smoke in a non-Git directory exposed the existing core Git
  prerequisite. The README now states it; improved core error presentation is
  a remaining usability item, not a claimed fix.
- Independent local review found that leading-option descriptions such as
  `--help` could trigger Click help rather than act on literal GUI input. The
  adapters now insert `--` before positional values; a failing regression was
  added before the fix. The reviewer reran six Node tests and `git diff --check`,
  finding no remaining introduced blocker in the inspected working tree.
- Running-chat cancellation is an outstanding, pre-existing gap: input-box
  cancellation tests do not qualify cancellation of a running child process.

## Environment interruption and hosted follow-up

The local environment became unavailable before final persistence. Source edits
and regression fixtures were restored from the inspected GitHub base through
ordinary source tree/commit APIs. Compiler-generated output/source-map bytes were
not available to restore exactly; they are deliberately left for normal
regeneration rather than fabricated. Run `npm test` in `conductor-vscode` and
review/commit its tracked build outputs before merge or packaging.

The final hosted tree has not been rerun locally. Documentation hooks,
supported-platform installation, coverage thresholds, native GUI interaction and
hosted CI remain unqualified by the pre-interruption focused checks. No hook or
workflow has been disabled or rewritten.
