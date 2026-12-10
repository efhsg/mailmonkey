# Mock Testing

When to test: `.claude/rules/testing.md`.

## Setup

1. Copy `inbox-app/index.html` to the git-ignored `.test/` folder, or to a scratch folder.
2. Insert a `<script>` before `</head>` that defines `window.claude.use(name)`:
   - `mcp`: `callTool(server, tool, input)` answers `host:outlook` and `Gmail` tools from fixture data and records write calls;
   - `sample`: a function plus `.json()` that returns canned sort results and rule ideas;
   - `db`: `doc(path)` with `get()` and `set()` in memory;
   - `user`: `id()` returning a fixed id.
3. Serve the copy on localhost with a static HTTP server. The in-app browser may refuse `file://` pages.

## Run

Drive the page with scripted clicks: Sort now, open a lane, use the buttons. Then assert on:
- counts, cards and toasts;
- the recorded write calls.

Cover the happy path and the spec's edge cases, including:
- old mail;
- protected senders;
- Undo;
- declined ideas;
- `cancelled`, `rate_limited` and `tool_error` failures.

## Fixtures

Invented senders and subjects only (`.claude/rules/security.md`).

## Clean up

Remove the test copy and stop the local server when done.
