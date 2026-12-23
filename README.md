# developer — AI developer workflow plugin

A Cursor / Claude / Antigravity plugin that drives work through three stages:

```
specs/  ──►  plans/  ──►  tasks/
 WHAT         HOW          DO
```

1. **Spec** (`specs/`) — what we are building and why. Problem, users, requirements, acceptance criteria. No implementation detail.
2. **Plan** (`plans/`) — how we will build it. Approach, design decisions, affected files, risks. Each plan links to exactly one spec.
3. **Tasks** (`tasks/`) — small, ordered, checkable units of work derived from a plan. Each task links to its plan and is done when its "Done when" line is true.

## Commands (Claude Code)

| Command | What it does |
|---|---|
| `/developer:setup` | Add `specs/`, `plans/`, `tasks/`, `rules/` to your project |
| `/developer:constitution` | Set the project's non-negotiable principles |
| `/developer:specify <idea>` | Write a numbered spec |
| `/developer:clarify <id>` | Resolve open questions |
| `/developer:approve spec\|plan <id>` | Your sign-off; only you can run it |
| `/developer:plan <id>` | Plan an approved spec |
| `/developer:tasks <id>` | Break an approved plan into tasks |
| `/developer:analyze <id>` | Cross-check spec, plan and tasks |
| `/developer:implement <id>` | Build it, test first |
| `/developer:status` | What comes next |

```
setup -> constitution -> specify -> clarify -> approve -> plan -> approve -> tasks -> analyze -> implement -> finish
```

`scripts/workflow.mjs` does the numbering, gates and consistency checks, so they do not depend on the model remembering them. It needs Node 18+. Run its tests with `node --test tests/*.test.mjs`.

## Layout

| Folder | Purpose |
|---|---|
| `.cursor-plugin/plugin.json` | Cursor plugin manifest |
| `.claude-plugin/plugin.json` | Claude Code plugin manifest |
| `plugin.json` | Antigravity plugin manifest |
| `commands/` | Slash commands for each stage |
| `scripts/` | `workflow.mjs`: numbering, gates, consistency checks |
| `skills/` | … + `seo-audit`, `ai-seo`, `programmatic-seo`, `schema`, `seo` (Addy Osmani), `design-taste-frontend`, `responsive-design`, `responsiveness-check`, … |
| `agents/` | One agent per workflow stage/skill — see list below |
| `hooks/` | Hook configs (`hooks.json` for Claude, `hooks-cursor.json` for Cursor) — includes Haiku prompt-polish on submit |
| `rules/` | Standing rules (`.md` for Claude, `.mdc` for Cursor) |
| `specs/`, `plans/`, `tasks/` | The working documents, each with a `_template.md` |

## Install in Cursor

**Local (dev):** copy this repo into `~/.cursor/plugins/local/developer` (keep `.cursor-plugin/plugin.json`), then reload the window (`Developer: Reload Window`) and confirm skills/rules under **Customize**.

**From GitHub:** import `https://github.com/FarooqProProgrammer/the-developer` as a marketplace/plugin source, or submit via [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish).

## Agents

| Agent | Skill | Role |
|---|---|---|
| `developer-router` | `use-developer` | Route into the right next step |
| `brainstormer` | `brainstorming` | Explore ideas before a spec |
| `decision-griller` | `grill-me` | Pressure-test decisions |
| `spec-writer` | `write-spec` | Write `specs/` |
| `planner` | `write-plan` | Write `plans/` |
| `task-breaker` | `break-into-tasks` | Write `tasks/` |
| `task-runner` | (task execution) | Implement one task |
| `plan-executor` | `executing-plans` | Execute a full plan inline |
| `code-reviewer` | `requesting-code-review` | Review against plan/rules |
| `verifier` | `verification-before-completion` | Prove it works before done |
| `frontend` | `design-taste-frontend` + `responsive-design` (+ `shadcn`, …) | Production frontend UI implementation |
| `responsive-checker` | `responsiveness-check` | Viewport / breakpoint layout QA |
| `prototyper` | `prototype` | Throwaway design/logic prototype |
| `repo-initializer` | `init` | Generate root `AGENTS.md` |
| `parallel-worktree-runner` | `parallel-agents-with-worktrees` | Parallel tasks in worktrees |
| `document-converter` | `convert-document-to-md` | Convert docs → Markdown |
| `skill-writer` | `writing-skills` | Create/refine skills |
| `diagram-designer` | `diagram-design` | Technical diagrams |
| `brand-guidelines` | `brand-guidelines` | Brand look-and-feel |
| `design-critic` | `design-design-critique` | Design critique |
| `accessibility-reviewer` | `design-accessibility-review` | WCAG 2.1 AA audit |
| `web-design-stylist` | `web-design-styles` | UI style direction |
| `shadcn-specialist` | `shadcn` | shadcn/ui workflows |
| `react-performance` | `vercel-react-best-practices` | React/Next performance |
| `seo` | `seo-audit`, `ai-seo`, `programmatic-seo`, `schema`, `seo` | SEO routing & implementation |
| `seo-auditor` | `seo-audit` | Technical / on-page SEO audits |
| `prompt-polisher` | `prompt-polish` (Haiku 5.5) | Raw prompt → professional prompt |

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

The `frontend` agent always loads `design-taste-frontend` and applies `responsive-design` + `responsiveness-check`. Useful installs:

```bash
npx skills add Leonxlnx/taste-skill
npx skills add https://github.com/wshobson/agents --skill responsive-design
npx skills add https://github.com/jezweb/claude-skills --skill responsiveness-check
npx skills add https://github.com/pbakaus/impeccable --skill impeccable
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

## Finding more skills

Use `find-skills` to discover and install additional skills when needed:

```bash
npx skills add https://github.com/vercel-labs/skills --skill find-skills
```
