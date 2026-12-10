---
name: custom-buttons
description: Choice button syntax for explicit user decisions in workflows
area: workflow
provides:
  - choice_button_syntax
depends_on: []
---

# Custom Buttons in Prompts

PromptManager recognizes a choice line at the end of a response and shows it as
clickable buttons. If a response can offer discrete choices, they always appear as a
choice line (`rules/response-format.md` → Goal-directed choices). This skill describes the
form and what the parser can handle. Never offer more than five options.

## Slash syntax (preferred)

```
Option1 / Option2 / Option3?
```

The **last non-empty line** of the response.

| Rule | Detail |
|-------|--------|
| Separator | ` / ` (space-slash-space) |
| Number of options | 2-5 |
| Length per option | Max 80 characters |
| Context prefix | Text before `—` or `–` is dropped: `Context — Choice / Option2` → `Choice`, `Option2` |
| Parentheses and `?` | Optional: `question? (A / B / C)`; the `?` is dropped |

## Bracket syntax

For letter codes or longer labels, as the **last consecutive non-empty lines**, or
inline on the last line (`[I] Start [R] Review`):

```
[I] Start implementation
[R] Another review round
[E] Edit manually
```

| Rule | Detail |
|-------|--------|
| Pattern | `[X] Description`, capital letter |
| Number of options | 2-5 |
| Label length | Inline max 40 characters. Multiple lines: 40, with fallback up to 60; if one label is longer, the whole block shows only the letters |
| Explanation | With multiple lines, text after ` — ` or ` – ` does not count: `[I] Start — draft plan` → `Start`. Inline, everything counts |

## Transition to another command

If a choice must start another slash command in the next turn, use the
literal `/<command>` as the label, without backticks: `/create-prompt-template / Stop?`.
Only then does the server bind the command profile and the run-scoped tools before the next
run; a descriptive label binds no command. Use only a command the
project has. The choice starts a new run in the same session; check beforehand whether that
session fits (`rules/response-format.md`).

## Use in prompts

### Prompt pattern

Put the choice last in the response. Let the agent end the turn and continue after the
answer in the next user turn.

## Edit detection

Only a label that, after lowercasing, is exactly an edit word gets the action "edit"
(PromptManager's list, currently `bewerk`, `edit`, `aanpassen`, `modify`, `adjust`). `Adjust candidate` is an ordinary reply. Other labels send their
text as a reply.

## Context → button-pattern mapping

| Context | Buttons |
|---------|---------|
| After diagnosis or analysis | `Start {action} / Adjust plan?` |
| Block | `Resolve block / Skip step / Stop?` |
| Commit as the next command | `/commit-push / Done?` |
| Finished, with a concrete follow-up within the goal | That follow-up action or finishing; after a positive design review `Implementeren / Afronden?` |
| Finished without a fitting follow-up, or a preference without follow-up | No choice question |
| Review with improvement points | `Apply / Adjust / Skip?` |
| Question to the user | `{Action A} / {Action B}?` |
| Conflicting options | `Follow {Option A} / Follow {Option B} / Adjust?` |

## Identification protocol

Find the points in a prompt that can ask for a choice:

| Pattern | Example |
|---------|-----------|
| Explicit STOP | `**STOP**`, `stop after this phase` |
| Wait for user | `wacht op`, `wait for`, `do not proceed` |
| Phase transition | `report phase completion`, `ga door naar volgende` |
| Block | `blocker`, `blokkade`, `fatal` |
| Closing | `samenvatting`, `summary`, `afsluiting` |
| Implicit choice | `vraag gebruiker`, `ask the user`, `confirm` |

Give buttons at every point where the response offers discrete choices. Existing approval
is no new stop point; a summary gets buttons as soon as there is a concrete follow-up.
An offered follow-up starts only after an explicit choice in the next turn.

## Anti-patterns — do not use

- An enumeration or numbered list of options followed by an open question.
- An open question without options: "Agreed, or do you want to change anything?"
- Vague options such as "OK" or "Continue".
- Text after the choice line.

## Validation checklist

Every choice point meets these five points:

- [ ] The buttons are the last lines of the response, with no text after them
- [ ] Slash syntax with ` / `, or correct bracket syntax
- [ ] At most five options within the label lengths above
- [ ] Every option is a concrete action (not "Continue" or "OK")
- [ ] The prompt lets the agent end the turn after the choice
