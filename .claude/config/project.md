# Project Configuration

Single source of truth for project-specific operations.

## Environment

| Setting | Value |
|---------|-------|
| App | `inbox-app/index.html`: one self-contained page, no build |
| Runtime | Claude artifact runtime (claude.ai), used in the Claude desktop app |
| Capabilities | `sample` (Claude), `mcp` (servers `Gmail`, `host:outlook`), `db` + `user` (private storage), `desktop` |
| Outlook connector | Python 3, `outlook-connector/outlook_mcp.py` (MCP SDK, MSAL, httpx) |
| Test Framework | Browser mock harness in `test/`; the core suite also runs headless in Docker (`mock-testing.md`) |
| PromptManager | Project "Mailmonkey" (label MAM), stack Compose (Loop hooks in `.promptmanager/`), root `/projects/mam/mailmonkey` |

**Host-native**: the app and the Outlook connector never run in a container. The connector runs
from its own venv in `~/.local/share/outlook-connector`, started by the Claude desktop app as MCP
server `outlook`. Only the headless core suite and a Loop's acceptance environment run in
containers (`compose.yaml`), with invented mail.

**Git & GitHub**: public repository `efhsg/mailmonkey`, branch `main`.

## Where work runs

Work happens in two places with different tools. When a task needs the other place, finish what
fits here and hand over with the branch or commit that is ready.

| Place | Has | Suits |
|-------|-----|-------|
| PromptManager run (AI Chat, container `pma_yii`, `/projects/mam/mailmonkey`) | Git with push, Python, Node, the Docker Engine for agents (headless core suite), and PromptManager's built-in commands such as `/validate-spec`. No browser tools, no artifacts tools, no mail connectors; the general `promptmanager` MCP server fails to start in AI Chat runs of every project (a PromptManager issue, seen 2026-12-10). | Specs, building, the core suite, review, finalize, commit-push |
| Claude desktop app, Code tab on the host (`/opt/dev/mam/mailmonkey`) | Built-in browser, artifacts tools, Gmail and Outlook connectors | `/mock-test`, `/publish`, checks against the real mailbox |

## Commands

### Syntax check (app and connector)

```bash
sh scripts/check.sh
```

### Core suite without a browser window

```bash
docker compose run --build --rm core
```

### Loop

A PromptManager Loop runs the checks, the release and the protected paths in `.ai/loop.json`;
its worktree hooks are in `.promptmanager/`. The release (`scripts/release.sh`) merges into
`main` and pushes; publishing stays `/publish`.

The Loop type "Spec review" reviews one spec before it is built, so a builder can start on what
the owner intends. Review reports what stands in the way, Triage amends the spec, and the Loop
sets its status to `accepted` and commits and pushes it to `main`. It works in a temporary copy
and needs no contract, stack or hooks.

The Loop type "Bugfix" repairs one bug from `.ai/bugfix/<name>/report.md`. It has no Director
or Supervisor and follows a fixed route: Build, Review, Triage on a FAIL, then Acceptance. The
start version of Gewenst gedrag and Acceptatie is the assignment; Build writes only under
Reparatie. It uses the same contract, stack and hooks as an implementation Loop.

### Validate a spec

`.claude/skills/validate-spec.md`.

## File Structure

| Type | Location |
|------|----------|
| App | `inbox-app/index.html` |
| Outlook connector | `outlook-connector/` |
| Mock test harness | `test/` |
| Loop contract and hooks | `.ai/loop.json`, `.promptmanager/`, `scripts/` |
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
| Protected sender | Domain on the owner's list in Your voice; never sorted below Needs reply by learning |
| Category correction | Change category or Move to another folder: the sort was wrong |
| Processing choice | Read or archive in a lane: says what the owner did, not that the sort was wrong |
| Your voice | Profile page: writing rules, sign-off, sender rules, protected senders |

## Mail tools used by the app

The app's tool calls are in `inbox-app/index.html`. The Outlook tools are defined in
`outlook-connector/outlook_mcp.py`; the Gmail tools come from the official connector.
