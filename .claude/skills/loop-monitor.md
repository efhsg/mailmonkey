---
name: loop-monitor
description: Follow a running PromptManager Loop of mailmonkey live and report deviations in execution, dashboard, Supervisor and efficiency
---

# Loop Monitor

**Goal:** while a Loop of this project runs, the owner learns whether it does what its
configuration says and where time is lost, without first working out storage and access. You
observe and report. Nothing in the run, the Workflow or the code changes without the owner's
choice.

Use it when the owner starts a Loop and asks to follow it, when a changed Loop contract
(`.ai/loop.json`, `.promptmanager/`) must be seen in a real run, or when the owner asks where
time goes between or within steps. Analysing a finished run afterwards is a PromptManager AI
Chat task, not this skill.

**Inputs:** `run_id` (optional; without it, follow the newest unfinished Loop of this project
and do not ask) and the owner's focus points (optional), on top of the fixed checks below.

## Access

The Loop lives in PromptManager, not in this repository. Run every query from the PromptManager
root `/opt/dev/pma/promptmanager`, the same path on the host and in container `pma_yii`.
`./query-db.sh` prints one JSON object per row; without host PHP it runs in `pma_yii`. If that
root is not reachable from this session, say so and stop.

Newest unfinished Loop of this project (PromptManager project 37). Only Loop runs have a `loop`
section in `runtime_snapshot`, and spec loops a `spec_loop` section; a spec loop has no
Supervisor or Director.

```bash
./query-db.sh "SELECT id, chain_id, project_id, worktree_id, status, supervisor_provider, supervisor_error, created_at FROM template_chain_run WHERE project_id=37 AND status NOT IN ('succeeded','failed') AND JSON_CONTAINS_PATH(JSON_UNQUOTE(runtime_snapshot),'one','$.loop','$.spec_loop') ORDER BY id DESC LIMIT 1"
```

If it finds nothing, report that no Loop is running and stop.

| Table | Content |
|-------|---------|
| `template_chain_run` | Status, Supervisor binding, `loop_kind`, `loop_feature_directory` (the feature folder with `spec.md`) and `runtime_snapshot`: the configuration frozen at start; a spec loop keeps its spec text in `spec_loop.spec` |
| `template_chain_run_item` | Seams, steps and decisions per round (`kind`, `position`, `attempt`, `status`, `ai_run_id`, `decision`, `created_at`, `updated_at`) |
| `template_chain_step` | Current step configuration of the Workflow; may have changed after the start |
| `loop_supervisor_message` | Progress messages in the Supervisor conversation (`event_key`) |
| `loop_spec_proposal` | Spec proposals from the Supervisor (`kind`, `status`) |
| `ai_run` | Execution per AI step; Supervisor turns have `session_id` = `supervisor_session` |

`ai_run.options` and `runtime_snapshot` are double-encoded. Model and effort of an AI run:

```bash
./query-db.sh "SELECT id, provider, status, JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(options),'$.model')) model, COALESCE(JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(options),'$.effort')), JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(options),'$.reasoning'))) effort, JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(options),'$.disallowedTools')) disallowed, created_at, updated_at FROM ai_run WHERE id=<ai_run_id>"
```

Frozen step configuration of the run:

```bash
./query-db.sh "SELECT jt.position, jt.provider, jt.model, jt.options FROM template_chain_run r, JSON_TABLE(JSON_UNQUOTE(r.runtime_snapshot), '$.steps[*]' COLUMNS(position INT PATH '$.position', provider VARCHAR(32) PATH '$.execution_provider', model VARCHAR(64) PATH '$.execution_model', options JSON PATH '$.execution_options')) jt WHERE r.id=<run_id>"
```

Wait time per item: seconds between the last `updated_at` of earlier items and the start of
this item. It holds only when the earlier items are done; a negative value means parallel items.

```bash
./query-db.sh "SELECT i.id, i.kind, i.position, i.attempt, i.status, i.created_at, i.updated_at, TIMESTAMPDIFF(SECOND, (SELECT MAX(p.updated_at) FROM template_chain_run_item p WHERE p.run_id=i.run_id AND p.id<i.id), i.created_at) wait_s FROM template_chain_run_item i WHERE i.run_id=<run_id> ORDER BY i.id"
```

Supervisor turns and their template version (`null` for older runs):

```bash
./query-db.sh "SELECT a.id, a.status, a.created_at, JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(a.options),'$._loopSupervisorTemplate')) template FROM ai_run a JOIN template_chain_run r ON a.session_id=r.supervisor_session WHERE r.id=<run_id> ORDER BY a.id"
```

Select only the fields you need, never prompts or full options: they can hold mail content
(`rules/owner-needs.md` 4).

Never run a command that can write in the Loop's working copy: the spec-loop copy
`/opt/dev/pma/promptmanager/yii/storage/spec-loops/<run_id>` or the build worktree
(`mailmonkey-<suffix>/`). A spec loop hashes its whole copy, `.git` included, and pauses on any
change outside the step's file; `git status` already rewrites `.git/index`. Read there only with
plain file reads or `git --no-optional-locks`.

## Follow the run

To hear about changes without a browser, run this as a background monitor. It prints each new
run or item status, shows a query error as a changed line, and stops at a final run status.

```bash
cd /opt/dev/pma/promptmanager
RUN=<run_id>; prev=""
while true; do
  cur=$( { ./query-db.sh "SELECT status FROM template_chain_run WHERE id=$RUN" | jq -r '"run \(.status)"'
    ./query-db.sh "SELECT id, kind, position, attempt, status FROM template_chain_run_item WHERE run_id=$RUN" \
      | jq -r '"item \(.id) \(.kind) p\(.position) a\(.attempt) \(.status)"'; } 2>&1 | sort)
  comm -13 <(echo "$prev") <(echo "$cur"); prev=$cur
  grep -qE '^run (succeeded|failed)$' <<<"$cur" && break
  sleep 30
done
```

Read the dashboard `http://localhost:8503/template-chain-run/detail?id=<run_id>` with
`web-fetch --local-dev` when this session offers it; that shows content, not layout. Without
it, skip the dashboard check and say so in the final report.

## Check on every report

- **Execution**: do provider, model, effort and tool restrictions of the AI run match
  `runtime_snapshot` or the Director's choice (`decision.effort`)? A difference between the
  snapshot and `template_chain_step` is a Workflow change after the start, not a dispatch error.
- **Director or fixed transition**: a seam with `ai_run_id` is a Director decision, one without
  is a fixed transition (`decision.fixed_transition`). Does the route fit the outcome before it,
  such as a FAIL or a repeated finding?
- **Wait time and duration**: time between items and per step. Explain a strikingly long step
  with its efficiency facts (duration, turns, context, cache reads, tokens, tool time, failed
  calls): `./yii ai-run/efficiency <ai_run_id>` from `/opt/dev/pma/promptmanager/yii`, or
  without host PHP `docker exec -w /opt/dev/pma/promptmanager/yii pma_yii ./yii ai-run/efficiency <ai_run_id>`.
- **Dashboard versus database**: current step, rounds, decisions and the owner's waiting status
  match the items and run status.
- **Supervisor**: messages per transition, turns with template version, budget decisions and
  spec proposals with outcome.

Add the owner's focus points. Report a deviation at once with run id, item or AiRun id and the
deciding evidence; a measurement you could not read stays unknown.

## The owner's turn

- When the run waits for the owner (`waiting_answer`, `awaiting_acceptance` or a budget
  question), report it at once and answer nothing on the owner's behalf. `awaiting_acceptance`
  with a running acceptance item whose `environment.status` is `starting` is "preparing
  acceptance", not yet the owner's turn.
- A repair to code, configuration or the running run needs the owner's choice:
  `Repair <finding> / Leave as is?`. A repair in PromptManager itself belongs to the
  PromptManager project: report it, do not make it here.

**Done when** the run reached `succeeded` or `failed`, or the owner stopped following, and the
final report gives total duration, rounds, findings per focus point with evidence or as
unknown, the smallest repair per finding, and whether the dashboard was checked.
