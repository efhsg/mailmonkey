# Project Configuration

Single source of truth for project-specific operations.

## Environment

| Setting | Value |
|---------|-------|
| App | `inbox-app/index.html`: one self-contained page, no build |
| Runtime | Claude artifact runtime (claude.ai), used in the Claude desktop app |
| Capabilities | `sample` (Claude), `mcp` (servers `Gmail`, `host:outlook`), `db` + `user` (private storage), `desktop` |
| Outlook connector | Python 3, `outlook-connector/outlook_mcp.py` (MCP SDK, MSAL, httpx) |
| Test Framework | Browser mock harness in `test/` (`mock-testing.md`) |
| PromptManager | Project "Mailmonkey" (label MAM), stack Static, root `/projects/mam/mailmonkey` |

**Host-native**: nothing runs in a container. The Outlook connector runs from its own venv in
`~/.local/share/outlook-connector`, started by the Claude desktop app as MCP server `outlook`.

**Git & GitHub**: public repository `efhsg/mailmonkey`, branch `main`.

## Where work runs

Work happens in two places with different tools. When a task needs the other place, finish what
fits here and hand over with the branch or commit that is ready.

| Place | Has | Suits |
|-------|-----|-------|
| PromptManager run (AI Chat, container `pma_yii`, `/projects/mam/mailmonkey`) | Git with push, Python, Node, and PromptManager's built-in commands such as `/validate-spec`. No browser tools, no artifacts tools, no mail connectors; the general `promptmanager` MCP server fails to start in AI Chat runs of every project (a PromptManager issue, seen 2026-12-10). | Specs, building, review, finalize, commit-push |
| Claude desktop app, Code tab on the host (`/opt/dev/mam/mailmonkey`) | Built-in browser, artifacts tools, Gmail and Outlook connectors | `/mock-test`, `/publish`, checks against the real mailbox |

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

### Mock test server

```bash
python3 -I test/serve.py 8765
```

### Validate a spec

PromptManager action `validate-spec`, one repository-relative target per call:
`.ai/features/<name>/spec.md`. Forbidden tokens: `.ai/config/prd-linter.yaml`.

## File Structure

| Type | Location |
|------|----------|
| App | `inbox-app/index.html` |
| Outlook connector | `outlook-connector/` (`SETUP.md`, `outlook_mcp.py`, `requirements.txt`, `install.sh`) |
| Mock test harness | `test/` (`serve.py`, `mock-claude.js`, `fixtures.js`, `core.js`) |
| Feature specs | `.ai/features/<name>/spec.md` |
| Spec template (PRD contract) | `.claude/templates/spec-prd.md` |
| PRD linter config | `.ai/config/prd-linter.yaml` |
| Design documents (Dutch) | `.ai/design/`: `SPEC-leren.md` (learning loop), `REVIEW-SPEC-leren.md`, `FEATURES.md` (backlog) |
| Reviewer role | `.ai/design/ROL-email-expert.md` (PromptManager role `email-expert`) |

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
