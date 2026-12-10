---
name: worktree-workflow
description: Working inside PromptManager's worktrees for mailmonkey
---

# Worktree Workflow

The owner manages branches and worktrees in the PromptManager UI. An agent that switches,
merges or pulls on its own breaks the bindings PromptManager keeps, so an agent works inside
the worktree it was given.

- Main worktree: `/opt/dev/mam/mailmonkey` on the host (`/projects/mam/mailmonkey` in
  PromptManager), branch `main`.
- Extra worktrees: sibling folders `mailmonkey-<suffix>/`, each on its own branch.
- The session's working directory is its worktree. Commit there; syncing and merge-back are
  PromptManager UI actions.
- Pushing and publishing the artifact happen from `main`.
- When asked to merge, pull, switch branch or edit a sibling worktree, point to the
  PromptManager UI, or ask the owner to override.
