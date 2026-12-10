---
name: onboarding
description: Quick start for a new session — what mailmonkey is, key files and commands
area: workflow
provides:
  - project_onboarding
depends_on: []
---

# Onboarding

## When to Use

- The user calls `/onboarding` or starts a new session without context.

## Algorithm

1. Read `CLAUDE.md`, every file in `.claude/rules/` and `.claude/config/project.md`.
2. Read `README.md` and list the specs in `.ai/features/` with their status line.
3. Run `git status -sb` and `git log --oneline -5`.

## Output

A short overview, in the user's language:

- **What it is:** one paragraph from `CLAUDE.md` and `README.md`.
- **Hard rules:** the six rules in one line each.
- **Key files:** the File Structure table from `config/project.md`.
- **Commands:** from `skills/index.md` → Commands.
- **Current state:** branch, uncommitted changes, recent commits, open specs.
