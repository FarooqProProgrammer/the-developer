---
name: brainstorming
description: Explore a rough idea, weigh approaches, and clarify scope before writing a spec. Use when the developer wants to brainstorm, think through options, or isn't sure what to build yet.
---

# Brainstorming

Turn a vague or open-ended idea into a clear direction ready for `write-spec`.

## Ground rules

- Always read the project root's source-of-truth `.md` files first (such as `README.md`, `AGENTS.md`, `CLAUDE.md`, `ARCHITECTURE.md`, or other root-level markdown docs). Treat them as authoritative context for product vision, constraints, and conventions.
- Flag any idea or option that conflicts with those root `.md` files instead of silently overriding them.
- Do not write code, a spec, or a plan yet.
- Ask 1–2 focused questions at a time rather than a wall of questions.
- Check the existing codebase briefly if the idea touches current behavior, so options stay grounded in reality.

## 1. Frame the problem

- Restate what the developer is trying to solve in 1–2 sentences.
- Call out the biggest unknowns (who it's for, what triggers it, or what "good" looks like).

## 2. Explore options

Offer 2–3 distinct approaches instead of one default answer—for example:
- **Minimal:** smallest change that delivers core value.
- **Balanced:** clean fit with existing architecture.
- **Ambitious:** full vision if constraints allow.

For each option, give a short, honest read on trade-offs (effort, complexity, risk, reversibility).

## 3. Narrow the scope

- Ask targeted questions to resolve the main forks.
- Surface hidden edge cases or assumptions early.
- Explicitly agree on **non-goals** (what we are *not* building right now).

## 4. Summarize and hand off

Once a direction clicks, share a tight summary:
- **Problem:** what we're solving and for whom.
- **Direction:** the chosen approach and why.
- **Out of scope:** agreed non-goals.

Ask the developer if they're ready to turn this into a formal spec using `write-spec`.
