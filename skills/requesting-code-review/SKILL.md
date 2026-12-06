---
name: requesting-code-review
description: Activates between tasks. Reviews implemented changes against the approved plan and rules, reports issues by severity, and blocks progress if any critical issues are found.
---

# Requesting code review

Run between tasks (after `task-runner` finishes a task and before starting the next one) to catch drift, bugs, and missing checks early.

## 1. Gather context

1. Open the active `.developer/plans/NNNN-<slug>.md` and `.developer/tasks/NNNN-<slug>.md`.
2. Read `.developer/rules/coding-standards.md` and `.developer/rules/workflow.md`.
3. Inspect the changes made for the completed task (`git diff` or the latest commit).

## 2. Review against the plan

Check four areas:
- **Plan alignment:** Does the change match the plan's approach and affected files? Flag any unapproved divergence or scope creep.
- **Correctness & safety:** Logic bugs, unhandled errors, security risks, or regressions.
- **Verification:** Did the task's `"Done when"` check actually run and pass? Are key edge cases tested?
- **Standards:** Does it follow `.developer/rules/coding-standards.md` and existing codebase conventions?

## 3. Report issues by severity

Group findings clearly with file paths and line numbers:
- **Critical (blocks progress):** Bugs, failing/skipped checks, security issues, or plan violations.
- **Warning (should address):** Missing edge-case coverage, fragile logic, or unnecessary duplication.
- **Note (optional):** Minor readability or style improvements.

## 4. Gate decision

- **Any Critical issue found → BLOCKED:** Do **not** start the next task. Fix the critical issues first (or update the plan if the design changed, per `workflow.md`), then re-run this review.
- **Zero Critical issues → PASS:** Safe to proceed to the next unchecked task.
