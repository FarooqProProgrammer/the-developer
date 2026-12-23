---
description: Write or amend the project's non-negotiable principles
argument-hint: "[principles]"
---

Input: $ARGUMENTS

1. Run `node "${CLAUDE_PLUGIN_ROOT}/scripts/workflow.mjs" init` if `rules/constitution.md` is missing.
2. Read the root docs and manifests. Draft principles from the input and from what the code already does; ask about anything you would have to invent.
3. Write `rules/constitution.md`: a few principles, each testable ("every endpoint has an integration test", not "write good code").
4. Show the changes and wait for the developer to confirm them.
