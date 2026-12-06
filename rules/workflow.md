# Workflow rules

- Work flows one way: **spec → plan → tasks → code**. Do not skip a stage for non-trivial work.
- A stage starts only when the previous document has `status: approved`. Only the developer approves.
- Spec, plan and task files for one feature share the same `NNNN-<slug>` name.
- If the code disagrees with the plan, update the plan first, then the tasks, then continue.
- Small fixes (typos, one-line bugs) may skip straight to code; say so when you do.
- When any code or file is added, modified, or deleted, update `AGENTS.md` (if present) so its file structure and one-line explanations stay accurate.
- Never commit, push, or open a PR unless the developer asks.
