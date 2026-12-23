---
description: Implement an approved feature's tasks, test first
argument-hint: "<id>"
---

Feature: $ARGUMENTS

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" gate implement <id>` and `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" analyze <id>`. Stop on BLOCKED or any CRITICAL finding.
2. Pick the execution mode and say which:
   - 2+ unblocked parallel tasks on disjoint files: `parallel-agents-with-worktrees`.
   - Several dependent tasks: one `task-runner` at a time, with `requesting-code-review` between them.
   - Small, tightly coupled plan: `executing-plans`.
3. Every task uses `test-driven-development`; any unexpected failure uses `systematic-debugging`.
4. When all tasks are ticked, use `finishing-work`.
