# Project Configuration

Single source of truth for project-specific operations.

## Environment

| Setting | Value |
|---------|-------|
| App | `inbox-app/index.html`: one self-contained page, no build |
| Runtime | Claude artifact runtime (claude.ai), used in the Claude desktop app |
| Capabilities | `sample` (Claude), `mcp` (servers `Gmail`, `host:outlook`), `db` + `user` (private storage), `desktop` |
| Outlook connector | Python 3, `outlook-connector/outlook_mcp.py` (MCP SDK, MSAL, httpx) |
| Test Framework | None; mock tests in the browser (`mock-testing.md`) |
| PromptManager | Project "Mailmonkey" (label MAM), stack Static, root `/projects/mailmonkey` |

**Host-native**: nothing runs in a container. The Outlook connector runs from its own venv in
`~/.local/share/outlook-connector`, started by the Claude desktop app as MCP server `outlook`.

**Git & GitHub**: public repository `efhsg/mailmonkey`, branch `main`.

## Commands

### Syntax check (app)

Extract the `<script>` of `inbox-app/index.html` to a temp file, then:

```bash
node --check /path/to/extracted.js
```

### Syntax check (connector)

```bash
python3 -m py_compile outlook-connector/outlook_mcp.py
```

### Validate a spec

PromptManager action `validate-spec`, one repository-relative target per call:
`.ai/features/<name>/spec.md`. Forbidden tokens: `.ai/config/prd-linter.yaml`.

## File Structure

| Type | Location |
|------|----------|
| App | `inbox-app/index.html` |
| Outlook connector | `outlook-connector/` (`SETUP.md`, `outlook_mcp.py`, `requirements.txt`) |
| Feature specs | `.ai/features/<name>/spec.md` |
| PRD linter config | `.ai/config/prd-linter.yaml` |
| Design and review (Dutch) | `inbox-app/SPEC-leren.md`, `inbox-app/REVIEW-SPEC-leren.md` |
| Reviewer role | `inbox-app/ROL-email-expert.md` (PromptManager role `email-expert`) |
| Backlog (Dutch) | `inbox-app/FEATURES.md` |

## Key Domain Concepts

| Concept | Description |
|---------|-------------|
| Lane | Category the app sorts into: Urgent, Needs reply, Receipt, Keep, Job, Other, FYI, Newsletter |
| Folder | Mailbox folder (Outlook) or label (Gmail) for Needs reply, Receipt, Keep, Job; mail moves there only on a click |
| Sender rule | Fixed category for an address, a domain, or an address plus subject words |
| Age rule | Shows a Clean up button for old mail in one lane; never acts by itself |
| Rule idea | Suggested rule after a correction; the owner adds or declines it |
| Protected sender | Government, bank or insurer domain; never sorted below Needs reply by learning |
| Category correction | Change category or Move to another folder: the sort was wrong |
| Processing choice | Read or archive in a lane: says what the owner did, not that the sort was wrong |
| Your voice | Profile page: writing rules, sign-off, sender rules, protected senders |

## Mail tools used by the app

| Account | Server | Tools |
|---------|--------|-------|
| Gmail | `Gmail` (official connector) | `search_threads`, `get_message`, `get_thread`, `create_draft`, `update_draft`, `send_message`, `label_thread`, `unlabel_thread`, `list_labels`, `create_label` |
| Outlook.com | `host:outlook` (local connector) | `whoami`, `list_messages`, `get_message`, `list_sent_messages`, `create_reply_draft`, `send_draft`, `mark_read`, `move_message`, `update_messages` |
