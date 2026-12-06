# Hooks

`hooks.json` is loaded by the plugin manifest.

Current hooks:
- **SessionStart**: reminds Claude of the spec → plan → tasks workflow.

Ideas to add later:
- `PostToolUse` on `Edit|Write`: run the formatter or linter on changed files.
- `Stop`: remind Claude to tick off the finished task in `tasks/`.
- `PreToolUse` on `Bash`: block dangerous commands (force push, `rm -rf`).
