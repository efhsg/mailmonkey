---
name: finalize-changes
description: Get a change ready to commit — does it do what was asked, safely, with fitting evidence
---

# Finalize Changes

**Goal:** the owner can commit with confidence: the change does what the task or spec asked,
respects `rules/owner-needs.md`, and has evidence in proportion to its risk.
This does not commit; that is `/commit-push`.

**What matters**
- Read the change as a whole against its purpose, not file by file against a checklist.
- Changes to the core have mock-test evidence (`rules/testing.md`); everything else needs only a
  syntax check. An added test that covers no essential function does not belong in the change.
- A changed spec passes `validate-spec`.
- The repository is public: nothing personal or secret in the diff (`rules/security.md`).
- A changed connector also needs its installed copy updated (`config/publishing.md`).
- A fully built feature moves to `.ai/features/.archive/` (`rules/workflow.md` → Specs).
- Stage what belongs to the task and propose a message (`rules/commits.md`).

**Done when** the owner sees what is staged, what was checked, any gap, and the proposed message.
If nothing blocks, `/commit-push` is the natural next choice.
