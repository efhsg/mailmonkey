# Development Workflow

## Development speed

No gates, questions or reporting without a concrete need. Choose the fastest route that is
correct and safe. Ask only for a real scope choice or something irreversible.

## Instruction priority

Session instructions, then `owner-needs.md`, then the user's task, then the other rules.

## Fix causes, not symptoms

Solve a problem at the first level that works: remove what adds nothing, give the missing
fact, sharpen the goal. Add a rule only when nothing else works, and say why.

## One owner per agreement

Each agreement lives in one place; others refer to it. A product fact (a list, a value, a
tool name) belongs to the app, a test or a spec: refer to it, do not copy it. Keep
`CLAUDE.md` plus `.claude/rules/` under 7,000 characters.

## Specs

New work starts from `.ai/features/<name>/spec.md` (PromptManager's PRD format). When a
feature is fully built, its folder moves to `.ai/features/.archive/<name>/`.

A bug starts from `.ai/bugfix/<name>/report.md` (`.claude/templates/bugfix-report.md`); the
Bugfix Loop repairs it and moves the folder to `.ai/bugfix/.archive/<name>/`.

Every feature or bugfix that changes the app raises the version number by one and adds a line on top of
What's new (`VERSIONS` in `inbox-app/index.html`): number, date, and one or two sentences on
what the owner notices. A change to tests or docs only gets no version.

## Self-check

Before handing over: correct, consistent, complete, and no more than the task needs.
