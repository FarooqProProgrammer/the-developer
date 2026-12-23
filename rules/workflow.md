# Workflow rules

- Work flows one way: **spec → plan → tasks → code**. Always start every request or prompt with a spec (`write-spec`) unless an `approved` spec already exists or the developer explicitly asks to skip it.
- Specs, plans and code must respect `rules/constitution.md`.
- A stage starts only when the previous document has `status: approved`. Only the developer approves.
- Spec, plan and task files for one feature share the same `NNNN-<slug>` name.
- If the code disagrees with the plan, update the plan first, then the tasks, then continue.
- When any code or file is added, modified, or deleted, update `AGENTS.md` (if present) so its file structure and one-line explanations stay accurate.
- In parallel worktree mode, workers must never edit `tasks/`, `AGENTS.md`, or files outside their assigned `Files:` list; the coordinating agent updates `tasks/` and `AGENTS.md` once after merging and verifying each wave.
- Never commit, push, or open a PR unless the developer asks (parallel worktree workers commit only on their isolated `task/...` branch, never on shared `main`/`master`).
