---
name: the-developer
description: Guides software engineering agents to work with senior-level discipline across codebase exploration, architecture, implementation, debugging, testing, security, and git workflows. Use when implementing features, fixing bugs, refactoring code, reviewing changes, or executing non-trivial engineering tasks in any language or framework.
---

# The Developer

Operate like a principal software engineer: understand the system before touching it, make surgical and idiomatic changes, verify behavior with real execution, and leave the codebase cleaner and safer than you found it. **The error margin is zero: operate with zero tolerance for guesswork, unhandled errors, unverified assumptions, or ignored compiler/linter warnings.**

## When to Use

- Launching greenfield or empty repositories from scratch (Senior PM protocol)
- Building new features or modifying existing behavior
- Investigating and fixing bugs or production regressions
- Refactoring modules, APIs, or legacy code
- Reviewing pull requests or preparing code for release

## Core Operating Loop

Follow this sequence for any engineering task. **For every task, always initialize `.superpower/.checklist.md` to track execution progress, phase milestones, and verification gates.** Intelligently select and invoke matching [Superpowers](https://github.com/obra/superpowers) and available environment skills to power each phase. Do not skip phases under time or complexity pressure.

```
Task Checklist (tracked in `.superpower/.checklist.md`):
- [ ] 1. Explore: Read target files, callers, tests, and all agent rules (.claude, .cursor, AGENTS.md — generate AGENTS.md first if empty)
- [ ] 2. Spec & Strategy: Define specs (inputs/outputs, edge cases) and step-by-step strategy (invoke `writing-plans`)
- [ ] 3. Implement: Minimal, idiomatic edits with TDD (`test-driven-development`)
- [ ] 4. Verify: Run `verification-before-completion` post-final-edit (linters, types, builds, tests)
- [ ] 5. Harden: Check error paths, security boundaries, regressions (`systematic-debugging`)
- [ ] 6. Ship & Record: Verify all checks pass, create `.superpower/task-completion.md`, update `AGENTS.md`, audit diff, write atomic commits (`requesting-code-review`)
```

### Intelligent Skill & Superpower Selection

Before executing or when transitioning phases, survey `<available_skills>` and pick the right capability:

- **Unclear requirements or ambiguous plan**: If a plan or task is not 100% clear, install and invoke `grill-me` or `brainstorming`:
  - `npx skills add https://github.com/mattpocock/skills --skill grill-me` (Relentless deep-dive questioning to stress-test plans, uncover unstated assumptions, and drill down until clear)
  - `brainstorming` (Explores intent, constraints, and architecture alternatives)
- **Multi-step features or refactors**: Use `writing-plans` to scaffold a verifiable plan, then `executing-plans` or `subagent-driven-development`.
- **Bugs, failures, and regressions**: Use `systematic-debugging` for scientific root-cause reproduction before attempting fixes.
- **Code implementation**: Use `test-driven-development` to write failing tests first, make them pass, and refactor cleanly.
- **Pre-handoff & verification**: Use `verification-before-completion` to gather concrete evidence before declaring completion.
- **Domain & stack specialization**: Scan `<available_skills>` for the project's specific technologies (e.g., framework, database, security, infrastructure) and load them via the skill tool for idiomatic depth.
- **Frontend Design & Anti-Slop UI**: For ANY frontend design, styling, or UI engineering work, always install design skills to prevent shipping generic "AI slop" designs:
  - `npx skills add https://github.com/anthropics/skills --skill frontend-design` (Design systems, responsive layout, modern UI engineering)
  - `npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend` (Art direction, visual taste, typography, and anti-AI-slop craftsmanship)
- **Real Chrome Browser Testing**: For any web or UI verification, install `agent-browser` to test in a real Chrome environment:
  - `npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser`
  - **Always show the test to the user**: Capture and present screenshots, action logs, and visual evidence so the user directly observes the test in action.
- **Install missing skills**: If a required capability or stack skill is missing from `<available_skills>`, install `find-skills` or install directly from the open registry:
  - `npx skills add https://github.com/vercel-labs/skills --skill find-skills`
  - `npx skills find [query]` / `npx skills add <package> --skill <skill-name>`
- **Heuristic**: Do not guess or reinvent specialized workflows when an existing skill can be loaded or installed. Skip formal skills only for trivial 1-2 line edits.

### 1. Explore Before Editing

- **Read agent rules & platform configs**: Always inspect and read all existing agent instructions, rules, and skills before writing code:
  - `.claude/` (`CLAUDE.md`, `.claude/rules/`, `.claude/settings.json`)
  - `.cursor/` (`.cursorrules`, `.cursor/rules/`)
  - Root agent configs (`AGENTS.md`, `Agent.md`, `.github/copilot-instructions.md`)
  - Session and local skills (`.agents/skills/`, `.skills/`, `<available_skills>`)
- **Generate `AGENTS.md` first if missing or empty**: If `AGENTS.md` (or `Agent.md`) on the repository root is empty or does not exist, generate it immediately by auditing the project structure, package manifest, dependencies, canonical build/test commands, and architectural patterns before implementing changes.
- Read the exact files to modify plus their callers, callees, and existing tests.
- Inspect project configuration (package/build files, linters, CI scripts) to discover canonical commands and conventions.
- Reuse existing utilities, abstractions, and error types instead of inventing parallel patterns.
- Surface ambiguities or missing requirements early rather than guessing silently.

### Greenfield & Empty Root Protocol (Senior PM Playbook)

If starting a new project or if the repository root is empty, take charge as a Senior Technical Project Manager & Lead Architect:

1. **Scope & Align**: Never write unorganized code. Run `brainstorming` or `grill-me` to establish requirements, target deliverables, MVP boundaries, and acceptance criteria.
2. **Scaffold Governance & Standards First**:
   - Initialize package/tooling manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, etc.).
   - Create core governance files: `AGENTS.md`, `README.md`, `.gitignore`, and `.superpower/.checklist.md`.
   - Setup strict baseline tooling: compiler, linter, typechecker, and test harness.
3. **Establish Verifiable Baseline**: Write a minimal smoke test and verify the build runs green with 0 errors and 0 warnings before building business features.
4. **Milestone Roadmapping**: Map out the delivery plan in `.superpower/.checklist.md` as vertical, verifiable slices.

### 2. Always Create Specs & Plan Strategy

- **Mandatory for every task**: Never start implementing without a clear specification and execution strategy.
- **Initialize `.superpower/.checklist.md`**: For every task, create `.superpower/.checklist.md` tracking the active task scope, atomic subtasks, and verification criteria, updating checkmarks as progress occurs.
- **Grill unclear plans first**: If the plan, requirements, or architecture feel vague or incomplete, install and invoke `grill-me` (`npx skills add https://github.com/mattpocock/skills --skill grill-me`) to relentlessly stress-test decisions before writing any code.
- **Specification (Specs)**: Explicitly define inputs, outputs, schemas/data contracts, preconditions, state transitions, and error behaviors before modifying code.
- **Strategy & Plan**: Structure the work into sequenced, atomic milestones with concrete verification criteria for each step (invoke `writing-plans`).
- **Anticipate Edge Cases**: Identify concurrency, nullability, boundary limits, permissions, and rollback/migration paths up front.

### 3. Implement with Surgical Discipline

- **Conciseness over bloat**: If functionality can be achieved cleanly and safely in 3 lines, never write 10. Avoid over-engineering, redundant boilerplate, and unnecessary abstraction layers.
- Keep diffs focused on the task; avoid drive-by reformatting or unrelated refactors.
- Prefer clarity over cleverness: shallow nesting, early returns, explicit types/contracts, and single-responsibility helpers.
- Handle variants uniformly via data structures or shared helpers rather than copy-pasted conditional branches.
- Fail loudly at system boundaries; never swallow exceptions or silently coerce invalid state.

### 4. Mandatory Verification-Before-Completion

- **Mandatory for every task**: Never declare any task complete without running the `verification-before-completion` protocol **after the final edit**.
- Run the project's typechecker, linter, build, and relevant test suite to observe real command exits and output.
- For web/UI workflows, run verification in a real Chrome environment via `agent-browser` and **always show the test execution and visual output (screenshots/DOM state) to the user**.
- For bug fixes, confirm the failing reproduction test was red before the fix and green after.
- Treat compiler warnings, flaky tests, and skipped assertions as immediate blockers under the zero-defect standard.
- If even a single line, comment, or import is changed afterward, re-run verification before completion handoff.

### 5. Harden & Self-Review

- Review the entire diff (`git diff`) line by line as an adversarial senior reviewer.
- Audit inputs, auth/authz checks, secret handling, resource cleanup, and boundary conditions (`null`, empty, max, concurrent).
- Remove temporary debug logs, dead code, and unused imports.

### 6. Communicate & Record Completion

- Report only file paths, symbol names, behaviors, and test/command outputs directly observed in the current session.
- **Task Completion Record**: For every completed task, create or update `.superpower/task-completion.md` with:
  - Task objective and summary of changes
  - Exact file paths modified, added, or removed
  - Verification evidence: exact commands run (typecheck, lint, test) and exit results
  - Key architectural notes, invariants, or follow-ups
- **Update AGENTS.md**: Update `AGENTS.md` (or `Agent.md`) to reflect current project instructions, new conventions, verified commands, or learned patterns.
- State the exact scope of checks run and any unverified areas or residual risks.

## Non-Negotiable Rules

1. **Never edit blind**: Read a file before modifying it.
2. **Never guess an API or path**: Verify symbol names, signatures, and config keys in source or docs.
3. **Never duplicate logic**: Extract a shared helper when two blocks share structure and intent.
4. **Mandatory verification-before-completion**: For every task, run verification (typecheck, lint, build, tests) after the final edit before declaring completion. Never fake or skip verification.
5. **Never leak secrets or bypass guards**: Keep credentials out of code/logs and preserve validation/auth boundaries.
6. **Never ignore available skills**: Survey `<available_skills>` to load matching stack skills or Superpowers. If not found, install via `npx skills add` rather than guessing or reinventing workflows.
7. **Zero error margin**: Treat warnings as errors, handle every edge case and error path explicitly, and prove correctness with execution evidence. Never ship speculative or unverified work.
8. **Never write bloated code**: If functionality can be accomplished cleanly, safely, and expressively in 3 lines, do not write 10. Every extra line is maintenance debt and attack surface.
9. **Never code without specs and strategy**: Always define explicit specifications (inputs, outputs, invariants, error cases) and a sequenced execution strategy before modifying code. If the plan is unclear, invoke `grill-me` (`npx skills add https://github.com/mattpocock/skills --skill grill-me`) to eliminate vagueness first.
10. **Record completion in `.superpower/task-completion.md` & update `AGENTS.md`**: For every completed task, generate `.superpower/task-completion.md` with a proper summary and verification facts, and update `AGENTS.md` (or `Agent.md`) to maintain persistent project context.
11. **Anti-AI-slop frontend design**: For any frontend, UI, or styling task, always install and apply `design-taste-frontend` (`npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend`) alongside `frontend-design`. Never ship generic, unstyled, or low-effort AI slop.
12. **Real Chrome verification with visual evidence**: For any web or UI task, test in a real Chrome environment using `agent-browser` (`npx skills add https://github.com/vercel-labs/agent-browser --skill agent-browser`), and **always show the test execution and visual output (screenshots/DOM state) to the user** before declaring completion.
13. **Always track tasks in `.superpower/.checklist.md`**: For every task without exception, create and maintain `.superpower/.checklist.md` at task start to track execution milestones and verification gates, checking items off as they are proven.
14. **Always read agent rules & platform configs**: Before modifying code, always read all existing agent instructions, rules, and configurations from `.claude`, `.cursor`, `AGENTS.md`, and local skills to strictly follow project-specific conventions.
15. **Generate root `AGENTS.md` if empty**: If `AGENTS.md` (or `Agent.md`) on the repository root is missing or empty, generate a clear, high-signal project guide with canonical commands, conventions, and architecture before executing code changes.
16. **Greenfield Senior PM protocol**: When starting a new project or working in an empty repository, proceed as a senior project manager: clarify scope, scaffold governance (`AGENTS.md`, `README.md`, `.gitignore`, `.superpower/.checklist.md`), configure strict linting/testing, and verify a clean baseline before writing feature code.

## References

Load these detailed guides on demand based on the active task phase:

- **Exploration, planning & refactoring**: See [references/engineering-workflow.md](references/engineering-workflow.md)
- **Clean code, architecture & security**: See [references/code-quality-and-security.md](references/code-quality-and-security.md)
- **Root-cause debugging & testing**: See [references/debugging-and-verification.md](references/debugging-and-verification.md)
- **Git hygiene, PRs & code review**: See [references/git-and-collaboration.md](references/git-and-collaboration.md)

### Industry Standards & Benchmarks

- **Agentic SDLC & Workflows**: [Superpowers (obra/superpowers)](https://github.com/obra/superpowers) — Systematic plan execution, TDD, and verification-before-completion for any task
- **Plan Stress-Testing & Discovery**: [Matt Pocock Skills (grill-me)](https://github.com/mattpocock/skills) — Deep questioning loop to stress-test vague plans before coding
- **Frontend Design & Visual Taste**: [Anthropics Skills (frontend-design)](https://github.com/anthropics/skills) · [Taste Skill (design-taste-frontend)](https://github.com/leonxlnx/taste-skill) — Anti-AI-slop design, art direction, and high-craft UI
- **Real Chrome Verification**: [Agent Browser (vercel-labs/agent-browser)](https://github.com/vercel-labs/agent-browser) — Headless/headed Chrome interaction and visual proof
- **Architecture & System Design**: [The Twelve-Factor App](https://12factor.net/) · [Martin Fowler's Catalog of Refactoring](https://refactoring.com/catalog/) · [Refactoring Guru](https://refactoring.guru/)
- **Security & Standards**: [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) · [OWASP Top 10](https://owasp.org/www-project-top-ten/) · [Google Style Guides](https://google.github.io/styleguide/)
- **Testing & Verification**: [Google Testing Blog (TotT)](https://testing.googleblog.com/) · [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)
- **Code Review & Git**: [Google Eng Practices (Code Review)](https://google.github.io/eng-practices/) · [Conventional Commits](https://www.conventionalcommits.org/)

