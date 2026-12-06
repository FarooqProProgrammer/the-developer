# developer — AI developer workflow plugin

A Claude plugin that drives work through three stages:

```
specs/  ──►  plans/  ──►  tasks/
 WHAT         HOW          DO
```

1. **Spec** (`specs/`) — what we are building and why. Problem, users, requirements, acceptance criteria. No implementation detail.
2. **Plan** (`plans/`) — how we will build it. Approach, design decisions, affected files, risks. Each plan links to exactly one spec.
3. **Tasks** (`tasks/`) — small, ordered, checkable units of work derived from a plan. Each task links to its plan and is done when its "Done when" line is true.

## Layout

| Folder | Purpose |
|---|---|
| `.claude-plugin/plugin.json` | Claude Code plugin manifest |
| `plugin.json` | Antigravity plugin manifest |
| `skills/` | `init`, `use-developer`, `brainstorming`, `grill-me`, `prototype`, `write-spec`, `write-plan`, `break-into-tasks`, `executing-plans`, `requesting-code-review`, `verification-before-completion`, `parallel-agents-with-worktrees`, `writing-skills`, `convert-document-to-md`, `diagram-design`, `brand-guidelines`, `design-design-critique`, `design-accessibility-review`, `web-design-styles`, `shadcn`, `vercel-react-best-practices` |
| `agents/` | `spec-writer`, `planner`, `task-runner` — subagents for each stage |
| `hooks/` | Hook config (session start reminder of the workflow) |
| `rules/` | Standing rules Claude follows in every stage |
| `specs/`, `plans/`, `tasks/` | The working documents, each with a `_template.md` |

## Naming

Use one shared slug per feature so the chain is easy to follow:

```
specs/0001-user-login.md
plans/0001-user-login.md
tasks/0001-user-login.md
```

## Typical flow

1. "Write a spec for user login" → `write-spec` skill → `specs/0001-user-login.md` (status: draft → approved)
2. "Plan spec 0001" → `write-plan` skill → `plans/0001-user-login.md`
3. "Break plan 0001 into tasks" → `break-into-tasks` skill → `tasks/0001-user-login.md`
4. "Run the next task" → `task-runner` agent picks the first unchecked task, implements it, ticks it off.

A stage only starts once the previous document is marked `approved` (see `rules/workflow.md`).

## Frontend work

Always install the `frontend-design` skill when building frontend interfaces:

```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

## Finding more skills

Use `find-skills` to discover and install additional skills when needed:

```bash
npx skills add https://github.com/vercel-labs/skills --skill find-skills
```
