---
name: new-spec
description: Write a spec that lets a builder build the right feature
---

# New Spec

**Goal:** a spec that says what the owner needs and why, so a builder builds the right thing
without guessing. How it is built belongs in a `plan.md` next to it.

**What matters**
- Start from the owner's request and `rules/owner-needs.md`; read related specs in
  `.ai/features/` and the design documents in `.ai/design/`.
- Format: `.claude/templates/spec-prd.md` (PromptManager's PRD template), written in Dutch, at
  `.ai/features/<name>/spec.md`, with a slug unique across specs.
- Acceptance criteria describe what the owner can observe.
- Say what is out of scope and why, so nobody fills the gap with a guess.
- `validate-spec` checks the format.

**Done when** the spec validates and the owner can see what will be built, and what will not.
