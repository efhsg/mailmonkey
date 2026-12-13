# Outlook.com connector for Claude: setup

A small local program (an MCP server) that lets Claude, and the MailMonkey
artifact, read your personal Outlook.com mail, save reply drafts, set categories
and send drafts you approve. It talks to Microsoft Graph with your own Microsoft
sign-in. The sign-in token stays on this computer
(`~/.config/outlook-connector/token_cache.json`, readable only by you).

It works in the **Claude desktop app on this computer**, while the app is running.

## 1. Register an app with Microsoft (once, about 5 minutes)

Microsoft needs an "app registration" so you can grant this program access to
your mailbox. It's free.

1. Go to <https://entra.microsoft.com> and sign in with your Outlook.com account.
   (If it says your account has no directory, sign up for a free Azure account
   first at <https://azure.microsoft.com/free>. App registrations cost nothing.)
2. **App registrations → New registration**
   - Name: `MailMonkey (local)`
   - Supported account types: **Personal Microsoft accounts only**
   - Redirect URI: leave empty
   - Click **Register**.
3. On the app's page, copy the **Application (client) ID**. You'll need it below.
4. **Authentication** → under *Advanced settings*, set **Allow public client flows**
   to **Yes** → **Save**. (Sign-in uses a code you type in the browser, so no
   password or secret is stored anywhere.)
5. **API permissions → Add a permission → Microsoft Graph → Delegated permissions**,
   add **Mail.ReadWrite** and **Mail.Send** (User.Read is already there).
   Personal accounts don't need admin consent; you'll approve them when you sign in.

## 2. Install and sign in

From the repository, `sh outlook-connector/install.sh` installs or updates the connector in
`~/.local/share/outlook-connector` (including its `.venv`). The steps below do the same by hand.

In a terminal, in this folder:

```bash
python3 -m venv --without-pip .venv && pip3 --python .venv/bin/python install -r requirements.txt
```

(Skip that if `.venv` already exists.) Then sign in, replacing the ID:

```bash
OUTLOOK_CLIENT_ID=your-client-id .venv/bin/python outlook_mcp.py login
```

It prints a short code and a Microsoft link. Open the link, enter the code, sign
in, and accept the permissions. Check it with:

```bash
OUTLOOK_CLIENT_ID=your-client-id .venv/bin/python outlook_mcp.py status
```

## 3. Add it to the Claude desktop app

Open Claude's desktop config file (Settings → Developer → Edit Config, or
`~/.config/Claude/claude_desktop_config.json`) and add an `outlook` entry under
`mcpServers`, keeping everything else in the file. Use the full path to this folder:

```json
{
  "mcpServers": {
    "outlook": {
      "command": "/full/path/to/outlook-connector/.venv/bin/python",
      "args": ["/full/path/to/outlook-connector/outlook_mcp.py"],
      "env": { "OUTLOOK_CLIENT_ID": "your-client-id" }
    }
  }
}
```

Quit and reopen the Claude desktop app. The name `outlook` matters: the Inbox
Manager page reaches the connector as `host:outlook`.

## What the connector can do

| Tool | What it does |
|---|---|
| `whoami` | The signed-in account's name and address |
| `list_messages` | Recent (unread) messages in Inbox, Drafts, Sent, Archive or Junk |
| `get_message` | One message with its full text |
| `list_sent_messages` | Your recent sent mail, so Claude can learn how you write |
| `create_reply_draft` | Saves a reply in your Outlook **Drafts** (doesn't send) |
| `send_draft` | Sends a draft, only when you press Send |
| `set_categories` | Sets Outlook categories such as `AI: Urgent` |
| `mark_read` | Marks a message read or unread |
| `update_messages` | Marks read/unread and moves many messages in one call |
| `move_message` | Moves a message to Archive, back to the Inbox, or to a folder such as Job |
| `ensure_folder` | Creates a top-level folder such as Job if it is missing |
| `get_unsubscribe` | Reads a message's unsubscribe headers (`List-Unsubscribe`, `List-Unsubscribe-Post`) |
| `unsubscribe_one_click` | Sends the one-click unsubscribe request that a message's own headers offer, only when you confirm Unsubscribe |
| `send_unsubscribe_mail` | Sends the unsubscribe email to the address in a message's own headers, only when you confirm Unsubscribe |

It can't delete mail, forward mail, or change settings. Archiving moves mail to the Archive folder, where it stays.

## Troubleshooting

- **"Not signed in"**: run the `login` command again. Microsoft sign-ins for
  personal accounts last about 90 days without use.
- **"OUTLOOK_CLIENT_ID is not set"**: the `env` block in Claude's config is
  missing or misspelled.
- **AADSTS7000218 / "public client"**: step 1.4 wasn't saved.
- **Sign out**: `.venv/bin/python outlook_mcp.py logout`, and remove the app's
  access at <https://account.live.com/consent/Manage>.
