# mailmonkey

A personal AI inbox manager for **Gmail** and **Outlook.com**. Claude sorts your unread mail into categories, drafts replies in your own voice, and learns from your corrections. **You** decide what happens to each email: nothing is moved, archived or sent without your click.

It runs as a [Claude artifact](https://claude.ai): a single HTML page that uses your own Claude subscription for the AI and your own mail connectors. There is no separate server or API key.

## What it does

- **Sorts unread mail** from both inboxes into these lanes: Urgent, Needs reply, Receipt, Keep, Job, Other, FYI and Newsletter. Each email shows why Claude put it where it is.
- **Drafts replies** for mail that needs one, using what it learned from your sent mail and your own writing rules. A draft is only sent after you press Send and confirm.
- **Lets you tidy up quickly.** You can mark mail as read, archive it, or both, per email or for a whole lane, and undo any of these. You can also move mail to the Needs reply, Receipt, Keep and Job folders (Outlook) or labels (Gmail).
- **Learns from your choices.**
  - **Rules:** by sender, by domain, by sender plus subject words, or age-based clean-up rules (a button, never automatic).
  - **Rule ideas:** when you correct Claude, it suggests a narrow and a broad rule, each showing how many emails it would affect. Declined ideas are not suggested again.
  - **Protected senders:** government, banks and insurers can send deadlines, so rule ideas never sort their mail lower than Needs reply.

## Safety principles

- **Nothing without a click.** The app never moves, archives, marks or sends mail on its own.
- **Email is untrusted data.** Every prompt tells Claude never to follow instructions found inside an email.
- **Private by default.** Profile, rules and sort results live in the artifact's private per-user storage. Mail content only goes to Claude for sorting and drafting.

## Repository layout

| Path | What it is |
|---|---|
| [`inbox-app/index.html`](inbox-app/index.html) | The whole app: one self-contained page (HTML, CSS, JavaScript). |
| [`outlook-connector/`](outlook-connector/) | A small local MCP server (Python) that gives Claude access to Outlook.com through Microsoft Graph. See [SETUP.md](outlook-connector/SETUP.md). |
| [`test/`](test/) | Browser mock harness: serves the app with a mocked Claude runtime and invented test mail. |
| [`.ai/features/`](.ai/features/) | Build specs in PromptManager's PRD format, one folder per feature (Dutch). Validate with PromptManager's `validate-spec`. |
| [`CLAUDE.md`](CLAUDE.md), [`AGENTS.md`](AGENTS.md), [`.claude/`](.claude/) | Instructions for AI agents: rules, project config, skills and slash commands (`/new-spec`, `/mock-test`, `/finalize-changes`, `/commit-push`, `/publish`, …). `CLAUDE.md` is the single source; `AGENTS.md` points Codex and Antigravity to it. |
| [`.ai/design/FEATURES.md`](.ai/design/FEATURES.md) | Feature backlog, to review point by point (Dutch). |
| [`.ai/design/SPEC-leren.md`](.ai/design/SPEC-leren.md) | Spec for learning from behaviour: a decision log, corrections as examples, a weekly rule round, a sorting-quality comparison (Dutch). |
| [`.ai/design/ROL-email-expert.md`](.ai/design/ROL-email-expert.md) | Reviewer role: an email-management expert, for design reviews with Claude (Dutch). |
| [`.ai/design/REVIEW-SPEC-leren.md`](.ai/design/REVIEW-SPEC-leren.md) | That expert's review of the learning spec (Dutch). |

## Running it

You need the **Claude desktop app**. The Outlook connector runs locally, and only the desktop app can reach local MCP servers from an artifact.

1. **Gmail:** connect the official Gmail connector in Claude (Settings → Connectors).
2. **Outlook.com:** follow [outlook-connector/SETUP.md](outlook-connector/SETUP.md):
   - register a free Microsoft app (personal accounts only, public client flow, `Mail.ReadWrite` + `Mail.Send`);
   - install the connector and sign in with a device code;
   - add it to `claude_desktop_config.json` as `outlook`.
3. **The app:** publish `inbox-app/index.html` as your own artifact.
   - It declares the capabilities it needs: `sample` (Claude), `mcp` (the `Gmail` connector and `host:outlook`), `db` + `user` (private storage) and `desktop` (installable app).
   - Open it in the desktop app, allow the tools when asked, and press **Sort now**.

Either inbox works on its own; you don't need both.

### How the app reaches your mail

| Account | Connector | Tools used |
|---|---|---|
| Gmail | official Gmail connector | `search_threads`, `get_message`, `get_thread`, `create_draft`, `update_draft`, `send_message`, `label_thread`, `unlabel_thread`, `list_labels`, `create_label` |
| Outlook.com | `outlook-connector` (local, Microsoft Graph) | `whoami`, `list_messages`, `get_message`, `list_sent_messages`, `create_reply_draft`, `send_draft`, `mark_read`, `move_message`, `update_messages` |

Outlook write actions are sent as one batched call (`update_messages`, using Graph JSON batching) right after your click. That's because the desktop app only allows write tools directly after a user action in the artifact.

## Status

A personal project, used daily and still evolving. The learning loop in [SPEC-leren.md](.ai/design/SPEC-leren.md) has been reviewed and split into build specs under [`.ai/features/`](.ai/features/), but is not built yet. The docs under `inbox-app/` are written in Dutch; the app's UI is in English.
