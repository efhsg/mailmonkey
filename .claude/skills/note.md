---
name: note
description: Save a decision, finding or milestone as an AI Note in the PromptManager project
area: workflow
provides:
  - ai_note_creation
depends_on:
  - rules/security.md
---

# Note

Record something the owner should find back later as a top-level AI Note in PromptManager
project Mailmonkey (AI Notes are enabled).

## When to Use

- The user calls `/note`, optionally with a title.
- The user asks to record a decision or finding ("leg dit vast", "save this finding").

## Algorithm

1. **Tool.** Use the AI Note tool the PromptManager run offers: the note wrapper named in the
   session instructions or the `create_ai_note` tool of an open assignment. Without such a tool,
   report that the note cannot be saved from this session.
2. **Title.** The argument, or derived from the context: action-oriented ("Decision: …",
   "Finding: …"), at most 80 characters, no period, no markdown.
3. **Body.** Quill Delta JSON, e.g. `{"ops":[{"insert":"Text\n"}]}`. Write 1–3 sentences on what
   was decided or found, why it matters, and a concrete follow-up if any. No secrets, no real
   mail content or senders from the owner's mailbox.
4. **Save** with the tool and report the result.

## Output

- Success: `AI Note saved — id <note_id>, "<title>"`.
- Failure: `AI Note not saved — <error_code>: <reason>`.
