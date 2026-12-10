---
name: note
description: Save a decision or finding as an AI Note in PromptManager
---

# Note

**Goal:** the owner finds a decision or finding back later in PromptManager project Mailmonkey.

- Use the AI Note tool this PromptManager run offers: the note wrapper in the session
  instructions, or `create_ai_note` in an open assignment. Without one, say so.
- Title: the argument, or a short action-oriented title ("Decision: …"), at most 80 characters.
- Body as Quill Delta JSON (`{"ops":[{"insert":"Text\n"}]}`): what was decided or found, why it
  matters, and any follow-up.
- No secrets and no real mail from the owner's mailbox.

**Done when** the note id is reported, or the reason it could not be saved.
