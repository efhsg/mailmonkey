# Skills Registry

Load only the skill a task needs. Rules in `.claude/rules/` always apply.

## Skills

### Workflow

| Skill | Description | Contract |
|-------|-------------|----------|
| New Spec | PRD spec for a new feature under `.ai/features/<name>/` | `skills/new-spec.md` |
| New Branch | Feature or fix branch in the main worktree | `skills/new-branch.md` |
| Finalize Changes | Rule check, evidence, archive, stage and propose a commit message | `skills/finalize-changes.md` |
| Commit Push | Commit the staging; push from the main worktree | `skills/commit-push.md` |
| Worktree Workflow | Working inside PromptManager's worktree flow | `skills/worktree-workflow.md` |
| Onboarding | Quick start for a new session | `skills/onboarding.md` |
| Note | Save an AI Note in the PromptManager project | `skills/note.md` |
| Custom Buttons | Choice-line syntax for clickable choices | `skills/custom-buttons.md` |

### Validation

| Skill | Description | Contract |
|-------|-------------|----------|
| Validate Spec | PromptManager PRD linter on a spec | `skills/validate-spec.md` |
| Mock Test | Browser test against a mocked `window.claude` | `skills/mock-test.md` |
| Review Changes | Independent read-only review with PASS/FAIL | `skills/review-changes.md` |

### Deployment

| Skill | Description | Contract |
|-------|-------------|----------|
| Publish | Publish `inbox-app/index.html` as the live artifact | `skills/publish.md` |

## Commands

| Command | Purpose |
|---------|---------|
| `/new-spec` | Write a PRD spec |
| `/validate-spec` | Validate a spec |
| `/new-branch` | Create a branch |
| `/mock-test` | Test an app change in the browser |
| `/review-changes` | Review changes before finalizing |
| `/finalize-changes` | Check, stage and propose a commit message |
| `/commit-push` | Commit and push |
| `/publish` | Publish the live artifact |
| `/note` | Save an AI Note |
| `/onboarding` | Project quick start |

## Topic routing

| Topic | Skill |
|-------|-------|
| new feature, spec, PRD, acceptance criteria | New Spec |
| validate spec, linter, R1–R12 | Validate Spec |
| test, mock, browser check, does it work | Mock Test |
| review, code review, before commit | Review Changes |
| finish, stage, commit message | Finalize Changes |
| commit, push | Commit Push |
| publish, deploy, live, artifact version | Publish |
| branch | New Branch |
| worktree, merge back, sync | Worktree Workflow |
| note, record decision, save finding | Note |
| choice buttons, choice line | Custom Buttons |
| new session, overview | Onboarding |
