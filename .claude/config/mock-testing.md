# Mock Testing

Why and when to test: `.claude/rules/testing.md`. This file owns how.

## Harness

| File | Role |
|------|------|
| `test/serve.py` | Serves `inbox-app/index.html` on localhost with the mock injected; the app file is not changed |
| `test/mock-claude.js` | Mocked `window.claude` (`mcp`, `sample`, `db`, `user`) plus the `window.mock` test API |
| `test/fixtures.js` | Invented Outlook and Gmail mail, sent mail, rule-idea answer, preloaded storage |
| `test/core.js` | The automated core suite |
| `test/core-headless.mjs`, `test/Dockerfile` | Run the core suite in headless Chromium (`compose.yaml`, service `core`) |

Start the server (in the Claude desktop app: launch config `mock-test` in `.claude/launch.json`):

```bash
python3 -I test/serve.py 8765
```

Open `http://localhost:8765/` and drive the page from the browser console or a JavaScript tool.

## Test API (`window.mock`)

`window.mock` drives the page and records mailbox writes, tool calls and prompts. Its calls and
the failure codes are in the `window.mock` block of `test/mock-claude.js`.

The mocked sorter returns each fixture's `category`. Claude's real choices are never tested.

## Core suite

`test/core.js` runs one check per core function (`.claude/rules/testing.md`) and reports PASS or
FAIL per function:

- open `http://localhost:8765/?core`: the checks run on load; the result shows at the top of the
  page and in the tab title (`5/5 core functions pass`);
- or run `await mock.runCore()` on a fresh page;
- or, without a browser window: `docker compose run --build --rm core`. It prints the same
  PASS or FAIL lines and exits 0 only when every core function passes; a Loop runs it as a check.

A Loop's acceptance environment serves this page with the same mock (`compose.yaml`, service
`acceptance`).

A change to a core function adds or adapts its check in `core.js`; nothing else goes there.

## Fixtures

Add cases to `test/fixtures.js` with invented senders and subjects only (`.claude/rules/security.md`).

## Clean up

Stop the server when done.
