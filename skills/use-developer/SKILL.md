---
name: use-developer
description: Smart entry point for the .developer workflow. Automatically inspects the request, root .md docs, and .developer/ state to pick the right mode (direct code, brainstorming, write-spec, write-plan, break-into-tasks, task-runner, or parallel worktrees).
---

# Use Developer

Intelligently route any request to the right `.developer` mode instead of guessing or forcing unnecessary ceremony.

## 1. Read context first

1. Read `.developer/rules/workflow.md` and `.developer/rules/coding-standards.md`.
2. Check project root `.md` source-of-truth files (e.g., `README.md`, `AGENTS.md`, `CLAUDE.md`) for constraints and conventions.
3. Scan `.developer/specs/`, `.developer/plans/`, and `.developer/tasks/` to see if work for this feature already exists.

## 2. Pick the mode

| Signal | Chosen Mode | Skill / Agent |
|---|---|---|
| Trivial, unambiguous fix (typo, 1-line bug, small copy/config tweak) | **Auto / Direct** | Implement directly and verify (say so per `workflow.md`) |
| Vague idea, open-ended exploration, or competing approaches | **Brainstorm** | `brainstorming` |
| Non-trivial new feature or multi-file change with no spec yet | **Spec** | `write-spec` |
| Existing spec is `status: approved`, no plan yet | **Plan** | `write-plan` |
| Existing plan is `status: approved`, no tasks yet | **Tasks** | `break-into-tasks` |
| Existing tasks with 1 next task (or dependent tasks) | **Execute** | `task-runner` |
| Existing tasks with 2+ independent unchecked tasks on disjoint files | **Parallel** | `parallel-agents-with-worktrees` |
| Existing spec or plan is still `status: draft` | **Wait for approval** | Ask developer to review and approve before advancing |

## 3. Rules

- **Announce the mode first** in one short line (e.g., *"Mode: Auto/Direct — small single-file bug"* or *"Mode: write-plan — spec 0002 is approved"*) before starting.
- **Respect approval gates:** Never mark a spec or plan `approved` yourself, and never skip `spec → plan → tasks` for non-trivial work unless the developer explicitly asks to bypass.
- **If in doubt between Auto and Spec:** default to `brainstorming` or `write-spec` when requirements, edge cases, or file impact are uncertain.
