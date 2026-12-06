---
name: use-developer
description: Smart entry point for the developer workflow (spec -> plan -> tasks -> prototype). Automatically inspects the request, root .md docs, and specs/plans/tasks state to pick the right mode (direct code, brainstorming, grill-me, write-spec, write-plan, break-into-tasks, prototype, executing-plans, task-runner, or parallel worktrees).
---

# Use Developer

Intelligently route any request to the right `developer` mode instead of guessing or forcing unnecessary ceremony.

## 1. Read context first

1. Read `rules/workflow.md` and `rules/coding-standards.md`.
2. Check project root `.md` source-of-truth files (e.g., `README.md`, `AGENTS.md`, `CLAUDE.md`) for constraints and conventions.
3. Scan `specs/`, `plans/`, and `tasks/` to see if work for this feature already exists.

## 2. Pick the mode

| Signal | Chosen Mode | Skill / Agent |
|---|---|---|
| Trivial, unambiguous fix (typo, 1-line bug, small copy/config tweak) | **Auto / Direct** | Implement directly and verify (say so per `workflow.md`) |
| Vague idea, open-ended exploration, or competing approaches | **Brainstorm** | `brainstorming` |
| Idea, spec, or plan needs deep questioning to resolve edge cases | **Grill** | `grill-me` |
| Non-trivial new feature or multi-file change with no spec yet | **Spec** | `write-spec` |
| Existing spec is `status: approved`, no plan yet | **Plan** | `write-plan` |
| Existing plan is `status: approved`, no tasks yet | **Tasks** | `break-into-tasks` |
| Need throwaway code to test logic/state or explore UI variants (or next stage after tasks) | **Prototype** | `prototype` |
| Existing `approved` plan is small/coupled enough for one-context execution | **Execute inline** | `executing-plans` |
| Existing tasks with 1 next task (or dependent tasks) | **Execute** | `task-runner` |
| Existing tasks with 2+ independent unchecked tasks on disjoint files | **Parallel** | `parallel-agents-with-worktrees` |
| Existing spec or plan is still `status: draft` | **Wait for approval** | Ask developer to review and approve before advancing |

## 3. Rules

- **Announce the mode first** in one short line (e.g., *"Mode: Auto/Direct — small single-file bug"* or *"Mode: write-plan — spec 0002 is approved"*) before starting.
- **Respect approval gates:** Never mark a spec or plan `approved` yourself, and never skip `spec → plan → tasks → prototype` for non-trivial work unless the developer explicitly asks to bypass.
- **If in doubt between Auto and Spec:** default to `brainstorming` or `write-spec` when requirements, edge cases, or file impact are uncertain.
