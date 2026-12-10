# Mock Testing

Why and when to test: `.claude/rules/testing.md`. This file owns how.

## Harness

| File | Role |
|------|------|
| `test/serve.py` | Serves `inbox-app/index.html` on localhost with the mock injected; the app file is not changed |
| `test/mock-claude.js` | Mocked `window.claude` (`mcp`, `sample`, `db`, `user`) plus the `window.mock` test API |
| `test/fixtures.js` | Invented Outlook and Gmail mail, sent mail, rule-idea answer, preloaded storage |
| `test/core.js` | The automated core suite |

Start the server (in the Claude desktop app: launch config `mock-test` in `.claude/launch.json`):

```bash
python3 -I test/serve.py 8765
```

Open `http://localhost:8765/` and drive the page from the browser console or a JavaScript tool.

## Test API (`window.mock`)

| Call | Does |
|------|------|
| `await mock.sortNow()` | Presses Sort now and waits |
| `await mock.lane('jobs')` | Opens a lane (`urgent`, `reply`, `receipt`, `keep`, `jobs`, `other`, `fyi`, `news`) |
| `await mock.open(/subject/)` | Opens the first row matching the regex |
| `await mock.act('done')` | Clicks a reader button (`done`, `read`, `archive`, `file`, …) |
| `mock.click(selector)` | Clicks any element |
| `mock.counts()`, `mock.card()`, `mock.toast()` | Lane counts, rule-idea card text, toast text |
| `mock.writes`, `mock.calls`, `mock.prompts` | Recorded mailbox writes, all tool calls, all prompts sent to Claude |
| `mock.failNext(tool, code)` | Next call fails: `cancelled` (needs a click), `declined`, `rate_limited`, `tool_error`, `server_not_connected`, `needs_reauth` |
| `mock.setRuleIdea(answer)` | Claude's answer for the next rule idea |

The mocked sorter returns each fixture's `category`. Claude's real choices are never tested.

## Core suite

`test/core.js` runs one check per core function (`.claude/rules/testing.md`) and reports PASS or
FAIL per function:

- open `http://localhost:8765/?core`: the checks run on load; the result shows at the top of the
  page and in the tab title (`5/5 core functions pass`);
- or run `await mock.runCore()` on a fresh page.

A change to a core function adds or adapts its check in `core.js`; nothing else goes there.

## Fixtures

Add cases to `test/fixtures.js` with invented senders and subjects only (`.claude/rules/security.md`).

## Clean up

Stop the server when done.
