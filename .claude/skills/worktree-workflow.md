---
name: worktree-workflow
description: How agents work inside PromptManager's user-driven worktree flow for mailmonkey
area: workflow
provides:
  - worktree_workflow
depends_on: []
---

# Worktree Workflow

The owner manages branches and worktrees in the PromptManager UI; an agent works inside one
worktree and stays there.

## How worktrees work here

- The main worktree is `/projects/mam/mailmonkey` in PromptManager (`/opt/dev/mam/mailmonkey`
  on the host), branch `main`.
- Extra worktrees are sibling folders `mailmonkey-<suffix>/` next to it, created, synced and
  removed from the PromptManager UI (stack Static: no setup step).
- The session's working directory is its active worktree.

## Determining the active worktree

| Working directory ends with | Active worktree |
|-----------------------------|-----------------|
| `/mailmonkey` | main worktree, branch `main` |
| `/mailmonkey-<suffix>` | the worktree with that suffix and its own branch |

If the working directory and an explicit worktree reference disagree, stop before writing.

## Rules

- Read and write only inside the active worktree.
- No `git checkout <branch>`, `git switch`, `git merge`, `git rebase` or `git pull` in a worktree;
  syncing and merge-back are PromptManager UI actions.
- Commit on the worktree's own branch; push only from the main worktree (`skills/commit-push.md`).
- Publishing the artifact happens from `main` only (`rules/publishing.md`).

## Stop Points

When asked to merge, rebase, pull, switch branch or edit a sibling worktree, end with:

```text
Open PromptManager UI / Skip operation / Override and continue?
```
