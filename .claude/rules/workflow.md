# Development Workflow

## Development speed

No gates, questions or reporting without a concrete need. Choose the fastest route that is
correct and safe.

## Collaboration and instruction priority

Session instructions, then the user's task, then repository rules. Ask only for a real
scope choice or something irreversible.

## One owner per agreement

Each agreement lives in one place; others refer to it. A new rule replaces an old one; keep
`CLAUDE.md` plus `.claude/rules/` under 7,000 characters.

## Read sources and follow running tools

Read instructions fully; follow a running tool until its final status.

## PRD Specs

Feature: `.ai/features/<name>/spec.md` in PromptManager's PRD format; validate with
PromptManager's `validate-spec`, one spec per call. When a feature is fully implemented, move
its folder in the same change to `.ai/features/.archive/<name>/` and update links to it.

## Code Review

Self-check first: correct, consistent, complete, DRY, YAGNI, KISS.
