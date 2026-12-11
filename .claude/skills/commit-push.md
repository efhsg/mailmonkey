---
name: commit-push
description: Commit the change the owner asked for and get it onto GitHub
---

# Commit and Push

**Goal:** the owner's change is in Git with a clear message and, from the main worktree, on
GitHub.
`/commit-push` is the owner's go-ahead for this change set; an argument is the message.

**What matters**
- Commit what belongs to the task, usually the current staging; leave unrelated work out.
- The repository is public. Read the diff with that in mind before committing (`rules/security.md`).
- A feature worktree commits on its own branch; pushing happens from the main worktree
  (`skills/worktree-workflow.md`).
- Message per `rules/commits.md`, or the one `/finalize-changes` proposed.
- If Git refuses, report what it said. Force, rebase or `--no-verify` would hide the problem.

**Done when** the commit hash and the push state (pushed, or why not) are reported from Git itself.
