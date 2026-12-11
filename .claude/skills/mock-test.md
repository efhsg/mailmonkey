---
name: mock-test
description: Show in the browser that an app change works and leaves the mailbox alone
---

# Mock Test

**Goal:** evidence that a changed behaviour does what was intended, and that mail is touched only
after the owner's click (`rules/testing.md`).

- It needs a browser, so it runs in a Claude desktop session on the host, not in a PromptManager
  run (`config/project.md` → Where work runs). The core suite alone also runs without a browser
  (`config/mock-testing.md` → Core suite).
- Harness, test API and fixtures: `.claude/config/mock-testing.md`.
- Run the core suite (`/?core`); when the change touches a core function, adapt its check in
  `test/core.js` first (`rules/testing.md`). A change outside the core needs no mock test.
- Add fixtures where a case is missing; invented mail only.

**Done when** the owner can see per behaviour what was tried, what happened, and what was not
tested, including Claude's real choices.
