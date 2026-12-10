---
name: finalize-changes
description: Check the change set against the rules, archive an implemented spec, stage and propose a commit message
area: workflow
provides:
  - change_finalization
depends_on:
  - rules/hard-rules.md
  - rules/coding-standards.md
  - rules/testing.md
  - rules/commits.md
  - skills/validate-spec.md
---

# Finalize Changes

Prepare the working tree for commit. This skill does not commit.

## When to Use

- After a complete change, before committing; usually after `/review-changes` with PASS.
- The user calls `/finalize-changes`, optionally with a spec path under `.ai/features/`.

## Algorithm

### 1. Scope

```bash
git status --porcelain
git diff --stat
git diff --staged --stat
```

With no changes, report **No changes** and stop.

### 2. Rules

Read every changed file in full and check:

- [ ] `rules/hard-rules.md`: no mailbox write without a click; untrusted email; protected senders.
- [ ] `rules/coding-standards.md`: smallest change, `index.html` self-contained, English UI and code.
- [ ] `rules/security.md`: nothing personal or secret in the diff (public repo).
- [ ] Changed `outlook-connector/`: installed copy updated (`config/publishing.md`).

Report violations as `path:line — rule — description`.

### 3. Checks

- `inbox-app/index.html` changed: syntax check (`config/project.md` → Commands) and mock-test
  evidence per `rules/testing.md`. Missing evidence for changed behaviour blocks completion;
  run `/mock-test` or record the owner's explicit acceptance of the gap.
- `outlook-connector/*.py` changed: `python3 -m py_compile`.
- Added or changed `.ai/features/**/spec.md`: `skills/validate-spec.md`; only exit 0 passes.

### 4. Archive

When a feature in `.ai/features/<name>/` is fully implemented, move it with `git mv` to
`.ai/features/.archive/<name>/` and update links to it (`rules/workflow.md` → PRD Specs).
Skip for partial work and say why.

### 5. Stage and propose

Stage only the reviewed paths with `git add -A -- <paths>`; never the whole tree blindly.
Show `git diff --staged --stat` and propose a message per `rules/commits.md`.

## Completion

Report: scope, rule check, checks run, archive outcome, staged paths and the message.
When complete and no commit was authorized, the last line is exactly:

```text
/commit-push / Done?
```

When blocked, report the blocking paths and the missing evidence instead.
