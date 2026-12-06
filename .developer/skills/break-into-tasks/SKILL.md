---
name: break-into-tasks
description: Split an approved plan into small, ordered, checkable tasks in .developer/tasks/. Use when the developer asks for tasks, a checklist, or next steps from a plan.
---

# Break a plan into tasks

1. Open the plan in `plans/`. Stop and say so if its status is not `approved`.
2. Read `.developer/tasks/_template.md`.
3. Create `tasks/NNNN-<slug>.md` (same number and slug as the plan).
4. Each task: one small change (about 30 to 90 minutes of work), touches few files, and has a concrete "Done when" check (a test passes, a command runs, a page renders).
5. Order tasks so each one leaves the project in a working state. Mark dependencies.
6. Hand off to the `task-runner` agent, one task at a time.
