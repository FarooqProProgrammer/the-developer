---
description: Turn an approved spec into a technical plan (HOW)
argument-hint: "<id>"
---

Feature: $ARGUMENTS

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" scaffold plan <id>`. If it prints BLOCKED, report that and stop.
2. Follow the `write-plan` skill to fill in the file. Check it against `rules/constitution.md`.
3. Leave `status: draft` and ask the developer to review, then `/developer:approve plan <id>`.
