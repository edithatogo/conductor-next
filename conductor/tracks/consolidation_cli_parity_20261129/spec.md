# Consolidation and GUI/CLI acceptance

## Scope

Use one active Conductor product and release authority while retaining the
upstream fork and its consumers until an independently reviewed migration is
accepted. Every supported GUI action must have a real, documented CLI command
with the same arguments, result, errors, cancellation and recovery semantics.
An MCP tool or a skill prompt alone does not satisfy CLI acceptance.

The first increment repairs the declared npm launcher and the existing VS Code
adapter over `conductor-gemini`; it adds no second implementation of core logic.
No upstream pins, licence declarations, publisher identities or releases change.

## Inspected baseline (2026-11-29)

- Product: [conductor-next](https://github.com/edithatogo/conductor-next) at
  `35b87b3a15dea8e79b5db29cb6fd3d02caa23539`.
- Upstream fork: [conductor-upstream-canonical](https://github.com/edithatogo/conductor-upstream-canonical) at
  `e16dd372f442b3f843b5d9936aab39164b40effb`.
- Current trees share 415 identical blob paths; 23 common paths differ, 35 paths
  occur only in the product tree, and none occur only in the fork tree.
- `edithatogo/conductor` redirects to the upstream fork. The historical rename
  document is not evidence that consumers now resolve to the product repository.
- The npm manifest advertises an absent `bin/conductor.js`. VS Code already
  invokes `conductor-gemini`, but chat drops the implementation selector and
  passes a revert prompt as one argument. Some advertised commands lack handlers.
- Both repositories have current-head CI/release failures and no GitHub releases
  observed. Apache-2.0 root licences, MIT npm metadata and VS Code publisher
  identity require explicit provenance/distribution decisions before release.

## Ownership and options

[PR #22](https://github.com/edithatogo/conductor-next/pull/22) owns the upstream pin
and Python installation/CI prerequisite. Security and dependency PRs retain their
owners. This increment avoids their workflow, environment, lockfile and submodule
changes.

Prefer a pinned upstream/reference and one product implementation. Full history
merging adds cost without resolving package identity or consumer acceptance.
Keeping both fully active duplicates maintenance. Retiring only duplicate
development/release work remains conditional on the 23-path review and verified
consumer pins, including PelicanBench and RIOPA; no consumer is repinned here.

## Acceptance and rollback

1. The existing Python CLI remains the single behaviour owner. Its npm bridge
   forwards literal arguments and terminal streams and preserves failures.
2. Every advertised VS Code action maps to that CLI; a nonfunctional sample
   action is removed from the advertised surface. Cancelling an input box does
   not act; cancellation of a running chat child is a separate outstanding gate.
3. Command-palette and chat argument tests cover quoted/special-character input,
   leading-option descriptions, missing arguments and failures. Core behaviour is
   checked with existing CLI tests. No GUI-only approval or recovery path may be
   introduced later.
4. Real VS Code host, packaged install and Windows/macOS/Linux qualification,
   independent exact-head review and required hosted checks remain explicit
   gates. Source tests are not a claim of native GUI acceptance.
5. Migration evidence must preserve source heads, attribution, package/API/CLI
   identities, current consumers, CI/release ownership and rollback instructions.

Rollback of this increment is reverting its commit and using the unchanged
`conductor-gemini` command. The upstream fork, source histories and consumer
pins remain available. No repository retirement is authorised by test success.
