---
name: publish
description: Publish inbox-app/index.html as the owner's live Inbox Manager artifact
---

# Publish

**Goal:** the owner runs the version that was tested and committed, and no change on the live
artifact is lost. `/publish` is the owner's request to publish (`rules/publishing.md`).

- Publish from `main`, with `inbox-app/index.html` committed and its behaviour changes tested;
  if not, tell the owner what is missing.
- It needs the artifacts tools, so it runs in a Claude desktop session on the host, not in a
  PromptManager run (`config/project.md` → Where work runs).
- Steps and runtime limits: `.claude/config/publishing.md`.
- Find the artifact by its title "Inbox Manager". Its slug stays out of the repository.

**Done when** the owner has the new version id, or the conflict or error, and knows to reopen
the Inbox Manager window.
