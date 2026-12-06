---
name: write-spec
description: Turn a feature idea into a spec in .developer/specs/. Use when the developer asks to spec, scope, or describe a new feature before any planning or code.
---

# Write a spec

1. Read `.developer/rules/workflow.md` and `.developer/specs/_template.md`.
2. If the goal, users, or acceptance criteria are unclear, ask up to 3 short questions first.
3. Pick the next number (`NNNN`) from existing files in `specs/` and a kebab-case slug.
4. Create `specs/NNNN-<slug>.md` from the template. Keep it about WHAT and WHY; no implementation detail.
5. Set `status: draft` and ask the developer to review. Mark `approved` only when they say so.
