---
name: audit-config
description: Prune the mailmonkey agent harness to a minimal set of simple rules and clear goals; proposal first, apply after approval
---

# Audit Config — pruning round

**Goal:** an agent reads as little as possible: a small core of clear goals and simple rules,
without losing a rule that prevents a recurring, costly error.

## Principles

1. A rule only for an error that recurs and costs much; the rest is the agent's judgment.
2. Each agreement has one owner; the rest refers to it.
3. `rules/owner-needs.md` changes only at the owner's request: its reasons are the point.

## Scope

Core: `CLAUDE.md` and `.claude/rules/*.md`; its limit is in `rules/workflow.md` → One owner
per agreement. `.claude/config/` has no limit; prune it for duplicates with the core.
Without an argument: the core, `.claude/config/`, `.claude/skills/` and `.claude/commands/`.
With an argument: that file, plus what it refers to directly and what it executes. The round
changes only `*.md`; anything else becomes a proposal for a branch.

## Method

1. **Measure.** Count the characters per file (`wc -m`).
2. **Check.** Per rule, find the error it prevents, duplicates and contradictions with the
   core. Also check the seams:
   - **Execution.** Does a script, test or skill that executes a rule do what the rule says,
     such as `test/core.js` against `rules/testing.md` → The core?
   - **One norm, one owner.** Who sets a limit or norm (`7,000`)? Do scope, unit and
     exceptions match wherever it recurs? A spec that repeats a norm because an acceptance
     criterion checks it is not a duplicate.
   - **Product facts.** Does the harness copy a list, value or tool name that the app, a
     test or a spec owns (`rules/workflow.md` → One owner per agreement)? The copy becomes a
     reference; a term and its meaning stay.
   - **Reference and description.** Does the target of a reference say what the referring
     sentence promises, and does a command's `description` match what it does?

   A rule may go when it only repeats what a test or syntax check already enforces. What an
   agent needs to work with that check stays, such as that `test/core.js` fakes Claude's
   answers.
3. **Proposal.** Per file, what stays, what can go and why, with the size before and after.
   When every rule earns its place, with no duplicates or contradictions and the core under
   its limit: report *nothing to do* and stop.
   Otherwise change nothing yet and end the turn with `Apply / Stop?`. Apply is the owner's
   go-ahead for the changes, the commit and the push.
4. **Apply after approval.** Keep headings and numbered items that other files refer to
   (`git grep --untracked -nF -- "<file>.md"`).
5. **Verify.** No test run: harness changes are outside the core (`rules/testing.md`). Find
   dead references with the same search on touched file names and headings, and per removed
   rule or term who refers to it (`git grep --untracked -nF -- "<term>"`). A reference that
   still resolves but promises removed content is dead too.
6. **Record.** Commit as `DOC:` per `rules/commits.md` and push per `skills/commit-push.md`.

**Done when** every touched file is committed with no dead references, and the report gives
per file the size before and after, what was deliberately kept, and the push state.
