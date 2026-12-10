---
name: new-spec
description: Create a PRD spec for a new feature under .ai/features/<name>/
area: workflow
provides:
  - spec_creation
depends_on:
  - rules/workflow.md
  - rules/hard-rules.md
  - skills/validate-spec.md
---

# New Spec

Write a functional spec (what and why, not how) in PromptManager's PRD format.

## When to Use

- The user calls `/new-spec` with a feature description.
- New work needs a spec before it is built (`rules/workflow.md` → PRD Specs).

## Algorithm

1. **Name.** Derive a folder name (kebab-case) and a slug matching `^[a-z][a-z0-9-]{2,23}$`
   that no other `.ai/features/*/spec.md` uses.
2. **Sources.** Read the request, related specs in `.ai/features/`, the design documents in
   `.ai/design/` and `rules/hard-rules.md`. The spec may never contradict a hard rule.
3. **Write.** Copy `.claude/templates/spec-prd.md` to `.ai/features/<name>/spec.md` and fill
   sections 1–7, in Dutch. Optional sections 8–10 only when they apply; remove them otherwise.
   - Every acceptance criterion `AC-<slug>N` ends in a testable verb from the template.
   - Every "Niet in scope" bullet has a reason after ` — `.
   - No function names, code or config keys (`.ai/config/prd-linter.yaml`).
4. **Validate** per `skills/validate-spec.md` and fix findings until exit 0.

## Output

Report the spec path, slug, number of ACs and open points. End with:

```text
Review spec / Start building / Stop?
```
