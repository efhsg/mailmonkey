---
name: publish
description: Publish inbox-app/index.html as the owner's live Inbox Manager artifact
area: deployment
provides:
  - artifact_publish
depends_on:
  - rules/publishing.md
  - rules/testing.md
  - rules/execution-evidence.md
---

# Publish

Publish the committed app to the owner's private Claude artifact. Steps and runtime limits:
`.claude/config/publishing.md`.

## When to Use

- The user calls `/publish` after the change is tested and committed on `main`.

## Algorithm

1. **Preconditions.** In the main worktree, `git status -sb` shows `main` with no uncommitted change
   to `inbox-app/index.html`. Mock-test evidence exists for changed behaviour (`rules/testing.md`).
   Otherwise stop and report what is missing.
2. **Approval.** Publishing needs the owner's approval in this conversation; `/publish` is that approval.
3. **Live version.** Find the artifact with the artifacts tools (title "Inbox Manager", owned by the
   user) and read its current version. Never write the slug into the repository.
4. **Capabilities.** If the change uses a new tool or capability, declare it first.
5. **Publish** `inbox-app/index.html` with the live version as base. On a conflict, read the live
   page, diff and merge; never overwrite.
6. **Verify** the new version id in the result.

## Output

- New version id, or the conflict or error.
- Tell the owner to close and reopen the Inbox Manager window to load it.

## Stop Points

- No artifacts tools in this session: report that publishing must happen in a Claude session that has them.
