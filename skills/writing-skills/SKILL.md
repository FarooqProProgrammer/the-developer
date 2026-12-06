---
name: writing-skills
description: Create or refine skills in .developer/skills/ following best practices, including trigger design and testing methodology. Use when the developer asks to create, improve, or test a skill.
---

# Writing skills

Create concise, reliable skills in `.developer/skills/<name>/SKILL.md` and verify them before shipping.

## 1. Check fit and avoid overlap

1. List `.developer/skills/` and read `.developer/README.md`.
2. Confirm the new skill doesn't duplicate an existing one, and define its exact boundary (what it owns vs. what neighboring skills own).

## 2. Author `SKILL.md`

Create `.developer/skills/<kebab-case-name>/SKILL.md`:

- **Frontmatter:**
  - `name`: exact kebab-case match with the folder name.
  - `description`: 1–2 sentences stating **what** it does and **when** to trigger it (include concrete user cues).
- **Body:**
  - **When to use / Do not use:** sharp boundaries so the router (`use-developer`) and agents pick it accurately.
  - **Numbered steps:** imperative, scannable, concrete (exact paths, gates, and outputs).
  - **Guardrails:** explicit stop conditions (e.g., missing `status: approved`, conflicting root `.md` docs).
  - **Keep it lean:** cut filler; every line should change agent behavior.

## 3. Test the skill

Verify the skill before considering it done:

1. **Trigger check:** Test 2–3 realistic prompts that *should* trigger it and 1–2 similar prompts that should trigger a *different* skill. Refine `description` if ambiguous.
2. **Dry-run execution:** Walk through (or run in a fresh context) a realistic scenario following only `SKILL.md`:
   - Does the agent read the right prerequisite files?
   - Does it respect all gates and handoffs?
   - Does it produce the expected artifact or outcome without guessing?
3. **Failure-mode check:** Verify behavior when prerequisites are missing or invalid (e.g., draft spec, missing template, conflicting root `.md` docs).
4. **Tighten:** Remove unused instructions and clarify any step where the dry-run hesitated.

## 4. Register it

Add the skill name to the `skills/` row in `.developer/README.md`.
