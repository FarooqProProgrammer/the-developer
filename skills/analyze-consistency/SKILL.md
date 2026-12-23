---
name: analyze-consistency
description: Cross-check a feature's spec, plan and tasks for uncovered criteria, contradictions and unsafe parallel tasks. Use after tasks are written, before implementing, or when the developer asks to analyze or sanity-check a feature's documents. Does not review code.
---

# Analyze consistency

Read-only. Report findings; change nothing unless the developer asks.

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" analyze <id>` (outside Claude Code, use `scripts/workflow.mjs` from the plugin folder). It checks ids, coverage, dependencies and file overlap.
2. Then read the spec, plan, tasks and `rules/constitution.md` and judge what a script cannot:
   - Criteria that are ticked off as covered but not really delivered by the plan or task.
   - Contradictions between documents, or terms used with two meanings.
   - Scope in the plan or tasks that no requirement asks for.
   - Anything that breaks a constitution principle (always CRITICAL).
   - "Done when" checks that would pass without the feature working.
3. Report as `CRITICAL` or `WARNING`, each with the file and a one-line fix.
4. Any CRITICAL blocks implementation. Fix the earliest wrong document first (spec, then plan, then tasks); an edited approved document goes back to `draft`.
