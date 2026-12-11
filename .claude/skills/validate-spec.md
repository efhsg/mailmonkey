---
name: validate-spec
description: Check a spec against PromptManager's PRD format
---

# Validate Spec

**Goal:** a spec that PromptManager accepts, so Loops and reviews can rely on it.

- In a PromptManager run: PromptManager's built-in `validate-spec`, with `target`
  `.ai/features/<name>/spec.md` for one spec or `--all` for every spec.
- Elsewhere: PromptManager's script, from the repository root. It lives in
  `/var/www/worktree/promptmanager/` inside the PromptManager container and in
  `/opt/dev/pma/promptmanager/` on the host.

  ```bash
  python3 -I <promptmanager>/scripts/validate-spec.py --repo-root . --all
  ```

- Forbidden implementation words: `.ai/config/prd-linter.yaml`.

**Done when** the result is known: passed, findings with their rule, or unknown because no validator ran.
