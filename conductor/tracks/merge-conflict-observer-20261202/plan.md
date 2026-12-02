---
title: Source-only merge-conflict observer adoption
date: 2026-12-02
status: pending-native-acceptance
---

# Source-only merge-conflict observer adoption

## Scope and source

This task applies to edithatogo/conductor-next, default branch main, starting from:

- Commit: `35b87b3a15dea8e79b5db29cb6fd3d02caa23539`
- Tree: `99b34002e2a755a86def99890ceb4f3b9c3b02d8`

This standalone maintenance plan records one source-only GitHub observer task. It changes no Conductor core,
adapter, command, prompt, generated manifest, runtime, marketplace version or product workflow state. Existing
open PRs own the shared track registry and product consolidation work; this plan does not mark those tracks
complete or duplicate their status. No upstream submission, Google CLA acceptance, model/agent invocation or
installation is asserted.

## Acceptance contract

The caller selects edithatogo/repository-standards at the same exact revision in its reusable workflow
reference and standards_revision input:

`815472862ddc38564816363f1d7d98a9a83306dd`

The reviewed shared workflow has Git blob 8f05c4e0f48445c1c45da0027a9f3541a2dd49f2. It runs at most two
bounded public proposals in 12 minutes, checks out only the fixed central source without persisted
credentials, and grants contents: read and pull-requests: read. The caller has one reusable job, no local
steps/checkout and no inherited secrets. It grants no repository write, PR publication, merge, model execution
or consumer acceptance authority.

PR changes, default-branch pushes, eligible workflow wake-ups, daily checks and manual invocation request
reconciliation. The three reconciliation workflow names are excluded from self-triggering. Serial concurrency
may coalesce pending events; it does not promise one run per event.

## Ownership and validation

Complete current open-PR file inventories were inspected. None owns either prepared path. Their source heads
are:

- PR #48: `14ec42925b4f7066d538d969e0f16db7e9897665`
- PR #47: `d8b26611b14fc1590e61a7a745c5997fc9f135b1`
- PR #44: `58190da4634b7837e773587b7699beaa285c5b74`
- PR #43: `1af41512e406408727db9e51610f8483b8b3ed25`
- PR #42: `ef52c0ae07e908d41b20067d874ec5168359c39d`
- PR #41: `2554a2f33f622c726330b82ed9cd7383a6dea2c5`
- PR #40: `0867ae5bd13a72ba9dd5a3107889b1bccf08804b`
- PR #39: `d49954c5c67ad43916251023f5f3ff29e7f6c845`
- PR #38: `011711568d14301e72beaa6c183f7f54f80d7c3b`
- PR #37: `7ed498d8ada674f0bd023d39f432a6afd2609435`
- PR #36: `abc6ff5297065d0687743be0a752ef38bb6c5744`
- PR #35: `bb3e0f6d1fc48d932e8f4996a7c2e51e0136eadf`
- PR #34: `3239a5a2cdbda465b4badc6076d19f6ca3a25331`
- PR #33: `91b8ce99f0ce0e92b52096a9bf9245b42b1245f5`
- PR #31: `6cf6f3869fb7aed3070a64b75e4f278a6cc23e6e`
- PR #30: `5e7c999c174385d9a80fd3772748eda6dc6e729d`
- PR #29: `c68aca32787d0bb7e6a662f9e92f48716394b369`
- PR #28: `b7aa49044804909c699cbb29fbff0d90cdc09d53`
- PR #27: `e06602108300b8fe1d5e2a28e5872423f1281127`
- PR #26: `bd7aeacd1276216d56a16e4d24a4fa2bdfa92365`
- PR #24: `b953ca78ed9f23ce81ea0df2ebd844a0d9f3354a`
- PR #23: `4ea699a056d50294faac598c68f7be16c8d72741`
- PR #22: `fcf642103dd812d2c26fbe5023de8b44e78f0a14`
- PR #13: `baf6aba04fbb4b71ae029167400155360c6346f7`
- PR #10: `7807ceed508fe901901b748828a82420996119d2`
- PR #9: `ed22ebb8f37a1f76e77d6faff0121fe16ae8648c`

Preparation reconstructed the exact changed Git ancestor trees from complete nonrecursive tree metadata,
retaining unchanged object identities. The source view is explicitly partial. Actual
canonical-caller/shared-source validation, actionlint 1.7.12 and offline/pedantic Zizmor 1.31.1 passed. The
same immutable P8 source retains the previously exercised 16 negative controls covering pins, permissions,
execution, secrets, checkout, deadlines and event boundaries. Prepared files passed the unchanged pinned
Gitleaks 8.30.1 staged scanner; repository ignore files and inline allowances cannot waive that check. This is
not full-history privacy or native application-suite qualification.

The exact native python scripts/validate_docs.py command was run on the complete pinned checkout before and
after this change. Baseline warnings remain recorded separately; the new plan contributes no warnings. The
pre-commit executable/hooks and application dependency environments are not installed here, so mandatory local
pre-commit and the core/adapter coverage, ruff/mypy, VS Code, smoke/build/package checks remain unverified.
This source proposal stays draft pending those applicable native gates; no task/phase completion or fabricated
Git notes are claimed.

## Plan and remaining gates

- [~] Prepare the caller and exact source evidence for native acceptance.
- [ ] Refresh default heads and complete open-PR ownership before publication.
- [ ] Pass applicable native checks and integrate through the normal repository process.
- [ ] Verify a receiving-default-branch observer run before claiming deployment.

Rollback removes the caller. No product release, upstream transfer, local-computer installation, data
publication or additional authority is implied.

## Reviewed source context

- `README.md`
- `CONTRIBUTING.md`
- `CLAUDE.md`
- `GEMINI.md`
- `package.json`
- `conductor/tracks.md`
- `.github/workflows/ci.yml`
- `.github/workflows/docs-lint.yml`
- `conductor/index.md`
- `conductor/workflow.md`
- `conductor/product-guidelines.md`
- `.pre-commit-config.yaml`
- `.markdownlint.json`
- `conductor/product.md`
- `conductor/tech-stack.md`
- `AGENTS.md`
