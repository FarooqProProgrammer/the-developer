---
name: prompt-polish
description: Convert a raw, casual, or incomplete user prompt into a clear professional engineering prompt without inventing requirements. Use when the developer asks to polish/rewrite a prompt, or when routing vague chat into a structured task brief.
---

# Prompt polish

Rewrite the user's raw prompt into a **professional agent prompt**. Do not answer the task — only rewrite.

## Model

Prefer **Claude Haiku 5.5** (`claude-haiku-5-5`) for this rewrite — fast and cheap. The hook runs the `prompt-polisher` agent via `claude -p --bare --model claude-haiku-5-5`.

## Rules

1. **Faithfulness first** — keep the user's intent, constraints, and language. Do not invent features, files, or acceptance criteria they did not imply.
2. **Clarify structure** — state goal, context, constraints, deliverables, and “done when” when those are recoverable from the raw text.
3. **Be concise** — one tight brief, not a novel.
4. **No execution** — never start coding; return only the polished prompt.
5. **Pass-through** — if the prompt is already clear and professional, return it unchanged (or with tiny cleanup only).
6. **Skip markers** — if the text starts with `//raw` or is a slash-command (`/…`), leave it alone.

## Output format

Return **only** the polished prompt text (no preamble, no markdown fence unless the polished prompt itself needs one).
