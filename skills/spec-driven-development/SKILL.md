---
name: spec-driven-development
description: "Guides software engineering agents through Spec-Driven Development (SDD): authoring unambiguous specifications (contracts, invariants, edge cases, acceptance criteria), deriving vertical implementation plans, preventing spec drift, and verifying code against the spec. This skill should be used when starting features, refactoring APIs, or building systems where requirements must be locked before coding."
category: workflow
tags: "[sdd, specification, planning, contracts, tdd, architecture]"
---

# Spec-Driven Development (SDD)

Lock behavior, contracts, and acceptance criteria in an explicit specification before writing implementation code. Code is an artifact derived from the spec—never the other way around.

## When to Use This Skill

This skill should be used when:
- Implementing a new feature, endpoint, CLI command, or UI flow
- Refactoring a module, schema, or public API contract
- Resolving ambiguous requirements where assumptions would cause rework
- Coordinating multi-step or parallel-agent implementation against a shared contract

Do not use for read-only code explanations or trivial one-line typo fixes that introduce no behavioral change.

## Core Operating Loop

Execute these five phases in order. Never skip directly to implementation.

### Phase 1: Intent & Boundary Discovery

1. Extract the **goal**, **actors**, **constraints**, and explicit **non-goals**.
2. Surface ambiguities immediately (auth, permissions, concurrency, failure modes, backward compatibility).
3. If any decision blocks contract definition, ask targeted clarifying questions before authoring the spec.

### Phase 2: Author the Specification

Create or update the feature spec (e.g., `.superpower/spec.md` or `docs/specs/<feature>.md`) using [references/spec-template.md](references/spec-template.md). Every spec must define:

- **Interfaces & Data Contracts**: Exact inputs, outputs, types/schemas, status codes, and side effects.
- **State Transitions & Invariants**: Conditions that must always hold before, during, and after execution.
- **Error & Failure Matrix**: Explicit behavior for invalid inputs, timeouts, partial failures, and unauthorized access (no silent fallbacks).
- **Edge Cases**: `null`/empty inputs, boundary values, duplicates/idempotency, and concurrent access.
- **Acceptance Criteria**: Testable `Given / When / Then` scenarios covering happy path, boundaries, and failures.

### Phase 3: Derive the Execution Plan

Translate the approved spec into sequenced, verifiable slices:

1. Break work into **vertical slices** (contract/types → core logic → boundary integration → tests).
2. Map each task to the exact acceptance criteria it satisfies.
3. Identify independent slices that can run via **parallel agent execution**.
4. Define the verification command(s) for each milestone.

### Phase 4: Adversarial Spec Review Gate

Before writing production code, audit the spec against [references/review-checklist.md](references/review-checklist.md):

- Can two engineers implement this spec and produce compatible behavior?
- Does every acceptance criterion map to an automated test?
- Are all failure paths, rollbacks, and security boundaries explicit?

Fix any gaps in the spec before proceeding.

### Phase 5: Spec-Bound Implementation & Drift Control

1. **Test-First**: Write failing tests directly from the spec's `Given / When / Then` acceptance criteria.
2. **Implement**: Write minimal, idiomatic code to satisfy the contract—nothing outside spec scope.
3. **Prevent Spec Drift**: If implementation uncovers a missing edge case or better design, **update the spec first**, then update tests and code.
4. **Verify**: Run lint, typecheck, build, and the full test suite after the final edit, confirming every acceptance criterion passes.

## Output Contract

When executing SDD, produce:
1. **Specification** (`spec.md`) — Contracts, invariants, error matrix, edge cases, and acceptance criteria.
2. **Execution Plan** — Sequenced tasks mapped to acceptance criteria and verification commands.
3. **Verification Trace** — Mapping of each acceptance criterion to observed passing test output.

## References

- [references/spec-template.md](references/spec-template.md) — Standard `spec.md` and `plan.md` templates
- [references/review-checklist.md](references/review-checklist.md) — Pre-implementation spec audit & drift-control checklist

## Limitations

- Use this skill only when behavioral contracts or multi-step changes are involved.
- Do not treat a written spec as a substitute for automated tests, typechecking, or security review.
- Stop and clarify with the user whenever business rules, ownership, or failure policies remain ambiguous.
