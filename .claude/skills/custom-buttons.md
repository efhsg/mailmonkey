---
name: custom-buttons
description: How PromptManager turns a choice on the last line into buttons
---

# Custom Buttons

PromptManager shows the last line of a response as clickable buttons when it holds a choice.
That saves the owner typing; use it when there is a real decision or a clear next step, and not
when the work is simply done.

- **Slash syntax:** `Option A / Option B / Option C?` as the last non-empty line, 2–5 options,
  each at most 80 characters. Text before `—` is context and is dropped.
- **Next command:** a literal `/<command>` label starts that command in the next turn,
  e.g. `/commit-push / Done?`.
- **Edit:** a label that is exactly `edit`, `aanpassen`, `bewerk`, `modify` or `adjust` opens the
  message for editing; other labels are sent as the reply.
- Options are concrete actions ("Publish", "Adjust spec"), not "OK" or "Continue".
- Nothing after the choice line.
