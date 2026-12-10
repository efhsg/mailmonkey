---
name: review-changes
description: Independent second look at a change, to find what would hurt the owner
---

# Review Changes

**Goal:** catch real defects before they reach the owner's mailbox, with a fresh pair of eyes.
A review is most useful from another session than the one that built the change.

**Scope:** the user's argument (a branch or range); otherwise the uncommitted work and unpushed
commits on `main`, or the branch since it left `main`.

**What matters**
- Know the intent first (task, spec), then read the change and the code it relies on.
- Where mailmonkey breaks in practice:
  - mail touched without a click;
  - email text able to steer Claude, or unescaped in HTML;
  - protected senders sorted down;
  - Undo that does not restore;
  - failure paths (`cancelled`, `rate_limited`, `tool_error`) that lose or hide work;
  - personal data in the public repo.
- Trace a normal and a failure scenario through the changed behaviour, rather than listing files.
- Name missing evidence for the core (`rules/testing.md`), and any added test that covers no
  essential function; do not run the builder's tests for them.

**Done when** the builder gets a verdict (PASS, or FAIL with what blocks), each finding with
`path:line`, why it matters and a suggested repair, plus what could not be checked.
