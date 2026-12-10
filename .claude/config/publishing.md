# Publishing

Why: `.claude/rules/publishing.md`. The committed `index.html` is what gets published, so Git and the live version stay equal.

## Steps

1. Read the live version (`get_artifact`) and publish `inbox-app/index.html` with that version as `base_version`.
2. A version conflict means someone else changed the live page: read it, diff it against the local file and merge.
3. A new tool or capability is declared first (`declare_capabilities`), then published.
4. Tell the owner to close and reopen the Inbox Manager window.

## Runtime limits

- `host:` servers work only in the Claude desktop app and only for the artifact owner.
- Write tools run only directly after a click in the artifact; otherwise the call returns `cancelled`.
  - Outlook writes go as one batched `update_messages` call right after the click.
  - Calls that still need a click get a **Finish** button.
- A limit on tool calls in flight returns `rate_limited`; the app keeps Gmail concurrency at 4.

## Outlook connector

The Claude desktop app runs the installed copy in `~/.local/share/outlook-connector`. After a
change, run `sh outlook-connector/install.sh` (it copies the changed files, installs
dependencies when `requirements.txt` changed, and compiles), then ask the owner to restart the
Claude desktop app. `sh outlook-connector/install.sh --check` tells whether the installed copy
is current.
