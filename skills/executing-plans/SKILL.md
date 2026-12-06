---
name: executing-plans
description: Inline plan execution in one context with one final review. Use when the developer wants to execute an approved plan end-to-end without per-task subagent handoffs or intermediate reviews.
---

# Executing plans

Execute an approved plan end-to-end in a single context, followed by one final review.

## When to use

- The plan is `status: approved` and small-to-medium enough to complete cleanly in one session.
- Tasks are closely related and benefit from shared context rather than per-task `task-runner` handoffs.

Do **not** use when tasks are large, independent, and better served by `parallel-agents-with-worktrees` or separate `task-runner` runs.

## 1. Load context

1. Open `.developer/plans/NNNN-<slug>.md`. Stop and say so if its status is not `approved`.
2. Read `.developer/rules/workflow.md` and `.developer/rules/coding-standards.md`.
3. Open `.developer/tasks/NNNN-<slug>.md` if it exists; otherwise follow the steps and affected files in the plan directly.

## 2. Execute inline in order

- Implement each step/task sequentially in the current context, making the smallest clean change that satisfies it.
- Keep the project in a working state as you go and run relevant checks after each logical step.
- If a `.developer/tasks/NNNN-<slug>.md` file exists, tick off each task checkbox with a one-line note as it completes.
- If you hit a surprise where the code disagrees with the plan, stop and update the plan first (per `workflow.md`) before continuing.

## 3. One final review

Once all steps are implemented:
1. Run all tests and verification checks required by the plan and spec acceptance criteria.
2. Perform a single end-to-end review of the full diff (using `requesting-code-review`) against the approved plan and `.developer/rules/`.
3. Fix any critical issues before reporting completion to the developer.
