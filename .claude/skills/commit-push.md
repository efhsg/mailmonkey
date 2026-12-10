---
name: commit-push
description: Commit the staged changes and push from the main working tree
area: workflow
provides:
  - commit_push
depends_on:
  - skills/worktree-workflow.md
  - rules/commits.md
  - rules/security.md
  - rules/execution-evidence.md
---

# Commit and Push

An explicit `/commit-push` authorizes one commit of the current staging and, from the main
working tree, the push. Reading or reviewing grants no authority to commit.

## When to Use

- The user calls `/commit-push`, optionally with a commit message.
- Commit/push of the same change set was already authorized at `/finalize-changes`.

## Inputs

- `message` (optional): the full argument text is the commit message, used unchanged.

## Algorithm

1. **Target.** Determine the active worktree (`skills/worktree-workflow.md`) and the current
   branch with `git branch --show-current`.
2. **Staging.** Read `git status --porcelain`, `git diff --staged --stat` and `git diff --staged`.
   - Empty staging: report `No staged changes` and stop.
   - Leave unstaged changes out of the commit; do not stage more than the task covers.
3. **Public repo check.** Scan the staged diff for secrets, token caches, the Outlook client ID,
   the owner's artifact slug and real mail or senders (`rules/security.md`). On a hit: stop.
4. **Message.** Use the explicit message; otherwise the message proposed by `/finalize-changes`;
   otherwise write one from the staged diff per `rules/commits.md`. Commit with
   `git commit -F <file>` or safe quoting; never `--no-verify`.
5. **Push.** In a feature worktree, report the commit and skip the push. On `main`, run
   `git push origin main` and check `git status -sb` for `main...origin/main` without ahead/behind.

## Outputs

| Field | Content |
|-------|---------|
| Target | Worktree path and branch |
| Commit | Hash and message, or none with reason |
| Push | Pushed, skipped (feature worktree), failed or unknown |

## Stop Points

- Unclear target worktree: report it and end with `Clarify target / Stop?`.
- A failed commit or push: report the Git output; no retry, rebase or force push.
