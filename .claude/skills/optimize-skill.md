---
name: optimize-skill
description: Make one skill get picked at the right moment and succeed through a clear goal instead of rules; propose fixes, apply after approval
---

# Optimize Skill

**Goal:** an agent picks the skill at the right moment and succeeds on its own judgment. The
skill stays light and supple: it relies on the intelligence of every agent in the Loop and
solves problems in goal and intent, not with heavy contracts, gates or rigid rules. This holds
for the target skill and for every fix you propose: a fix is structural, and a new rule comes
only when nothing else solves it. A finding is something that would make an agent pick wrong or
go wrong; a skill that already works stays as it is. Shrinking the harness as a whole is the
job of `/audit-config`.

**Scope:** the named skill, its wrapper and its row in `skills/index.md`.

**Check** as the agent that must choose the skill and then run it: do the `description` and
`Use when` row make you pick it at the right moment and not a neighbour's, are goal, intent and
end clear, and do references and claims hold? A heavy contract, gate or rigid rule in the skill
is a finding too.

**Propose** per finding `path:line`, why and the fix at the first level that works
(`rules/workflow.md` → Fix causes, not symptoms). Name any rename or removal that another file
reads, and for removed text where its rule still lives. Let the owner decide:
`Apply / Adjust / Stop?`. On Apply, keep the owner's uncommitted edits and leave no dead
references.
