# Hooks

| File | Platform |
|---|---|
| `hooks.json` | Claude / Antigravity (`SessionStart`) |
| `hooks-cursor.json` | Cursor (`.cursor-plugin` → `sessionStart`) |

Current hooks:
- **Session start**: reminds the agent of the spec → plan → tasks workflow.

Ideas to add later:
- After file edit: run the formatter or linter on changed files.
- Session / stop: remind the agent to tick off the finished task in `tasks/`.
- Before shell: block dangerous commands (force push, `rm -rf`).
