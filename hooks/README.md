# Hooks

| File | Platform |
|---|---|
| `hooks.json` | Claude / Antigravity (`SessionStart`, `UserPromptSubmit`) |
| `hooks-cursor.json` | Cursor (`.cursor-plugin` → `sessionStart`, `beforeSubmitPrompt`) |

## Current hooks

- **Session start**: Claude Code runs `scripts/workflow.mjs session`, which loads the workflow rules and the state of every feature. Cursor prints a one-line reminder.
- **Prompt polish** (`scripts/prompt-polish.mjs`): runs the **`prompt-polisher` agent** on **Claude Haiku 5.5** via `claude -p --bare`.
  - Requires the `claude` CLI on PATH (subscription or API auth).
  - Skips `//raw`, slash-commands, and very short prompts.
  - Fails open (never blocks chat) on errors / missing CLI.
  - Claude Code: injects `additionalContext` with the polished restatement.
  - Cursor: `beforeSubmitPrompt` cannot replace the prompt today; the script still runs, saves `.prompt-polish/last.json`, and sends best-effort context fields. Use the `prompt-polisher` agent for an explicit rewrite you can paste.

Override with `PROMPT_POLISH_MODEL` (default `claude-haiku-5-5`) or `PROMPT_POLISH_AGENT` (default `prompt-polisher`).

## Ideas to add later

- After file edit: run the formatter or linter on changed files.
- Session / stop: remind the agent to tick off the finished task in `tasks/`.
- Before shell: block dangerous commands (force push, `rm -rf`).
