---
name: optimize-skill
description: Make one skill get picked at the right moment and succeed through a clear goal instead of rules; propose fixes, apply after approval
---

# Optimize Skill

**Goal:** an agent picks the skill at the right moment and succeeds on its own judgment, guided
by a clear goal and intent rather than contracts, gates or rigid rules. This holds for the
target skill and for every fix you propose. Shrinking the harness as a whole is the job of
`/audit-config`.

**Scope:** the named skill, its wrapper and its row in `skills/index.md`.

**Check** that the `description` and `Use when` row say when the skill applies and when another
skill fits better, that goal, intent and end are clear, and that references and claims hold.
A heavy contract, gate or rigid rule in the skill is a finding too.

**Propose** per finding `path:line`, why and the fix at the first level that works
(`rules/workflow.md` → Fix causes, not symptoms). Name any rename or removal that another file
reads, and for removed text where its rule still lives. End with `Apply / Adjust / Stop?`.
On Apply, keep local changes and leave no dead references.
