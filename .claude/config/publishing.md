# Publishing

Rule: `.claude/rules/publishing.md`.

## Steps

1. Read the live version (`get_artifact`). Publish with that version as `base_version`.
2. On a version conflict:
   - read the live page;
   - diff it against the local file;
   - merge, never overwrite.
3. A new tool or capability is declared first (`declare_capabilities`), then published.
4. Commit the same `index.html` afterwards, so that Git and the live version stay equal.
5. Tell the owner to close and reopen the Inbox Manager window.

## Runtime limits

- `host:` servers work only in the Claude desktop app and only for the artifact owner.
- Write tools run only directly after a click in the artifact; otherwise the call returns `cancelled`.
  - Outlook writes go as one batched `update_messages` call right after the click.
  - Calls that still need a click get a **Finish** button.
- A limit on tool calls in flight returns `rate_limited`; the app keeps Gmail concurrency at 4.

## Outlook connector

The installed copy lives in `~/.local/share/outlook-connector`. After a change:
1. copy `outlook-connector/outlook_mcp.py` there;
2. ask the owner to restart the Claude desktop app.
