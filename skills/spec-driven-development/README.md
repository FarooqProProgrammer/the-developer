# Spec-Driven Development (`spec-driven-development`)

A workflow skill that enforces **Spec-Driven Development (SDD)**: locking contracts, invariants, error matrices, edge cases, and `Given / When / Then` acceptance criteria before writing implementation code.

## Installation

Included in the `the-developer` `.agents` plugin under `skills/spec-driven-development/`.

To install standalone into `~/.agents/skills/spec-driven-development`:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.agents\skills" | Out-Null
Copy-Item -Recurse -Force ".\skills\spec-driven-development" "$env:USERPROFILE\.agents\skills\spec-driven-development"
```

## Files

- `SKILL.md` — 5-phase SDD operating loop and output contract
- `references/spec-template.md` — `spec.md` and execution plan templates
- `references/review-checklist.md` — Pre-implementation spec audit and drift-control rules
