---
description: Create a numbered spec for a feature (WHAT and WHY)
argument-hint: "<what you want to build>"
---

Request: $ARGUMENTS

1. Follow the `write-spec` skill. If the idea is still vague, use `brainstorming` first.
2. Create the file with `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" new "<short title>"`, then fill it in. Number acceptance criteria `AC1`, `AC2`, ...
3. Leave `status: draft`. Put real uncertainties under Open questions instead of guessing.
4. Ask the developer to review; next is `/developer:clarify <id>` or `/developer:approve spec <id>`.
