---
name: new-branch
description: Create a feature or fix branch in the main worktree following project naming
area: workflow
provides:
  - branch_creation
depends_on:
  - skills/worktree-workflow.md
---

# New Branch

## When to Use

- The user calls `/new-branch` in the main worktree.
- For parallel work, prefer a worktree from the PromptManager UI (`skills/worktree-workflow.md`).

## Inputs

- `type`: `feature`, `fix`, `refactor` or `chore`.
- `description`: two to four words.

## Algorithm

1. Verify the main worktree and a clean or intentionally dirty tree (`git status --porcelain`).
2. `git fetch origin main`. Base on `origin/main`; if the current branch is not `main`, ask:
   `Continue from {branch} / Base on origin/main / Cancel?`
3. Ask only for a missing input; for the type: `feature / fix / refactor / chore?`
4. Branch name: `{type}/{description}` lowercased, spaces to hyphens, no special characters,
   under 50 characters.
5. `git checkout -b {name} {base}`, then `git push -u origin {name}`, then `git status -sb`.

## Output

Branch name, base and upstream.
