# Testing

Testing exists so the owner can trust a published version. Tests stay limited to the core;
every test that is added MUST cover an essential function and names which one.

## The core

1. Mail changes only after the owner's click (`owner-needs.md` 1).
2. A reply is sent only after Send and confirm.
3. Learning never sorts a protected sender down (`owner-needs.md` 5).
4. Email text reaches Claude only as data (`owner-needs.md` 3).
5. Undo restores what the last action changed.

A change outside the core needs only a syntax check. A test that covers none of these is not added.

## How

`test/core.js` checks these five automatically (`.claude/config/mock-testing.md`). It fakes
Claude's answers, so say that the real model's choices were not tested.
