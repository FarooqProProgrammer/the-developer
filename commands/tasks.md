---
description: Break an approved plan into wave-ordered tasks
argument-hint: "<id>"
---

Feature: $ARGUMENTS

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" scaffold tasks <id>`. If it prints BLOCKED, report that and stop.
2. Follow the `break-into-tasks` skill. Every task has `Files:`, `Covers:`, `Done when:`, `Depends on:` and `Parallel:`.
3. Run the `analyze-consistency` skill on the result.
