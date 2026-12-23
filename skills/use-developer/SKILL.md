---
name: use-developer
description: Smart entry point for the developer workflow (spec -> plan -> tasks -> prototype). Automatically inspects the request, root .md docs, and specs/plans/tasks state to route to the right skill or agent across the complete developer skill set.
---

# Use Developer

Intelligently route any request to the right `developer` skill or agent instead of guessing or forcing unnecessary ceremony.

## 1. Read context first

1. Read `rules/workflow.md` and `rules/coding-standards.md`.
2. Check project root `.md` source-of-truth files (e.g., `README.md`, `AGENTS.md`, `CLAUDE.md`) for constraints and conventions.
3. Scan `specs/`, `plans/`, and `tasks/` to see if work for this feature already exists.

## 2. Complete `developer` skill & agent catalog

### Setup, Context & Authoring
- `init` — Initialize/refresh `AGENTS.md` (with 1-line file structure) and install Graphify (`graphify install --project`).
- `convert-document-to-md` — Convert external docs (PDF, DOCX, PPTX, XLSX, HTML, RTF) into clean Markdown.
- `writing-skills` — Create or refine skills in `skills/` with best practices and testing methodology.
- `diagram-design` — Create, inspect, and export architecture/flow diagrams.
- `prompt-polish` (agent: `prompt-polisher`, model: Claude Haiku 5.5) — Rewrite a raw/casual prompt into a professional task brief (hook auto-runs the agent via `claude -p` on submit).
- `find-skills` — Discover and install skills from the open ecosystem when the user asks “is there a skill for X?” or wants new capabilities.

### Ideation & Decision Resolution
- `brainstorming` — Explore rough ideas, weigh 2–3 approaches, and align with root `.md` docs before writing a spec.
- `grill-me` — Relentlessly interview the developer to resolve every branch, edge case, and assumption.

### Core Workflow (`spec → plan → tasks → prototype`)
- `write-spec` (agent: `spec-writer`) — Create `specs/NNNN-<slug>.md` (WHAT and WHY, no implementation detail).
- `write-plan` (agent: `planner`) — Turn an `approved` spec into `plans/NNNN-<slug>.md` (HOW, grounded in code).
- `break-into-tasks` — Split an `approved` plan into checkable tasks in `tasks/NNNN-<slug>.md`.
- `prototype` — Build throwaway logic HTML demos (`LOGIC.md`) or multi-variant UI prototypes (`UI.md`) to answer a design question.

### Execution & Quality Gates
- `analyze-consistency` — Cross-check spec, plan and tasks before implementing.
- `test-driven-development` — Failing test first for every behaviour change.
- `systematic-debugging` — Root cause before any fix.
- `finishing-work` — Verify criteria, review, close statuses, let the developer pick how to integrate.
- `executing-plans` — Execute an `approved` plan inline in one context with one final review.
- `task-runner` (agent) — Implement one task at a time from `tasks/`, verify its `"Done when"` check, and tick it off.
- `parallel-agents-with-worktrees` (agent: `parallel-worktree-runner`) — Run Wave-based parallel tasks (2+ independent tasks on disjoint files) side by side in isolated git worktrees, then audit, merge sequentially, and run post-wave integration checks.
- `requesting-code-review` — Activate between tasks; review diff against the plan by severity (critical issues block progress).
- `verification-before-completion` — **Always verify before approve**: run fresh checks (and `agent-browser` for web/UI) before marking done or asking for approval.

### Frontend, Design & UI
- `frontend` (agent) — Production frontend UI implementation (pages, components, layouts); always loads `design-taste-frontend` first, then responsive + other skills below as needed.
- `design-taste-frontend` — Anti-slop taste skill (Leonxlnx/taste-skill): layout, copy voice, moments, real visuals, browser finish gate.
- `responsive-design` — Mobile-first layouts, container queries, fluid type/spacing, Grid/Flexbox breakpoints.
- `responsiveness-check` (agent: `responsive-checker`) — Viewport sweep + screenshots to catch layout breaks before done.
- `shadcn` — Build and customize UI with shadcn/ui components, CLI, and registries.
- `vercel-react-best-practices` — Apply Vercel's React/Next.js performance optimization rules.
- `brand-guidelines` — Apply official brand colors and typography.
- `design-design-critique` — Structured critique of usability, visual hierarchy, consistency, and accessibility.
- `design-accessibility-review` — Audit designs/pages for WCAG 2.1 AA compliance.
- `web-design-styles` — Reference catalog of responsive types, structural layouts, and visual/aesthetic styles.
- `impeccable` — Optional design craft / anti-slop polish (pbakaus/impeccable).

### SEO & Discoverability
- `seo` (agent) — Routes SEO work across the skills below.
- `seo-audit` (agent: `seo-auditor`) — Technical/on-page SEO audit (highest-install SEO skill).
- `ai-seo` — AEO/GEO: get cited in ChatGPT, Perplexity, AI Overviews.
- `programmatic-seo` — Templated SEO pages at scale.
- `schema` — Structured data / JSON-LD.
- `seo` (skill, Addy Osmani) — Engineering SEO: meta, sitemaps, structured data in code.

*(For general frontend builds, also ensure `frontend-design` is installed; use `find-skills` to discover additional external skills.)*

## 3. Pick the mode

| Signal | Chosen Mode | Skill / Agent |
|---|---|---|
| New request or prompt with no spec yet (default for **every** request) | **Spec** | `write-spec` |
| Raw/casual prompt needs a professional rewrite first | **Prompt polish** | `prompt-polisher` + `prompt-polish` (Haiku 5.5) |
| Looking for an installable skill / “is there a skill for X?” | **Find skills** | `find-skills` |
| Initialize repo context / `AGENTS.md` / Graphify | **Init** | `init` |
| Vague idea, open-ended exploration, or competing approaches | **Brainstorm** | `brainstorming` |
| Idea, spec, or plan needs deep questioning to resolve edge cases | **Grill** | `grill-me` |
| Existing spec is `status: approved`, no plan yet | **Plan** | `write-plan` |
| Existing plan is `status: approved`, no tasks yet | **Tasks** | `break-into-tasks` |
| Need throwaway code to test logic/state or explore UI variants (or next stage after tasks) | **Prototype** | `prototype` |
| Production UI/page/component work (not throwaway) | **Frontend** | `frontend` agent + `design-taste-frontend` + `responsive-design` (+ `web-design-styles` / `shadcn` / `vercel-react-best-practices` as needed) |
| Page looks generic / templated / "AI-made" | **Frontend polish** | `frontend` agent + `design-taste-frontend` |
| Check mobile / breakpoints / viewport layout | **Responsive QA** | `responsive-checker` + `responsiveness-check` |
| SEO audit / traffic drop / won't rank / indexing | **SEO audit** | `seo-auditor` + `seo-audit` |
| AI citations / AEO / GEO / llms.txt | **AI SEO** | `seo` agent + `ai-seo` |
| Schema / JSON-LD | **Schema** | `seo` agent + `schema` |
| Programmatic SEO pages | **Programmatic SEO** | `seo` agent + `programmatic-seo` |
| Existing `approved` plan is small/coupled enough for one-context execution | **Execute inline** | `executing-plans` |
| Existing tasks with 1 next task (or dependent tasks) | **Execute** | `task-runner` + `requesting-code-review` between tasks |
| Existing tasks with 2+ independent unchecked tasks on disjoint files | **Parallel Waves** | `parallel-worktree-runner` + `parallel-agents-with-worktrees` |
| Multiple independent checks needed (e.g., code review + responsive QA + SEO audit) | **Parallel QA** | Fan out read-only/QA agents (`code-reviewer`, `responsive-checker`, `seo-auditor`) in parallel, then consolidate |
| Finished a task, plan, or fix | **Verify** | `verification-before-completion` (always verify before approve) |
| Existing spec or plan is still `status: draft` | **Wait for approval** | Ask developer to review and approve before advancing |

## 4. Rules

- **Announce the mode first** in one short line (e.g., *"Mode: write-spec — new request"* or *"Mode: write-plan — spec 0002 is approved"*) before starting.
- **Always use a spec first:** Every request or prompt that asks to build, change, or fix anything **must** start with a spec (`write-spec`) unless an `approved` spec for it already exists or the developer explicitly says to skip the spec.
- **Respect approval gates:** Never mark a spec or plan `approved` yourself, never skip `spec → plan → tasks → prototype` unless the developer explicitly asks to bypass, and **always verify before approve**.
- **Combine domain skills automatically:** When executing UI/React/diagram/doc work, pull in the relevant specialist skills (`web-design-styles`, `shadcn`, `vercel-react-best-practices`, `design-design-critique`, `design-accessibility-review`, `brand-guidelines`, `diagram-design`, `convert-document-to-md`) alongside the active workflow stage.
