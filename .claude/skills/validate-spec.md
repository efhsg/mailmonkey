---
name: validate-spec
description: Validate a PRD spec with PromptManager's spec linter
area: validation
provides:
  - spec_validation
depends_on:
  - rules/workflow.md
---

# Validate Spec

Mechanically check a spec against PromptManager's PRD rules (R1–R12) and the forbidden-token
list in `.ai/config/prd-linter.yaml`.

## Inputs

- `target`: a repository-relative `.ai/features/<name>/spec.md`; without it, every spec under
  `.ai/features/` except `.archive/`.

## Algorithm

1. **In a PromptManager run** with the `validate-spec` action: call it once per spec with
   `{"target": ".ai/features/<name>/spec.md"}`.
2. **Otherwise**, run PromptManager's script from the repository root. Inside the PromptManager
   container the script lives under `/var/www/worktree/promptmanager/`, on the host under
   `/opt/dev/pma/promptmanager/`:

   ```bash
   python3 -I <promptmanager>/scripts/validate-spec.py --repo-root . <target>
   python3 -I <promptmanager>/scripts/validate-spec.py --repo-root . --all
   ```

3. Only exit code 0 with complete output is a pass. Report each finding with its rule (R1–R12).

## Stop Points

- Neither the action nor the script is available: report validation as unknown, not as passed.
