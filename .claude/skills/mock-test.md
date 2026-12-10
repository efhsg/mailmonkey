---
name: mock-test
description: Test a change to inbox-app/index.html in a browser against a mocked window.claude
area: validation
provides:
  - mock_testing
depends_on:
  - rules/testing.md
  - rules/hard-rules.md
  - rules/security.md
---

# Mock Test

Prove a behaviour change in the app before it is published. Setup details:
`.claude/config/mock-testing.md`.

## When to Use

- The user calls `/mock-test`, optionally naming the behaviour or spec to test.
- `inbox-app/index.html` changed in a way that alters what the app does (`rules/testing.md`).

## Algorithm

1. **Scope.** List the changed behaviours from the diff and the spec's edge cases.
2. **Fixtures.** Invented senders and subjects only. Fake Claude's answers for sorting and rule ideas.
3. **Build** the mocked copy and serve it on localhost (`config/mock-testing.md`).
4. **Run** scripted clicks per behaviour and record observations: counts, cards, toasts and the
   recorded write calls.
5. **Hard rule 1.** Assert that no write call happens before a click, for every changed path.
6. **Clean up** the copy and the server.

## Output

| Behaviour | Steps | Expected | Observed | Result |
|-----------|-------|----------|----------|--------|

Close with what was not tested, always including the real model's choices.
