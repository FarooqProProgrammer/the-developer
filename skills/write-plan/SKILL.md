---
name: write-plan
description: Turn an approved spec into a technical plan in .developer/plans/. Use when the developer asks to plan, design, or figure out how to build a spec.
---

# Write a plan

1. Open the spec in `specs/`. Stop and say so if its status is not `approved`.
2. Read `.developer/rules/` and `.developer/plans/_template.md`.
3. Explore the codebase for the files, patterns and conventions the change touches. Ground every decision in real code.
4. Create `plans/NNNN-<slug>.md` (same number and slug as the spec). Cover approach, key decisions, affected files, risks and test strategy.
5. Every acceptance criterion in the spec must map to something in the plan.
6. Set `status: draft` and ask the developer to review.
