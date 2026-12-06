---
name: verification-before-completion
description: Ensure a fix or feature is actually working before claiming completion or asking for approval. Always verify before approve. Use before marking any task done, finishing a plan, or reporting a fix.
---

# Verification before completion

**Always verify before approve.** Never claim a fix works, tick off a task, or ask the developer to approve work without fresh verification evidence.

## 1. Identify what must be proven

- Check the task's `"Done when"` line in `tasks/NNNN-<slug>.md`, the acceptance criteria in `specs/NNNN-<slug>.md`, or the original bug reproduction steps.
- List the exact commands, tests, builds, or checks that prove the change works end-to-end.

## 2. Run fresh verification

- Run the full relevant test suite, build, linter, or reproduction command **after** your final edit—never rely on earlier runs or assumptions.
- **For web / UI / browser verification, always use `agent-browser`:**
  - If `agent-browser` is not installed yet, install it first:
    ```bash
    pnpm add -g agent-browser
    agent-browser install        # on Linux, use: agent-browser install --with-deps
    ```
  - Open the running app or preview in a named session (`agent-browser --session <name> open <url>`), inspect interactive elements with `snapshot -i`, and exercise the real user flow.
  - Capture screenshots when visual layout, overlap, or rendered appearance matters.
  - Verify the actual outcome (e.g., saved record, updated UI state, confirmation page)—a successful click or filled input alone does not prove the action succeeded.
  - Close the session when done (`agent-browser --session <name> close`).
- Observe the actual output (exit code, test counts, no skipped/relaxed assertions).
- If any check fails or is incomplete, fix it and re-run before moving forward.

## 3. Report evidence honestly

- State only the commands you actually ran and the exact results you observed.
- Call out anything you could not verify (e.g., manual UI steps or external environments) explicitly.
- Only after verification passes should you tick the task, proceed to `requesting-code-review`, or ask the developer to approve.
