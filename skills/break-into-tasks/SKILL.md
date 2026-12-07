---
name: break-into-tasks
description: Split an approved plan into small, ordered, checkable tasks in tasks/. Use when the developer asks for tasks, a checklist, or next steps from a plan.
---

# Break a plan into tasks

1. Open the plan in `plans/`. Stop and say so if its status is not `approved`.
2. Read `tasks/_template.md`.
3. Create `tasks/NNNN-<slug>.md` (same number and slug as the plan).
4. Each task: one small change (about 30 to 90 minutes of work), touches few files, and has a concrete "Done when" check (a test passes, a command runs, a page renders).
5. **Design for parallel execution (Wave grouping):**
   - Put shared contracts, types, schemas, or database migrations in an early sequential foundation task (`Wave 1`) so parallel tasks never drift on interfaces.
   - Group independent tasks whose `Files:` lists **do not overlap** into parallel waves (`Wave 2`, `Wave 3`, ...), marked `Parallel: yes (Wave N)`.
   - Put shared wiring—barrel `index` exports, route tables, lockfiles, or cross-module E2E checks—into a dedicated sequential integration task after the parallel wave.
6. Order tasks so each wave leaves the project in a working state. Mark `Depends on:` explicitly.
7. Hand off to `parallel-worktree-runner` (`parallel-agents-with-worktrees`) when a wave has 2+ independent tasks on disjoint files, or to `task-runner` when sequential.
