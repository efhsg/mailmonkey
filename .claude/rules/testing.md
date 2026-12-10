# Testing

## When to test

- Test when a change alters what the app does. Otherwise a syntax check suffices.
- Test the smallest set that covers the change, including its edge cases from the spec.
- Always prove that nothing is written to the mailbox without a click (`hard-rules.md` 1).

## How

There is no test suite. Test in a browser against a mocked `window.claude`:
`.claude/config/mock-testing.md`. Report that the real model's choices were not tested.
