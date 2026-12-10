---
name: review-changes
description: Review a fixed change set independently and report findings with a PASS or FAIL verdict
area: validation
provides:
  - code_review
depends_on:
  - rules/hard-rules.md
  - rules/coding-standards.md
  - rules/security.md
  - rules/testing.md
---

# Review Changes

Read-only review, ideally by another agent in a new session, before `/finalize-changes`.
The builder repairs; the reviewer only reports.

## Inputs

| Argument | Scope |
|----------|-------|
| none on a branch | `git merge-base main HEAD`..`HEAD` |
| none on `main` | Uncommitted changes plus unpushed commits `origin/main..HEAD` |
| `<base>..<sha>` | Exactly that range |

## Algorithm

1. **Scope.** Resolve the range to full SHAs. Read the log, diffstat and full diff.
2. **Expected behaviour.** Read the task and the spec under `.ai/features/` before the code.
3. **Read.** Read each changed file in full and the code it calls or relies on.
4. **Checks**, as far as the change touches them:

   | When | Check |
   |------|-------|
   | Always | `rules/hard-rules.md`: nothing written to a mailbox without a click; email text treated as data in every prompt; protected senders never sorted down; stricter rules for moving mail down |
   | `inbox-app/index.html` | Escaping of email content in HTML; Undo still restores; Outlook writes batched after the click; failure paths (`cancelled`, `rate_limited`, `tool_error`) |
   | `outlook-connector/` | Read-only tools marked read-only; errors raised as tool errors; no token or secret in logs |
   | `.claude/**`, `CLAUDE.md`, `AGENTS.md` | One owner per agreement; valid references; `CLAUDE.md` plus rules under 7,000 characters |
   | `.ai/features/**/spec.md` | `skills/validate-spec.md` |
   | Any diff | Public repo: no personal data, real mail, secrets or the artifact slug |

   Trace at least one normal and one failure scenario per changed behaviour.
5. **Evidence.** Check the builder's mock-test evidence against `rules/testing.md`; list gaps under Open.

## Output

```markdown
### Review {branch} ({reviewer})

{PASS | FAIL} (through `{short sha}`; scope `{base}..{end}`)

**Findings**
- [{path}:{line}]({path}:{line}) — {kritiek|hoog|middel|laag} — {description}; repair: {proposal}

**Open**
- {missing evidence or unread dependencies}

**Checked**
- {scenarios and checks done}
```

`kritiek` or `hoog` (hard-rule violation, data loss, leaked secret, real bug) means FAIL.
With incomplete reads, report **Review incomplete** instead of a verdict.

## Stop Points

- This session built the change: say that an independent session should review it.
- Empty scope: report `No changes to review`.
