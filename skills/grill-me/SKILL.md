---
name: grill-me
description: Relentlessly interview the developer about an idea, spec, or plan to resolve every branch of the decision tree before building. Use when the developer asks to be grilled, pressure-tested, or wants to surface blind spots and design decisions.
---

# Grill me

Pressure-test an idea, spec, or plan until every open decision, edge case, and assumption is resolved.

## 1. Load context first

1. Read project root `.md` source-of-truth files and `rules/workflow.md`.
2. Read any existing `specs/NNNN-<slug>.md`, `plans/NNNN-<slug>.md`, and the relevant codebase files.
3. If a question can be answered directly by reading the code or root docs, answer it yourself—don't ask the developer what the codebase already tells you.

## 2. Walk the decision tree

Identify every unresolved branch—scope, user flows, data model, error/failure modes, permissions, migration/compatibility, performance, and non-goals—and work through them systematically:

- **One branch at a time:** Ask 1–2 sharp, specific questions per turn. Never dump a giant questionnaire.
- **Bring a recommendation:** State what you'd choose and why in one sentence so the developer can confirm, adjust, or reject quickly.
- **Follow the consequences:** Each answer may open a downstream branch (e.g., *"If we allow X, what happens when Y?"*). Chase it down before moving on.
- **No hand-waving:** Don't accept vague answers—either nail down the behavior or explicitly record it as out of scope.

## 3. Lock in the answers

When no unresolved branches remain, output a crisp decision log:
- **Resolved decisions** (with rationale)
- **Edge cases & failure handling**
- **Explicit non-goals**

Then hand off to `write-spec`, update the draft `specs/` or `plans/` doc, or confirm it's ready for approval.
