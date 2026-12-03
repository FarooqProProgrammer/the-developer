# Engineering Workflow

## Table of Contents

- [Greenfield Senior PM Protocol](#greenfield-senior-pm-protocol)
- [Codebase Reconnaissance](#codebase-reconnaissance)
- [Specification & Planning Strategy](#specification--planning-strategy)
- [Incremental Implementation](#incremental-implementation)
- [Safe Refactoring Protocol](#safe-refactoring-protocol)
- [Authoritative Resources](#authoritative-resources)

## Greenfield Senior PM Protocol

When starting a new project from scratch or entering an empty repository, proceed with senior technical project management discipline:

1. **Requirements & Scope Discovery**:
   - Run `grill-me` or `brainstorming` to turn informal intent into unambiguous project specifications, user stories, and acceptance gates.
   - Define MVP boundaries: differentiate core essentials from phase-2 enhancements before coding begins.

2. **Scaffold Foundational Governance**:
   - Initialize package manifests (`package.json`, `pyproject.toml`, `Cargo.toml`, etc.) with pinned dependency versions.
   - Author root `AGENTS.md` and `README.md` defining system architecture, canonical build/lint/test commands, and code conventions.
   - Commit a strict `.gitignore` blocking secrets, `.env`, build outputs, dependencies, and OS artifacts.
   - Initialize `.superpower/.checklist.md` with explicit phase milestones.

3. **Configure Tooling & Baseline Verification**:
   - Setup strict compiler/typechecker configurations and linters (zero warning policy).
   - Add a minimal test harness with a smoke test.
   - Verify the build, lint, and smoke test pass green with 0 errors and 0 warnings before building business features.

4. **Roadmap Execution in Slices**:
   - Execute in sequenced vertical slices: Foundation → Data Models & Core Contracts → MVP Features → Hardening & E2E Chrome Verification.

## Codebase Reconnaissance

Build an accurate mental model before writing code:

1. **Read agent rules & platform configs (generate `AGENTS.md` if empty)**: Inspect and read all existing agent rules and instructions:
   - Root agent configurations (`AGENTS.md`, `Agent.md`, `.github/copilot-instructions.md`). **If `AGENTS.md` is missing or empty, generate it first** by auditing the repo's manifests, build tools, test scripts, and directory conventions before writing code.
   - `.claude/` (`CLAUDE.md`, `.claude/rules/`, `.claude/settings.json`)
   - `.cursor/` (`.cursorrules`, `.cursor/rules/`)
   - Local skill definitions (`.agents/skills/`, `.skills/`, `<available_skills>`)
2. **Map project entry points and tooling**: Read README, manifest/build files, and CI configs to find the exact build, lint, format, and test commands.
3. **Trace the execution path**: Follow the request or data flow from entry point (route/CLI/handler) through business logic down to persistence or external I/O.
4. **Inspect neighbors**: Check sibling modules for naming conventions, folder layout, error-handling idioms, and test style.
5. **Check blast radius**: Search for all references and callers of any symbol, schema, or config key you plan to alter.
6. **Match and install skills**: Survey `<available_skills>` for matching technology stacks (languages, frameworks, DBs) or workflow superpowers (`brainstorming`, `writing-plans`). If a required skill is missing, search and install it via `npx skills add https://github.com/vercel-labs/skills --skill find-skills` or `npx skills find [query]`.

## Specification & Planning Strategy

Always establish explicit specifications and a sequenced strategy for every task before writing code:

1. **Write the Specification (Specs)**:
   - **Contract & Boundaries**: Define input schemas, return types, public API signatures, and error responses before filling in internals.
   - **State Invariants**: Document state transitions and conditions that must remain true across the operation.
   - **Exhaustive Edge Cases**: Define explicit behavior for empty, boundary, concurrent, and invalid inputs up front.

2. **Formulate the Plan Strategy (invoke `writing-plans`)**:
   - Break changes into atomic, sequenced milestones with concrete verification criteria at each step.
   - Plan for failure: establish timeouts, retries, and rollback/migration paths for risky changes.
   - Scale strategy to risk: capture contract interfaces and test cases for small edits; write complete migration and rollback specs for complex architectures.

3. **Stress-Test Unclear Plans (invoke `grill-me`)**:
   - If requirements, architecture, or scope feel vague or unvetted, install and execute `grill-me` (`npx skills add https://github.com/mattpocock/skills --skill grill-me`).
   - Run a relentless questioning loop to uncover unstated assumptions and resolve decisions before writing code.

4. **Track Execution in `.superpower/.checklist.md`**:
   - For every task, create `.superpower/.checklist.md` before making any code edits.
   - Include the 6-phase checklist and granular subtasks, updating checkmarks as steps are executed and verified.

### Design Heuristics

- **Design from contracts inward**: Agree on types, function signatures, and API schemas before filling in internals.
- **Minimize state and coupling**: Prefer pure functions and explicit dependencies over hidden globals or implicit side effects.
- **Avoid premature abstraction**: Wait for genuine repetition (rule of three) or clear domain boundaries before introducing frameworks, factories, or deep inheritance.
- **Plan for failure**: Decide how partial failures, timeouts, retries, and invalid inputs behave before coding the happy path.

## Incremental Implementation

Deliver complex work in small, verifiable slices:

1. **Build the thin vertical slice**: Wire data structures and interfaces end to end first, then layer edge cases and optimizations.
2. **Verify at each milestone**: Run typecheck/tests after each logical step rather than debugging a 20-file diff at the end.
3. **Preserve existing behavior**: Keep unrelated tests green throughout; if a breaking change is intentional, update callers and tests explicitly in the same logical unit.
4. **Stay within scope**: Log out-of-scope bugs or tech debt noticed along the way rather than mixing unrelated fixes into the active diff.

## Safe Refactoring Protocol

Refactor only with a safety net:

1. **Confirm green baseline**: Run existing tests before changing structure. Add characterization tests first if coverage is missing around the target code.
2. **Separate behavior from structure**: Never combine complex refactoring with new feature behavior in the same edit pass when avoidable.
3. **Use mechanical steps**: Rename, extract, inline, and move in small steps, running compiler/tests between steps.
4. **Delete dead code completely**: Remove obsolete helpers, feature flags, and unused compatibility shims once all callers are migrated.

## Authoritative Resources

- **[Superpowers Framework](https://github.com/obra/superpowers)**: Core skills and software development methodology for coding agents, emphasizing systematic planning, test-driven development, and complexity reduction for any task.
- **[Taste Skill — Anti-AI-Slop Frontend](https://github.com/leonxlnx/taste-skill)**: Visual taste, art direction, and design craft skill (`design-taste-frontend`) preventing generic AI page outputs.
- **[Skills CLI & Open Registry (Vercel Labs)](https://skills.sh/)**: The package manager (`npx skills`) and directory for discovering and installing agent skills (`find-skills`).
- **[Refactoring.com Catalog](https://refactoring.com/catalog/)**: Martin Fowler's canonical index of code smells and step-by-step refactoring moves.
- **[Refactoring Guru](https://refactoring.guru/)**: Comprehensive visual breakdowns of design patterns, code smells, and refactoring techniques.
- **[The Twelve-Factor App](https://12factor.net/)**: Foundational methodology for building scalable, maintainable, cloud-native services and applications.
- **[Google Engineering Practices — The CL Author's Guide](https://google.github.io/eng-practices/review/developer/)**: Principles for sizing changes, writing descriptions, and handling review feedback.

